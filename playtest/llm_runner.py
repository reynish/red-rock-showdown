#!/usr/bin/env python3
"""
Zero-dependency Python 3 LLM playtest runner for Deadeye Duel.

Spawns `npx tsx playtest/cli.ts repl --json` over stdin/stdout pipes and drives a
full 15-level run using any OpenAI-compatible Chat Completions endpoint
(OpenRouter, OpenAI, Ollama, Groq, DeepSeek, Together) or `--dry-run` local policy.

Uses a constant-size sliding window (system prompt + running summary + last 4 turns)
so prompt usage stays flat (~350 tokens/turn) across an entire 80+ turn run.
"""

from __future__ import annotations

import argparse
from collections import deque
import json
import os
import re
import select
import subprocess
import sys
import time
import urllib.error
import urllib.request
from typing import Any, Deque, Dict, List, Optional, Tuple

SYSTEM_PROMPT = (
    "You play Deadeye Duel, a Wild West Match-3 Tactical RPG (8x7 shared board, 15 levels, 3 stages).\n"
    "Rules:\n"
    "- Combat: match 3+ skulls for ATK damage; 4+ match or L/T grants +1 EXTRA TURN; colored gems charge 1-3 equipped powers (auto-fire when full).\n"
    "- Drafts: phase 'bounty_draft' or 'power_draft' -> pick choice 0..2 (Tier I=6-7 gems fast, Tier II=10-11 heavy, Tier III=14-16 finisher).\n"
    "Reply ONLY with single-line JSON (max 15 words in note):\n"
    '{"act":"move","idx":0,"note":"4-match extra turn"}\n'
    "Valid act: 'move' (idx from legal moves), 'pick' (idx 0..2 in draft), 'target' (enemy idx), or 'swap' (\"swap\":[r1,c1,r2,c2])."
)

REVIEW_PROMPT = (
    "Based on your Deadeye Duel run telemetry and notes below, write a concise 4-bullet Balance Report:\n"
    "1) Pacing across Stages 1/2/3, 2) Tier I vs II vs III power value, "
    "3) Difficulty spikes/attrition, 4) 2-3 concrete numeric tuning suggestions."
)

JSON_OBJ_RE = re.compile(r"\{.*\}", re.DOTALL)


class HeadlessReplClient:
    """Persistent line-delimited JSONL client over `npx tsx playtest/cli.ts repl --json`."""

    def __init__(self, repo_root: str, include_board: bool = False) -> None:
        local_tsx = os.path.join(repo_root, "node_modules", ".bin", "tsx")
        if os.path.isfile(local_tsx) and os.access(local_tsx, os.X_OK):
            cmd = [local_tsx, "playtest/cli.ts", "repl", "--json"]
        else:
            cmd = ["npx", "tsx", "playtest/cli.ts", "repl", "--json"]
        if include_board:
            cmd.append("--board")

        self.proc = subprocess.Popen(
            cmd,
            cwd=repo_root,
            stdin=subprocess.PIPE,
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
            text=True,
            bufsize=1,
        )
        self._synced = False

    def _read_json_line(self) -> Dict[str, Any]:
        assert self.proc.stdout is not None
        while True:
            line = self.proc.stdout.readline()
            if line == "":
                stderr_out = ""
                if self.proc.stderr is not None:
                    stderr_out = self.proc.stderr.read().strip()
                raise RuntimeError(
                    f"Headless REPL exited unexpectedly (code={self.proc.poll()}). {stderr_out}"
                )
            stripped = line.strip()
            if not stripped or not stripped.startswith("{"):
                continue
            return json.loads(stripped)

    def send(self, command: str) -> Dict[str, Any]:
        if self.proc.stdin is None:
            raise RuntimeError("Headless REPL stdin is closed.")
        self.proc.stdin.write(command.strip() + "\n")
        self.proc.stdin.flush()
        first = self._read_json_line()

        # Drain any unprompted startup banner JSON on first command so request/response stays 1:1.
        if not self._synced and self.proc.stdout is not None:
            self._synced = True
            try:
                ready, _, _ = select.select([self.proc.stdout], [], [], 0.05)
                if ready:
                    return self._read_json_line()
            except (OSError, ValueError):
                pass
        return first

    def close(self) -> None:
        if self.proc.poll() is None:
            try:
                if self.proc.stdin is not None:
                    self.proc.stdin.write("quit\n")
                    self.proc.stdin.flush()
            except OSError:
                pass
            try:
                self.proc.wait(timeout=2.0)
            except subprocess.TimeoutExpired:
                self.proc.terminate()


def resolve_endpoint(args: argparse.Namespace) -> Tuple[str, str, str]:
    """Return (base_url, api_key, model) from CLI args and environment."""
    openrouter_key = os.environ.get("OPENROUTER_API_KEY", "").strip()
    openai_key = os.environ.get("OPENAI_API_KEY", "").strip()

    if args.api_key:
        api_key = args.api_key.strip()
    elif openrouter_key and not (args.base_url and "openai.com" in args.base_url):
        api_key = openrouter_key
    else:
        api_key = openai_key or openrouter_key

    if args.base_url:
        base_url = args.base_url.rstrip("/")
    elif openrouter_key and api_key == openrouter_key:
        base_url = "https://openrouter.ai/api/v1"
    else:
        base_url = "https://api.openai.com/v1"

    if args.model:
        model = args.model
    elif "openrouter.ai" in base_url:
        model = "google/gemini-2.5-flash-lite"
    else:
        model = "gpt-4o-mini"

    is_local = "localhost" in base_url or "127.0.0.1" in base_url
    if not args.dry_run and not api_key and not is_local:
        raise SystemExit(
            "Missing API key. Set OPENROUTER_API_KEY or OPENAI_API_KEY, pass --api-key, "
            "point --base-url to localhost (e.g. Ollama), or run with --dry-run."
        )

    return base_url, (api_key or "local"), model


def call_chat_completions(
    base_url: str,
    api_key: str,
    model: str,
    messages: List[Dict[str, str]],
    max_tokens: int = 80,
    temperature: float = 0.2,
    timeout_sec: float = 30.0,
) -> Tuple[str, int, int]:
    """Call an OpenAI-compatible /chat/completions endpoint using stdlib urllib."""
    url = f"{base_url}/chat/completions"
    payload: Dict[str, Any] = {
        "model": model,
        "messages": messages,
        "max_tokens": max_tokens,
        "temperature": temperature,
    }
    headers = {
        "Content-Type": "application/json",
        "Authorization": f"Bearer {api_key}",
        "User-Agent": "DeadeyeDuel-PlaytestRunner/1.0",
    }
    if "openrouter.ai" in base_url:
        headers["HTTP-Referer"] = "https://github.com/reynish/red-rock-showdown"
        headers["X-Title"] = "Deadeye Duel Playtest Harness"

    data = json.dumps(payload).encode("utf-8")
    last_err: Optional[Exception] = None

    for attempt in range(3):
        req = urllib.request.Request(url, data=data, headers=headers, method="POST")
        try:
            with urllib.request.urlopen(req, timeout=timeout_sec) as resp:
                body = json.loads(resp.read().decode("utf-8"))
            choice = (body.get("choices") or [{}])[0]
            msg = choice.get("message") or {}
            content = msg.get("content") or ""
            if isinstance(content, list):
                content = "".join(
                    part.get("text", "") for part in content if isinstance(part, dict)
                )
            usage = body.get("usage") or {}
            p_tok = int(usage.get("prompt_tokens") or 0)
            c_tok = int(usage.get("completion_tokens") or 0)
            return str(content).strip(), p_tok, c_tok
        except (urllib.error.HTTPError, urllib.error.URLError, TimeoutError) as exc:
            last_err = exc
            if isinstance(exc, urllib.error.HTTPError) and exc.code in (400, 401, 403, 404):
                err_body = ""
                try:
                    err_body = exc.read().decode("utf-8", errors="replace")[:300]
                except Exception:
                    pass
                raise RuntimeError(f"HTTP {exc.code} from {url}: {err_body}") from exc
            time.sleep(0.8 * (attempt + 1))

    raise RuntimeError(f"Chat completion failed after 3 attempts: {last_err}")


def heuristic_decision(state_pkt: Dict[str, Any]) -> Dict[str, Any]:
    """Fast local fallback decision used in --dry-run or when model JSON is invalid."""
    phase = state_pkt.get("phase", "combat")
    if phase in ("bounty_draft", "power_draft"):
        options = state_pkt.get("draftOptions") or []
        best_idx = 0
        best_score = -1.0
        for opt in options:
            idx = int(opt.get("index", 0))
            tier = opt.get("tier")
            oid = str(opt.get("id", ""))
            score = 1.0
            if phase == "power_draft":
                # Prefer solid Tier II powers or extra-turn powers
                if tier == 2:
                    score += 3.0
                elif tier == 3:
                    score += 2.2
                elif tier == 1:
                    score += 1.8
                if oid in ("quickdraw", "spur_jab", "desperado", "cover", "deadeye"):
                    score += 1.5
            else:
                if oid in ("quick_holster", "iron_sights", "bandolier_charge"):
                    score += 2.0
                elif oid == "saloon_tonic":
                    score += 1.5
            if score > best_score:
                best_score = score
                best_idx = idx
        chosen = next((o for o in options if o.get("index") == best_idx), options[0] if options else {})
        title = chosen.get("title", f"option {best_idx}")
        return {"act": "pick", "idx": best_idx, "note": f"draft {title}"}

    moves = state_pkt.get("legalMoves") or []
    if not moves:
        return {"act": "move", "idx": 0, "note": "default move 0"}

    # Legal moves from HeadlessPlaytestSession are already ranked best-first; inspect top choices.
    best = moves[0]
    for mv in moves:
        if mv.get("hasExtraTurn"):
            best = mv
            break
    idx = int(best.get("index", 0))
    reason = "4+ extra turn" if best.get("hasExtraTurn") else (
        f"skull dmg {best.get('estimatedSkullDamage')}"
        if best.get("estimatedSkullDamage", 0) > 0
        else "charge gems"
    )
    return {"act": "move", "idx": idx, "note": reason}


def parse_model_action(
    raw_text: str,
    state_pkt: Dict[str, Any],
    allow_target: bool,
) -> Tuple[Dict[str, Any], bool]:
    """Parse & validate model JSON output; returns (decision_dict, used_fallback)."""
    cleaned = raw_text.strip()
    if cleaned.startswith("```"):
        cleaned = re.sub(r"^```(?:json)?\s*|\s*```$", "", cleaned, flags=re.IGNORECASE).strip()

    match = JSON_OBJ_RE.search(cleaned)
    if not match:
        return heuristic_decision(state_pkt), True

    try:
        obj = json.loads(match.group(0))
    except json.JSONDecodeError:
        return heuristic_decision(state_pkt), True

    if not isinstance(obj, dict):
        return heuristic_decision(state_pkt), True

    phase = state_pkt.get("phase", "combat")
    act = str(obj.get("act", "")).strip().lower()
    note = str(obj.get("note", "")).strip()[:80]

    if phase in ("bounty_draft", "power_draft"):
        options = state_pkt.get("draftOptions") or []
        valid_indices = {int(o.get("index", i)) for i, o in enumerate(options)} or {0, 1, 2}
        idx = obj.get("idx", 0)
        if act == "pick" and isinstance(idx, int) and idx in valid_indices:
            return {"act": "pick", "idx": idx, "note": note or f"pick {idx}"}, False
        # Coerce numeric idx if model said "move" during draft
        if isinstance(idx, int) and idx in valid_indices:
            return {"act": "pick", "idx": idx, "note": note or f"pick {idx}"}, False
        return heuristic_decision(state_pkt), True

    # Combat phase
    if act == "target" and allow_target:
        idx = obj.get("idx", 0)
        if isinstance(idx, int) and 0 <= idx < 5:
            return {"act": "target", "idx": idx, "note": note or f"target {idx}"}, False

    if act == "swap":
        coords = obj.get("swap")
        if (
            isinstance(coords, list)
            and len(coords) == 4
            and all(isinstance(v, int) for v in coords)
        ):
            return {"act": "swap", "swap": coords, "note": note or "manual swap"}, False

    moves = state_pkt.get("legalMoves") or []
    valid_moves = {int(m.get("index", i)) for i, m in enumerate(moves)}
    idx = obj.get("idx", 0)
    if act == "move" and isinstance(idx, int) and (not valid_moves or idx in valid_moves):
        return {"act": "move", "idx": idx, "note": note or f"move {idx}"}, False

    return heuristic_decision(state_pkt), True


def build_running_summary(state_pkt: Dict[str, Any], last_events: List[str]) -> str:
    """Compact constant-size (~45 token) memory block bridging older sliding-window turns."""
    tel = state_pkt.get("telemetry") or {}
    powers = [
        f"{p.get('name')}(T{p.get('tier')},{p.get('color')}/{p.get('max')})"
        for p in (tel.get("equippedPowers") or [])
    ]
    bounties = tel.get("bountiesPicked") or []
    summary = (
        f"RunMemory: Lv{tel.get('levelReached', state_pkt.get('encounter', 1))}/15 "
        f"S{tel.get('stageReached', 1)} | Swaps:{tel.get('totalPlayerSwaps', 0)} "
        f"Extra:{tel.get('extraTurnsEarned', 0)} | "
        f"DmgDealt:{tel.get('totalDamageDealt', 0)} Taken:{tel.get('totalDamageTaken', 0)} | "
        f"Powers:[{', '.join(powers)}] | Bounties:{len(bounties)}"
    )
    if last_events:
        summary += f"\nLastEvents: {' | '.join(last_events[:3])}"
    return summary


def decision_to_cli_cmd(decision: Dict[str, Any]) -> str:
    act = decision["act"]
    if act == "pick":
        return f"pick {decision['idx']}"
    if act == "target":
        return f"target {decision['idx']}"
    if act == "swap":
        r1, c1, r2, c2 = decision["swap"]
        return f"swap {r1} {c1} {r2} {c2}"
    return f"move {decision.get('idx', 0)}"


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Zero-dependency OpenAI/OpenRouter playtest runner for Deadeye Duel."
    )
    parser.add_argument("--model", default=None, help="Model ID (e.g. google/gemini-2.5-flash-lite, gpt-4o-mini)")
    parser.add_argument("--base-url", default=None, help="OpenAI-compatible API base URL")
    parser.add_argument("--api-key", default=None, help="API key (defaults to OPENROUTER_API_KEY or OPENAI_API_KEY)")
    parser.add_argument("--window", type=int, default=4, help="Sliding-window turn history length (default: 4)")
    parser.add_argument("--max-steps", type=int, default=200, help="Safety cap on decisions per run (default: 200)")
    parser.add_argument("--max-tokens", type=int, default=80, help="Max completion tokens per turn (default: 80)")
    parser.add_argument("--board", action="store_true", help="Include full 8x7 ASCII board in observations")
    parser.add_argument("--dry-run", action="store_true", help="Test Python <-> Node JSONL loop locally without API calls")
    parser.add_argument("--review", action="store_true", help="Request a 4-bullet LLM balance critique at run end")
    parser.add_argument("--quiet", action="store_true", help="Suppress per-turn progress lines")
    parser.add_argument("--out", default=None, help="Optional path to write full JSON playtest report")
    args = parser.parse_args()

    repo_root = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
    base_url, api_key, model = resolve_endpoint(args)
    mode_label = "dry-run (local heuristic)" if args.dry_run else f"{model} @ {base_url}"

    print(f"[Deadeye Runner] Starting headless REPL | mode: {mode_label} | window: {args.window} turns")
    t0 = time.time()
    client = HeadlessReplClient(repo_root=repo_root, include_board=args.board)

    history: Deque[Tuple[str, str]] = deque(maxlen=max(0, args.window))
    turn_log: List[Dict[str, Any]] = []
    prompt_tokens_total = 0
    completion_tokens_total = 0
    llm_calls = 0
    fallback_count = 0
    targeted_this_turn = False

    try:
        state_pkt = client.send("new")
        last_events: List[str] = state_pkt.get("events") or []

        for step in range(1, args.max_steps + 1):
            phase = state_pkt.get("phase", "combat")
            telemetry = state_pkt.get("telemetry") or {}
            outcome = telemetry.get("outcome", "in_progress")
            if phase in ("victory", "defeat") or outcome in ("victory", "defeat"):
                break

            obs = str(state_pkt.get("observation", "")).strip()
            user_turn_msg = f"{build_running_summary(state_pkt, last_events)}\n\n{obs}"

            step_p_tok = 0
            step_c_tok = 0
            used_fallback = False

            if args.dry_run:
                decision = heuristic_decision(state_pkt)
                assistant_reply = json.dumps(decision, separators=(",", ":"))
            else:
                messages: List[Dict[str, str]] = [{"role": "system", "content": SYSTEM_PROMPT}]
                for prev_user, prev_asst in history:
                    messages.append({"role": "user", "content": prev_user})
                    messages.append({"role": "assistant", "content": prev_asst})
                messages.append({"role": "user", "content": user_turn_msg})

                raw_reply, step_p_tok, step_c_tok = call_chat_completions(
                    base_url=base_url,
                    api_key=api_key,
                    model=model,
                    messages=messages,
                    max_tokens=args.max_tokens,
                )
                prompt_tokens_total += step_p_tok
                completion_tokens_total += step_c_tok
                llm_calls += 1

                decision, used_fallback = parse_model_action(
                    raw_reply,
                    state_pkt,
                    allow_target=not targeted_this_turn,
                )
                if used_fallback:
                    fallback_count += 1
                assistant_reply = json.dumps(decision, separators=(",", ":"))

            cmd = decision_to_cli_cmd(decision)
            next_pkt = client.send(cmd)

            # If swap/move failed validation on engine side, fall back once to move 0 so run progresses.
            if not next_pkt.get("ok", True) and phase == "combat":
                fallback_decision = heuristic_decision(state_pkt)
                cmd = decision_to_cli_cmd(fallback_decision)
                next_pkt = client.send(cmd)
                decision = fallback_decision
                used_fallback = True
                fallback_count += 1

            targeted_this_turn = decision["act"] == "target"
            history.append((obs, assistant_reply))
            last_events = next_pkt.get("events") or []

            enc = state_pkt.get("encounter", 1)
            turn_num = state_pkt.get("turnNumber", step)
            turn_log.append(
                {
                    "step": step,
                    "encounter": enc,
                    "turnNumber": turn_num,
                    "phase": phase,
                    "command": cmd,
                    "note": decision.get("note", ""),
                    "fallback": used_fallback,
                    "promptTokens": step_p_tok,
                    "completionTokens": step_c_tok,
                    "events": last_events,
                }
            )

            if not args.quiet:
                tok_str = "" if args.dry_run else f" | tok {step_p_tok}+{step_c_tok}"
                fb_str = " [fallback]" if used_fallback else ""
                ev_preview = (" -> " + "; ".join(last_events[:2])) if last_events else ""
                print(
                    f"  [#{step:02d} Lv{enc:02d} {phase}] {cmd:<10} ({decision.get('note', '')}){fb_str}{tok_str}{ev_preview}"
                )

            state_pkt = next_pkt

        final_telemetry = state_pkt.get("telemetry") or {}
        review_text: Optional[str] = None

        if args.review and not args.dry_run:
            notes_sample = [
                f"Lv{t['encounter']} {t['command']}: {t['note']}"
                for t in turn_log[-15:]
            ]
            review_messages = [
                {"role": "system", "content": REVIEW_PROMPT},
                {
                    "role": "user",
                    "content": (
                        f"Telemetry:\n{json.dumps(final_telemetry, indent=2)}\n\n"
                        f"Recent Turn Notes:\n" + "\n".join(notes_sample)
                    ),
                },
            ]
            review_text, r_ptok, r_ctok = call_chat_completions(
                base_url=base_url,
                api_key=api_key,
                model=model,
                messages=review_messages,
                max_tokens=450,
                temperature=0.3,
            )
            prompt_tokens_total += r_ptok
            completion_tokens_total += r_ctok
            llm_calls += 1

    finally:
        client.close()

    elapsed = time.time() - t0
    avg_prompt = (prompt_tokens_total / llm_calls) if llm_calls > 0 else 0.0
    powers_fmt = ", ".join(
        f"{p.get('name')} (T{p.get('tier')})"
        for p in (final_telemetry.get("equippedPowers") or [])
    )

    print("\n=== Deadeye Duel Playtest Summary ===")
    print(f"Outcome          : {final_telemetry.get('outcome', state_pkt.get('phase', 'unknown')).upper()}")
    print(
        f"Progress         : Level {final_telemetry.get('levelReached', state_pkt.get('encounter', 1))}/15 "
        f"(Stage {final_telemetry.get('stageReached', 1)})"
    )
    print(
        f"Combat Stats     : {final_telemetry.get('totalPlayerSwaps', 0)} swaps | "
        f"{final_telemetry.get('extraTurnsEarned', 0)} extra turns | "
        f"dmg dealt {final_telemetry.get('totalDamageDealt', 0)} / taken {final_telemetry.get('totalDamageTaken', 0)}"
    )
    print(f"Equipped Powers  : {powers_fmt or 'SNAP SHOT (T1)'}")
    print(f"Bounties Picked  : {', '.join(final_telemetry.get('bountiesPicked') or []) or 'none'}")
    print(f"Decisions / Time : {len(turn_log)} steps in {elapsed:.2f}s (fallbacks: {fallback_count})")
    if not args.dry_run:
        print(
            f"Token Usage      : {prompt_tokens_total:,} prompt + {completion_tokens_total:,} completion = "
            f"{prompt_tokens_total + completion_tokens_total:,} total ({avg_prompt:.0f} avg prompt tok/call)"
        )
    if review_text:
        print("\n=== LLM Balance Review ===")
        print(review_text)

    if args.out:
        report = {
            "model": "dry-run-heuristic" if args.dry_run else model,
            "baseUrl": None if args.dry_run else base_url,
            "windowTurns": args.window,
            "includeBoard": args.board,
            "elapsedSeconds": round(elapsed, 3),
            "steps": len(turn_log),
            "llmCalls": llm_calls,
            "fallbacks": fallback_count,
            "usage": {
                "promptTokens": prompt_tokens_total,
                "completionTokens": completion_tokens_total,
                "totalTokens": prompt_tokens_total + completion_tokens_total,
                "avgPromptTokensPerCall": round(avg_prompt, 1),
            },
            "telemetry": final_telemetry,
            "balanceReview": review_text,
            "turns": turn_log,
        }
        out_path = os.path.abspath(args.out)
        os.makedirs(os.path.dirname(out_path) or ".", exist_ok=True)
        with open(out_path, "w", encoding="utf-8") as f:
            json.dump(report, f, indent=2)
        print(f"\nSaved JSON report -> {out_path}")

    return 0


if __name__ == "__main__":
    sys.exit(main())
