/**
 * The roles players shared for everybody (#153), as the site sees them: files
 * in ./community, merged through a reviewed pull request and shipped with the
 * site, so reading them asks nothing of GitHub while anybody plays.
 */

import { readCommunityRole } from './community-role.js';

/** Where somebody shares a role: the issue form, with their code filled in. */
export const SHARE_ROLE_URL = 'https://github.com/UNKNOWN-X0/The-Long-Table/issues/new?template=share-a-role.yml';

export const shareRoleLink = (code, name) =>
  SHARE_ROLE_URL + '&title=' + encodeURIComponent('[Role] ' + name) + '&code=' + encodeURIComponent(code);

const files = import.meta.glob('./community/*.json', { import: 'default' });
let cache = null;

/** Every community role, sorted by name: [{ card, by }]. */
export function loadCommunityRoles() {
  if (!cache) {
    cache = Promise.all(
      Object.entries(files).map(async ([path, load]) =>
        readCommunityRole(await load(), path.slice('./community/'.length, -'.json'.length)),
      ),
    ).then((roles) => roles.filter(Boolean).sort((a, b) => a.card.name.localeCompare(b.card.name)));
  }
  return cache;
}
