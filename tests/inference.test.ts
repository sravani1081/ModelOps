import { test, describe } from 'node:test';
import assert from 'node:assert';
import { runFraudInference } from '../src/lib/inference/fraudEngine.ts';
import { runNlpInference } from '../src/lib/inference/nlpEngine.ts';
import { runMaintenanceInference } from '../src/lib/inference/maintenanceEngine.ts';
import { runRecsInference } from '../src/lib/inference/recsEngine.ts';

describe('Local ML Inference Engine Test Suite', () => {
  test('Fraud Engine should calculate deterministic risk scores and SHAP values', () => {
    const input = {
      transactionAmount: 2500,
      transactionVelocity1h: 12,
      distanceFromHomeKm: 1200,
      deviceRiskScore: 0.95,
      timeSinceLastTxnMinutes: 2,
      foreignCountryTxn: true,
      isHighRiskMerchant: true,
      priorChargebackCount: 3,
    };

    const res = runFraudInference(input);
    assert.strictEqual(typeof res.fraudScore, 'number');
    assert.ok(res.fraudScore > 0.7, 'High risk inputs should produce fraud score > 0.7');
    assert.strictEqual(res.recommendation, 'DECLINE');
    assert.strictEqual(res.shapValues.length, 8);
    assert.ok(res.latencyMs > 0, 'Latency should be calculated');
  });

  test('NLP Engine should classify sentiment polarity and support intent', () => {
    const text = 'The ML Systems feature store is amazingly fast! Great job.';
    const res = runNlpInference({ text });
    assert.strictEqual(res.sentiment, 'POSITIVE');
    assert.ok(res.sentimentScore > 0, 'Positive text should have score > 0');
    assert.ok(res.confidenceScore > 0.5);
    assert.strictEqual(res.entities.length, 0);
  });

  test('Predictive Maintenance Engine should calculate Weibull RUL and failure probability', () => {
    const input = {
      vibrationRmsHz: 14.5,
      temperatureCelsius: 98.0,
      operatingHours: 16000,
      pressurePsi: 45,
      acousticEmissionDb: 85,
    };

    const res = runMaintenanceInference(input);
    assert.strictEqual(res.status, 'CRITICAL');
    assert.ok(res.failureProbability > 0.5);
    assert.ok(res.remainingUsefulLifeHours < 2000);
    assert.strictEqual(res.rulCurve.length, 11);
  });

  test('Recommendation Engine should rank items using vector cosine similarity', () => {
    const input = {
      userId: 'user_test_101',
      diversityFactor: 0.2,
      topK: 5,
    };

    const res = runRecsInference(input);
    assert.strictEqual(res.recommendations.length, 5);
    assert.ok(res.recommendations[0].finalRankScore >= res.recommendations[1].finalRankScore, 'Ranked items must be sorted descending');
  });
});
