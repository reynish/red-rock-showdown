// Whole-HP grants and unmodified preview values. Damage stays fractional until resolveHit.
export function powerAmount(base: number, powerMultiplier: number): number {
  return Math.round(base * powerMultiplier);
}

export function weakReduction(fraction: number, multiplier: number): number {
  return Math.min(1, fraction * multiplier);
}

// Match the fraction stored at cast time before rounding each whole-HP tick.
export function regenAmount(maxHp: number, fraction: number, multiplier = 1): number {
  return Math.max(1, Math.round(maxHp * (fraction * multiplier)));
}
