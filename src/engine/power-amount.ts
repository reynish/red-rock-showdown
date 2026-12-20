// Direct power amounts are rounded before they reach HP or incoming defenses.
export function powerAmount(base: number, powerMultiplier: number, colorBonus: number): number {
  return Math.round(base * (powerMultiplier * (1 + colorBonus)));
}
