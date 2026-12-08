/**
 * The wheel's list: what cleaning keeps, what it cuts, and when it refuses.
 */

import test from 'node:test';
import assert from 'node:assert/strict';

import {
  MAX_ENTRIES,
  MAX_LENGTH,
  MIN_ENTRIES,
  TOO_FEW,
  TOO_MANY,
  canSpin,
  cleanEntries,
  spinProblem,
  without,
} from './index.js';

test('cleaning trims each entry and drops blanks', () => {
  assert.deepEqual(cleanEntries(['  Ann ', '', '   ', '\tBob\n']), ['Ann', 'Bob']);
});

test('cleaning keeps duplicates as separate entries, in order', () => {
  assert.deepEqual(cleanEntries(['Ann', 'Bob', 'Ann', ' ann']), ['Ann', 'Bob', 'Ann', 'ann']);
});

test('cleaning cuts a long entry to 40 characters and keeps shorter ones whole', () => {
  const [cut, whole] = cleanEntries(['x'.repeat(100), 'x'.repeat(MAX_LENGTH)]);
  assert.equal(cut.length, MAX_LENGTH);
  assert.equal(whole.length, MAX_LENGTH);
});

test('a cut never ends in a space and never splits a character', () => {
  assert.equal(cleanEntries(['a'.repeat(39) + ' b'])[0], 'a'.repeat(39));
  const emoji = cleanEntries(['🎲'.repeat(60)])[0];
  assert.equal(Array.from(emoji).length, MAX_LENGTH);
  assert.equal(emoji, '🎲'.repeat(MAX_LENGTH));
  // Thai counts the same way.
  assert.equal(Array.from(cleanEntries(['ก'.repeat(50)])[0]).length, MAX_LENGTH);
});

test('cleaning does not trim a long list: it is reported, not dropped', () => {
  const many = Array.from({ length: MAX_ENTRIES + 4 }, (_, i) => `n${i}`);
  assert.equal(cleanEntries(many).length, many.length);
});

test('cleaning drops what is not text and survives a list that is not a list', () => {
  assert.deepEqual(cleanEntries(['Ann', null, 7, undefined, {}, 'Bob']), ['Ann', 'Bob']);
  assert.deepEqual(cleanEntries(undefined), []);
  assert.deepEqual(cleanEntries('Ann'), []);
});

test('cleaning does not change what it was given', () => {
  const typed = [' Ann ', ''];
  cleanEntries(typed);
  assert.deepEqual(typed, [' Ann ', '']);
});

test('the wheel turns for two to sixteen entries only', () => {
  const list = (n) => Array.from({ length: n }, (_, i) => `n${i}`);
  assert.equal(canSpin(list(0)), false);
  assert.equal(canSpin(list(MIN_ENTRIES - 1)), false);
  assert.equal(canSpin(list(MIN_ENTRIES)), true);
  assert.equal(canSpin(list(MAX_ENTRIES)), true);
  assert.equal(canSpin(list(MAX_ENTRIES + 1)), false);
});

test('the refusal is a code with the limit, never a sentence', () => {
  assert.deepEqual(spinProblem(['Ann']), { code: TOO_FEW, params: { min: MIN_ENTRIES } });
  assert.deepEqual(spinProblem([]), { code: TOO_FEW, params: { min: MIN_ENTRIES } });
  assert.deepEqual(spinProblem(Array(17).fill('a')), { code: TOO_MANY, params: { max: MAX_ENTRIES } });
  assert.equal(spinProblem(['Ann', 'Bob']), null);
  assert.match(TOO_FEW, /^wheel[A-Z]\w+$/);
  assert.match(TOO_MANY, /^wheel[A-Z]\w+$/);
  assert.notEqual(TOO_FEW, TOO_MANY);
});

test('without gives a new list minus that entry, once', () => {
  const list = ['Ann', 'Bob', 'Ann', 'Cy'];
  const next = without(list, 2);
  assert.deepEqual(next, ['Ann', 'Bob', 'Cy']);
  assert.notEqual(next, list);
  assert.deepEqual(list, ['Ann', 'Bob', 'Ann', 'Cy'], 'the original is untouched');
  assert.deepEqual(without(list, 0), ['Bob', 'Ann', 'Cy']);
  assert.deepEqual(without(list, 3), ['Ann', 'Bob', 'Ann']);
});

test('without an index that is no entry leaves the list as it was', () => {
  const list = ['Ann', 'Bob'];
  for (const bad of [-1, 2, 0.5, NaN, undefined]) assert.deepEqual(without(list, bad), list);
  assert.deepEqual(without([], 0), []);
});
