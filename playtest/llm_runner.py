#!/usr/bin/env python3
"""
Zero-dependency Python 3 stateless LLM playtest runner for Deadeye Duel.

Features:
- Stateless single-turn decisions (`[system, state] -> compact json action`), zero chat history accumulation.
- DeepSeek V4.1 `deepseek-flash` non-thinking optimization (`"thinking": {"type": "disabled"}`,
  `"temperature": 0.2`, `"max_tokens": 40`, `"response_format": {"type": "json_object"}`),
  with automatic HTTP 400/422 field fallback for third-party OpenAI-compatible endpoints.
- Parallel N-game execution (`ThreadPoolExecutor`, default 15 games across 5 workers), each driving an
  isolated `tsx playtest/cli.ts repl --json --board --max-level <N>` subprocess with background stderr draining
  and per-game fault isolation.
- Multi-persona agent splits (`--agents dps,tank,balanced`): games are divided equally round-robin across
  GUNSLINGER (DPS), BULWARK (Tank), and DEPUTY (Balanced) personas, each with its own playstyle system-prompt
  suffix and persona-weighted heuristic fallback. 15 games -> 5 games per persona.
- Complete per-game Markdown traces (`game-01-dps.md` .. `game-15-balanced.md` + `README.md` + `report.json`).
"""

from __future__ import annotations

import argparse
from collections import deque
from concurrent.futures import ThreadPoolExecutor, as_completed
from datetime import datetime, timezone
import http.client
import json
import os
import random
import re
import statistics
import subprocess
import sys
import threading
import time
import urllib.error
import urllib.request
from typing import Any, Deque, Dict, List, Optional, Set, Tuple

# Shared rules/mechanics prefix. Persona playstyle directives are appended AFTER this block so the common
# prefix stays byte-identical across personas and continues to hit provider-side prefix KV-caching.
BASE_SYSTEM_PROMPT = (
    "You are an expert tactical player for Deadeye Duel, a Wild West Match-3 roguelike RPG on an 8x7 shared board "
    "(rows r0..r6 top-to-bottom, cols c0..c7 left-to-right). Reply ONLY with a single compact json object.\n"
    "Tile Legend: X=skull(ATK) D=dynamite G=gold S=star T=tonic C=cactus.\n"
    "Core Mechanics:\n"
    "- Matching 3+ X deals Hero ATK damage to the focused *target outlaw (4-match=1.45x, 5+=1.9x).\n"
    "- Matching 4+ tiles or L/T shapes grants +1 EXTRA TURN (+TURN); otherwise outlaws take a turn on the shared board.\n"
    "- Matching colored tiles charges Hero Powers of that color; Powers auto-fire when full. Outlaws also charge powers by matching.\n"
    "- Legal moves are listed in board scan order (index 0 is NOT pre-ranked); inspect all listed moves and board rows.\n"
    "Tactics: prioritize +TURN chains, FIRE/charging high-impact Powers, lethal X kills, denying charged outlaw colors, "
    "and focusing low-HP or high-threat outlaws before attacking.\n"
    "JSON Schema by Phase:\n"
    '- combat: {"m":<moveIdx>} or {"t":<enemyIdx>,"m":<moveIdx>} (switch *target to living outlaw t BEFORE move m) '
    'or {"s":[r1,c1,r2,c2]}\n'
    '- bounty_draft: {"p":0..2} (stat/heal/cost upgrade)\n'
    '- power_draft: {"p":0..2} when <3/3 slots (+20%HP); when 3/3 FULL use {"p":0..2,"r":0..2} to replace slot r (+20%HP) '
    'or {"p":-1} to skip (+35%HP,+3ATK)'
)

# Playtest agent personas. Games are split across these round-robin via --agents (default: all three, so a
# 15-game suite runs 5 games per persona). Each persona carries:
#   - directive: playstyle system-prompt suffix (appended after the shared prefix for KV-cache reuse)
#   - heur: scoring weights for the local heuristic policy (--dry-run and invalid-reply fallback)
AGENT_PERSONAS: Dict[str, Dict[str, Any]] = {
    "dps": {
        "id": "dps",
        "label": "GUNSLINGER",
        "role": "DPS",
        "directive": (
            "\nPlaystyle Directive - GUNSLINGER (DPS): Maximize damage output above all else. "
            "Prioritize skull (X) matches and 4/5-match damage multipliers, fire damage Powers the turn they charge, "
            "and focus-fire one outlaw at a time for fast kills. Accept incoming damage to end fights quickly. "
            "Bounty drafts: prefer ATK/damage bounties (iron_sights, hollow_points). "
            "Power drafts: prefer direct-damage and board-clear powers "
            "(quickdraw, desperado, spur_jab, buckshot, sawed_off, gatling_volley, high_noon) over defensive ones."
        ),
        "heur": {
            "damage": 2.0,
            "offense_power": 1.7,
            "defense": 0.45,
            "extra_turn": 0.9,
            "denial": 0.75,
            "power_dmg": 1.7,
            "power_def": 0.45,
            "bounty_affinity": {
                "iron_sights": 1.5,
                "hollow_points": 1.5,
                "quick_holster": 1.1,
                "bandolier_charge": 0.8,
                "saloon_tonic": 0.55,
            },
        },
    },
    "tank": {
        "id": "tank",
        "label": "BULWARK",
        "role": "Tank",
        "directive": (
            "\nPlaystyle Directive - BULWARK (Tank): Maximize survivability and damage mitigation above all else. "
            "Prioritize +TURN chains (they deny outlaw turns entirely), keep defensive Powers "
            "(dust_cloak, cover, ironclad_grit) charging and firing for heal/shield uptime, deny colors that charge "
            "outlaw abilities, and take skull matches only when safe or lethal. "
            "Bounty drafts: prefer HP/sustain bounties (saloon_tonic, bandolier_charge, quick_holster). "
            "Power drafts: prefer defensive/sustain powers; when 3/3 full, replace only for a clear defensive "
            "upgrade, otherwise skip for the +35%HP,+3ATK bonus."
        ),
        "heur": {
            "damage": 0.7,
            "offense_power": 0.55,
            "defense": 2.3,
            "extra_turn": 1.5,
            "denial": 1.5,
            "power_dmg": 0.6,
            "power_def": 1.8,
            "bounty_affinity": {
                "saloon_tonic": 1.6,
                "bandolier_charge": 1.35,
                "quick_holster": 1.2,
                "iron_sights": 0.8,
                "hollow_points": 0.7,
            },
        },
    },
    "balanced": {
        "id": "balanced",
        "label": "DEPUTY",
        "role": "Balanced",
        "directive": (
            "\nPlaystyle Directive - DEPUTY (Balanced): Balance offense and defense based on current HP. "
            "While HP is high, lean aggressive with skull matches and damage Powers; when HP drops below half, "
            "pivot to +TURN chains, defensive Powers, and sustain until stabilized. "
            "Bounty drafts: mix ATK (iron_sights) and sustain (saloon_tonic, bandolier_charge) based on HP ratio. "
            "Power drafts: keep a mix of at least one defensive and one damage power where possible."
        ),
        "heur": {},
    },
}

DEFAULT_AGENT_ORDER: List[str] = ["dps", "tank", "balanced"]

for _persona in AGENT_PERSONAS.values():
    _persona["system_prompt"] = BASE_SYSTEM_PROMPT + _persona["directive"]

JSON_OBJ_RE = re.compile(r"\{[^{}]*\}", re.DOTALL)
BARE_INT_RE = re.compile(r"^[+-]?\d+$")

_PRINT_LOCK = threading.Lock()
_UNSUPPORTED_LOCK = threading.Lock()
_UNSUPPORTED_PAYLOAD_FIELDS: Set[str] = set()


def log_line(msg: str, quiet: bool = False) -> None:
    if quiet:
        return
    with _PRINT_LOCK:
        print(msg, flush=True)


class HeadlessReplClient:
    """Persistent line-delimited JSONL client over `tsx playtest/cli.ts repl --json`."""

    def __init__(self, repo_root: str, include_board: bool = True, max_level: int = 15) -> None:
        local_tsx = os.path.join(repo_root, "node_modules", ".bin", "tsx")
        if os.path.isfile(local_tsx) and os.access(local_tsx, os.X_OK):
            cmd = [local_tsx, "playtest/cli.ts", "repl", "--json"]
        else:
            cmd = ["npx", "tsx", "playtest/cli.ts", "repl", "--json"]
        if include_board:
            cmd.append("--board")
        cmd.extend(["--max-level", str(max_level)])

        self._stderr_tail: Deque[str] = deque(maxlen=20)
        self._stderr_lock = threading.Lock()
        self.proc = subprocess.Popen(
            cmd,
            cwd=repo_root,
            stdin=subprocess.PIPE,
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
            text=True,
            bufsize=1,
        )
        self._stderr_thread = threading.Thread(
            target=self._drain_stderr,
            name="deadeye-repl-stderr",
            daemon=True,
        )
        self._stderr_thread.start()

    def _drain_stderr(self) -> None:
        stream = self.proc.stderr
        if stream is None:
            return
        try:
            for err_line in stream:
                cleaned = err_line.rstrip("\r\n")
                if cleaned:
                    with self._stderr_lock:
                        self._stderr_tail.append(cleaned)
        except (OSError, ValueError):
            pass

    def get_recent_stderr(self) -> str:
        with self._stderr_lock:
            return "\n".join(self._stderr_tail).strip()

    def _read_json_line(self) -> Dict[str, Any]:
        assert self.proc.stdout is not None
        while True:
            line = self.proc.stdout.readline()
            if line == "":
                self._stderr_thread.join(timeout=0.2)
                stderr_out = self.get_recent_stderr()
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
        return self._read_json_line()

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
                try:
                    self.proc.wait(timeout=1.0)
                except subprocess.TimeoutExpired:
                    self.proc.kill()
        for stream in (self.proc.stdin, self.proc.stdout, self.proc.stderr):
            if stream is not None:
                try:
                    stream.close()
                except OSError:
                    pass


def load_dotenv(repo_root: str) -> None:
    """Stdlib-only `.env` loader: sets repo-root `.env` KEY=VALUE pairs as env defaults
    (real environment variables always take precedence). Lets local runs keep
    `DEEPSEEK_API_KEY` in a gitignored `.env` file instead of exporting it manually."""
    env_path = os.path.join(repo_root, ".env")
    if not os.path.isfile(env_path):
        return
    try:
        with open(env_path, "r", encoding="utf-8") as f:
            for line in f:
                stripped = line.strip()
                if not stripped or stripped.startswith("#") or "=" not in stripped:
                    continue
                key, _, value = stripped.partition("=")
                key = key.strip()
                value = value.strip().strip('"').strip("'")
                if key and re.match(r"^[A-Za-z_][A-Za-z0-9_]*$", key) and key not in os.environ:
                    os.environ[key] = value
    except OSError:
        pass


def resolve_endpoint(args: argparse.Namespace) -> Tuple[str, str, str]:
    """
    Return (base_url, api_key, model) with priority:
    1. DEEPSEEK_API_KEY -> https://api.deepseek.com/v1, deepseek-flash
    2. OPENROUTER_API_KEY -> https://openrouter.ai/api/v1, deepseek/deepseek-chat
    3. OPENAI_API_KEY -> https://api.openai.com/v1, gpt-4o-mini
    """
    deepseek_key = os.environ.get("DEEPSEEK_API_KEY", "").strip()
    openrouter_key = os.environ.get("OPENROUTER_API_KEY", "").strip()
    openai_key = os.environ.get("OPENAI_API_KEY", "").strip()

    explicit_base = (args.base_url or "").strip().rstrip("/")
    explicit_base_lower = explicit_base.lower()

    if args.api_key:
        api_key = args.api_key.strip()
        provider = "custom"
    elif "deepseek.com" in explicit_base_lower and deepseek_key:
        api_key = deepseek_key
        provider = "deepseek"
    elif "openrouter.ai" in explicit_base_lower and openrouter_key:
        api_key = openrouter_key
        provider = "openrouter"
    elif "openai.com" in explicit_base_lower and openai_key:
        api_key = openai_key
        provider = "openai"
    elif deepseek_key:
        api_key = deepseek_key
        provider = "deepseek"
    elif openrouter_key:
        api_key = openrouter_key
        provider = "openrouter"
    elif openai_key:
        api_key = openai_key
        provider = "openai"
    else:
        api_key = ""
        provider = "deepseek"

    if explicit_base:
        base_url = explicit_base
    elif provider == "deepseek" or (args.model and args.model.lower().startswith("deepseek-")):
        base_url = "https://api.deepseek.com/v1"
    elif provider == "openrouter":
        base_url = "https://openrouter.ai/api/v1"
    else:
        base_url = "https://api.openai.com/v1"

    base_lower = base_url.lower()
    if args.model:
        model = args.model.strip()
    elif "deepseek.com" in base_lower:
        model = "deepseek-flash"
    elif "openrouter.ai" in base_lower:
        model = "deepseek/deepseek-chat"
    else:
        model = "gpt-4o-mini"

    is_local = "localhost" in base_lower or "127.0.0.1" in base_lower
    if not args.dry_run and not api_key and not is_local:
        raise SystemExit(
            "Missing API key. Set DEEPSEEK_API_KEY, OPENROUTER_API_KEY, or OPENAI_API_KEY, "
            "pass --api-key, point --base-url to localhost, or run with --dry-run."
        )

    return base_url, (api_key or "local"), model


def is_deepseek_request(base_url: str, model: str) -> bool:
    return model.lower().startswith("deepseek") or "deepseek.com" in base_url.lower()


def call_chat_completions(
    base_url: str,
    api_key: str,
    model: str,
    messages: List[Dict[str, str]],
    max_tokens: int = 40,
    timeout_sec: float = 35.0,
) -> Tuple[str, int, int, int]:
    """
    Stateless OpenAI-compatible /chat/completions call.
    Returns (content, prompt_tokens, cached_tokens, completion_tokens).
    """
    url = f"{base_url}/chat/completions"
    deepseek_mode = is_deepseek_request(base_url, model)

    headers = {
        "Content-Type": "application/json",
        "Authorization": f"Bearer {api_key}",
        "User-Agent": "DeadeyeDuel-PlaytestRunner/2.0",
    }
    if "openrouter.ai" in base_url.lower():
        headers["HTTP-Referer"] = "https://github.com/reynish/red-rock-showdown"
        headers["X-Title"] = "Deadeye Duel Playtest Harness"

    local_disabled: Set[str] = set()
    last_err: Optional[Exception] = None
    attempt = 0

    while attempt < 4:
        with _UNSUPPORTED_LOCK:
            disabled = set(_UNSUPPORTED_PAYLOAD_FIELDS) | local_disabled

        # If thinking-disable was rejected and stripped, bump max_tokens >= 512 so reasoning tokens cannot starve content
        effective_max_tokens = (
            max(max_tokens, 512) if (deepseek_mode and "thinking" in disabled) else max_tokens
        )

        payload: Dict[str, Any] = {
            "model": model,
            "messages": messages,
            "max_tokens": effective_max_tokens,
        }
        if deepseek_mode and "thinking" not in disabled:
            payload["thinking"] = {"type": "disabled"}
        if "temperature" not in disabled:
            payload["temperature"] = 0.2
        if "response_format" not in disabled:
            payload["response_format"] = {"type": "json_object"}

        data = json.dumps(payload).encode("utf-8")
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
            raw_cached = usage.get("prompt_cache_hit_tokens")
            if raw_cached is None:
                details = usage.get("prompt_tokens_details") or {}
                if isinstance(details, dict):
                    raw_cached = details.get("cached_tokens")
            cached_tok = int(raw_cached or 0)

            return str(content).strip(), p_tok, cached_tok, c_tok

        except urllib.error.HTTPError as exc:
            last_err = exc
            err_body = ""
            try:
                err_body = exc.read().decode("utf-8", errors="replace")[:500]
            except Exception:
                pass

            if exc.code in (401, 402, 403, 404):
                raise RuntimeError(f"HTTP {exc.code} from {url}: {err_body}") from exc

            if exc.code in (400, 422):
                lowered = err_body.lower()
                stripped_field: Optional[str] = None
                if "thinking" in payload and "thinking" in lowered:
                    stripped_field = "thinking"
                elif "response_format" in payload and (
                    "response_format" in lowered or "json_object" in lowered
                ):
                    stripped_field = "response_format"
                elif "temperature" in payload and "temperature" in lowered:
                    stripped_field = "temperature"

                if stripped_field is not None:
                    local_disabled.add(stripped_field)
                    with _UNSUPPORTED_LOCK:
                        _UNSUPPORTED_PAYLOAD_FIELDS.add(stripped_field)
                    continue

                raise RuntimeError(f"HTTP {exc.code} from {url}: {err_body}") from exc

            # Transient 429 / 5xx backoff
            attempt += 1
            time.sleep(0.8 * (2 ** (attempt - 1)) + random.uniform(0.0, 0.35))

        except (urllib.error.URLError, TimeoutError, http.client.HTTPException, OSError) as exc:
            last_err = exc
            attempt += 1
            time.sleep(0.8 * (2 ** (attempt - 1)) + random.uniform(0.0, 0.35))

    raise RuntimeError(f"Chat completion failed after {attempt} attempts: {last_err}")


def heuristic_decision(state_pkt: Dict[str, Any], persona: Optional[Dict[str, Any]] = None) -> Dict[str, Any]:
    """Fast local tactical decision (compact schema) used in --dry-run and invalid-output fallback.

    Persona scoring weights (``persona['heur']``) skew the policy so --dry-run exercises the same
    GUNSLINGER/BULWARK/DEPUTY playstyle split as the LLM prompts.
    """
    phase = state_pkt.get("phase", "combat")
    snap = state_pkt.get("snapshot") or {}
    hero = snap.get("hero") or {}
    powers = hero.get("powers") or []

    heur = (persona or {}).get("heur") or {}
    dmg_w = float(heur.get("damage", 1.0))
    off_w = float(heur.get("offense_power", 1.0))
    def_w = float(heur.get("defense", 1.0))
    turn_w = float(heur.get("extra_turn", 1.0))
    deny_w = float(heur.get("denial", 1.0))
    pow_dmg_w = float(heur.get("power_dmg", 1.0))
    pow_def_w = float(heur.get("power_def", 1.0))
    bounty_aff = heur.get("bounty_affinity") or {}

    if phase == "power_draft":
        options = state_pkt.get("draftOptions") or []
        if len(powers) >= 3:
            # Find lowest-tier equipped power slot
            lowest_slot = 0
            lowest_tier = int(powers[0].get("tier", 1))
            for idx, p in enumerate(powers):
                t = int(p.get("tier", 1))
                if t < lowest_tier:
                    lowest_tier = t
                    lowest_slot = idx

            higher = [o for o in options if int(o.get("tier") or 1) > lowest_tier]
            if not higher:
                return {"p": -1}

            best = max(
                higher,
                key=lambda o: (
                    int(o.get("tier") or 1) * 10
                    + (4.0 * pow_dmg_w if str(o.get("id", "")) in ("quickdraw", "desperado", "high_noon", "gatling_volley") else 0.0)
                    + (4.0 * pow_def_w if str(o.get("id", "")) == "ironclad_grit" else 0.0)
                ),
            )
            return {"p": int(best.get("index", 0)), "r": lowest_slot}

        best_idx = 0
        best_score = -1.0
        owned_colors = {str(p.get("color", "")) for p in powers}
        has_heal = any(str(p.get("id", "")) in ("dust_cloak", "cover", "ironclad_grit") for p in powers)
        for opt in options:
            idx = int(opt.get("index", 0))
            tier = int(opt.get("tier") or 1)
            oid = str(opt.get("id", ""))
            color = str(opt.get("color", ""))
            score = 1.0
            if color and color not in owned_colors:
                score += 2.5
            if oid in ("dust_cloak", "cover", "ironclad_grit") and not has_heal:
                score += 2.4 * pow_def_w
            elif oid in ("quickdraw", "spur_jab", "desperado", "buckshot", "sawed_off", "gatling_volley"):
                score += 1.8 * pow_dmg_w
            if tier == 2:
                score += 1.4
            elif tier == 1:
                score += 1.2
            else:
                score += 1.0
            if score > best_score:
                best_score = score
                best_idx = idx
        return {"p": best_idx}

    if phase == "bounty_draft":
        options = state_pkt.get("draftOptions") or []
        hp_ratio = float(hero.get("hp", 180)) / max(1.0, float(hero.get("maxHp", 180)))
        best_idx = 0
        best_score = -1.0
        for opt in options:
            idx = int(opt.get("index", 0))
            oid = str(opt.get("id", ""))
            score = 1.0
            if oid == "saloon_tonic":
                score = 4.0 if hp_ratio < 0.55 else 2.2
            elif oid == "iron_sights":
                score = 3.4
            elif oid == "bandolier_charge":
                score = 3.1
            elif oid == "quick_holster":
                score = 3.3 if len(powers) >= 2 else 2.0
            elif oid == "hollow_points":
                score = 2.8 if len(powers) >= 2 else 1.8
            score *= float(bounty_aff.get(oid, 1.0))
            if score > best_score:
                best_score = score
                best_idx = idx
        return {"p": best_idx}

    # Combat phase (legalMoves are in board scan order, so score moves tactically)
    moves = state_pkt.get("legalMoves") or []
    best_skull_dmg = max((int(mv.get("estimatedSkullDamage", 0)) for mv in moves), default=0)

    enemies = snap.get("enemies") or []
    living = [e for e in enemies if int(e.get("hp", 0)) > 0]
    current_target = snap.get("targetEnemyIndex")
    desired_target_idx: Optional[int] = current_target if isinstance(current_target, int) else None
    target_enemy: Optional[Dict[str, Any]] = None

    if len(living) > 1:
        best_enemy = min(
            living,
            key=lambda e: (
                0 if best_skull_dmg >= int(e.get("hp", 999)) else 1,
                int(e.get("hp", 999)) - len(e.get("abilities") or []) * 18,
            ),
        )
        desired_target_idx = int(best_enemy.get("index", 0))
        target_enemy = best_enemy
    elif len(living) == 1:
        target_enemy = living[0]

    move_idx = 0
    if moves:
        hp_ratio = float(hero.get("hp", 180)) / max(1.0, float(hero.get("maxHp", 180)))
        hero_shield = int(hero.get("shield", 0))
        target_hp = int(target_enemy.get("hp", 999)) if target_enemy else 999
        best_mv_score = -1e9
        for mv in moves:
            counts = mv.get("countsByType") or {}
            est_dmg = int(mv.get("estimatedSkullDamage", 0))
            skulls = int(counts.get("skull", 0))
            sc = 0.0
            if len(living) == 1 and target_enemy and est_dmg >= target_hp:
                sc += 2500.0
            if mv.get("hasExtraTurn"):
                sc += 1100.0 * turn_w
            if target_enemy and est_dmg >= target_hp:
                sc += 360.0
            for p in powers:
                color = str(p.get("color", ""))
                gain = int(counts.get(color, 0))
                if gain <= 0:
                    continue
                cur = int(p.get("current", 0))
                mx = max(1, int(p.get("max", 6)))
                pid = str(p.get("id", ""))
                sc += min(gain, max(1, mx - cur) + 1) * 24.0
                if cur + gain >= mx:
                    if pid in ("spur_jab", "quickdraw", "desperado"):
                        sc += 680.0 * off_w
                    elif pid in ("dust_cloak", "cover", "ironclad_grit"):
                        sc += ((200.0 + (1.0 - hp_ratio) * 220.0) if hp_ratio < 0.7 else (95.0 if hero_shield == 0 else 35.0)) * def_w
                    elif pid in ("sawed_off", "buckshot", "gatling_volley"):
                        sc += 95.0 * max(1, len(living)) * off_w
                    else:
                        sc += 145.0
            sc += (est_dmg * 3.4 + skulls * 8.0) * dmg_w
            for en in living:
                for eab in (en.get("abilities") or []):
                    eg = int(counts.get(str(eab.get("color", "")), 0))
                    if eg > 0:
                        sc += (38.0 if (int(eab.get("current", 0)) + eg >= int(eab.get("max", 6))) else eg * 4.0) * deny_w
            sc += int(mv.get("matchedCount", 3)) * 4.0 + (int(mv.get("r1", 0)) + int(mv.get("r2", 0))) * 0.4
            if sc > best_mv_score:
                best_mv_score = sc
                move_idx = int(mv.get("index", 0))

    if len(living) > 1 and desired_target_idx is not None and current_target != desired_target_idx:
        return {"t": desired_target_idx, "m": move_idx}

    return {"m": move_idx}


def _to_int(val: Any) -> Optional[int]:
    if isinstance(val, bool):
        return None
    if isinstance(val, int):
        return val
    if isinstance(val, float) and val.is_integer():
        return int(val)
    if isinstance(val, str) and BARE_INT_RE.match(val.strip()):
        return int(val.strip())
    return None


def parse_model_action(
    raw_text: str,
    state_pkt: Dict[str, Any],
    persona: Optional[Dict[str, Any]] = None,
) -> Tuple[Dict[str, Any], bool]:
    """
    Parse compact JSON (`{"m":0}`, `{"t":1,"m":0}`, `{"s":[r1,c1,r2,c2]}`, `{"p":1,"r":0}`)
    as well as legacy `{"act":...}` or bare integer fallback.
    Returns (normalized_compact_dict, used_fallback).
    """
    phase = state_pkt.get("phase", "combat")
    options = state_pkt.get("draftOptions") or []
    valid_draft = {int(o.get("index", i)) for i, o in enumerate(options)} or {0, 1, 2}
    if phase == "power_draft":
        valid_draft.add(-1)

    moves = state_pkt.get("legalMoves") or []
    valid_moves = {int(m.get("index", i)) for i, m in enumerate(moves)}

    cleaned = raw_text.strip()
    if cleaned.startswith("```"):
        cleaned = re.sub(r"^```(?:json)?\s*|\s*```$", "", cleaned, flags=re.IGNORECASE).strip()

    # Bare integer fallback
    if BARE_INT_RE.match(cleaned):
        num = int(cleaned)
        if phase in ("bounty_draft", "power_draft") and num in valid_draft:
            return {"p": num}, False
        if phase == "combat" and (not valid_moves or num in valid_moves):
            return {"m": num}, False

    obj: Optional[Dict[str, Any]] = None
    try:
        parsed = json.loads(cleaned)
        if isinstance(parsed, dict):
            obj = parsed
    except json.JSONDecodeError:
        match = JSON_OBJ_RE.search(cleaned)
        if match:
            try:
                parsed = json.loads(match.group(0))
                if isinstance(parsed, dict):
                    obj = parsed
            except json.JSONDecodeError:
                obj = None

    if obj is None:
        return heuristic_decision(state_pkt, persona), True

    if phase in ("bounty_draft", "power_draft"):
        p_val = _to_int(
            obj.get("p", obj.get("pick", obj.get("idx", obj.get("choice"))))
        )
        r_val = _to_int(obj.get("r", obj.get("replace", obj.get("replaceSlot", obj.get("slot")))))
        if p_val is not None and p_val in valid_draft:
            if phase == "power_draft" and p_val >= 0 and r_val is not None and 0 <= r_val < 3:
                return {"p": p_val, "r": r_val}, False
            return {"p": p_val}, False
        return heuristic_decision(state_pkt, persona), True

    # Combat phase
    coords = obj.get("s", obj.get("swap"))
    if (
        isinstance(coords, list)
        and len(coords) == 4
        and all(_to_int(v) is not None for v in coords)
    ):
        int_coords = [int(_to_int(v) or 0) for v in coords]
        return {"s": int_coords}, False

    act = str(obj.get("act", "")).strip().lower()
    t_val = _to_int(obj.get("t", obj.get("target")))
    m_val = _to_int(obj.get("m", obj.get("move")))

    if act == "target" and t_val is None:
        t_val = _to_int(obj.get("idx"))
    elif act == "move" and m_val is None:
        m_val = _to_int(obj.get("idx"))
    elif not act and m_val is None and "idx" in obj:
        m_val = _to_int(obj.get("idx"))

    if m_val is not None and (not valid_moves or m_val in valid_moves):
        if t_val is not None and 0 <= t_val < 6:
            return {"t": t_val, "m": m_val}, False
        return {"m": m_val}, False

    if t_val is not None and 0 <= t_val < 6 and m_val is None:
        # Target-only reply: combine with tactical heuristic move so every turn advances board state cleanly
        heur_move = int(heuristic_decision(state_pkt, persona).get("m", 0))
        if valid_moves and heur_move not in valid_moves:
            heur_move = min(valid_moves)
        return {"t": t_val, "m": heur_move}, False

    return heuristic_decision(state_pkt, persona), True


def decision_to_cli_cmd(decision: Dict[str, Any]) -> str:
    if "p" in decision:
        if "r" in decision and decision["r"] is not None:
            return f"pick {decision['p']} {decision['r']}"
        return f"pick {decision['p']}"
    if "s" in decision:
        r1, c1, r2, c2 = decision["s"]
        return f"swap {r1} {c1} {r2} {c2}"
    if "t" in decision and "m" in decision:
        return f"tmove {decision['t']} {decision['m']}"
    if "t" in decision:
        return f"target {decision['t']}"
    return f"move {decision.get('m', 0)}"


def format_snapshot_fields(snap: Dict[str, Any], phase: str) -> Tuple[str, str, str]:
    """Return (powers_summary, enemies_summary, board_compact) from structured snapshot."""
    hero = snap.get("hero") or {}
    powers = hero.get("powers") or []
    if not powers:
        powers_summary = "none"
    else:
        powers_summary = ", ".join(
            f"[{p.get('slot', i)}]{p.get('name')}(T{p.get('tier')} {p.get('current')}/{p.get('max')})"
            for i, p in enumerate(powers)
        )

    if phase != "combat":
        enemies_summary = "(wave cleared)"
    else:
        enemies = snap.get("enemies") or []
        parts: List[str] = []
        for e in enemies:
            idx = e.get("index", 0)
            hp = int(e.get("hp", 0))
            if hp <= 0:
                continue
            star = "*" if e.get("isTarget") else ""
            ab_list = e.get("abilities") or []
            ab_str = (
                " ("
                + ",".join(f"{a.get('current')}/{a.get('max')}" for a in ab_list)
                + ")"
                if ab_list
                else ""
            )
            parts.append(f"[{idx}]{star}{e.get('name')} {hp}/{e.get('maxHp')}hp{ab_str}")
        enemies_summary = " · ".join(parts) if parts else "(all defeated)"

    board_rows = snap.get("boardRows") or []
    board_compact = (
        " ".join(f"r{idx}:{row}" for idx, row in enumerate(board_rows))
        if (phase == "combat" and board_rows)
        else ""
    )
    return powers_summary, enemies_summary, board_compact


def run_single_game(
    game_id: int,
    total_games: int,
    repo_root: str,
    base_url: str,
    api_key: str,
    model: str,
    max_level: int,
    max_steps: int,
    max_tokens: int,
    include_board: bool,
    dry_run: bool,
    quiet: bool,
    persona: Optional[Dict[str, Any]] = None,
) -> Dict[str, Any]:
    persona = persona or AGENT_PERSONAS["balanced"]
    persona_id = str(persona["id"])
    system_prompt = str(persona["system_prompt"])
    t0 = time.time()
    step_log: List[Dict[str, Any]] = []
    prompt_tokens_total = 0
    cached_tokens_total = 0
    completion_tokens_total = 0
    llm_calls = 0
    fallback_count = 0
    state_pkt: Dict[str, Any] = {}
    error_message: Optional[str] = None
    client: Optional[HeadlessReplClient] = None

    try:
        client = HeadlessReplClient(
            repo_root=repo_root,
            include_board=include_board,
            max_level=max_level,
        )
        state_pkt = client.send("new")

        for step_num in range(1, max_steps + 1):
            phase = str(state_pkt.get("phase", "combat"))
            telemetry = state_pkt.get("telemetry") or {}
            raw_out = str(telemetry.get("outcome", "in_progress"))
            if phase in ("victory", "defeat") or raw_out in ("victory", "defeat"):
                break

            obs = str(state_pkt.get("observation", "")).strip()
            snap = state_pkt.get("snapshot") or {}
            hero = snap.get("hero") or {}
            powers_summary, enemies_summary, board_compact = format_snapshot_fields(snap, phase)

            step_p_tok = 0
            step_cached_tok = 0
            step_c_tok = 0
            used_fallback = False
            fallback_reason = ""
            call_t0 = time.time()

            if dry_run:
                decision = heuristic_decision(state_pkt, persona)
                raw_reply = json.dumps(decision, separators=(",", ":"))
                latency_ms = round((time.time() - call_t0) * 1000.0, 1)
            else:
                # Strictly stateless single-turn prompt: [system (shared prefix + persona directive), current observation]
                messages = [
                    {"role": "system", "content": system_prompt},
                    {"role": "user", "content": obs},
                ]
                raw_reply, step_p_tok, step_cached_tok, step_c_tok = call_chat_completions(
                    base_url=base_url,
                    api_key=api_key,
                    model=model,
                    messages=messages,
                    max_tokens=max_tokens,
                )
                latency_ms = round((time.time() - call_t0) * 1000.0, 1)
                prompt_tokens_total += step_p_tok
                cached_tokens_total += step_cached_tok
                completion_tokens_total += step_c_tok
                llm_calls += 1

                decision, used_fallback = parse_model_action(raw_reply, state_pkt, persona)
                if used_fallback:
                    fallback_count += 1
                    raw_preview = re.sub(r"\s+", " ", raw_reply).strip()[:80]
                    fallback_reason = f"invalid/out-of-range reply; raw={raw_preview or '<empty>'}"

            cmd = decision_to_cli_cmd(decision)
            next_pkt = client.send(cmd)

            # Engine-side validation fallback so an invalid raw coordinate swap never stalls a game
            if not next_pkt.get("ok", True):
                err_detail = str(next_pkt.get("error") or "rejected action").strip()
                raw_preview = re.sub(r"\s+", " ", raw_reply).strip()[:80]
                fallback_decision = heuristic_decision(state_pkt, persona)
                cmd = decision_to_cli_cmd(fallback_decision)
                next_pkt = client.send(cmd)
                decision = fallback_decision
                if not used_fallback:
                    fallback_count += 1
                used_fallback = True
                fallback_reason = f"{err_detail}; raw={raw_preview or '<empty>'}"

            events = next_pkt.get("events") or []
            action_label = str(next_pkt.get("actionSummary", cmd))
            lv = int(snap.get("level", state_pkt.get("encounter", 1)))
            stg = int(snap.get("stage", 1))

            step_log.append(
                {
                    "step_num": step_num,
                    "level": lv,
                    "stage": stg,
                    "turn_in_level": int(state_pkt.get("turnNumber", 1)),
                    "phase": phase,
                    "hero_hp": int(hero.get("hp", 0)),
                    "hero_max_hp": int(hero.get("maxHp", 0)),
                    "hero_shield": int(hero.get("shield", 0)),
                    "hero_atk": int(hero.get("atk", 0)),
                    "hero_mult": float(hero.get("abilityMult", 1.0)),
                    "powers_summary": powers_summary,
                    "enemies_summary": enemies_summary,
                    "board_compact": board_compact,
                    "agent_raw_reply": raw_reply.replace("\n", " ").strip(),
                    "resolved_command": cmd,
                    "action_label": action_label,
                    "used_fallback": used_fallback,
                    "fallback_reason": fallback_reason,
                    "events": events,
                    "prompt_tokens": step_p_tok,
                    "cached_tokens": step_cached_tok,
                    "completion_tokens": step_c_tok,
                    "latency_ms": latency_ms,
                }
            )

            state_pkt = next_pkt

    except Exception as exc:
        error_message = f"{type(exc).__name__}: {exc}"
    finally:
        if client is not None:
            client.close()

    final_telemetry = state_pkt.get("telemetry") or {}
    final_snap = state_pkt.get("snapshot") or {}
    elapsed = round(time.time() - t0, 2)

    raw_outcome = str(final_telemetry.get("outcome", state_pkt.get("phase", "in_progress")))
    phase_end = str(state_pkt.get("phase", "in_progress"))
    lv_reached = int(
        final_telemetry.get(
            "levelReached",
            state_pkt.get("encounter", step_log[-1]["level"] if step_log else 1),
        )
    )
    stg_reached = int(
        final_telemetry.get(
            "stageReached",
            step_log[-1]["stage"] if step_log else ((max(1, lv_reached) - 1) // 5 + 1),
        )
    )
    cap_display = str(max_level) if max_level > 0 else "inf"

    if error_message is not None:
        outcome = "error"
        outcome_badge = f"ERROR @ LV {lv_reached}"
    elif raw_outcome == "victory" or phase_end == "victory":
        outcome = "victory"
        outcome_badge = f"CLEARED LV {lv_reached}"
    elif raw_outcome == "defeat" or phase_end == "defeat":
        outcome = "defeat"
        outcome_badge = f"DEFEAT @ LV {lv_reached}"
    else:
        outcome = "stopped"
        outcome_badge = f"STOPPED @ LV {lv_reached} (CAP {max_steps})"

    cache_pct = (
        round((cached_tokens_total / prompt_tokens_total) * 100.0, 1)
        if prompt_tokens_total > 0
        else 0.0
    )
    tok_msg = (
        "dry-run"
        if dry_run
        else f"{prompt_tokens_total + completion_tokens_total:,} tok ({cache_pct:.0f}% cache)"
    )
    err_suffix = f" | {error_message}" if error_message else ""
    log_line(
        f"  [Game {game_id:02d}/{total_games:02d} · {persona['label']}] {outcome_badge:<24} | "
        f"Lv {lv_reached}/{cap_display} | {final_telemetry.get('totalPlayerSwaps', 0):2d} swaps | "
        f"{len(step_log):3d} steps | {tok_msg} | {elapsed:.2f}s{err_suffix}",
        quiet=quiet,
    )

    result_entry: Dict[str, Any] = {
        "game_id": game_id,
        "persona": {"id": persona_id, "label": persona["label"], "role": persona["role"]},
        "trace_file": f"game-{game_id:02d}-{persona_id}.md",
        "outcome": outcome,
        "outcome_badge": outcome_badge,
        "level_reached": lv_reached,
        "stage_reached": stg_reached,
        "steps": len(step_log),
        "max_steps": max_steps,
        "llm_calls": llm_calls,
        "fallbacks": fallback_count,
        "elapsed_sec": elapsed,
        "usage": {
            "prompt_tokens": prompt_tokens_total,
            "cached_tokens": cached_tokens_total,
            "cache_hit_pct": cache_pct,
            "completion_tokens": completion_tokens_total,
            "total_tokens": prompt_tokens_total + completion_tokens_total,
        },
        "final_hero": final_snap.get("hero") or {},
        "telemetry": final_telemetry,
        "step_log": step_log,
    }
    if error_message is not None:
        result_entry["error"] = error_message
    return result_entry


def md_cell(val: Any) -> str:
    text = str(val).replace("\r", " ").replace("\n", " ").replace("|", "/")
    return re.sub(r"\s+", " ", text).strip()


def write_game_trace_md(
    trace_dir: str,
    game: Dict[str, Any],
    model_label: str,
    max_level: int,
) -> str:
    gid = int(game["game_id"])
    filename = game["trace_file"]
    filepath = os.path.join(trace_dir, filename)

    tel = game["telemetry"]
    usage = game["usage"]
    hero = game["final_hero"]
    persona = game.get("persona") or {}
    persona_label = str(persona.get("label", "DEPUTY"))
    persona_role = str(persona.get("role", "Balanced"))
    cap_str = str(max_level) if max_level > 0 else "inf"

    equipped = tel.get("equippedPowers") or []
    powers_fmt = (
        " · ".join(
            f"`[{idx}] {p.get('name')}` (T{p.get('tier')} {p.get('color')}, {p.get('max')}g)"
            for idx, p in enumerate(equipped)
        )
        or "`[0] SNAP SHOT` (T1 gold, 6g)"
    )
    bounties = tel.get("bountiesPicked") or []
    bounties_fmt = ", ".join(f"`{b}`" for b in bounties) if bounties else "_none_"

    lines: List[str] = []
    lines.append(f"# Game {gid:02d} · {persona_label} ({persona_role}) — {game['outcome_badge']}")
    lines.append("")
    lines.append(f"- **Agent:** `{persona_label}` ({persona_role} persona)")
    lines.append(f"- **Model:** `{model_label}` (stateless single-turn)")
    outcome_detail = ""
    if game["outcome"] == "stopped":
        outcome_detail = f" — step cap `{game.get('max_steps', 400)}` reached while `in_progress` (not a hero defeat)"
    elif game["outcome"] == "error":
        outcome_detail = " — aborted due to runtime/API error (partial trace preserved)"
    lines.append(
        f"- **Outcome:** **{game['outcome_badge']}** (`{game['outcome']}`, Level `{game['level_reached']}/{cap_str}`, Stage `{game['stage_reached']}`){outcome_detail}"
    )
    if game.get("error"):
        lines.append(f"- **Error Diagnostic:** `{md_cell(game['error'])}`")
    lines.append(
        f"- **Final Hero:** LV `{hero.get('lv', 1)}` | HP `{hero.get('hp', 0)}/{hero.get('maxHp', 180)}` | "
        f"SHD `{hero.get('shield', 0)}` | ATK `{hero.get('atk', 18)}` | Mult `{hero.get('abilityMult', 1)}x`"
    )
    lines.append(f"- **Final Powers ({len(equipped)}/3):** {powers_fmt}")
    lines.append(f"- **Bounties Picked ({len(bounties)}):** {bounties_fmt}")
    lines.append(
        f"- **Combat Telemetry:** `{tel.get('totalPlayerSwaps', 0)}` swaps | "
        f"`{tel.get('extraTurnsEarned', 0)}` extra turns | "
        f"`{tel.get('totalDamageDealt', 0)}` dmg dealt | `{tel.get('totalDamageTaken', 0)}` dmg taken"
    )
    lines.append(
        f"- **LLM Usage & Timing:** `{game['steps']}` decisions (`{game['fallbacks']}` fallbacks) | "
        f"Prompt `{usage['prompt_tokens']:,}` tok (Cached `{usage['cached_tokens']:,}` tok, `{usage['cache_hit_pct']:.1f}%`) | "
        f"Completion `{usage['completion_tokens']:,}` tok | Total `{usage['total_tokens']:,}` tok | `{game['elapsed_sec']:.2f}s`"
    )
    lines.append("")
    lines.append("## Turn-by-Turn Decision Trace")
    lines.append("")
    lines.append("| # | Lv | Phase | Hero (Pre) | Outlaws (Pre) | Move / Pick Chosen | Outcome Events |")
    lines.append("|---:|---:|:------|:-----------|:--------------|:-------------------|:---------------|")

    for s in game["step_log"]:
        shd_part = f" +{s['hero_shield']}shd" if s["hero_shield"] > 0 else ""
        hero_cell = f"{s['hero_hp']}/{s['hero_max_hp']}hp{shd_part} {s['hero_atk']}atk"
        if s["powers_summary"] and s["powers_summary"] != "none":
            hero_cell += f" · {s['powers_summary']}"

        if s["used_fallback"]:
            fb_reason = s.get("fallback_reason") or f"raw={s.get('agent_raw_reply', '')}"
            fb_tag = f" [fallback: {fb_reason}]"
        else:
            fb_tag = ""
        chosen_cell = f"`{s['resolved_command']}` — {s['action_label']}{fb_tag}"
        events_cell = "; ".join(s["events"]) if s["events"] else "—"

        lines.append(
            f"| {s['step_num']} | {s['level']} | `{md_cell(s['phase'])}` | "
            f"{md_cell(hero_cell)} | {md_cell(s['enemies_summary'])} | "
            f"{md_cell(chosen_cell)} | {md_cell(events_cell)} |"
        )

    lines.append("")
    lines.append(
        f"<details>\n<summary>Board States & Raw JSON Replies by Turn ({len(game['step_log'])} steps)</summary>\n"
    )
    lines.append("```text")
    for s in game["step_log"]:
        tok_part = (
            f"tok={s['prompt_tokens']}p({s['cached_tokens']}c)+{s['completion_tokens']}o"
            if (s["prompt_tokens"] or s["completion_tokens"])
            else "dry-run"
        )
        lines.append(
            f"#{s['step_num']:03d} Lv{s['level']:02d} T{s['turn_in_level']:02d} [{s['phase']}] "
            f"reply={s['agent_raw_reply']} -> {s['resolved_command']} | {tok_part} {s['latency_ms']:.0f}ms"
        )
        if s["board_compact"]:
            lines.append(f"  {s['board_compact']}")
    lines.append("```")
    lines.append("\n</details>")
    lines.append("")

    with open(filepath, "w", encoding="utf-8") as f:
        f.write("\n".join(lines))

    return filepath


def build_aggregate_and_write_summary(
    games: List[Dict[str, Any]],
    trace_dir: Optional[str],
    model_label: str,
    base_url: Optional[str],
    dry_run: bool,
    max_level: int,
    concurrency: int,
    max_steps: int,
    elapsed_wall_sec: float,
) -> Dict[str, Any]:
    num_games = len(games)
    clears = sum(1 for g in games if g["outcome"] == "victory")
    defeats = sum(1 for g in games if g["outcome"] == "defeat")
    stopped_games = sum(1 for g in games if g["outcome"] == "stopped")
    error_games = sum(1 for g in games if g["outcome"] == "error")
    win_rate = clears / max(1, num_games)

    levels = [int(g["level_reached"]) for g in games]
    avg_level = sum(levels) / max(1, num_games)
    median_level = float(statistics.median(levels)) if levels else 0.0
    best_level = max(levels) if levels else 0

    swaps_list = [int(g["telemetry"].get("totalPlayerSwaps", 0)) for g in games]
    extra_list = [int(g["telemetry"].get("extraTurnsEarned", 0)) for g in games]
    dealt_list = [int(g["telemetry"].get("totalDamageDealt", 0)) for g in games]
    taken_list = [int(g["telemetry"].get("totalDamageTaken", 0)) for g in games]

    total_decisions = sum(int(g["steps"]) for g in games)
    total_llm_calls = sum(int(g["llm_calls"]) for g in games)
    total_fallbacks = sum(int(g["fallbacks"]) for g in games)
    total_prompt = sum(int(g["usage"]["prompt_tokens"]) for g in games)
    total_cached = sum(int(g["usage"]["cached_tokens"]) for g in games)
    total_completion = sum(int(g["usage"]["completion_tokens"]) for g in games)
    total_tokens = total_prompt + total_completion
    cache_hit_pct = (total_cached / total_prompt * 100.0) if total_prompt > 0 else 0.0
    avg_prompt_per_call = (total_prompt / total_llm_calls) if total_llm_calls > 0 else 0.0
    avg_comp_per_call = (total_completion / total_llm_calls) if total_llm_calls > 0 else 0.0

    table_max_lv = max_level if max_level > 0 else max(15, best_level)
    deaths_by_level: Dict[int, int] = {lv: 0 for lv in range(1, table_max_lv + 1)}
    stopped_by_level: Dict[int, int] = {lv: 0 for lv in range(1, table_max_lv + 1)}
    reached_by_level: Dict[int, int] = {lv: 0 for lv in range(1, table_max_lv + 1)}
    cleared_by_level: Dict[int, int] = {lv: 0 for lv in range(1, table_max_lv + 1)}

    power_picks: Dict[str, int] = {}
    power_clears: Dict[str, int] = {}
    bounty_picks: Dict[str, int] = {}
    bounty_clears: Dict[str, int] = {}

    for g in games:
        outcome = g["outcome"]
        won = outcome == "victory"
        fin_lv = int(g["level_reached"])
        if outcome == "defeat" and fin_lv >= 1:
            deaths_by_level[fin_lv] = deaths_by_level.get(fin_lv, 0) + 1
        elif outcome == "stopped" and fin_lv >= 1:
            stopped_by_level[fin_lv] = stopped_by_level.get(fin_lv, 0) + 1
        if fin_lv >= 1:
            for lv in range(1, table_max_lv + 1):
                if fin_lv >= lv:
                    reached_by_level[lv] += 1
                if won or fin_lv > lv:
                    cleared_by_level[lv] += 1

        tel = g["telemetry"]
        drafted = set(tel.get("powersDrafted") or [])
        if not drafted:
            drafted = {
                str(p.get("id"))
                for p in (tel.get("equippedPowers") or [])[1:]
                if p.get("id")
            }
        for pid in drafted:
            power_picks[pid] = power_picks.get(pid, 0) + 1
            if won:
                power_clears[pid] = power_clears.get(pid, 0) + 1

        for bid in (tel.get("bountiesPicked") or []):
            bounty_picks[bid] = bounty_picks.get(bid, 0) + 1
            if won:
                bounty_clears[bid] = bounty_clears.get(bid, 0) + 1

    # Per-agent persona aggregates (order of first appearance = round-robin assignment order)
    agent_order: List[str] = []
    agent_stats: Dict[str, Dict[str, Any]] = {}
    for g in games:
        pid = str((g.get("persona") or {}).get("id", "balanced"))
        if pid not in agent_stats:
            agent_order.append(pid)
            agent_stats[pid] = {
                "label": str((g.get("persona") or {}).get("label", pid.upper())),
                "games": 0,
                "clears": 0,
                "defeats": 0,
                "stopped": 0,
                "errors": 0,
                "levels": [],
                "damageDealt": [],
                "damageTaken": [],
                "totalTokens": 0,
            }
        st = agent_stats[pid]
        st["games"] += 1
        if g["outcome"] == "victory":
            st["clears"] += 1
        elif g["outcome"] == "defeat":
            st["defeats"] += 1
        elif g["outcome"] == "stopped":
            st["stopped"] += 1
        else:
            st["errors"] += 1
        st["levels"].append(int(g["level_reached"]))
        st["damageDealt"].append(int(g["telemetry"].get("totalDamageDealt", 0)))
        st["damageTaken"].append(int(g["telemetry"].get("totalDamageTaken", 0)))
        st["totalTokens"] += int(g["usage"].get("total_tokens", 0))

    cap_label = str(max_level) if max_level > 0 else "Endless"
    generated_at = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")

    report: Dict[str, Any] = {
        "generatedAt": generated_at,
        "config": {
            "model": model_label,
            "baseUrl": None if dry_run else base_url,
            "dryRun": dry_run,
            "games": num_games,
            "agents": agent_order,
            "maxLevel": max_level if max_level > 0 else None,
            "concurrency": concurrency,
            "maxSteps": max_steps,
            "statelessSingleTurn": True,
            "thinkingDisabled": True,
        },
        "aggregate": {
            "games": num_games,
            "clears": clears,
            "defeats": defeats,
            "stopped": stopped_games,
            "errors": error_games,
            "winRate": round(win_rate, 4),
            "avgLevelReached": round(avg_level, 2),
            "medianLevelReached": round(median_level, 2),
            "maxLevelReached": best_level,
            "avgSwapsPerGame": round(sum(swaps_list) / max(1, num_games), 2),
            "avgExtraTurnsPerGame": round(sum(extra_list) / max(1, num_games), 2),
            "avgDamageDealt": round(sum(dealt_list) / max(1, num_games), 1),
            "avgDamageTaken": round(sum(taken_list) / max(1, num_games), 1),
            "totalDecisions": total_decisions,
            "totalLlmCalls": total_llm_calls,
            "totalFallbacks": total_fallbacks,
            "usage": {
                "promptTokens": total_prompt,
                "cachedTokens": total_cached,
                "cacheHitPct": round(cache_hit_pct, 2),
                "completionTokens": total_completion,
                "totalTokens": total_tokens,
                "avgPromptTokensPerDecision": round(avg_prompt_per_call, 1),
                "avgCompletionTokensPerDecision": round(avg_comp_per_call, 1),
            },
            "deathsByLevel": {str(k): v for k, v in deaths_by_level.items()},
            "stoppedByLevel": {str(k): v for k, v in stopped_by_level.items()},
            "survivalRateByLevel": {
                str(lv): round(cleared_by_level[lv] / max(1, num_games), 4)
                for lv in range(1, table_max_lv + 1)
            },
            "powerPickCounts": power_picks,
            "powerClearCounts": power_clears,
            "bountyPickCounts": bounty_picks,
            "byAgent": {
                pid: {
                    "label": st["label"],
                    "games": st["games"],
                    "clears": st["clears"],
                    "defeats": st["defeats"],
                    "stopped": st["stopped"],
                    "errors": st["errors"],
                    "winRate": round(st["clears"] / max(1, st["games"]), 4),
                    "avgLevelReached": round(sum(st["levels"]) / max(1, len(st["levels"])), 2),
                    "maxLevelReached": max(st["levels"]) if st["levels"] else 0,
                    "avgDamageDealt": round(sum(st["damageDealt"]) / max(1, len(st["damageDealt"])), 1),
                    "avgDamageTaken": round(sum(st["damageTaken"]) / max(1, len(st["damageTaken"])), 1),
                    "totalTokens": st["totalTokens"],
                }
                for pid, st in agent_stats.items()
            },
            "elapsedWallSeconds": round(elapsed_wall_sec, 2),
        },
        "games": [
            {
                "gameId": g["game_id"],
                "persona": g.get("persona"),
                "traceFile": g["trace_file"],
                "outcome": g["outcome"],
                "outcomeBadge": g["outcome_badge"],
                "levelReached": g["level_reached"],
                "stageReached": g["stage_reached"],
                "steps": g["steps"],
                "fallbacks": g["fallbacks"],
                "elapsedSeconds": g["elapsed_sec"],
                "usage": g["usage"],
                "telemetry": g["telemetry"],
                **({"error": g["error"]} if "error" in g else {}),
            }
            for g in games
        ],
    }

    if trace_dir:
        os.makedirs(trace_dir, exist_ok=True)
        # Remove any stale game-*.md files from larger prior runs in the same directory
        for existing in os.listdir(trace_dir):
            if re.match(r"^game-\d+(?:-[a-z0-9_+-]+)?\.md$", existing):
                try:
                    os.remove(os.path.join(trace_dir, existing))
                except OSError:
                    pass

        for g in games:
            write_game_trace_md(trace_dir, g, model_label, max_level)

        md: List[str] = []
        md.append(f"# Deadeye Duel — {num_games}-Game Stateless Agent Playtest")
        md.append("")
        md.append(
            f"- **Model:** `{model_label}` | **Prompting:** Stateless Single-Turn (`state -> move`, non-thinking JSON) | "
            f"**Level Cap:** `{cap_label}` | **Concurrency:** `{concurrency}` | **Wall Time:** `{elapsed_wall_sec:.2f}s`"
        )
        md.append(
            f"- **Agents:** "
            + " + ".join(
                f"**{agent_stats[pid]['label']}** (`{pid}`) x{agent_stats[pid]['games']}"
                for pid in agent_order
            )
            + " (games split round-robin across personas)"
        )
        md.append("")
        md.append("## Aggregate Summary Metrics")
        md.append("")
        md.append("| Metric | Value |")
        md.append("|:-------|------:|")
        md.append(
            f"| **Clears / Win Rate (Lv {cap_label} cap)** | **{clears}/{num_games} ({win_rate * 100.0:.1f}%)** |"
        )
        outcome_breakdown = f"{clears} cleared · {defeats} defeated · {stopped_games} stopped (step cap {max_steps})"
        if error_games > 0:
            outcome_breakdown += f" · {error_games} error"
        md.append(f"| **Outcome Breakdown** | {outcome_breakdown} |")
        md.append(
            f"| **Level Reached (Avg / Median / Best)** | **{avg_level:.2f}** / **{median_level:.1f}** / **{best_level}** |"
        )
        md.append(
            f"| **Avg Swaps / Extra Turns per Game** | {report['aggregate']['avgSwapsPerGame']:.1f} swaps / {report['aggregate']['avgExtraTurnsPerGame']:.1f} extra |"
        )
        md.append(
            f"| **Avg Damage Dealt / Taken per Game** | {report['aggregate']['avgDamageDealt']:.0f} dealt / {report['aggregate']['avgDamageTaken']:.0f} taken |"
        )
        md.append(
            f"| **Total Decisions (Fallbacks)** | {total_decisions:,} ({total_fallbacks} fallbacks) |"
        )
        if dry_run:
            md.append("| **Token Usage** | `0` (`--dry-run` local heuristic) |")
        else:
            md.append(
                f"| **Total Tokens (Prompt + Completion)** | **{total_tokens:,}** (`{total_prompt:,}` prompt + `{total_completion:,}` completion) |"
            )
            md.append(
                f"| **Prompt KV-Cache Hit Rate** | **{cache_hit_pct:.1f}%** (`{total_cached:,}` / `{total_prompt:,}` prompt tok) |"
            )
            md.append(
                f"| **Avg Tokens per Decision** | `{avg_prompt_per_call:.1f}` prompt + `{avg_comp_per_call:.1f}` completion |"
            )

        md.append("")
        md.append("## Per-Agent Persona Breakdown")
        md.append("")
        md.append(
            "| Agent Persona | Games | Clears (Win Rate) | Lv Reached (Avg / Best) | Avg Dmg Dealt / Taken | Tokens |"
        )
        md.append(
            "|:--------------|------:|------------------:|------------------------:|----------------------:|-------:|"
        )
        for pid in agent_order:
            st = agent_stats[pid]
            a_games = max(1, st["games"])
            avg_lv = sum(st["levels"]) / a_games
            tok_cell = "dry-run" if dry_run else f"{st['totalTokens']:,}"
            md.append(
                f"| **{st['label']}** (`{pid}`) | {st['games']} | "
                f"**{st['clears']}/{st['games']} ({(st['clears'] / a_games) * 100.0:.1f}%)** | "
                f"{avg_lv:.1f} / {max(st['levels']) if st['levels'] else 0} | "
                f"{sum(st['damageDealt']) / a_games:.0f} / {sum(st['damageTaken']) / a_games:.0f} | {tok_cell} |"
            )

        md.append("")
        md.append(f"## {num_games}-Game Trace Index")
        md.append("")
        md.append(
            "| Game | Agent | Outcome | Lv | Swaps (+Extra) | Dmg Dealt / Taken | Final Powers (3 Slots) | Tokens (Cache%) | Time |"
        )
        md.append(
            "|:-----|:------|:--------|---:|---------------:|------------------:|:-----------------------|----------------:|-----:|"
        )
        for g in games:
            gid = int(g["game_id"])
            tel = g["telemetry"]
            u = g["usage"]
            agent_cell = str((g.get("persona") or {}).get("label", "DEPUTY"))
            powers_short = ", ".join(
                f"{p.get('name')} (T{p.get('tier')})"
                for p in (tel.get("equippedPowers") or [])
            ) or "SNAP SHOT (T1)"
            tok_cell = (
                "dry-run"
                if dry_run
                else f"{u['total_tokens']:,} ({u['cache_hit_pct']:.0f}%)"
            )
            md.append(
                f"| [Game {gid:02d}](./{g['trace_file']}) | {agent_cell} | **{g['outcome_badge']}** | "
                f"{g['level_reached']}/{cap_label} | "
                f"{tel.get('totalPlayerSwaps', 0)} (+{tel.get('extraTurnsEarned', 0)}) | "
                f"{tel.get('totalDamageDealt', 0)} / {tel.get('totalDamageTaken', 0)} | "
                f"{md_cell(powers_short)} | {tok_cell} | {g['elapsed_sec']:.1f}s |"
            )

        md.append("")
        md.append("## Level Survival & Death Distribution")
        md.append("")
        md.append("| Lv | Stage | Reached | Cleared | Survival % | Defeats | Stopped (Cap) |")
        md.append("|---:|------:|--------:|--------:|-----------:|--------:|--------------:|")
        for lv in range(1, table_max_lv + 1):
            stg = (lv - 1) // 5 + 1
            surv_pct = (cleared_by_level[lv] / max(1, num_games)) * 100.0
            md.append(
                f"| {lv} | {stg} | {reached_by_level[lv]} | {cleared_by_level[lv]} | "
                f"{surv_pct:.1f}% | {deaths_by_level.get(lv, 0)} | {stopped_by_level.get(lv, 0)} |"
            )

        md.append("")
        md.append("## Drafted Power & Bounty Frequencies")
        md.append("")
        if power_picks:
            md.append("| Drafted Power ID | Games Picked | Games Cleared | Clear % |")
            md.append("|:-----------------|-------------:|--------------:|--------:|")
            for pid, cnt in sorted(power_picks.items(), key=lambda kv: (-kv[1], kv[0])):
                 p_clr = power_clears.get(pid, 0)
                 md.append(
                     f"| `{pid}` | {cnt} | {p_clr} | {(p_clr / max(1, cnt)) * 100.0:.1f}% |"
                 )
        else:
            md.append("_No powers drafted across these games._")

        md.append("")
        if bounty_picks:
            md.append("| Bounty ID | Total Picks | Picks in Cleared Runs |")
            md.append("|:----------|------------:|----------------------:|")
            for bid, cnt in sorted(bounty_picks.items(), key=lambda kv: (-kv[1], kv[0])):
                md.append(f"| `{bid}` | {cnt} | {bounty_clears.get(bid, 0)} |")

        md.append("")
        readme_path = os.path.join(trace_dir, "README.md")
        with open(readme_path, "w", encoding="utf-8") as f:
            f.write("\n".join(md))

        report_path = os.path.join(trace_dir, "report.json")
        with open(report_path, "w", encoding="utf-8") as f:
            json.dump(report, f, indent=2)

    return report


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Stateless single-turn parallel LLM playtest runner for Deadeye Duel."
    )
    parser.add_argument("--games", type=int, default=15, help="Number of games to playtest (default: 15)")
    parser.add_argument(
        "--agents",
        default=",".join(DEFAULT_AGENT_ORDER),
        help="Comma-separated agent personas to split games across round-robin "
        "(choices: dps,tank,balanced; default: dps,tank,balanced -> 15 games = 5 per persona)",
    )
    parser.add_argument("--max-level", type=int, default=15, help="Max encounter level cap (default: 15, 0=endless)")
    parser.add_argument("--concurrency", type=int, default=5, help="Parallel game workers (default: 5)")
    parser.add_argument("--model", default=None, help="Model ID (defaults to deepseek-flash with DEEPSEEK_API_KEY)")
    parser.add_argument("--base-url", default=None, help="OpenAI-compatible API base URL")
    parser.add_argument("--api-key", default=None, help="API key (defaults to DEEPSEEK_API_KEY / OPENROUTER_API_KEY / OPENAI_API_KEY)")
    parser.add_argument("--max-steps", type=int, default=400, help="Safety cap on decisions per game (default: 400)")
    parser.add_argument("--max-tokens", type=int, default=40, help="Max completion tokens per decision (default: 40)")
    parser.add_argument(
        "--trace-dir",
        default="playtest/traces/latest",
        help="Directory to write game-01.md..game-NN.md, README.md, and report.json (default: playtest/traces/latest; 'none' to disable)",
    )
    parser.add_argument("--out", default=None, help="Optional additional path to write JSON report")
    parser.add_argument("--board", action="store_true", help="Include compact 8x7 board in observations (enabled by default)")
    parser.add_argument("--no-board", action="store_true", help="Omit compact 8x7 board from observations")
    parser.add_argument("--dry-run", action="store_true", help="Run locally with heuristic policy without API calls")
    parser.add_argument("--quiet", action="store_true", help="Suppress per-game progress lines")
    args = parser.parse_args()

    num_games = max(1, args.games)

    agent_ids = [a.strip().lower() for a in str(args.agents).split(",") if a.strip()]
    unknown_agents = [a for a in agent_ids if a not in AGENT_PERSONAS]
    if unknown_agents:
        raise SystemExit(
            f"Unknown agent persona(s): {', '.join(unknown_agents)}. "
            f"Available: {', '.join(AGENT_PERSONAS.keys())}"
        )
    if not agent_ids:
        agent_ids = list(DEFAULT_AGENT_ORDER)

    concurrency = max(1, min(args.concurrency, num_games))
    include_board = not args.no_board

    repo_root = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
    load_dotenv(repo_root)
    base_url, api_key, model = resolve_endpoint(args)
    model_label = "dry-run-heuristic" if args.dry_run else model
    mode_desc = "dry-run (local heuristic)" if args.dry_run else f"{model} @ {base_url}"

    trace_dir_arg = (args.trace_dir or "").strip()
    trace_dir: Optional[str] = (
        None
        if trace_dir_arg.lower() in ("", "none", "null", "false")
        else (
            trace_dir_arg
            if os.path.isabs(trace_dir_arg)
            else os.path.abspath(os.path.join(repo_root, trace_dir_arg))
        )
    )

    cap_str = str(args.max_level) if args.max_level > 0 else "endless"
    agent_counts: Dict[str, int] = {}
    for gid in range(1, num_games + 1):
        pid = agent_ids[(gid - 1) % len(agent_ids)]
        agent_counts[pid] = agent_counts.get(pid, 0) + 1
    agent_split = " + ".join(
        f"{AGENT_PERSONAS[pid]['label']} x{cnt}" for pid, cnt in agent_counts.items()
    )
    print(
        f"[Deadeye Runner] {num_games} game(s) | cap: Lv {cap_str} | workers: {concurrency} | "
        f"mode: {mode_desc} | stateless single-turn | agents: {agent_split}"
    )

    t0 = time.time()
    results: List[Dict[str, Any]] = []

    with ThreadPoolExecutor(max_workers=concurrency) as pool:
        futures = {
            pool.submit(
                run_single_game,
                game_id=gid,
                total_games=num_games,
                repo_root=repo_root,
                base_url=base_url,
                api_key=api_key,
                model=model,
                max_level=args.max_level,
                max_steps=args.max_steps,
                max_tokens=args.max_tokens,
                include_board=include_board,
                dry_run=args.dry_run,
                quiet=args.quiet,
                persona=AGENT_PERSONAS[agent_ids[(gid - 1) % len(agent_ids)]],
            ): gid
            for gid in range(1, num_games + 1)
        }
        for fut in as_completed(futures):
            gid = futures[fut]
            err_persona = AGENT_PERSONAS[agent_ids[(gid - 1) % len(agent_ids)]]
            try:
                results.append(fut.result())
            except Exception as exc:
                err_text = f"{type(exc).__name__}: {exc}"
                log_line(
                    f"  [Game {gid:02d}/{num_games:02d} · {err_persona['label']}] {'ERROR (UNHANDLED)':<24} | {err_text}",
                    quiet=args.quiet,
                )
                results.append(
                    {
                        "game_id": gid,
                        "persona": {
                            "id": err_persona["id"],
                            "label": err_persona["label"],
                            "role": err_persona["role"],
                        },
                        "trace_file": f"game-{gid:02d}-{err_persona['id']}.md",
                        "outcome": "error",
                        "outcome_badge": "ERROR @ LV 0",
                        "level_reached": 0,
                        "stage_reached": 1,
                        "steps": 0,
                        "max_steps": args.max_steps,
                        "llm_calls": 0,
                        "fallbacks": 0,
                        "elapsed_sec": 0.0,
                        "usage": {
                            "prompt_tokens": 0,
                            "cached_tokens": 0,
                            "cache_hit_pct": 0.0,
                            "completion_tokens": 0,
                            "total_tokens": 0,
                        },
                        "final_hero": {},
                        "telemetry": {},
                        "step_log": [],
                        "error": err_text,
                    }
                )

    results.sort(key=lambda r: int(r["game_id"]))
    elapsed_wall = time.time() - t0

    report = build_aggregate_and_write_summary(
        games=results,
        trace_dir=trace_dir,
        model_label=model_label,
        base_url=base_url,
        dry_run=args.dry_run,
        max_level=args.max_level,
        concurrency=concurrency,
        max_steps=args.max_steps,
        elapsed_wall_sec=elapsed_wall,
    )

    if args.out:
        out_path = os.path.abspath(args.out)
        os.makedirs(os.path.dirname(out_path) or ".", exist_ok=True)
        with open(out_path, "w", encoding="utf-8") as f:
            json.dump(report, f, indent=2)

    agg = report["aggregate"]
    usage = agg["usage"]
    err_part = f" | errors: {agg['errors']}" if agg["errors"] > 0 else ""
    print(
        f"\n=== Deadeye {num_games}-Game Summary ({model_label}) ===\n"
        f"Clears / Win Rate : {agg['clears']}/{num_games} ({agg['winRate'] * 100.0:.1f}%) at Lv {cap_str} cap "
        f"(defeats: {agg['defeats']} | stopped: {agg['stopped']}{err_part})\n"
        f"Level Reached     : avg {agg['avgLevelReached']:.2f} | median {agg['medianLevelReached']:.1f} | max {agg['maxLevelReached']}\n"
        f"Decisions / Time  : {agg['totalDecisions']:,} steps (fallbacks: {agg['totalFallbacks']}) in {elapsed_wall:.2f}s"
    )
    for pid, ast in agg.get("byAgent", {}).items():
        print(
            f"  {ast['label']:<10} ({pid:<8}): {ast['clears']}/{ast['games']} clears "
            f"({ast['winRate'] * 100.0:.1f}%) | avg Lv {ast['avgLevelReached']:.2f} | "
            f"avg dmg {ast['avgDamageDealt']:.0f} dealt / {ast['avgDamageTaken']:.0f} taken"
        )
    if not args.dry_run:
        print(
            f"Token Usage       : {usage['promptTokens']:,} prompt ({usage['cachedTokens']:,} cached, "
            f"{usage['cacheHitPct']:.1f}%) + {usage['completionTokens']:,} completion = {usage['totalTokens']:,} total "
            f"({usage['avgPromptTokensPerDecision']:.1f}p + {usage['avgCompletionTokensPerDecision']:.1f}c tok/step)"
        )
    if trace_dir:
        print(f"Traces Written    : {trace_dir} (README.md, report.json, game-01-<agent>.md..game-{num_games:02d}-<agent>.md)")
    if args.out:
        print(f"Extra JSON Report : {os.path.abspath(args.out)}")

    return 0


if __name__ == "__main__":
    sys.exit(main())
