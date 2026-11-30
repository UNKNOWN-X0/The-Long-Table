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
 *              'cleared'   one plain crew member's name, known innocent
 *              'imposters' the imposters' names
 *   countsWhenCatching  optional, false for an imposters-side role that does
 *            not keep the imposters alive once the last imposter is caught
 *   endsGameWhenVotedOut  optional { winner, reason }: voting this role out
 *            ends the game and `winner` takes it
 *   score    optional { [reason]: points }, 0 to 5, for every ending this
 *            role brings to the table. Endings it only shares in (the crew's
 *            or the imposters' wins) pay the plain game's points.
 */

export const SIDES = ['crew', 'imposters', 'nobody'];
export const REVEALS = ['cleared', 'imposters'];
export const MAX_ROLE_POINTS = 5;

const KEYS = new Set(['id', 'side', 'reveals', 'countsWhenCatching', 'endsGameWhenVotedOut', 'score']);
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
