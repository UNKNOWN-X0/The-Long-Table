/**
 * Role cards (#151): every shipped role is a valid card of data, the
 * validator refuses what a card must never carry, and no role tips the game.
 */

import test from 'node:test';
import assert from 'node:assert/strict';

import { ROLES } from './index.js';
import { cardProblems, MAX_ROLE_POINTS } from './card.js';
import { balanceProblems } from './balance.mjs';
import '../../testing/ready.js';

test('every shipped role is a valid card, and only data', () => {
  for (const role of ROLES) assert.deepEqual(cardProblems(role), [], role.id);
});

test('a card cannot carry code, unknown fields, or a side that does not exist', () => {
  const base = { id: 'mole', side: 'crew' };
  assert.deepEqual(cardProblems(base), []);
  assert.ok(cardProblems({ ...base, deal: () => ({}) }).includes('code:deal'));
  assert.ok(cardProblems({ ...base, peek: true }).includes('unknownField:peek'));
  assert.ok(cardProblems({ ...base, side: 'everyone' }).includes('side'));
  assert.ok(cardProblems({ ...base, reveals: 'the word' }).includes('reveals'));
  assert.ok(cardProblems({ ...base, id: 'Bad Id' }).includes('id'));
  assert.deepEqual(cardProblems(null), ['notACard']);
});

test('an ending a card brings must say what it pays, within the limit', () => {
  const ending = { winner: 'mole', reason: 'mole' };
  assert.ok(cardProblems({ id: 'mole', side: 'nobody', endsGameWhenVotedOut: ending }).includes('unscoredEnding:mole'));
  assert.deepEqual(cardProblems({ id: 'mole', side: 'nobody', endsGameWhenVotedOut: ending, score: { mole: 2 } }), []);
  assert.ok(
    cardProblems({ id: 'mole', side: 'nobody', endsGameWhenVotedOut: ending, score: { mole: MAX_ROLE_POINTS + 1 } }).includes('points:mole'),
  );
});

test('no shipped role tips the game', () => {
  // Thousands of quick random games per role, against the plain game at the
  // same table size: see BALANCE in balance.mjs for the limits and why.
  for (const role of ROLES) {
    const solo = role.side === 'nobody' ? role.endsGameWhenVotedOut?.winner : undefined;
    assert.deepEqual(balanceProblems(role.id, { solo }), [], role.id);
  }
});

test('a card may name exactly the icons that are drawn, and nothing else', async () => {
  const { readFileSync } = await import('node:fs');
  const { ROLE_ICON_NAMES } = await import('./icons.js');
  const drawn = [...readFileSync(new URL('../../ui/icons/roleIcons.jsx', import.meta.url), 'utf8').matchAll(/^ {2}'([a-z0-9-]+)': \(p\) =>/gm)].map((m) => m[1]);
  assert.deepEqual(drawn, ROLE_ICON_NAMES, 'roleIcons.jsx and icons.js list the same icons');
  const base = { id: 'mole', side: 'crew' };
  assert.deepEqual(cardProblems({ ...base, icon: 'ghost' }), []);
  assert.ok(cardProblems({ ...base, icon: 'rocket' }).includes('icon'), 'an icon the game does not draw');
});
