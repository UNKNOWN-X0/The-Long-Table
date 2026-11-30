/**
 * Every shared role in ./community must read, be unique, and be fair (#153):
 * it goes out to everybody, and a file is read less carefully than the game
 * reads it.
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { communityRoleId, readCommunityRole, roleFileFor } from './community-role.js';
import { ownBalanceProblems } from '../../core/roles/balance.mjs';
import '../../testing/ready.js';

const root = join(dirname(fileURLToPath(import.meta.url)), 'community');
const KEYS = new Set(['name', 'emoji', 'tip', 'by', 'side', 'reveals', 'points', 'turnsTo', 'turnsAfter', 'icon', 'bonus']);
const files = () => (existsSync(root) ? readdirSync(root).filter((f) => f.endsWith('.json')) : []);

test('every community role reads as a fair role, with nothing extra', () => {
  const ids = new Set();
  for (const file of files()) {
    assert.match(file, /^[a-z0-9-]+\.json$/, `${file}: lower case letters, digits and dashes`);
    const data = JSON.parse(readFileSync(join(root, file), 'utf8'));
    for (const key of Object.keys(data)) assert.ok(KEYS.has(key), `${file}: unknown field "${key}"`);
    const role = readCommunityRole(data, file.slice(0, -5));
    assert.ok(role, `${file}: not a role (a name, a side, and points 1 to 5 for one that plays alone)`);
    assert.ok(!ids.has(role.card.id), `${file}: two roles play as ${role.card.id}`);
    ids.add(role.card.id);
    assert.deepEqual(ownBalanceProblems(role.card), [], `${file} would tip the game`);
  }
});

test('a role file becomes a card with a fixed id, and back', () => {
  const file = { name: 'Night Owl', emoji: '🦉', tip: 'Stay quiet.', by: 'Sam', side: 'nobody', reveals: 'cleared', points: 2 };
  const { card, by } = readCommunityRole(file, 'night-owl');
  assert.equal(card.id, communityRoleId('night-owl'));
  assert.equal(by, 'Sam');
  assert.deepEqual(card.endsGameWhenVotedOut, { winner: card.id, reason: card.id });
  assert.deepEqual(card.score, { [card.id]: 2 });
  assert.deepEqual(roleFileFor(card, 'Sam'), file, 'what the add tool writes reads back the same');
  const crew = readCommunityRole({ name: 'Scout', emoji: '🧭', side: 'crew' }, 'scout').card;
  assert.equal(crew.score, undefined, 'a side role scores with its side');
});

test('anything that is not a role is refused', () => {
  for (const bad of [null, {}, { name: 'X', side: 'everyone' }, { name: '', side: 'crew' }, { name: 'Ghost', side: 'nobody', points: 9 }, { name: 'Ghost', side: 'nobody' }]) {
    assert.equal(readCommunityRole(bad, 'x'), null, JSON.stringify(bad));
  }
});
