export interface DriftAnalysisResult {
  featureName: string;
  psiScore: number;
  wassersteinDistance: number;
  status: 'Normal' | 'Warning' | 'Critical';
  baselineCounts: number[];
  currentCounts: number[];
  bins: string[];
  explanation: string;
}

/**
 * Calculates Population Stability Index (PSI) between baseline and current sample distributions.
 * PSI < 0.1: No significant distribution change (Normal)
 * 0.1 <= PSI < 0.25: Moderate distribution shift (Warning)
 * PSI >= 0.25: Significant population drift (Critical)
 */
export function calculatePSI(baseline: number[], current: number[]): number {
  if (baseline.length !== current.length || baseline.length === 0) {
    return 0;
  }

  const sumBase = baseline.reduce((a, b) => a + b, 0) || 1;
  const sumCurr = current.reduce((a, b) => a + b, 0) || 1;

  let psi = 0;
  const epsilon = 0.0001; // prevent log(0) or divide by 0

  for (let i = 0; i < baseline.length; i++) {
    const basePct = (baseline[i] / sumBase) || epsilon;
    const currPct = (current[i] / sumCurr) || epsilon;

    psi += (currPct - basePct) * Math.log(currPct / basePct);
  }

  return parseFloat(Math.max(0, psi).toFixed(4));
}

/**
 * Computes 1D Wasserstein Distance (Earth Mover's Distance) for cumulative distribution functions.
 */
export function calculateWassersteinDistance(baseline: number[], current: number[]): number {
  if (baseline.length !== current.length || baseline.length === 0) {
    return 0;
  }

  const sumBase = baseline.reduce((a, b) => a + b, 0) || 1;
  const sumCurr = current.reduce((a, b) => a + b, 0) || 1;

  let cdfBase = 0;
  let cdfCurr = 0;
  let emd = 0;

  for (let i = 0; i < baseline.length; i++) {
    cdfBase += baseline[i] / sumBase;
    cdfCurr += current[i] / sumCurr;
    emd += Math.abs(cdfBase - cdfCurr);
  }

  return parseFloat(emd.toFixed(4));
}

export function analyzeFeatureDrift(
  featureName: string,
  baseline: number[],
  current: number[],
  bins: string[]
): DriftAnalysisResult {
  const psiScore = calculatePSI(baseline, current);
  const wassersteinDistance = calculateWassersteinDistance(baseline, current);

  let status: 'Normal' | 'Warning' | 'Critical' = 'Normal';
  let explanation = 'Feature distribution remains aligned with baseline training dataset.';

  if (psiScore >= 0.25) {
    status = 'Critical';
    explanation = `CRITICAL DRIFT: PSI score of ${psiScore} exceeds emergency threshold 0.25. Retraining triggered.`;
  } else if (psiScore >= 0.10) {
    status = 'Warning';
    explanation = `MODERATE SHIFT: PSI score of ${psiScore} detected. Feature distribution shifting away from baseline.`;
  }

  return {
    featureName,
    psiScore,
    wassersteinDistance,
    status,
    baselineCounts: baseline,
    currentCounts: current,
    bins,
    explanation,
  };
}
