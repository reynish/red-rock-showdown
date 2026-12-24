#!/usr/bin/env python3
"""Ingest numbered campaign .jsonl traces into per-level curve measurements.

Method (effective HP / EHP):
- Per-actor effective HP is hp + shield. Between consecutive in-combat snapshots of the
  same level, negative EHP deltas count as damage dealt (enemy EHP drop) or incoming
  damage (hero EHP drop), so shield absorption counts as damage and heals never
  inflate damage. Positive enemy HP deltas are tracked separately as enemy heals
  (positive enemy shield deltas as enemy shield granted); positive hero HP and
  shield deltas on same-level intervals are tracked as hero heals and hero shield
  granted.
- Shield expiry at duel boundaries is NOT incoming damage: on a hero interval whose
  END snapshot is in a non-combat phase (e.g. bounty_draft / power_draft) or in the
  next level, the pure-shield drop (`max(0, -delta_shield)`) is subtracted from the
  EHP drop with the incoming result floored at zero (so a shield-only drop at unchanged
  HP contributes 0 incoming). Expired shield is recorded separately as per-level
  `shield_expiry_per_fight_med` and `shield_expiry_per_fight_mean`. This is still a net
  proxy: last-action changes after a campaign's final combat-decision snapshot can be
  lost (all final encounters end observations at a combat decision).
- Enemy keys reset on level changes and track snapshot enemy index within the wave.
- Per-level turns come from the final details line's turnsPerLevel map and must be
  positive numbers for every level with observations (missing, zero or non-numeric
  turns for an observed level fail ingest). Each level contributes one observation
  per campaign that has a snapshot at that level, with hero stats read from that
  campaign's first snapshot at the level.
- Outputs per-level medians, sustain means, and kappa against the retired 8-anchor
  curve, using static base stats and wave compositions (never current multipliers).
  The row `kappa` field uses that retired ATK denominator and is not used by the
  balance-chart projection (which uses frozen calibration kappa).

Trace format (normalized adapter output): numbered integer `<n>.jsonl` files. Each line
is a JSON object with either a `snapshot` field (level, hero {hp, maxHp, shield, atk,
abilityMult, bountyHealPct}, enemies [{index, hp, shield}]) or a `details` field. The
last `details` record is terminal telemetry and must carry `outcome` ("victory" or
"defeat"), integer `levelReached`, and a `turnsPerLevel` object. Terminal cap comes from
`details.maxLevel` (falling back to the last snapshot's `maxLevel`, then 100 for absent cap).
An explicit cap must be an integer in 1..100 (0, 101 and non-integers rejected). Per trace,
before aggregation: levelReached <= cap and outcome "victory" requires levelReached == cap
(mirroring playtest/decisions.ts). Non-numbered filenames, duplicate trace numbers,
non-terminal outcomes (e.g. "in_progress", "error") and trace counts differing from
--expected-traces are rejected before writing output. Lower-cap traces (cap < 100) are
rejected on the default full ingest (max_level 100) unless --allow-capped is passed.
Mixed caps within one ingest are rejected even with --allow-capped: all traces must share
one uniform cap; see AGENTS.md scoping.

Output JSON is an object:
- `levels`: array of per-level rows (`level` 1..max_level). Field `n` is SNAPSHOT
  COVERAGE: the number of campaigns with at least one ingested snapshot at that level.
  `n` is kept under its historical name for compatibility and is NOT terminal reach and
  must NOT be used as a death-rate denominator.
- `run`: { campaigns, victories, capClears, cappedTraces, cap, medianLevel, encounters,
  perLevelReach } where `victories` counts only cap-100 victories (cap == 100 and outcome
  "victory"), `capClears` counts lower-cap clears (cap < 100 and outcome "victory"),
  `cappedTraces` counts ALL capped traces with cap < 100 (including defeats), `cap` is the
  uniform batch cap (100 when uncapped), `encounters`
  is the sum of `len(details.turnsPerLevel)` across traces (encounters recorded in
  terminal telemetry) and `perLevelReach` maps level string -> count of campaigns whose
  terminal `details.levelReached` reaches that level (terminal telemetry reach,
  independent of missing snapshots). `medianLevel` remains the median `levelReached`.
- `coverageGaps`: list of { level, snapshotN, reachN, missingTraces } for levels where
  snapshot `n` < reach, naming the trace numbers lacking snapshots at that level.

Default validation requires exactly 40 traces and snapshot observations at every
reached level (every level <= max levelReached has reach > 0 and must have > 0
snapshots; an interior reached level with zero snapshots fails). Levels above
maxReached / with zero terminal reach may have n=0 and emit zero-valued rows so all
1..max_level rows are present (zero-late-reach runs such as all defeats peaking at
level 85 are accepted). For small synthetic fixtures, pass --expected-traces and
--max-level explicitly.
"""
import argparse
from collections import defaultdict
import glob
import json
import os

BASE_STATS = {
    "drifter": (68, 10),
    "rustler": (82, 11),
    "brawler": (112, 13),
    "outlaw": (85, 12),
    "rattler": (92, 11),
    "dynakid": (96, 13),
    "brute": (138, 14),
    "hunter": (114, 14),
    "boss": (265, 18),
}

# Static level -> sprite keys table matching getEncounterWave in src/data/enemies.ts
# at base SHA 61403982d615e77e278a16bc0c29a0e2bc29cde3.
WAVE_SPRITES = {
    1: ["drifter"], 2: ["rustler"], 3: ["drifter", "drifter"], 4: ["rustler", "drifter"],
    5: ["brawler", "rustler"], 6: ["outlaw", "drifter"], 7: ["rattler", "outlaw"], 8: ["dynakid", "outlaw"],
    9: ["dynakid", "rattler"], 10: ["brute", "rattler"], 11: ["hunter", "outlaw"], 12: ["brute", "dynakid"],
    13: ["hunter", "rattler", "outlaw"], 14: ["brute", "hunter", "dynakid"], 15: ["boss", "dynakid", "rattler"], 16: ["hunter", "brute", "rattler"],
    17: ["brute", "dynakid", "dynakid"], 18: ["hunter", "hunter", "outlaw"], 19: ["brute", "brute", "hunter"], 20: ["boss", "brute", "hunter"],
    21: ["brute", "dynakid", "dynakid"], 22: ["hunter", "hunter", "outlaw"], 23: ["brute", "brute", "hunter"], 24: ["hunter", "brute", "rattler"],
    25: ["boss", "hunter", "dynakid"], 26: ["hunter", "hunter", "outlaw"], 27: ["brute", "brute", "hunter"], 28: ["hunter", "brute", "rattler"],
    29: ["brute", "dynakid", "dynakid"], 30: ["boss", "brute", "hunter"], 31: ["brute", "brute", "hunter"], 32: ["hunter", "brute", "rattler"],
    33: ["brute", "dynakid", "dynakid"], 34: ["hunter", "hunter", "outlaw"], 35: ["boss", "hunter", "dynakid"], 36: ["hunter", "brute", "rattler"],
    37: ["brute", "dynakid", "dynakid"], 38: ["hunter", "hunter", "outlaw"], 39: ["brute", "brute", "hunter"], 40: ["boss", "brute", "hunter"],
    41: ["brute", "dynakid", "dynakid"], 42: ["hunter", "hunter", "outlaw"], 43: ["brute", "brute", "hunter"], 44: ["hunter", "brute", "rattler"],
    45: ["boss", "hunter", "dynakid"], 46: ["hunter", "hunter", "outlaw"], 47: ["brute", "brute", "hunter"], 48: ["hunter", "brute", "rattler"],
    49: ["brute", "dynakid", "dynakid"], 50: ["boss", "brute", "hunter"], 51: ["brute", "brute", "hunter"], 52: ["hunter", "brute", "rattler"],
    53: ["brute", "dynakid", "dynakid"], 54: ["hunter", "hunter", "outlaw"], 55: ["boss", "hunter", "dynakid"], 56: ["hunter", "brute", "rattler"],
    57: ["brute", "dynakid", "dynakid"], 58: ["hunter", "hunter", "outlaw"], 59: ["brute", "brute", "hunter"], 60: ["boss", "brute", "hunter"],
    61: ["brute", "dynakid", "dynakid"], 62: ["hunter", "hunter", "outlaw"], 63: ["brute", "brute", "hunter"], 64: ["hunter", "brute", "rattler"],
    65: ["boss", "hunter", "dynakid"], 66: ["hunter", "hunter", "outlaw"], 67: ["brute", "brute", "hunter"], 68: ["hunter", "brute", "rattler"],
    69: ["brute", "dynakid", "dynakid"], 70: ["boss", "brute", "hunter"], 71: ["brute", "brute", "hunter"], 72: ["hunter", "brute", "rattler"],
    73: ["brute", "dynakid", "dynakid"], 74: ["hunter", "hunter", "outlaw"], 75: ["boss", "hunter", "dynakid"], 76: ["hunter", "brute", "rattler"],
    77: ["brute", "dynakid", "dynakid"], 78: ["hunter", "hunter", "outlaw"], 79: ["brute", "brute", "hunter"], 80: ["boss", "brute", "hunter"],
    81: ["brute", "dynakid", "dynakid"], 82: ["hunter", "hunter", "outlaw"], 83: ["brute", "brute", "hunter"], 84: ["hunter", "brute", "rattler"],
    85: ["boss", "hunter", "dynakid"], 86: ["hunter", "hunter", "outlaw"], 87: ["brute", "brute", "hunter"], 88: ["hunter", "brute", "rattler"],
    89: ["brute", "dynakid", "dynakid"], 90: ["boss", "brute", "hunter"], 91: ["brute", "brute", "hunter"], 92: ["hunter", "brute", "rattler"],
    93: ["brute", "dynakid", "dynakid"], 94: ["hunter", "hunter", "outlaw"], 95: ["boss", "hunter", "dynakid"], 96: ["hunter", "brute", "rattler"],
    97: ["brute", "dynakid", "dynakid"], 98: ["hunter", "hunter", "outlaw"], 99: ["brute", "brute", "hunter"], 100: ["boss", "brute", "hunter"],
}

# Retired 8-anchor curve: (level, hp_mult, atk_mult), linearly interpolated.
RETIRED_ANCHORS = [
    (1, 0.75, 0.65),
    (10, 0.85, 0.70),
    (20, 0.95, 0.72),
    (35, 1.18, 0.79),
    (50, 1.48, 0.89),
    (65, 2.10, 1.15),
    (80, 3.00, 1.60),
    (100, 4.00, 2.00),
]


def old_mult(level):
    nxt = next((i for i, p in enumerate(RETIRED_ANCHORS) if p[0] >= level), -1)
    if nxt <= 0:
        return RETIRED_ANCHORS[0][1:] if nxt == 0 else RETIRED_ANCHORS[-1][1:]
    a, b = RETIRED_ANCHORS[nxt - 1], RETIRED_ANCHORS[nxt]
    t = (level - a[0]) / (b[0] - a[0])
    return a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t


def med(xs):
    xs = sorted(xs)
    n = len(xs)
    return xs[n // 2] if n % 2 else (xs[n // 2 - 1] + xs[n // 2]) / 2


def mean(xs):
    return sum(xs) / len(xs) if xs else 0


def trace_sort_key(path):
    stem = os.path.splitext(os.path.basename(path))[0]
    return (0, int(stem), "") if stem.isdigit() else (1, 0, stem)


def read_trace(path):
    last_details = None
    snaps = []
    with open(path, encoding="utf-8") as fh:
        for line_no, line in enumerate(fh, 1):
            line = line.strip()
            if not line:
                continue
            try:
                record = json.loads(line)
            except json.JSONDecodeError as exc:
                raise ValueError(f"{path}:{line_no}: invalid JSON line") from exc
            if "details" in record:
                last_details = record["details"]
            elif "snapshot" in record:
                snaps.append(record["snapshot"])
    if (
        not isinstance(last_details, dict)
        or not isinstance(last_details.get("turnsPerLevel"), dict)
        or "outcome" not in last_details
    ):
        raise ValueError(f"{path}: missing final details line carrying turnsPerLevel object and outcome")
    if last_details["outcome"] not in ("victory", "defeat"):
        raise ValueError(
            f"{path}: final details outcome must be victory or defeat, got {last_details['outcome']!r}"
        )
    level_reached = last_details.get("levelReached")
    if isinstance(level_reached, bool) or not isinstance(level_reached, int) or level_reached < 1:
        raise ValueError(f"{path}: final details levelReached must be a positive integer")
    if not snaps:
        raise ValueError(f"{path}: no snapshot lines found")
    return snaps, last_details


def trace_cap(details, snaps, path):
    cap = details.get("maxLevel")
    if cap is None and snaps and isinstance(snaps[-1], dict):
        cap = snaps[-1].get("maxLevel")
    if cap is None:
        cap = 100
    if isinstance(cap, bool) or not isinstance(cap, int) or cap < 1 or cap > 100:
        raise ValueError(
            f"{path}: explicit terminal maxLevel cap must be an integer in 1..100 (rule: cap in 1..100), got {cap!r}"
        )
    return cap


def measure_traces(trace_dir, expected_traces=40, max_level=100, allow_capped=False):
    all_paths = glob.glob(os.path.join(trace_dir, "*.jsonl"))
    for p in all_paths:
        stem = os.path.splitext(os.path.basename(p))[0]
        if not stem.isdigit() or int(stem) < 1:
            raise ValueError(f"Trace filename must be a positive integer number (<n>.jsonl): {p}")
    trace_nums = [int(os.path.splitext(os.path.basename(p))[0]) for p in all_paths]
    if len(set(trace_nums)) != len(trace_nums):
        raise ValueError(f"Duplicate trace numbers found among .jsonl files in {trace_dir}")
    files = sorted(all_paths, key=trace_sort_key)
    if len(files) != expected_traces:
        raise ValueError(
            f"Expected exactly {expected_traces} numbered .jsonl traces in {trace_dir}, found {len(files)}"
        )

    levels = defaultdict(list)
    outcomes = []
    caps = []
    encounters = 0
    level_reached_by_trace = {}
    snap_ids_by_level = defaultdict(set)
    for path in files:
        trace_num = int(os.path.splitext(os.path.basename(path))[0])
        snaps, details = read_trace(path)
        cap = trace_cap(details, snaps, path)
        level_reached = details["levelReached"]
        if level_reached > cap:
            raise ValueError(
                f"{path}: levelReached ({level_reached}) exceeds maxLevel cap ({cap}) (rule: levelReached <= cap)"
            )
        if details["outcome"] == "victory" and level_reached != cap:
            raise ValueError(
                f"{path}: outcome victory requires levelReached == cap, got levelReached {level_reached} "
                f"and cap {cap} (rule: victory requires levelReached == cap, mirroring playtest/decisions.ts)"
            )
        if caps and cap != caps[0]:
            raise ValueError(
                f"{path}: mixed maxLevel caps in one ingest ({caps[0]} vs {cap}) are rejected even with "
                "--allow-capped; all traces must share one uniform cap (rule: single uniform cap per batch)"
            )
        if not allow_capped and cap < 100 and (max_level >= 100 or cap < max_level):
            raise ValueError(
                f"{path}: terminal maxLevel cap {cap} is below 100 (lower-cap run); default full ingest "
                "rejects capped traces per AGENTS.md scoping (pass --allow-capped to ingest capped runs "
                "as lower-cap evidence)"
            )
        caps.append(cap)
        outcomes.append(details["outcome"])
        level_reached_by_trace[trace_num] = level_reached
        turns_by_level = details.get("turnsPerLevel") or {}
        encounters += len(turns_by_level)
        ehp = {}
        prev_s = None
        acc = defaultdict(lambda: dict(dmg=0, eheal=0, eshield=0, incoming=0, hheal=0, hshield=0, expiry=0))
        cur = None

        def close_level(lv):
            if lv is not None:
                t = turns_by_level.get(str(lv))
                if isinstance(t, bool) or not isinstance(t, (int, float)) or t <= 0:
                    raise ValueError(
                        f"{path}: level {lv} has observations but missing or non-positive "
                        f"terminal turnsPerLevel entry ({t!r})"
                    )
                acc[lv]["turns"] = t

        for s in snaps:
            lv = s["level"]
            if lv != cur:
                close_level(cur)
                cur = lv
                ehp = {}
            h = s["hero"]
            hsh = h.get("shield", 0)
            if prev_s is not None:
                php, psh = prev_s["hero"]["hp"], prev_s["hero"].get("shield", 0)
                dhp = h["hp"] - php
                dsh = hsh - psh
                boundary = s.get("phase") != "combat" or lv != prev_s["level"]
                if boundary:
                    b_lv = prev_s["level"] if lv != prev_s["level"] else lv
                    drop = max(0, -(dhp + dsh))
                    shdrop = max(0, -dsh)
                    acc[b_lv]["incoming"] += max(0, drop - shdrop)
                    acc[b_lv]["expiry"] += shdrop
                elif lv == prev_s["level"]:
                    if dhp + dsh < 0:
                        acc[lv]["incoming"] += -(dhp + dsh)
                if lv == prev_s["level"]:
                    if dhp > 0:
                        acc[lv]["hheal"] += dhp
                    if dsh > 0:
                        acc[lv]["hshield"] += dsh
            prev_s = s

            for e in s.get("enemies", []):
                key = (e["index"], lv)
                ee = e["hp"] + e.get("shield", 0)
                p = ehp.get(key)
                if p is not None:
                    d = ee - p[0]
                    if d < 0:
                        acc[lv]["dmg"] += -d
                    elif d > 0:
                        dhp = e["hp"] - p[1]
                        dsh = e.get("shield", 0) - p[2]
                        if dhp > 0:
                            acc[lv]["eheal"] += dhp
                        if dsh > 0:
                            acc[lv]["eshield"] += dsh
                ehp[key] = (ee, e["hp"], e.get("shield", 0))

        close_level(cur)

        first_by_level = {}
        for s in snaps:
            first_by_level.setdefault(s["level"], s)
        for lv, s in first_by_level.items():
            snap_ids_by_level[lv].add(trace_num)
            if lv not in acc:
                continue
            a = acc[lv]
            hero = s["hero"]
            levels[lv].append({
                "dmg": a["dmg"],
                "incoming": a["incoming"],
                "expiry": a["expiry"],
                "eheal": a["eheal"],
                "eshield": a["eshield"],
                "hheal": a["hheal"],
                "hshield": a["hshield"],
                "turns": a.get("turns", 0),
                "hero_maxhp": hero["maxHp"],
                "hero_atk": hero["atk"],
                "hero_mult": hero["abilityMult"],
                "bounty_pct": hero.get("bountyHealPct", 15),
            })

    per_level_reach = {}
    coverage_gaps = []
    for lv in range(1, max_level + 1):
        reach_ids = {tn for tn, reached in level_reached_by_trace.items() if reached >= lv}
        per_level_reach[str(lv)] = len(reach_ids)
        snapshot_n = len(snap_ids_by_level[lv])
        if reach_ids and snapshot_n == 0:
            raise ValueError(
                f"Level {lv} has terminal reach {len(reach_ids)} (> 0) but zero snapshot "
                "observations (reached/interior level without snapshots)"
            )
        if snapshot_n < len(reach_ids):
            coverage_gaps.append({
                "level": lv,
                "snapshotN": snapshot_n,
                "reachN": len(reach_ids),
                "missingTraces": sorted(reach_ids - snap_ids_by_level[lv]),
            })

    out = []
    for lv in range(1, max_level + 1):
        obs = levels[lv]
        n = len(obs)
        m_or_0 = lambda key: med([o[key] for o in obs]) if obs else 0
        turns = m_or_0("turns")
        pdmg = med([o["dmg"] / o["turns"] for o in obs]) if obs else 0
        inc = med([o["incoming"] / o["turns"] for o in obs]) if obs else 0
        sprites = WAVE_SPRITES[lv]
        base_hp = sum(BASE_STATS[k][0] for k in sprites)
        base_atk = sum(BASE_STATS[k][1] for k in sprites)
        _ohp, oatk = old_mult(lv)
        avg_atk_old = (base_atk / len(sprites)) * oatk
        row = {
            "level": lv,
            "n": n,
            "wave": ",".join(sprites),
            "n_enemies": len(sprites),
            "baseHp": base_hp,
            "baseAtk": base_atk,
            "turns_med": round(turns, 2),
            "hero_atk_med": m_or_0("hero_atk"),
            "hero_maxhp_med": m_or_0("hero_maxhp"),
            "hero_mult_med": m_or_0("hero_mult"),
            "bounty_pct_med": m_or_0("bounty_pct"),
            "pdmg_per_turn_med": round(pdmg, 2),
            "incoming_per_turn_med": round(inc, 2),
            "enemy_heal_per_fight_med": m_or_0("eheal"),
            "enemy_shield_per_fight_med": m_or_0("eshield"),
            "hero_heal_per_fight_med": m_or_0("hheal"),
            "hero_shield_per_fight_med": m_or_0("hshield"),
            "shield_expiry_per_fight_med": m_or_0("expiry"),
            "enemy_heal_per_fight_mean": round(mean([o["eheal"] for o in obs]), 1),
            "enemy_shield_per_fight_mean": round(mean([o["eshield"] for o in obs]), 1),
            "hero_heal_per_fight_mean": round(mean([o["hheal"] for o in obs]), 1),
            "hero_shield_per_fight_mean": round(mean([o["hshield"] for o in obs]), 1),
            "shield_expiry_per_fight_mean": round(mean([o["expiry"] for o in obs]), 1),
            "avg_atk_old_curve": round(avg_atk_old, 2),
        }
        row["kappa"] = round(inc / avg_atk_old, 4) if avg_atk_old else 0
        row["maxSpriteBaseAtk"] = max(BASE_STATS[k][1] for k in sprites)
        row["maxSpriteBaseHp"] = max(BASE_STATS[k][0] for k in sprites)
        out.append(row)

    median_level = med(list(level_reached_by_trace.values()))
    run = {
        "campaigns": len(files),
        "victories": sum(1 for o, cap in zip(outcomes, caps) if o == "victory" and cap == 100),
        "capClears": sum(1 for o, cap in zip(outcomes, caps) if o == "victory" and cap < 100),
        "cappedTraces": sum(1 for cap in caps if cap < 100),
        "cap": caps[0] if caps else 100,
        "medianLevel": int(median_level) if float(median_level).is_integer() else median_level,
        "encounters": encounters,
        "perLevelReach": per_level_reach,
    }
    return {"levels": out, "run": run, "coverageGaps": coverage_gaps}


def main():
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("trace_dir", nargs="?", help="Directory of numbered .jsonl traces")
    parser.add_argument("output", nargs="?", help="Output JSON path")
    parser.add_argument("--waves", action="store_true", help="Print embedded level -> sprite keys table as JSON and exit")
    parser.add_argument("--expected-traces", type=int, default=40, help="Required trace count (default: 40)")
    parser.add_argument("--max-level", type=int, default=100, help="Required highest level (default: 100)")
    parser.add_argument("--allow-capped", action="store_true", help="Allow traces with terminal maxLevel cap below 100")
    args = parser.parse_args()

    if args.waves:
        print(json.dumps({str(k): v for k, v in sorted(WAVE_SPRITES.items())}, indent=2))
        return

    if not args.trace_dir or not args.output:
        parser.error("trace_dir and output are required unless --waves is used")
    try:
        payload = measure_traces(args.trace_dir, args.expected_traces, args.max_level, args.allow_capped)
    except ValueError as exc:
        parser.exit(1, f"error: {exc}\n")
    out_path = os.path.abspath(args.output)
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    tmp_path = out_path + ".tmp"
    with open(tmp_path, "w", encoding="utf-8") as fh:
        fh.write(json.dumps(payload, indent=1))
    os.replace(tmp_path, out_path)


if __name__ == "__main__":
    main()
