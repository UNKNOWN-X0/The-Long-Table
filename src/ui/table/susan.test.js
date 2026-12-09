/**
 * The turntable's arithmetic: the pointer has to land on the slice the rules
 * chose, from wherever the last spin stopped, and a long name has to be cut
 * to what a plate holds.
 */

import test from 'node:test';
import assert from 'node:assert/strict';

import { centerOf, fitLabel, plateFor, sliceAt, turnFor, wedge, RADIUS } from './susan.js';

test('the pointer lands on the chosen slice, from any resting turn and any list length', () => {
  for (const count of [2, 3, 5, 7, 12, 16]) {
    for (const start of [0, 37.5, 359, 1234.5, -90]) {
      for (let index = 0; index < count; index += 1) {
        const turn = turnFor(start, index, count);
        assert.equal(sliceAt(turn, count), index, `${count} slices, from ${start}, slice ${index}`);
        assert.ok(turn - start >= 5 * 360 - 1e-9, 'always a few whole laps forward');
        assert.ok(turn - start < 6 * 360 + 1e-9, 'and no more than one extra');
      }
    }
  }
});

test('the chosen slice ends up centred under the pointer', () => {
  const turn = turnFor(0, 2, 8);
  const off = (((centerOf(2, 8) + turn) % 360) + 360) % 360;
  assert.ok(Math.min(off, 360 - off) < 1e-9, `off by ${off} degrees`);
});

test('a plate never leaves its slice at the inner end, and fits the turntable', () => {
  for (let count = 2; count <= 16; count += 1) {
    const { thick, inner, outer, font } = plateFor(count);
    const half = (Math.PI * (180 / count)) / 180;
    assert.ok(inner * Math.tan(half) + 0.5 >= thick / 2 || inner >= RADIUS * 0.5, `${count}: inner corners in the slice`);
    assert.ok(outer < RADIUS, `${count}: inside the rim`);
    assert.ok(font >= 16, `${count}: type stays readable`);
  }
});

test('a long name is cut with an ellipsis and a short one is left whole', () => {
  assert.equal(fitLabel('Nok', 16), 'Nok');
  const cut = fitLabel('A very long name that no plate could hold at all', 16);
  assert.ok(cut.endsWith('…') && cut.length < 20, cut);
  assert.equal(Array.from(fitLabel('😀'.repeat(40), 16)).at(-1), '…');
  assert.ok(fitLabel('x'.repeat(40), 2).length > fitLabel('x'.repeat(40), 16).length, 'fewer slices, more room');
});

test('a long Thai name is cut on a whole cluster, and a family emoji counts as one', () => {
  const split = (text) => Array.from(new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(text), (part) => part.segment);
  const thai = 'สมศักดิ์ ศรีสุวรรณ์ เจริญพรวิไลวงศ์ตระกูลใหญ่โต';
  const cut = fitLabel(thai, 16);
  assert.ok(cut.endsWith('…') && cut.length < thai.length, cut);
  const kept = split(cut.slice(0, -1));
  assert.deepEqual(kept, split(thai).slice(0, kept.length), 'a prefix of the name, by clusters');
  for (const piece of kept) assert.ok(!/^\p{M}/u.test(piece), `${piece} is a mark with no base`);
  const family = '👨‍👩‍👧‍👦';
  assert.equal(fitLabel(family.repeat(5), 16), family.repeat(5), 'five families fit as five characters');
  assert.equal(fitLabel(family.repeat(40), 16).endsWith('…'), true);
});

test('every wedge is a closed path, and one slice is the whole disc', () => {
  for (let i = 0; i < 5; i += 1) assert.match(wedge(i, 5), /^M[\d. ]+L.*A.*Z$/);
  assert.match(wedge(0, 1), /Z$/);
});
