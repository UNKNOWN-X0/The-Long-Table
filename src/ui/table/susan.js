/**
 * The Lazy Susan's arithmetic: where each slice sits, how far to turn so the
 * pointer lands inside one, how long the spin takes, and how much of an
 * entry fits on its plate.
 *
 * Plain functions, so they load without a browser and a test can check them
 * (`susan.test.js`). Angles are degrees, clockwise from the top, where the
 * pointer is.
 */

/** The wheel is drawn in a 400-unit square; the turntable's radius in it. */
export const SIZE = 400;
export const RADIUS = 190;
/** The brass cap in the middle, and the least a plate leaves round it. */
export const HUB = 34;

const MIN_OFFSET = 0.15;
const MAX_OFFSET = 0.85;
export const SPIN_BEZIER = Object.freeze([0.12, 0.6, 0.12, 1]);
const [SPIN_X1, SPIN_Y1, SPIN_X2, SPIN_Y2] = SPIN_BEZIER;
const CLACK_GAP_MS = 40;
export const FLICK_WINDOW_MS = 80;

/** The pointer's angle clockwise from the top of the disc. */
export function angleFrom(cx, cy, x, y) {
  const angle = Math.atan2(x - cx, cy - y) * 180 / Math.PI;
  return (angle + 360) % 360;
}

/** The equivalent of angle nearest the previous, possibly multi-lap angle. */
export function unwrapAngle(angle, previous) {
  return previous + ((angle - previous + 180) % 360 + 360) % 360 - 180;
}

/** Signed degrees per second from unwrapped, timestamped pointer samples. */
export function angularSpeed(samples) {
  if (samples.length < 2) return 0;
  const last = samples.at(-1);
  const cutoff = Math.max(samples[0].time, last.time - FLICK_WINDOW_MS);
  if (last.time <= cutoff) return 0;
  const next = samples.findIndex(({ time }) => time >= cutoff);
  const first = samples[next];
  const before = samples[next - 1];
  // Interpolate the angle at the cutoff when it falls between events.
  const start = before
    ? before.angle + (first.angle - before.angle) * (cutoff - before.time) / (first.time - before.time)
    : first.angle;
  return (last.angle - start) * 1000 / (last.time - cutoff);
}

/** The angle of the middle of slice `index` out of `count`. */
export const centerOf = (index, count) => ((index + 0.5) * 360) / count;

/**
 * The turntable's turn, in degrees, that brings slice `index` under the
 * pointer, starting from wherever it stopped last time. `offset` is a share
 * of the slice measured from its start, kept clear of both seams. The disc
 * turns forward by at least `laps` whole circles.
 */
export function turnFor(current, index, count, { laps = 5, offset = 0.5 } = {}) {
  const inside = Math.min(MAX_OFFSET, Math.max(MIN_OFFSET, offset));
  const angle = ((index + inside) * 360) / count;
  const rest = ((-angle - current) % 360 + 360) % 360;
  return current + laps * 360 + rest;
}

/** Draw a resting offset and four to six whole laps from the caller's RNG. */
export function landingFor(rng) {
  const offset = MIN_OFFSET + (MAX_OFFSET - MIN_OFFSET) * rng();
  const laps = 4 + Math.floor(rng() * 3);
  return { offset, laps };
}

/** Scale the five-lap base time by laps / 5, bounded to 3–4.5 seconds. */
export function spinMs(laps, baseMs) {
  return Math.min(4500, Math.max(3000, (baseMs * laps) / 5));
}

function bezierCoordinate(u, first, second) {
  const rest = 1 - u;
  return 3 * rest * rest * u * first + 3 * rest * u * u * second + u * u * u;
}

/** Find the curve parameter at a given time or progress on a monotonic axis. */
function bezierParameter(value, first, second) {
  if (value === 0 || value === 1) return value;
  let low = 0;
  let high = 1;
  for (let step = 0; step < 40; step += 1) {
    const mid = (low + high) / 2;
    if (bezierCoordinate(mid, first, second) < value) low = mid;
    else high = mid;
  }
  return (low + high) / 2;
}

/** The progress at elapsed fraction t of the CSS --ease-spin transition. */
export function spinProgress(t) {
  return bezierCoordinate(bezierParameter(t, SPIN_X1, SPIN_X2), SPIN_Y1, SPIN_Y2);
}

/** Times at which each seam in a forward turn passes the fixed pointer. */
export function seamTimes(from, to, count, durationMs) {
  if (to <= from || count < 2 || durationMs <= 0) return [];
  const start = (from * count) / 360;
  const end = (to * count) / 360;
  const times = [];
  for (let seam = Math.floor(start) + 1; seam <= Math.floor(end); seam += 1) {
    const progress = (seam - start) / (end - start);
    const u = bezierParameter(progress, SPIN_Y1, SPIN_Y2);
    const time = bezierCoordinate(u, SPIN_X1, SPIN_X2) * durationMs;
    if (times.length === 0 || time - times.at(-1) >= CLACK_GAP_MS) times.push(time);
  }
  return times;
}

/** Which slice is under the pointer after a turn of `turn` degrees. */
export function sliceAt(turn, count) {
  const here = ((-turn % 360) + 360) % 360;
  return Math.floor((here / 360) * count) % count;
}

/** A point on a circle of radius `r` about the middle, at `angle`. */
const point = (r, angle) => {
  const a = (angle * Math.PI) / 180;
  return [SIZE / 2 + r * Math.sin(a), SIZE / 2 - r * Math.cos(a)];
};

/** The path of one wedge of the turntable. One slice is the whole disc. */
export function wedge(index, count, r = RADIUS) {
  if (count < 2) {
    const mid = SIZE / 2;
    return `M${mid} ${mid - r}A${r} ${r} 0 1 1 ${mid} ${mid + r}A${r} ${r} 0 1 1 ${mid} ${mid - r}Z`;
  }
  const from = (index * 360) / count;
  const to = ((index + 1) * 360) / count;
  const [x1, y1] = point(r, from);
  const [x2, y2] = point(r, to);
  const large = to - from > 180 ? 1 : 0;
  const mid = SIZE / 2;
  return `M${mid} ${mid}L${x1.toFixed(2)} ${y1.toFixed(2)}A${r} ${r} 0 ${large} 1 ${x2.toFixed(2)} ${y2.toFixed(2)}Z`;
}

/**
 * The plate that carries an entry's name, along the slice's own radius: from
 * `inner` out to `outer`, `thick` across, and the text size that fits.
 *
 * The plate is a plain rectangle, so it must not poke out of the slice at its
 * inner end, where the slice is narrowest: `inner` is pushed out until the
 * inner corners are inside it. Fewer slices get a bigger type, up to 18.
 */
export function plateFor(count) {
  const slice = count < 2 ? 180 : 360 / count;
  const font = count <= 6 ? 18 : count <= 10 ? 17 : 16;
  const thick = Math.min(34, font + 11);
  const reach = thick / 2 / Math.tan(((slice / 2) * Math.PI) / 180);
  const inner = Math.max(HUB + 10, Math.min(reach + 4, RADIUS * 0.5));
  const outer = RADIUS - 16;
  return { font, thick, inner, outer, length: outer - inner };
}

export const PLATE_EMBLEM_SIZE = 22;
const PLATE_EMBLEM_GAP = 3;

export function plateEmblemSpace(count, hasEmblem) {
  return hasEmblem && count <= 10 ? PLATE_EMBLEM_SIZE + PLATE_EMBLEM_GAP : 0;
}

/** Roughly how wide a character is, as a share of the font size. */
const GLYPH = 0.62;

/**
 * The entry as it is shown on its plate: whole when it fits, otherwise cut
 * with an ellipsis. Counted and cut in grapheme clusters, what a reader sees
 * as one character (an emoji, a family emoji, a Thai consonant with its vowel
 * and tone marks), so a cut never strands a combining mark. The budget comes
 * from the plate's length, since an SVG text has no ellipsis of its own.
 */
const clusters = typeof Intl !== 'undefined' && Intl.Segmenter
  ? (text) => Array.from(new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(text), (part) => part.segment)
  : (text) => Array.from(text);

export function fitLabel(text, count, hasEmblem = false) {
  const { font, length } = plateFor(count);
  const labelLength = length - 16 - plateEmblemSpace(count, hasEmblem);
  const room = Math.max(3, Math.floor(labelLength / (font * GLYPH)));
  const chars = clusters(text);
  return chars.length <= room ? text : `${chars.slice(0, room - 1).join('').trimEnd()}…`;
}
