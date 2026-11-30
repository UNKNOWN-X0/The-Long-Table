/**
 * The parts a table adds once the plain game is familiar: the optional roles,
 * and keeping score across the night.
 */

import { RoleLibrary } from '../../roles/RoleLibrary.jsx';

/** The Roles row's sheet: the role library (#152). */
export function Roles({ t, config, onChange, disabled, blind, roles }) {
  return (
    <RoleLibrary
      t={t}
      roles={roles ?? config.roles ?? []}
      roleCards={config.roleCards ?? []}
      onChange={onChange}
      disabled={disabled}
      blind={blind}
      wordLang={config.wordLang}
    />
  );
}
