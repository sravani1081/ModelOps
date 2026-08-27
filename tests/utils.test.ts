import { test, describe } from 'node:test';
import assert from 'node:assert';
import { formatNumber, formatBytes, formatLatency, formatPercentage } from '../src/lib/utils.ts';

describe('Utility Formatters Test Suite', () => {
  test('formatNumber should format compact scale notations', () => {
    assert.strictEqual(formatNumber(1400000000), '1.4B');
    assert.strictEqual(formatNumber(18500), '18.5K');
    assert.strictEqual(formatNumber(450), '450');
  });

  test('formatBytes should format byte memory scales', () => {
    assert.strictEqual(formatBytes(0), '0 Bytes');
    assert.strictEqual(formatBytes(1024), '1 KB');
    assert.strictEqual(formatBytes(1048576000), '1000 MB');
  });

  test('formatLatency should format sub-ms microsecond scales', () => {
    assert.strictEqual(formatLatency(4.2), '4.2 ms');
    assert.strictEqual(formatLatency(0.4), '400 µs');
  });

  test('formatPercentage should format decimal ratios', () => {
    assert.strictEqual(formatPercentage(0.9942), '99.4%');
  });
});
