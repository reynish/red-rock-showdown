// Direct power amounts are rounded once per target before incoming mitigation.
export function powerAmount(base: number, powerMultiplier: number): number {
  return Math.round(base * powerMultiplier);
}
