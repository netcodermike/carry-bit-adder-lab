import assert from 'node:assert/strict';
import test from 'node:test';
import { addBits } from './app.mjs';

test('reveals the carry chain for 7 + 5', () => {
  const sum = addBits(7, 5, 4);
  assert.deepEqual(sum.rows.map(row => row.incoming), [0, 1, 1, 1]);
  assert.equal(sum.result, 12);
  assert.equal(sum.carry, 0);
  assert.equal(sum.signedOverflow, true);
  assert.equal(sum.signedResult, -4);
});

test('distinguishes unsigned carry and signed overflow across all 4-bit operands', () => {
  const signed = n => n >= 8 ? n - 16 : n;
  for (let a = 0; a < 16; a += 1) for (let b = 0; b < 16; b += 1) {
    const result = addBits(a, b, 4);
    const total = signed(a) + signed(b);
    assert.equal(result.result, (a + b) % 16);
    assert.equal(result.carry, (a + b >= 16) ? 1 : 0);
    assert.equal(result.signedOverflow, total < -8 || total > 7);
  }
});

test('rejects values that do not fit', () => {
  assert.throws(() => addBits(16, 0, 4), RangeError);
  assert.throws(() => addBits(-1, 0, 4), RangeError);
});

test('adding a carry-in preserves bit chaining and detects both overflow modes', () => {
  const signed = n => n >= 8 ? n - 16 : n;
  for (let a = 0; a < 16; a += 1) for (let b = 0; b < 16; b += 1) {
    const sum = addBits(a, b, 4, 1);
    assert.equal(sum.rows[0].incoming, 1);
    assert.equal(sum.result, (a + b + 1) % 16);
    assert.equal(sum.carry, Number(a + b + 1 >= 16));
    const exact = signed(a) + signed(b) + 1;
    assert.equal(sum.signedOverflow, exact < -8 || exact > 7);
  }
  assert.throws(() => addBits(0, 0, 4, 2), RangeError);
});
