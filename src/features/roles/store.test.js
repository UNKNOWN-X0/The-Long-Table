/**
 * Your roles on this phone (#153): saved and read back, junk dropped, and a
 * phone that refuses storage (private mode) costs nothing but the memory.
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import { OWN_ROLES_KEY, OWN_ROLES_VERSION, loadOwnRoles, saveOwnRoles } from './store.js';

const memory = () => {
  const data = new Map();
  return { getItem: (k) => data.get(k) ?? null, setItem: (k, v) => data.set(k, String(v)), data };
};
const owl = { id: 'own-owl-1', name: 'Night Owl', emoji: '🦉', side: 'crew', reveals: 'cleared' };

test('saved roles read back as the same cards, under a version', () => {
  const storage = memory();
  saveOwnRoles([owl], storage);
  assert.deepEqual(loadOwnRoles(storage), [owl]);
  assert.equal(JSON.parse(storage.data.get(OWN_ROLES_KEY)).v, OWN_ROLES_VERSION);
});

test('anything that is not a card is dropped, and nothing saved is nothing', () => {
  const storage = memory();
  assert.deepEqual(loadOwnRoles(storage), []);
  storage.setItem(OWN_ROLES_KEY, JSON.stringify({ v: 1, roles: [owl, { id: 'own-x', side: 'everyone' }, 'nonsense'] }));
  assert.deepEqual(loadOwnRoles(storage), [owl]);
  storage.setItem(OWN_ROLES_KEY, '{not json');
  assert.deepEqual(loadOwnRoles(storage), []);
  storage.setItem(OWN_ROLES_KEY, JSON.stringify([owl]));
  assert.deepEqual(loadOwnRoles(storage), [owl], 'a bare list from an early shape still reads');
});

test('a phone that refuses storage loses the roles, not the game', () => {
  const refusing = { getItem: () => { throw new Error('denied'); }, setItem: () => { throw new Error('denied'); } };
  assert.deepEqual(loadOwnRoles(refusing), []);
  assert.doesNotThrow(() => saveOwnRoles([owl], refusing));
});
