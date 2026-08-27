import { test, describe } from 'node:test';
import assert from 'node:assert';
import { calculatePSI, calculateWassersteinDistance, analyzeFeatureDrift } from '../src/lib/metrics/driftCalculator.ts';

describe('Statistical Drift Calculator Test Suite', () => {
  test('PSI should return 0 for identical distributions', () => {
    const base = [100, 200, 300, 400];
    const curr = [100, 200, 300, 400];
    const psi = calculatePSI(base, curr);
    assert.strictEqual(psi, 0);
  });

  test('PSI should detect significant population shift', () => {
    const base = [500, 300, 150, 50];
    const curr = [50, 150, 300, 500]; // Severe shift
    const psi = calculatePSI(base, curr);
    assert.ok(psi >= 0.25, 'Shifted distribution must trigger Critical PSI >= 0.25');
  });

  test('analyzeFeatureDrift should generate warning or critical status', () => {
    const base = [500, 300, 150, 50];
    const curr = [50, 150, 300, 500];
    const res = analyzeFeatureDrift('device_risk_score', base, curr, ['B1', 'B2', 'B3', 'B4']);
    assert.strictEqual(res.status, 'Critical');
    assert.ok(res.explanation.includes('CRITICAL DRIFT'));
  });
});
