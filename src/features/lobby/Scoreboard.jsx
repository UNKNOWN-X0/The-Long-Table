/**
 * The night so far, and what each way of winning pays.
 */

import { WIN_REASONS, enabledRoles, pointsFor } from '../../core/engine.js';
import { RoleFace, roleName } from '../roles/names.jsx';
import { useT } from '../../i18n/index.jsx';
import { Avatar } from '../../ui/primitives/Avatar.jsx';

/**
 * The night's score.
 *
 * Ordered by points, and a player on zero still appears — a scoreboard that
 * hides the person who has not scored is a scoreboard nobody wants to be on.
 * `gained` marks who just scored, so the end of a game shows what changed
 * rather than only where things stand.
 */
export function Scoreboard({ players, scores = {}, gained = [], award = 1, bonus = {}, onClear }) {
  const { t } = useT();
  const rows = players
    .map((p) => ({ ...p, points: scores[p.id] || 0 }))
    .sort((a, b) => b.points - a.points || a.name.localeCompare(b.name));
  const top = rows[0]?.points ?? 0;

  return (
    <div className="card stack tight">
      <div className="row" style={{ alignItems: 'center' }}>
        <h2 className="settings-group-title grow">{t('score.title')}</h2>
        {onClear && top > 0 && (
          <button className="btn-link" onClick={onClear}>
            {t('score.clear')}
          </button>
        )}
      </div>

      {top === 0 ? (
        <p className="hint">{t('score.nobody')}</p>
      ) : (
        <div className="scoreboard stagger">
          {rows.map((row) => (
            <div className={`score-row${row.points === top ? ' leader' : ''}`} key={row.id}>
              <Avatar name={row.name} />
              <span className="grow">{row.name}</span>
              {gained.includes(row.id) && (
                <span className="score-gain">{t('score.gained', { count: award + (bonus[row.id] ?? 0) })}</span>
              )}
              <b className="score-points">{t('score.points', { count: row.points })}</b>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/**
 * What each way of winning pays.
 *
 * Shown in the lobby while scoring is on, because a rule that changes how
 * people play has to be visible before they play — an imposter deciding
 * whether to call needs to know it is worth three.
 *
 * Under the plain endings, every role switched on for this game says how it
 * wins and what that pays (#165): its own points for a role that wins alone,
 * otherwise the side it scores with. A role that is not in the game is not
 * listed, so the list grows as roles are added.
 */
export function WinValues({ roles = [], roleCards = [] }) {
  const { t } = useT();
  const rows = Object.entries(WIN_REASONS)
    .map(([reason, spec]) => [reason, spec.points])
    .sort((a, b) => b[1] - a[1]);
  const inGame = enabledRoles(roles, roleCards);
  const roleRow = (card) => {
    const name = roleName(t, card.id, roleCards);
    const ending = card.endsGameWhenVotedOut;
    if (ending) return [t('score.worth.roleVotedOut', { name }), t('score.points', { count: pointsFor(ending.reason, roleCards) })];
    // No words in "+2", so nothing to translate.
    const plus = (text) => (card.bonus ? `${text} +${card.bonus}` : text);
    if (card.turnsTo) return [t('score.worth.roleTurns', { name }), plus(t('score.likeTheirSide'))];
    return [t(`score.worth.roleSide.${card.side}`, { name }), plus(t(`score.likeSide.${card.side}`))];
  };
  return (
    <div className="card stack tight">
      <h2 className="settings-group-title">{t('score.worth')}</h2>
      <div className="worth">
        {rows.map(([reason, points]) => (
          <div className="worth-row" key={reason}>
            <span className="grow">{t(`score.worth.${reason}`)}</span>
            <b>{t('score.points', { count: points })}</b>
          </div>
        ))}
      </div>
      {inGame.length > 0 && (
        <>
          <h3 className="worth-heading">{t('score.worthRoles')}</h3>
          <div className="worth">
            {inGame.map((card) => {
              const [what, pays] = roleRow(card);
              return (
                <div className="worth-row worth-role" key={card.id}>
                  <RoleFace id={card.id} cards={roleCards} size={18} />
                  <span className="grow">{what}</span>
                  <b>{pays}</b>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
