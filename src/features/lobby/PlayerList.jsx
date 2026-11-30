/**
 * Who is at the table.
 */

import { RoleFace, roleName } from '../roles/names.jsx';
import { useT } from '../../i18n/index.jsx';
import { Avatar } from '../../ui/primitives/Avatar.jsx';
import { RoleGlyph } from '../../ui/primitives/RoleGlyph.jsx';

export function PlayerList({
  players,
  cards,
  eliminated = [],
  youId,
  hostId,
  imposterIds = [],
  roles = {},
  onRemove,
  won,
}) {
  const { t } = useT();
  const rolesKnown = imposterIds.length > 0;
  return (
    <div className="card flush players stagger">
      {players.map((p) => {
        const out = eliminated.includes(p.id);
        return (
          <div
            className={`player${out ? ' out' : ''}${won ? (won(p.id) ? ' won' : ' lost') : ''}`}
            key={p.id}
          >
            <Avatar name={p.name} dim={out} />
            <span className="player-name">{p.name}</span>
            {p.id === hostId && <span className="tag">{t('tag.host')}</span>}
            {p.id === youId && <span className="tag you">{t('tag.you')}</span>}
            {rolesKnown &&
              (imposterIds.includes(p.id) ? (
                <span className="tag imposter">{t('tag.imposter')}</span>
              ) : roles[p.id] ? (
                // At the end everyone finds out who was quietly what.
                <span className={`tag role-${roles[p.id]}`}>
                  <RoleFace id={roles[p.id]} cards={cards} size={13} /> {roleName(t, roles[p.id], cards)}
                </span>
              ) : (
                <span className="tag crew">{t('tag.crew')}</span>
              ))}
            {onRemove && p.id !== hostId && (
              <button className="btn-link" onClick={() => onRemove(p.id)}>
                {t('common.remove')}
              </button>
            )}
          </div>
        );
      })}
      {players.length === 0 && (
        <div className="player">
          <span className="hint">{t('lobby.nobody')}</span>
        </div>
      )}
    </div>
  );
}

