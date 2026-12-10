/**
 * The turntable's arithmetic: the pointer has to land on the slice the rules
 * chose with varying offsets, laps and timings, from wherever the last spin
 * stopped. A long name has to be cut to what a plate holds.
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import { mulberry32 } from '../../core/rng.js';
import {
  RADIUS, SPIN_BEZIER, angleFrom, angularSpeed, centerOf, fitLabel, landingFor,
  plateEmblemSpace, plateFor, seamTimes, sliceAt, spinMs, spinProgress, turnFor, unwrapAngle, wedge,
} from './susan.js';

test('pointer angles are clockwise from the top of the wheel', () => {
  assert.equal(angleFrom(10, 20, 10, 15), 0);
  assert.equal(angleFrom(10, 20, 15, 20), 90);
  assert.equal(angleFrom(10, 20, 10, 25), 180);
  assert.equal(angleFrom(10, 20, 5, 20), 270);
});

test('unwrapping crosses the seam in either direction and keeps whole laps', () => {
  assert.equal(unwrapAngle(2, 358), 362);
  assert.equal(unwrapAngle(358, 2), -2);
  assert.equal(unwrapAngle(2, 718), 722);
  assert.equal(unwrapAngle(358, -358), -362);
});

test('release speed uses the last 80 ms, including the time held still', () => {
  const samples = (...pairs) => pairs.map(([time, angle]) => ({ time, angle }));
  assert.equal(angularSpeed(samples([0, 0], [60, 30], [100, 50], [120, 60])), 500);
  assert.equal(angularSpeed(samples([0, 362], [20, 354])), -400);
  assert.equal(angularSpeed(samples([0, 10], [10, 14], [110, 14])), 0);
  assert.equal(angularSpeed(samples([0, 10], [20, 10])), 0);
  assert.equal(angularSpeed(samples([0, 10], [0, 14])), 0);
  assert.equal(angularSpeed(samples([0, 10])), 0);
});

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

// Angle calculations can round by a tiny amount after several whole laps.
const EPSILON = 1e-9;
const offsetAt = (turn, index, count) => (((-turn % 360 + 360) % 360) / 360) * count - index;

for (let count = 2; count <= 16; count += 1) {
  test(`10,000 seeded turns over ${count} slices land safely inside the pick`, () => {
    const rng = mulberry32(215 + count);
    for (let i = 0; i < 10_000; i += 1) {
      const start = (rng() - 0.5) * 72_000;
      const index = Math.floor(rng() * count);
      const landing = landingFor(rng);
      const turn = turnFor(start, index, count, landing);
      const offset = offsetAt(turn, index, count);
      assert.equal(sliceAt(turn, count), index);
      assert.ok(offset >= 0.15 - EPSILON && offset <= 0.85 + EPSILON, `resting offset ${offset} on spin ${i}`);
      assert.ok(Math.abs(offset - landing.offset) < EPSILON, `used the drawn offset on spin ${i}`);
      assert.ok(turn - start >= landing.laps * 360 - EPSILON, `turned at least ${landing.laps} laps on spin ${i}`);
    }
  });
}

test('out-of-range offsets stop at the seam margins', () => {
  for (const [offset, expected] of [[-1, 0.15], [2, 0.85]]) {
    const turn = turnFor(359, 7, 16, { offset });
    assert.ok(Math.abs(offsetAt(turn, 7, 16) - expected) < EPSILON);
  }
});

test('landing draws an offset within the margins and an integer from four to six laps', () => {
  assert.deepEqual(landingFor(() => 0), { offset: 0.15, laps: 4 });
  const rng = mulberry32(215);
  const lapCounts = new Set();
  for (let i = 0; i < 1_000; i += 1) {
    const { offset, laps } = landingFor(rng);
    assert.ok(offset >= 0.15 && offset <= 0.85);
    lapCounts.add(laps);
  }
  assert.deepEqual(lapCounts, new Set([4, 5, 6]));
});

test('spin time scales with laps and stays within three to four and a half seconds', () => {
  assert.deepEqual([4, 5, 6].map((laps) => spinMs(laps, 4200)), [3360, 4200, 4500]);
  assert.deepEqual([4, 5, 6].map((laps) => spinMs(laps, 3500)), [3000, 3500, 4200]);
});

test('the spin easing matches the CSS token and maps time to increasing progress', () => {
  const css = readFileSync(new URL('../styles/tokens.css', import.meta.url), 'utf8');
  const token = css.match(/--ease-spin:\s*cubic-bezier\(([^)]+)\)\s*;/);
  assert.ok(token, '--ease-spin is a cubic-bezier');
  assert.deepEqual(token[1].split(',').map(Number), SPIN_BEZIER);

  assert.equal(spinProgress(0), 0);
  assert.equal(spinProgress(1), 1);
  assert.ok(Math.abs(spinProgress(0.215) - 0.725) < EPSILON, 'the point at curve parameter 0.5');
  for (let i = 1; i <= 100; i += 1) {
    assert.ok(spinProgress(i / 100) > spinProgress((i - 1) / 100));
  }
});

test('seam times cover the full laps and partial turn, up to and including the last instant', () => {
  const durationMs = 120_000; // Long enough that every crossing is audible separately.
  for (const [from, to, count] of [[0, 360, 6], [37.5, 37.5 + 5 * 360 + 171, 16], [-90, 1380, 7]]) {
    const times = seamTimes(from, to, count, durationMs);
    const start = Math.floor((from * count) / 360);
    assert.equal(times.length, Math.floor((to * count) / 360) - start);
    times.forEach((time, i) => {
      assert.ok(time > (times[i - 1] ?? 0) && time <= durationMs);
      const angle = from + (to - from) * spinProgress(time / durationMs);
      assert.ok(Math.abs(angle - ((start + i + 1) * 360) / count) < 1e-8);
    });
  }
  assert.equal(seamTimes(0, 360, 6, durationMs).at(-1), durationMs);
  assert.deepEqual(seamTimes(90, 90, 4, durationMs), []);
});

test('seams less than 40ms after a kept clack merge into that clack', () => {
  const unmerged = seamTimes(0, 360, 6, 3000).map((time) => time / 10);
  const merged = seamTimes(0, 360, 6, 300);
  const firstInEachCluster = [0, 3, 4, 5].map((i) => unmerged[i]);
  assert.equal(merged.length, firstInEachCluster.length);
  merged.forEach((time, i) => assert.ok(Math.abs(time - firstInEachCluster[i]) < EPSILON));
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

test('plates show emblems through ten slices', () => {
  assert.ok(plateEmblemSpace(2, true) > 0);
  assert.ok(plateEmblemSpace(10, true) > 0);
  assert.equal(plateEmblemSpace(10, false), 0);
  assert.equal(plateEmblemSpace(11, true), 0);
  assert.equal(plateEmblemSpace(16, true), 0);
});

test('an emblem leaves less room for the name only while it is shown', () => {
  const name = 'Alexandria';
  assert.equal(fitLabel(name, 10), name);
  assert.equal(fitLabel(name, 10, true), 'Alexand…');
  assert.equal(fitLabel('Nok', 10, true), 'Nok');
  assert.equal(fitLabel(name, 16, true), fitLabel(name, 16));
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
