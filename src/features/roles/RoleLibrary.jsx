/**
 * The role library (#152): every special role on one shelf, built like the
 * word pack library. A row names the role and its side; tapping it shows what
 * their card says, how they win and what it pays, with a switch to put it in
 * this game.
 *
 * Everything shown is read off the role's card (#151), so a new role
 * describes itself here with no screen work. It lives inside the Roles sheet
 * and swaps list for detail in place, rather than stacking a second sheet:
 * Escape and a tap on the dimmed page then still close one thing.
 */

import { useState } from 'react';
import { ROLES, pointsFor } from '../../core/engine.js';
import { RoleGlyph } from '../../ui/primitives/RoleGlyph.jsx';
import { SettingRow } from '../../ui/primitives/Sheet.jsx';
import { OnOff } from '../../ui/primitives/Choices.jsx';
import { ChevronLeftIcon } from '../../ui/icons/index.jsx';

/** One plain sentence per fact, from the card alone. */
export function roleFacts(t, card) {
  const ending = card.endsGameWhenVotedOut;
  return [
    [t('roles.factSide'), t(`roles.side.${card.side}`)],
    [t('roles.factCard'), t(`roles.shows.${card.reveals ?? 'word'}`)],
    [t('roles.factWins'), ending ? t('roles.wins.votedOut') : t(`roles.wins.${card.side}`)],
    [t('roles.factScore'), ending ? t('roles.score.own', { count: pointsFor(ending.reason) }) : t(`roles.score.${card.side}`)],
  ];
}

export function RoleLibrary({ t, roles, onChange, disabled, blind }) {
  const [open, setOpen] = useState(null);
  const locked = disabled || blind;
  const set = (id, on) =>
    onChange({ roles: on ? [...roles.filter((r) => r !== id), id] : roles.filter((r) => r !== id) });
  const card = ROLES.find((role) => role.id === open);

  if (card) {
    const on = roles.includes(card.id);
    return (
      <div className="role-detail">
        <button type="button" className="btn ghost role-back" onClick={() => setOpen(null)}>
          <ChevronLeftIcon size={16} /> {t('common.back')}
        </button>
        <div className="role-detail-head">
          <RoleGlyph role={card.id} size={40} />
          <h3>{t(`role.${card.id}`)}</h3>
        </div>
        <p className="role-detail-tip">{t(`role.${card.id}Tip`)}</p>
        <dl className="role-facts">
          {roleFacts(t, card).map(([term, fact]) => (
            <div className="role-fact" key={term}>
              <dt>{term}</dt>
              <dd>{fact}</dd>
            </div>
          ))}
        </dl>
        <div className="setting-list">
          <SettingRow
            title={t('roles.inThisGame')}
            value={blind ? t('settings.lockedByBlind') : on ? t('roles.inThisGameOn') : t('roles.inThisGameOff')}
            control={<OnOff value={on} label={t(`role.${card.id}`)} disabled={locked} onChange={(v) => set(card.id, v)} />}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="role-library">
      <p className="hint">{blind ? t('settings.lockedByBlind') : t('tip.rolesLead')}</p>
      <section className="settings-group">
        <h4 className="settings-group-title">{t('roles.builtIn')}</h4>
        <div className="setting-list">
          {ROLES.map((role) => (
            <SettingRow
              key={role.id}
              icon={<RoleGlyph role={role.id} size={22} />}
              title={t(`role.${role.id}`)}
              value={`${t(`roles.side.${role.side}`)} · ${roles.includes(role.id) ? t('settings.on') : t('settings.off')}`}
              onOpen={() => setOpen(role.id)}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
