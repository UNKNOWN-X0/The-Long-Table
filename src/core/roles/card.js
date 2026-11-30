/**
 * What a role card may say (#151).
 *
 * A role is data, never code: a card picks from a fixed set of building
 * blocks the engine already knows how to play. That is what lets roles come
 * from anywhere later (a table's own, the community) without any of them
 * being able to break a game or leak a secret: a card can only ask for what
 * this file allows.
 *
 *   id       lower-case letters, digits and dashes
 *   side     'crew', 'imposters', or 'nobody' (wins alone)
 *   reveals  optional, what the card shows beyond the word:
 *              'cleared'    one plain crew member's name, known innocent
 *              'imposters'  the imposters' names
 *              'misleading' a crew role whose card looks exactly like the
 *                           Detective's, but the "innocent" name it is
 *                           shown is an imposter's
 *   bonus    optional, 1 to 3: extra points on top of its side's win for a
 *            crew or imposters role among the winners; a role that turns
 *            gets it only if the game ended after it turned
 *   turnsTo, turnsAfter  optional, together: a crew or imposters role that
 *            plays for `turnsTo` from round `turnsAfter + 1` (1 to 5); once
 *            it turns to the imposters it is told who they are
 *   countsWhenCatching  optional, false for an imposters-side role that does
 *            not keep the imposters alive once the last imposter is caught
 *   endsGameWhenVotedOut  optional { winner, reason }: voting this role out
 *            ends the game and `winner` takes it
 *   score    optional { [reason]: points }, 0 to 5, for every ending this
 *            role brings to the table. Endings it only shares in (the crew's
 *            or the imposters' wins) pay the plain game's points.
 *
 * A table's own role (#153) is the same card plus the words a built-in role
 * keeps in src/i18n: `name`, `emoji` (or a Lucide `icon` from
 * ROLE_ICON_NAMES, shown instead) and an optional `tip`. Its id starts with
 * `own-`, so it never clashes with a built-in one.
 */

import { ROLE_ICON_NAMES } from './icons.js';

export const SIDES = ['crew', 'imposters', 'nobody'];
export const REVEALS = ['cleared', 'imposters', 'misleading'];
export const MAX_ROLE_POINTS = 5;

const KEYS = new Set(['id', 'side', 'reveals', 'countsWhenCatching', 'endsGameWhenVotedOut', 'score', 'name', 'emoji', 'tip', 'turnsTo', 'turnsAfter', 'icon', 'bonus']);
export const MAX_BONUS = 3;
export const MAX_TURN_AFTER = 5;
const ID = /^[a-z][a-z0-9-]{1,23}$/;
const isPoints = (n) => Number.isInteger(n) && n >= 0 && n <= MAX_ROLE_POINTS;

/** Everything wrong with a card, as short codes; an empty list is a playable card. */
export function cardProblems(card) {
  if (!card || typeof card !== 'object' || Array.isArray(card)) return ['notACard'];
  const problems = [];
  for (const [key, value] of Object.entries(card)) {
    if (!KEYS.has(key)) problems.push(`unknownField:${key}`);
    if (typeof value === 'function') problems.push(`code:${key}`);
  }
  if (!ID.test(String(card.id ?? ''))) problems.push('id');
  if (!SIDES.includes(card.side)) problems.push('side');
  if (card.reveals !== undefined && !REVEALS.includes(card.reveals)) problems.push('reveals');
  if (card.countsWhenCatching !== undefined && typeof card.countsWhenCatching !== 'boolean') {
    problems.push('countsWhenCatching');
  }
  if (card.icon !== undefined && !ROLE_ICON_NAMES.includes(card.icon)) problems.push('icon');
  if (card.bonus !== undefined && (!Number.isInteger(card.bonus) || card.bonus < 1 || card.bonus > MAX_BONUS || card.side === 'nobody')) problems.push('bonus');
  if (card.reveals === 'misleading' && card.side !== 'crew') problems.push('misleadingNeedsCrew');
  if (card.turnsTo !== undefined || card.turnsAfter !== undefined) {
    const turns = ['crew', 'imposters'].includes(card.turnsTo) && card.turnsTo !== card.side && card.side !== 'nobody';
    const after = Number.isInteger(card.turnsAfter) && card.turnsAfter >= 1 && card.turnsAfter <= MAX_TURN_AFTER;
    if (!turns || !after) problems.push('turns');
  }
  const score = card.score ?? {};
  if (typeof score !== 'object' || Array.isArray(score)) problems.push('score');
  else for (const [reason, points] of Object.entries(score)) if (!isPoints(points)) problems.push(`points:${reason}`);
  const ending = card.endsGameWhenVotedOut;
  if (ending !== undefined) {
    if (!ending || !ID.test(String(ending.winner ?? '')) || !ID.test(String(ending.reason ?? ''))) {
      problems.push('ending');
    } else if (!(ending.reason in score)) {
      problems.push(`unscoredEnding:${ending.reason}`);
    }
  }
  return problems;
}

/* ------------------------------------------------------------------ *
 * A table's own roles (#153)
 * ------------------------------------------------------------------ */

export const OWN_PREFIX = 'own-';
export const OWN_LIMITS = { name: 24, emoji: 4, tip: 120, perGame: 4, saved: 12 };
const tidy = (s, max) => String(s ?? '').replace(/\s+/g, ' ').trim().slice(0, max);

/** Everything wrong with a table's own card; built-in cards use cardProblems alone. */
export function ownCardProblems(card) {
  const problems = cardProblems(card);
  if (problems.includes('notACard')) return problems;
  if (!String(card.id ?? '').startsWith(OWN_PREFIX)) problems.push('ownId');
  if (!tidy(card.name, OWN_LIMITS.name)) problems.push('name');
  // Alone means alone: the only way to win is the ending it brings, which is
  // its own name, and which it alone scores. A side role shares its side's.
  const ending = card.endsGameWhenVotedOut;
  if (card.side === 'nobody') {
    if (!ending || ending.winner !== card.id || ending.reason !== card.id) problems.push('aloneNeedsEnding');
  } else if (ending || Object.keys(card.score ?? {}).length > 0) {
    problems.push('sideHasNoEnding');
  }
  return problems;
}

/** A clean copy of a table's own card, or null when it is not one. */
export function normaliseOwnCard(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const card = {
    id: tidy(raw.id, 32),
    name: tidy(raw.name, OWN_LIMITS.name),
    emoji: tidy(raw.emoji, OWN_LIMITS.emoji) || '🎭',
    side: raw.side,
  };
  if (ROLE_ICON_NAMES.includes(raw.icon)) card.icon = raw.icon;
  const tip = tidy(raw.tip, OWN_LIMITS.tip);
  if (tip) card.tip = tip;
  if (raw.reveals !== undefined) card.reveals = raw.reveals;
  if (typeof raw.countsWhenCatching === 'boolean') card.countsWhenCatching = raw.countsWhenCatching;
  if (raw.bonus !== undefined) card.bonus = raw.bonus;
  if (raw.turnsTo !== undefined) card.turnsTo = raw.turnsTo;
  if (raw.turnsAfter !== undefined) card.turnsAfter = raw.turnsAfter;
  if (raw.endsGameWhenVotedOut) {
    card.endsGameWhenVotedOut = { winner: String(raw.endsGameWhenVotedOut.winner ?? ''), reason: String(raw.endsGameWhenVotedOut.reason ?? '') };
  }
  if (raw.score && typeof raw.score === 'object') card.score = { ...raw.score };
  return ownCardProblems(card).length === 0 ? card : null;
}

/** The table's own cards from a config: valid ones only, no duplicates, at most a few. */
export function ownRoleCards(list) {
  if (!Array.isArray(list)) return [];
  const seen = new Set();
  const cards = [];
  for (const raw of list) {
    const card = normaliseOwnCard(raw);
    if (!card || seen.has(card.id)) continue;
    seen.add(card.id);
    cards.push(card);
    if (cards.length >= OWN_LIMITS.perGame) break;
  }
  return cards;
}

/** A fresh id for a role somebody is writing. */
export const makeOwnId = (name) => {
  const slug = String(name ?? '').toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 12);
  return `${OWN_PREFIX}${slug || 'role'}-${Math.random().toString(36).slice(2, 7)}`;
};

/* Share codes: like a pack's, a prefix and the card as base64url JSON. */
const ROLE_CODE = 'ROLE1.';
const toB64 = (text) => {
  const bytes = new TextEncoder().encode(text);
  let bin = '';
  for (const b of bytes) bin += String.fromCharCode(b);
  return (typeof btoa === 'function' ? btoa(bin) : Buffer.from(bytes).toString('base64')).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
};
const fromB64 = (code) => {
  const b64 = code.replace(/-/g, '+').replace(/_/g, '/');
  const bin = typeof atob === 'function' ? atob(b64) : Buffer.from(b64, 'base64').toString('binary');
  return new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0)));
};

export const encodeRole = (card) => ROLE_CODE + toB64(JSON.stringify(card));

/** Reads a role code back into a card, or null; whitespace from chat apps is ignored. */
export function decodeRole(code) {
  const trimmed = String(code ?? '').replace(/\s+/g, '');
  if (!trimmed.startsWith(ROLE_CODE)) return null;
  try {
    return normaliseOwnCard(JSON.parse(fromB64(trimmed.slice(ROLE_CODE.length))));
  } catch {
    return null;
  }
}
