import type { CombatEffectEvent, StatusEffects } from '../types';

export type CombatEffectListener = (event: CombatEffectEvent) => void;

const listeners = new Set<CombatEffectListener>();

export function onCombatEffect(listener: CombatEffectListener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function emitCombatEffect(event: CombatEffectEvent): void {
  for (const listener of listeners) listener(event);
}

export function createStatusEffects(): StatusEffects {
  return {
    strength: 0,
    strengthSource: null,
    repeat: false,
    repeatSource: null,
    bleedDamage: 0,
    bleedAttacks: 0,
    bleedSource: null,
    weakAmount: 0,
    weakTurns: 0,
    weakSource: null,
    guard: 0,
    guardSource: null,
    shieldSource: null,
  };
}

export function clearStatuses(actor: { status: StatusEffects }): void {
  actor.status = createStatusEffects();
}
