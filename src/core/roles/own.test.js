/**
 * A table's own roles (#153): a card a table wrote plays like a built-in one,
 * travels in the config, is checked on the way in, and can be shared.
 */

import test from 'node:test';
import assert from 'node:assert/strict';

import { createGame, reduce, PHASE } from '../engine.js';
import { normaliseConfig } from '../rules.js';
import { decodeRole, encodeRole, makeOwnId, normaliseOwnCard, ownCardProblems } from './card.js';
import { ownBalanceProblems } from './balance.mjs';
import '../../testing/ready.js';

const loner = { id: 'own-ghost-abc12', name: 'Ghost', emoji: '👻', side: 'nobody', endsGameWhenVotedOut: { winner: 'own-ghost-abc12', reason: 'own-ghost-abc12' }, score: { 'own-ghost-abc12': 2 } };
const lookout = { id: 'own-lookout-x1', name: 'Lookout', emoji: '🔭', side: 'crew', reveals: 'cleared' };

const table = (config) => {
  let state = createGame({ scoring: true, imposterCount: 1, ...config });
  for (const name of ['Ann', 'Ben', 'Cal', 'Dee', 'Eli', 'Fay', 'Gus']) state = reduce(state, { type: 'ADD_PLAYER', name });
  return reduce(state, { type: 'START_GAME', seed: 11 });
};

test('an own card is checked: the right shape passes, anything else is dropped', () => {
  assert.deepEqual(ownCardProblems(loner), []);
  assert.deepEqual(ownCardProblems(lookout), []);
  assert.ok(ownCardProblems({ ...lookout, id: 'lookout' }).includes('ownId'), 'own ids start with own-');
  assert.ok(ownCardProblems({ ...lookout, name: '  ' }).includes('name'));
  assert.ok(ownCardProblems({ ...loner, endsGameWhenVotedOut: undefined, score: undefined }).includes('aloneNeedsEnding'));
  assert.ok(ownCardProblems({ ...lookout, score: { x: 1 } }).length > 0, 'a side role brings no ending of its own');
  assert.equal(normaliseOwnCard({ ...lookout, side: 'everyone' }), null);
  const config = normaliseConfig({ roleCards: [lookout, { ...lookout }, { nonsense: true }, loner], roles: [lookout.id, 'own-missing', 'jester'] });
  assert.deepEqual(config.roleCards.map((c) => c.id), [lookout.id, loner.id], 'valid, unique, in order');
  assert.deepEqual(config.roles, ['jester', lookout.id], 'only roles the table actually has');
  assert.equal('roleCards' in normaliseConfig({}), false, 'a plain game carries no key');
});

test('an own role is dealt, shown and plays: the lone ghost wins by being voted out', () => {
  let state = table({ roles: [loner.id], roleCards: [loner] });
  const ghost = Object.keys(state.roles).find((id) => state.roles[id] === loner.id);
  assert.ok(ghost, 'the ghost was dealt');
  for (const p of state.players) state = reduce(state, { type: 'MARK_REVEALED', playerId: p.id });
  state = reduce(state, { type: 'FORCE_VOTE' });
  state = reduce(state, { type: 'DECLARE_ELIMINATION', playerId: ghost });
  state = reduce(state, { type: 'CONTINUE' });
  assert.equal(state.phase, PHASE.GAME_OVER);
  assert.deepEqual(state.result, loner.endsGameWhenVotedOut);
  assert.deepEqual(state.lastWinners, [ghost], 'the ghost alone');
  assert.equal(state.lastAward, 2, 'paid what its own card says');
});

test('an own role that reveals a cleared name is shown one', () => {
  const state = table({ roles: [lookout.id], roleCards: [lookout] });
  assert.ok(Object.values(state.roles).includes(lookout.id));
  assert.ok(state.clearedId && !state.imposterIds.includes(state.clearedId), 'an innocent name');
});

test('a role travels as a share code and comes back the same card', () => {
  assert.deepEqual(decodeRole(encodeRole(loner)), loner);
  assert.deepEqual(decodeRole(` ${encodeRole(lookout).replace(/(.{10})/g, '$1\n')} `), lookout, 'line breaks from a chat app');
  assert.equal(decodeRole('ROLE1.bm9uc2Vuc2U'), null);
  assert.equal(decodeRole('IMP1.abc'), null);
  assert.match(makeOwnId('Night Owl!'), /^own-night-owl-[a-z0-9]+$/);
});

test('the balance check judges an own card: fair passes, lopsided is explained', () => {
  assert.deepEqual(ownBalanceProblems(lookout), []);
  // A traitor who knows the imposters and wins with them, on every table
  // size, is a second imposter: the check should say so in words.
  const traitor = { id: 'own-traitor-1', name: 'Traitor', emoji: '🗡️', side: 'imposters', reveals: 'imposters' };
  assert.deepEqual(ownBalanceProblems(traitor), [], 'one ally is within limits, like the sidekick');
  // The blocks are a safe menu, so no card can break today's limits; tighter
  // ones show the check at work and that it explains itself in words.
  const greedy = { ...loner, score: { [loner.id]: 5 } };
  assert.deepEqual(ownBalanceProblems(greedy), [], 'five points for a rare solo win is still fair');
  const strict = { maxSwing: 0.25, maxSoloWins: 0.05, maxPointsRatio: 0.5 };
  const problems = ownBalanceProblems(greedy, strict);
  assert.ok(problems.some((p) => /wins alone in \d+% of games/.test(p)), problems.join('\n'));
  assert.ok(problems.some((p) => /points a game/.test(p)), problems.join('\n'));
});
