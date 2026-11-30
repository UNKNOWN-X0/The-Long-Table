/**
 * The roles a table wrote, kept on this phone (#153), like custom packs.
 * Versioned from the start; anything that does not read back as a card is
 * dropped rather than breaking the library.
 */

import { OWN_LIMITS, normaliseOwnCard } from '../../core/roles/card.js';

export const OWN_ROLES_KEY = 'imposter.roles';
export const OWN_ROLES_VERSION = 1;

export function loadOwnRoles(storage = globalThis.localStorage) {
  try {
    const data = JSON.parse(storage?.getItem(OWN_ROLES_KEY) ?? 'null');
    const list = Array.isArray(data) ? data : data?.roles;
    if (!Array.isArray(list)) return [];
    return list.map(normaliseOwnCard).filter(Boolean).slice(0, OWN_LIMITS.saved);
  } catch {
    return [];
  }
}

export function saveOwnRoles(cards, storage = globalThis.localStorage) {
  try {
    storage?.setItem(OWN_ROLES_KEY, JSON.stringify({ v: OWN_ROLES_VERSION, roles: cards.slice(0, OWN_LIMITS.saved) }));
  } catch {
    /* private mode: they last as long as the page */
  }
}
