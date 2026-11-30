/**
 * The role library (#152, #153): every role on a shelf, built like the word
 * pack library. "Built in" and "Your roles" are rows; tapping one shows what
 * their card says, how they win and what it pays, with a switch to put it in
 * this game. A table can write its own role from the safe building blocks
 * (#151), share it as a code, and read somebody else's code.
 *
 * Everything shown is read off the role's card, so a new role describes
 * itself here with no screen work. It lives inside the Roles sheet and swaps
 * views in place rather than stacking sheets, so Escape and a tap on the
 * dimmed page still close one thing.
 */

import { useEffect, useState } from 'react';
import { ROLES, pointsFor } from '../../core/engine.js';
import { OWN_LIMITS, decodeRole, encodeRole, makeOwnId, normaliseOwnCard } from '../../core/roles/card.js';
import { ownBalanceProblems } from '../../core/roles/balance.mjs';
import { SettingRow } from '../../ui/primitives/Sheet.jsx';
import { NumberTiles, OnOff, OptionList } from '../../ui/primitives/Choices.jsx';
import { ChevronLeftIcon, CopyIcon, GlobeIcon, PlusIcon } from '../../ui/icons/index.jsx';
import { RoleFace, isOwnRole } from './names.jsx';
import { ROLE_ICONS } from '../../ui/icons/roleIcons.jsx';
import { ROLE_ICON_NAMES } from '../../core/roles/icons.js';

/** Faces to pick from: a few emoji, and the Lucide icons a card may name. */
const ROLE_EMOJI = ['🎭', '👻', '🦉', '🐺', '🦊', '🐍', '🕵️', '👑', '💀', '🔮', '🗡️', '🛡️', '🌙', '🔥', '🧪'];
import { loadOwnRoles, saveOwnRoles } from './store.js';
import { loadCommunityRoles, shareRoleLink } from '../../content/roles/community.js';

/** One plain sentence per fact, from the card alone. */
export function roleFacts(t, card) {
  const ending = card.endsGameWhenVotedOut;
  return [
    [t('roles.factSide'), t(`roles.side.${card.side}`)],
    [t('roles.factCard'), t(`roles.shows.${card.reveals ?? 'word'}`)],
    [
      t('roles.factWins'),
      ending
        ? t('roles.wins.votedOut')
        : card.turnsTo
          ? card.turnsTo === 'imposters'
            ? t('roles.wins.turnsToImposters', { round: card.turnsAfter + 1 })
            : t('roles.wins.turnsToCrew', { round: card.turnsAfter + 1 })
          : t(`roles.wins.${card.side}`),
    ],
    [
      t('roles.factScore'),
      ending
        ? t('roles.score.own', { count: pointsFor(ending.reason, [card]) })
        : (card.turnsTo ? t('roles.score.turns') : t(`roles.score.${card.side}`)) +
          (card.bonus ? t(card.turnsTo ? 'roles.score.turnedBonus' : 'roles.score.bonus', { count: card.bonus }) : ''),
    ],
  ];
}

const nameOf = (t, card) => (isOwnRole(card.id) ? card.name : t(`role.${card.id}`));
const tipOf = (t, card) => (isOwnRole(card.id) ? card.tip : t(`role.${card.id}Tip`));

export function RoleLibrary({ t, roles, roleCards = [], onChange, disabled, blind, wordLang }) {
  const [view, setView] = useState(null); // null | { role } | { edit } | { code }
  const [mine, setMine] = useState(loadOwnRoles);
  const [community, setCommunity] = useState([]); // [{ card, by }]
  useEffect(() => {
    let live = true;
    loadCommunityRoles().then((list) => live && setCommunity(list));
    return () => {
      live = false;
    };
  }, []);
  const locked = disabled || blind;

  // Your roles: the ones on this phone, plus any the table is playing that
  // came from somebody else's phone (a room's host, a shared code).
  const shared = community.map((c) => c.card);
  const byOf = (id) => community.find((c) => c.card.id === id)?.by;
  const yours = [...mine, ...roleCards.filter((c) => !mine.some((m) => m.id === c.id) && !shared.some((s) => s.id === c.id))];
  const all = [...ROLES, ...yours, ...shared];
  const inGame = (id) => roles.includes(id);

  const set = (card, on) => {
    const without = roles.filter((r) => r !== card.id);
    const cardsWithout = roleCards.filter((c) => c.id !== card.id);
    if (!isOwnRole(card.id)) return onChange({ roles: on ? [...without, card.id] : without });
    return onChange({
      roles: on ? [...without, card.id] : without,
      roleCards: on ? [...cardsWithout, card] : cardsWithout,
    });
  };
  const keep = (next) => {
    setMine(next);
    saveOwnRoles(next);
  };
  const back = (
    <button type="button" className="btn ghost role-back" onClick={() => setView(null)}>
      <ChevronLeftIcon size={16} /> {t('common.back')}
    </button>
  );

  if (view?.edit) {
    return (
      <RoleEditor
        t={t}
        back={back}
        card={view.edit === true ? null : view.edit}
        wordLang={wordLang}
        onSave={(card) => {
          keep([...mine.filter((m) => m.id !== card.id), card]);
          // A role already in this game is updated there too.
          if (inGame(card.id)) onChange({ roleCards: [...roleCards.filter((c) => c.id !== card.id), card] });
          setView({ role: card.id });
        }}
      />
    );
  }

  if (view?.code) {
    return (
      <RoleCode
        t={t}
        back={back}
        onRead={(card) => {
          keep([...mine.filter((m) => m.id !== card.id), card]);
          setView({ role: card.id });
        }}
      />
    );
  }

  const card = view?.role && all.find((role) => role.id === view.role);
  if (card) {
    const own = isOwnRole(card.id);
    const mineToo = mine.some((m) => m.id === card.id);
    const full = !inGame(card.id) && own && roleCards.length >= OWN_LIMITS.perGame;
    return (
      <div className="role-detail">
        {back}
        <div className="role-detail-head">
          <RoleFace id={card.id} cards={[card]} size={40} />
          <h3>{nameOf(t, card)}</h3>
        </div>
        {tipOf(t, card) && <p className="role-detail-tip">{tipOf(t, card)}</p>}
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
            value={blind ? t('settings.lockedByBlind') : full ? t('roles.tooMany', { count: OWN_LIMITS.perGame }) : inGame(card.id) ? t('roles.inThisGameOn') : t('roles.inThisGameOff')}
            control={<OnOff value={inGame(card.id)} label={nameOf(t, card)} disabled={locked || full} onChange={(v) => set(card, v)} />}
          />
          {own && !mineToo && shared.some((s) => s.id === card.id) && !disabled && (
            <SettingRow icon={<PlusIcon size={18} />} title={t('roles.add')} value={byOf(card.id) ? t('library.by', { name: byOf(card.id) }) : null} onOpen={() => {
                // A copy the table owns and can change, under its own id, the
                // way an added pack becomes the table's own pack.
                const id = makeOwnId(card.name);
                const copy = normaliseOwnCard({
                  ...card,
                  id,
                  ...(card.endsGameWhenVotedOut ? { endsGameWhenVotedOut: { winner: id, reason: id }, score: { [id]: Object.values(card.score)[0] } } : {}),
                });
                if (copy) {
                  keep([...mine, copy]);
                  setView({ role: copy.id });
                }
              }} />
          )}
          {own && <ShareRow t={t} card={card} />}
          {mineToo && (
            <a className="setting-row has-icon" href={shareRoleLink(encodeRole(card), card.name)} target="_blank" rel="noopener noreferrer">
              <GlobeIcon size={18} />
              <span className="setting-row-title">{t('roles.shareAll')}</span>
              <span className="setting-row-value">{t('roles.shareAllHint')}</span>
              <span className="setting-row-end setting-row-chevron" aria-hidden="true" />
            </a>
          )}
          {mineToo && !disabled && !card.turnsTo && card.reveals !== 'misleading' && (
            <SettingRow title={t('roles.edit')} onOpen={() => setView({ edit: card })} />
          )}
          {mineToo && !disabled && (
            <SettingRow
              title={t('roles.delete')}
              danger
              onOpen={() => {
                if (inGame(card.id)) set(card, false);
                keep(mine.filter((m) => m.id !== card.id));
                setView(null);
              }}
            />
          )}
        </div>
      </div>
    );
  }

  const shelf = (heading, list) =>
    list.length > 0 && (
      <section className="settings-group">
        <h4 className="settings-group-title">{heading}</h4>
        <div className="setting-list">
          {list.map((role) => (
            <SettingRow
              key={role.id}
              icon={<RoleFace id={role.id} cards={[role]} size={22} />}
              title={nameOf(t, role)}
              value={`${t(`roles.side.${role.side}`)} · ${inGame(role.id) ? t('settings.on') : t('settings.off')}${byOf(role.id) ? ` · ${t('library.by', { name: byOf(role.id) })}` : ''}`}
              onOpen={() => setView({ role: role.id })}
            />
          ))}
        </div>
      </section>
    );

  return (
    <div className="role-library">
      <p className="hint">{blind ? t('settings.lockedByBlind') : t('tip.rolesLead')}</p>
      {shelf(t('roles.builtIn'), ROLES)}
      {shelf(t('roles.yours'), yours)}
      {shelf(t('roles.community'), shared)}
      {!disabled && (
        <div className="role-actions">
          <button type="button" className="hub-mode" onClick={() => setView({ edit: true })} disabled={mine.length >= OWN_LIMITS.saved}>
            <PlusIcon size={22} />
            <span className="hub-mode-title">{t('roles.write')}</span>
            <span className="hub-supporting">{t('roles.writeHint')}</span>
          </button>
          <button type="button" className="btn ghost block" onClick={() => setView({ code: true })}>
            {t('roles.haveCode')}
          </button>
        </div>
      )}
    </div>
  );
}

/** The safe blocks, as a form. Saving runs the balance check first. */
function RoleEditor({ t, back, card, wordLang, onSave }) {
  const [name, setName] = useState(card?.name ?? '');
  const [emoji, setEmoji] = useState(card?.emoji ?? '🎭');
  const [icon, setIcon] = useState(card?.icon ?? null);
  const [tip, setTip] = useState(card?.tip ?? '');
  const [side, setSide] = useState(card?.side ?? 'crew');
  const [reveals, setReveals] = useState(card?.reveals ?? 'word');
  const [points, setPoints] = useState(card?.score ? Object.values(card.score)[0] : 3);
  const [bonus, setBonus] = useState(card?.bonus ?? 0);
  const [state, setState] = useState({ checking: false, problems: [], error: null });

  const save = () => {
    const id = card?.id ?? makeOwnId(name);
    const draft = normaliseOwnCard({
      id,
      name,
      emoji,
      ...(icon ? { icon } : {}),
      tip,
      side,
      ...(reveals === 'word' ? {} : { reveals }),
      ...(side !== 'nobody' && bonus > 0 ? { bonus } : {}),
      ...(side === 'nobody' ? { endsGameWhenVotedOut: { winner: id, reason: id }, score: { [id]: points } } : {}),
    });
    if (!draft) return setState({ checking: false, problems: [], error: t('roles.needsName') });
    setState({ checking: true, problems: [], error: null });
    // A few hundred quick games: let the "checking" line paint first.
    setTimeout(() => {
      let problems = [];
      try {
        problems = ownBalanceProblems({ ...draft }, undefined, wordLang);
      } catch {
        problems = [];
      }
      if (problems.length) return setState({ checking: false, problems, error: null });
      setState({ checking: false, problems: [], error: null });
      onSave(draft);
    }, 30);
  };

  return (
    <div className="role-detail role-editor">
      {back}
      <h3 className="sheet-title">{card ? t('roles.editTitle') : t('roles.write')}</h3>
      <input className="input" value={name} maxLength={OWN_LIMITS.name} placeholder={t('roles.namePlaceholder')} aria-label={t('roles.name')} onChange={(e) => setName(e.target.value)} />
      <span className="field-label">{t('roles.emoji')}</span>
      <div className="emoji-grid">
        {ROLE_EMOJI.map((option) => (
          <button
            key={option}
            type="button"
            className="emoji-pick"
            aria-pressed={!icon && emoji === option}
            aria-label={option}
            onClick={() => {
              setEmoji(option);
              setIcon(null);
            }}
          >
            {option}
          </button>
        ))}
      </div>
      <span className="field-label">{t('roles.icon')}</span>
      <div className="emoji-grid">
        {ROLE_ICON_NAMES.map((name) => {
          const Drawn = ROLE_ICONS[name];
          return (
            <button
              key={name}
              type="button"
              className="emoji-pick role-icon-pick"
              aria-pressed={icon === name}
              aria-label={name.replace(/-/g, ' ')}
              onClick={() => setIcon(name)}
            >
              <Drawn size={22} />
            </button>
          );
        })}
      </div>
      <textarea className="input" rows={2} value={tip} maxLength={OWN_LIMITS.tip} placeholder={t('roles.tipPlaceholder')} aria-label={t('roles.tip')} onChange={(e) => setTip(e.target.value)} />
      <h4 className="settings-group-title">{t('roles.factSide')}</h4>
      <OptionList
        value={side}
        onChange={setSide}
        options={['crew', 'imposters', 'nobody'].map((s) => ({ value: s, label: t(`roles.side.${s}`), description: t(`roles.wins.${s === 'nobody' ? 'votedOut' : s}`) }))}
      />
      <h4 className="settings-group-title">{t('roles.factCard')}</h4>
      <OptionList
        value={reveals}
        onChange={setReveals}
        options={['word', 'cleared', 'imposters'].map((r) => ({ value: r, label: t(`roles.shows.${r}`) }))}
      />
      {side !== 'nobody' && (
        <>
          <h4 className="settings-group-title">{t('roles.bonus')}</h4>
          <NumberTiles
            label={t('roles.bonus')}
            value={bonus}
            onChange={setBonus}
            options={[0, 1, 2, 3].map((n) => ({ value: n, label: n === 0 ? t('settings.off') : `+${n}`, title: n === 0 ? t('settings.off') : t('roles.score.bonus', { count: n }) }))}
          />
        </>
      )}
      {side === 'nobody' && (
        <>
          <h4 className="settings-group-title">{t('roles.factScore')}</h4>
          <NumberTiles
            label={t('roles.factScore')}
            value={points}
            onChange={setPoints}
            options={[1, 2, 3, 4, 5].map((n) => ({ value: n, label: String(n), title: t('roles.score.own', { count: n }) }))}
          />
        </>
      )}
      {state.error && <p className="banner error">{state.error}</p>}
      {state.problems.length > 0 && (
        <div className="banner error">
          <b>{t('roles.unfair')}</b>
          <ul className="role-problems">
            {state.problems.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
      )}
      <button type="button" className="btn primary block" disabled={state.checking} onClick={save}>
        {state.checking ? t('roles.checking') : t('roles.save')}
      </button>
    </div>
  );
}

/** "Send this to anybody": the role as a code, copied in one tap. */
function ShareRow({ t, card }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(encodeRole(card));
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      window.prompt(t('roles.share'), encodeRole(card));
    }
  };
  return <SettingRow icon={<CopyIcon size={18} />} title={t('roles.share')} value={copied ? t('roles.copied') : t('roles.shareHint')} onOpen={copy} />;
}

/** "Have a code?": paste a role somebody sent. */
function RoleCode({ t, back, onRead }) {
  const [code, setCode] = useState('');
  const [bad, setBad] = useState(false);
  return (
    <div className="role-detail">
      {back}
      <h3 className="sheet-title">{t('roles.haveCode')}</h3>
      <p className="hint">{t('roles.codeHint')}</p>
      <textarea className="input role-code" rows={3} value={code} aria-label={t('roles.haveCode')} onChange={(e) => { setCode(e.target.value); setBad(false); }} />
      {bad && <p className="banner error">{t('roles.codeBad')}</p>}
      <button
        type="button"
        className="btn primary block"
        disabled={!code.trim()}
        onClick={() => {
          const card = decodeRole(code);
          if (card) onRead(card);
          else setBad(true);
        }}
      >
        {t('roles.read')}
      </button>
    </div>
  );
}
