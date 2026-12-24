export type ProvenanceStatus = 'stale' | 'historical' | 'partial' | 'smoke' | 'incompatible' | 'current';

const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);
const isFiniteNumber = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v);

export function provenanceStatus(labels: string[], stale = false): ProvenanceStatus {
  if (labels.some(l => l === 'historical' || l.startsWith('historical:'))) return 'historical';
  if (stale || labels.includes('stale')) return 'stale';
  for (const qualifier of ['partial', 'smoke', 'incompatible'] as const) {
    if (labels.includes(qualifier)) return qualifier;
  }
  return 'current';
}

export interface CapScopeInputs {
  capClears: number;
  cappedTraces: number;
  reach100?: number;
}

export function manifestMeasureBlock(manifest: unknown): Record<string, unknown> {
  const root = isRecord(manifest) ? manifest : {};
  return isRecord(root.measurements) ? root.measurements : root;
}

// Cap scope comes from measurements.run when present; manifest fields are the legacy fallback only.
export function capScopeInputs(m: Record<string, unknown>, runSummary?: unknown): CapScopeInputs {
  if (isRecord(runSummary)) {
    const reachFromMap = isRecord(runSummary.perLevelReach) ? runSummary.perLevelReach['100'] : undefined;
    const reach100 =
      isFiniteNumber(reachFromMap)
        ? reachFromMap
        : isFiniteNumber(runSummary.reach100)
          ? runSummary.reach100
          : undefined;
    return {
      capClears: isFiniteNumber(runSummary.capClears) ? runSummary.capClears : 0,
      cappedTraces: isFiniteNumber(runSummary.cappedTraces) ? runSummary.cappedTraces : 0,
      ...(reach100 !== undefined ? { reach100 } : {}),
    };
  }
  const reachFromMap = isRecord(m.perLevelReach) ? m.perLevelReach['100'] : undefined;
  const reach100 =
    isFiniteNumber(m.reach100)
      ? m.reach100
      : isFiniteNumber(reachFromMap)
        ? reachFromMap
        : undefined;
  return {
    capClears: isFiniteNumber(m.capClears) ? m.capClears : 0,
    cappedTraces: isFiniteNumber(m.cappedTraces) ? m.cappedTraces : 0,
    ...(reach100 !== undefined ? { reach100 } : {}),
  };
}

export function deriveEvidenceStatus(manifest: unknown, runSummary?: unknown): ProvenanceStatus {
  const m = manifestMeasureBlock(manifest);
  const labels = Array.isArray(m.labels) ? m.labels.filter((l): l is string => typeof l === 'string') : [];
  const base = provenanceStatus(labels, m.stale === true);
  if (base !== 'current') return base;
  const scope = capScopeInputs(m, runSummary);
  if (scope.capClears > 0 || scope.cappedTraces > 0 || scope.reach100 === 0) return 'partial';
  return 'current';
}

export function statusFor(manifest: unknown, runSummary?: unknown): ProvenanceStatus {
  return deriveEvidenceStatus(manifest, runSummary);
}
