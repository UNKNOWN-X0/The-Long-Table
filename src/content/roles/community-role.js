/**
 * Reading one community role file (src/content/roles/community/*.json, #153).
 *
 * Kept apart from community.js, which finds the files through Vite, so the
 * tests and the add tool can read a role in Node. The file says what a person
 * would: a name, an emoji, a side, what their card shows, and for a role that
 * plays alone, what being voted out pays. It becomes a role card with a fixed
 * id, so a table that switches it on plays the same card on every phone.
 * Anything that is not a role comes back null.
 */

import { normaliseOwnCard } from '../../core/roles/card.js';

export const CREDIT_MAX = 40;
const clean = (s) => String(s ?? '').replace(/\s+/g, ' ').trim();

/** The id a community role plays under: own-c-<file name>. */
export const communityRoleId = (slug) => `own-c-${slug}`.slice(0, 32);

/** The file's fields, from a card (what the add tool writes). */
export function roleFileFor(card, by) {
  return {
    name: card.name,
    emoji: card.emoji,
    ...(card.icon ? { icon: card.icon } : {}),
    ...(card.tip ? { tip: card.tip } : {}),
    ...(by ? { by } : {}),
    side: card.side,
    ...(card.reveals ? { reveals: card.reveals } : {}),
    ...(card.turnsTo ? { turnsTo: card.turnsTo, turnsAfter: card.turnsAfter } : {}),
    ...(card.bonus ? { bonus: card.bonus } : {}),
    ...(card.side === 'nobody' ? { points: Object.values(card.score ?? {})[0] } : {}),
  };
}

/** A role file as a card the game plays, with its credit, or null. */
export function readCommunityRole(data, slug) {
  if (!data || typeof data !== 'object') return null;
  const id = communityRoleId(slug);
  const card = normaliseOwnCard({
    id,
    name: data.name,
    emoji: data.emoji,
    icon: data.icon,
    tip: data.tip,
    side: data.side,
    ...(data.reveals ? { reveals: data.reveals } : {}),
    ...(data.turnsTo !== undefined ? { turnsTo: data.turnsTo, turnsAfter: data.turnsAfter } : {}),
    ...(data.bonus !== undefined ? { bonus: data.bonus } : {}),
    ...(data.side === 'nobody' ? { endsGameWhenVotedOut: { winner: id, reason: id }, score: { [id]: data.points } } : {}),
  });
  if (!card) return null;
  const by = clean(data.by).slice(0, CREDIT_MAX);
  return { card, by: by || null };
}
