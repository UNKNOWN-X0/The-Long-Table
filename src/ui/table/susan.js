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

export function fitLabel(text, count) {
  const { font, length } = plateFor(count);
  const room = Math.max(3, Math.floor((length - 16) / (font * GLYPH)));
  const chars = clusters(text);
  return chars.length <= room ? text : `${chars.slice(0, room - 1).join('').trimEnd()}…`;
}
