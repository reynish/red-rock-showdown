// Binomial tails in log space, including all-success and zero-success samples.
function cdf(k: number, n: number, p: number): number {
  let term = n * Math.log1p(-p);
  let sum = Math.exp(term);
  for (let i = 1; i <= k; i++) {
    term += Math.log((n - i + 1) / i) + Math.log(p) - Math.log1p(-p);
    sum += Math.exp(term);
  }
  return Math.min(1, sum);
}

// Bonferroni simultaneous Clopper-Pearson bounds on P(A only), P(B only).
function upper(k: number, n: number): number {
  if (k === n) return 1;
  let lo = 0, hi = 1;
  for (let i = 0; i < 48; i++) {
    const mid = (lo + hi) / 2;
    if (cdf(k, n, mid) > 0.0125) lo = mid;
    else hi = mid;
  }
  return hi;
}

export function pairedStats(a: (boolean | null)[], b: (boolean | null)[]) {
  if (a.length !== b.length) throw new Error('Mismatched campaigns');
  let aOnly = 0, bOnly = 0, bothClear = 0, bothFail = 0;
  for (let i = 0; i < a.length; i++) {
    if (a[i] === null || b[i] === null) continue;
    if (a[i] && b[i]) bothClear++;
    else if (a[i]) aOnly++;
    else if (b[i]) bOnly++;
    else bothFail++;
  }
  const completed = aOnly + bOnly + bothClear + bothFail;
  const lowerDiff = (x: number, y: number) => 1 - upper(completed - x, completed) - upper(y, completed);
  return {
    completed, aOnly, bOnly, bothClear, bothFail,
    clearsA: bothClear + aOnly, clearsB: bothClear + bOnly,
    meanDiffPp: completed ? +(100 * (aOnly - bOnly) / completed).toFixed(2) : null,
    ci95LowPp: completed ? Math.floor(10000 * lowerDiff(aOnly, bOnly)) / 100 : null,
    ci95HighPp: completed ? -Math.floor(10000 * lowerDiff(bOnly, aOnly)) / 100 : null,
    exactP: completed ? +Math.min(1, 2 * cdf(Math.min(aOnly, bOnly), aOnly + bOnly, 0.5)).toPrecision(5) : null,
  };
}
