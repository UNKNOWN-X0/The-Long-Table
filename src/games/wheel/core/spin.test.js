/**
 * The spin: replayable, refuses a list it cannot turn, and fair.
 */

import test from 'node:test';
import assert from 'node:assert/strict';

import { mulberry32 } from '../../../core/rng.js';
import { GameError } from '../../../core/errors.js';
import { MAX_ENTRIES, TOO_FEW, TOO_MANY, spin, without } from './index.js';

const names = (n) => Array.from({ length: n }, (_, i) => `n${i}`);

test('a spin returns an index into the list', () => {
  const rng = mulberry32(1);
  for (let i = 0; i < 500; i++) {
    const at = spin(names(5), rng);
    assert.ok(Number.isInteger(at) && at >= 0 && at < 5);
  }
});

test('the same seed spins the same way', () => {
  const run = (seed) => {
    const rng = mulberry32(seed);
    return Array.from({ length: 20 }, () => spin(names(7), rng));
  };
  assert.deepEqual(run(42), run(42));
  assert.notDeepEqual(run(42), run(43));
});

test('the ends of the random range land on the first and last entry', () => {
  assert.equal(spin(names(4), () => 0), 0);
  assert.equal(spin(names(4), () => 0.999999999), 3);
});

test('a list that cannot turn is refused with its code', () => {
  const refused = (list) => {
    try {
      spin(list, mulberry32(1));
    } catch (e) {
      return e;
    }
    return null;
  };
  for (const [list, code] of [
    [[], TOO_FEW],
    [['Ann'], TOO_FEW],
    [names(MAX_ENTRIES + 1), TOO_MANY],
  ]) {
    const e = refused(list);
    assert.ok(e instanceof GameError, 'a GameError, like the engine');
    assert.equal(e.code, code);
  }
});

test('remove and spin again never picks the same entry twice', () => {
  const rng = mulberry32(9);
  let list = ['a', 'b', 'c', 'd'];
  const order = [];
  while (list.length >= 2) {
    const at = spin(list, rng);
    order.push(list[at]);
    list = without(list, at);
  }
  assert.equal(new Set(order).size, order.length);
  assert.equal(order.length, 3);
});

/**
 * Fairness. 20,000 seeded spins, then Pearson's chi-square statistic against
 * "every entry equally likely". The bounds are the 99.9% critical values of
 * the chi-square distribution for k - 1 degrees of freedom (standard tables):
 * a fair wheel stays under them 999 times in 1,000, so a pass is not luck and
 * a biased one (an off-by-one, `round` for `floor`) fails by a wide margin.
 * The seeds are fixed, so the result is the same every run.
 */
const SPINS = 20000;
const CRITICAL_999 = { 2: 10.828, 5: 18.467, 16: 37.697 }; // k entries: df 1, 4, 15

for (const [k, critical] of Object.entries(CRITICAL_999)) {
  test(`${SPINS} spins over ${k} entries are fair (chi-square under ${critical})`, () => {
    const entries = names(Number(k));
    const rng = mulberry32(2026 + Number(k));
    const counts = new Array(entries.length).fill(0);
    for (let i = 0; i < SPINS; i++) counts[spin(entries, rng)]++;
    const expected = SPINS / entries.length;
    const chi = counts.reduce((sum, c) => sum + (c - expected) ** 2 / expected, 0);
    assert.ok(chi < critical, `chi-square ${chi.toFixed(2)} over ${critical}; counts ${counts}`);
    assert.ok(counts.every((c) => c > 0), 'every entry came up');
  });
}

test('the fairness check would catch a biased wheel', () => {
  // Rounding instead of flooring gives the ends half a slice each.
  const rng = mulberry32(5);
  const counts = new Array(5).fill(0);
  for (let i = 0; i < SPINS; i++) counts[Math.min(4, Math.round(rng() * 5))]++;
  const chi = counts.reduce((sum, c) => sum + (c - SPINS / 5) ** 2 / (SPINS / 5), 0);
  assert.ok(chi > CRITICAL_999[5]);
});
