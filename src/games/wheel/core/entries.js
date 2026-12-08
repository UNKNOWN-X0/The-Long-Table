/**
 * The list on the wheel: cleaning what the group typed, and taking one out.
 *
 * Plain functions on plain arrays of strings: no React, no DOM, no clock.
 *
 * Over-limit input, decided here once (#203):
 *  - An entry longer than 40 characters is cut to 40 (counted in characters,
 *    not UTF-16 units, so an emoji is never split in half). Nothing is lost
 *    that the screen could not show anyway.
 *  - A list longer than 16 is NOT trimmed. `cleanEntries` keeps every entry
 *    and `canSpin` refuses it with `TOO_MANY`, so the group is told and
 *    chooses what to remove instead of losing entries silently.
 *  - Duplicates stay as separate entries: the group typed them, and two
 *    slices for the same name is a way of giving it better odds.
 */

import { TOO_FEW, TOO_MANY } from './errors.js';

export const MIN_ENTRIES = 2;
export const MAX_ENTRIES = 16;
export const MAX_LENGTH = 40;

/** Trim each entry, drop blanks and non-text, cut long ones; order is kept. */
export function cleanEntries(list) {
  if (!Array.isArray(list)) return [];
  return list
    .filter((item) => typeof item === 'string')
    .map((item) => Array.from(item.trim()).slice(0, MAX_LENGTH).join('').trim())
    .filter((item) => item !== '');
}

/** Why the wheel cannot turn yet: a code, or `null` when it can. */
export function spinProblem(entries) {
  if (entries.length < MIN_ENTRIES) return { code: TOO_FEW, params: { min: MIN_ENTRIES } };
  if (entries.length > MAX_ENTRIES) return { code: TOO_MANY, params: { max: MAX_ENTRIES } };
  return null;
}

/** Two to sixteen entries. */
export const canSpin = (entries) => spinProblem(entries) === null;

/**
 * The list without the entry at `index`, as a new array ("Remove and spin
 * again"). An index that is not an entry leaves the list as it was.
 */
export function without(entries, index) {
  return entries.filter((_, i) => i !== index);
}
