/**
 * Naming a role on screen (#153). A built-in role's name and face live in
 * src/i18n and the icon set; a table's own role carries its name and emoji on
 * its card, which travels in the game's config.
 */

import { roleSpec } from '../../core/engine.js';
import { OWN_PREFIX } from '../../core/roles/card.js';
import { RoleGlyph } from '../../ui/primitives/RoleGlyph.jsx';
import { ROLE_ICONS } from '../../ui/icons/roleIcons.jsx';

export const isOwnRole = (id) => String(id ?? '').startsWith(OWN_PREFIX);

/** A role's name in this phone's language, or the name a table gave its own. */
export function roleName(t, id, cards) {
  const card = isOwnRole(id) ? roleSpec(id, cards) : null;
  return card ? card.name : t(`role.${id}`);
}

/** A role's face: the icon for a built-in role, the emoji for a table's own. */
export function RoleFace({ id, cards, size = 15 }) {
  const card = isOwnRole(id) ? roleSpec(id, cards) : null;
  if (!card) return <RoleGlyph role={id} size={size} />;
  const Drawn = ROLE_ICONS[card.icon];
  if (Drawn) return <Drawn size={size} />;
  return (
    <span className="role-emoji" style={{ fontSize: Math.round(size * 0.95) }} aria-hidden="true">
      {card.emoji}
    </span>
  );
}
