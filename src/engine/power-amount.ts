// Whole-HP grants and unmodified preview values. Damage stays fractional until resolveHit.
export function powerAmount(base: number, powerMultiplier: number): number {
  return Math.round(base * powerMultiplier);
}

export function weakReduction(fraction: number, multiplier: number): number {
  return Math.min(1, fraction * multiplier);
}
