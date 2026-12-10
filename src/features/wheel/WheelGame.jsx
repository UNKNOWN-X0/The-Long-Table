/**
 * The Random Wheel on one phone (#204): a list of entries on a Lazy Susan,
 * one Spin, and a pick the group decides what to do with.
 *
 * The rules are `src/games/wheel/core` (clean the list, say why it cannot
 * turn, choose a slice); the drawing is `ui/table/LazySusan`, which knows
 * neither. This screen is the glue: the list editor, the buttons, the result
 * on a plate that is announced, and the list saved on the phone.
 *
 * The pick is chosen when Spin is pressed or a flick is released. The same seeded RNG then
 * supplies the resting offset and lap count. The turn time scales from
 * `--motion-spin`, and the result appears when the disc stops or at once
 * when the reader asked for reduced motion.
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { mulberry32, randomSeed } from '../../core/rng.js';
import { MAX_LENGTH, canSpin, cleanEntries, spin, spinProblem, without } from '../../games/wheel/core/index.js';
import { useErrorText, useT } from '../../i18n/index.jsx';
import { loadWheelEntries, saveWheelEntries, WHEEL_STORED_MAX } from '../../modes/local/storage.js';
import { useParty } from '../../party/index.js';
import { PlusIcon, XIcon } from '../../ui/icons/index.jsx';
import { motionMs } from '../../ui/motionMs.js';
import { ActionBar, Avatar, Shell } from '../../ui/primitives/index.js';
import { useEmblemLookup } from '../../ui/primitives/Avatar.jsx';
import { play, prepareSound } from '../../ui/sound/index.js';
import { LazySusan } from '../../ui/table/LazySusan.jsx';
import { landingFor, seamTimes, spinMs, turnFor } from '../../ui/table/susan.js';
import { pasteRows } from './paste.js';
import { PickedSoFar } from './PickedSoFar.jsx';

export default function WheelGame({ onExit }) {
  const { t } = useT();
  const errorText = useErrorText();
  const party = useParty();

  // What is typed, blank rows included; the wheel only ever sees the clean list.
  const [rows, setRows] = useState(() => {
    const saved = loadWheelEntries();
    return saved.length > 0 ? saved : ['', ''];
  });
  const entries = cleanEntries(rows);
  const emblemForName = useEmblemLookup();
  const faces = entries.map((name) => party.names.includes(name) ? emblemForName(name) : null);
  const [listNotice, setListNotice] = useState(null);
  const [selected, setSelected] = useState(null);
  const [history, setHistory] = useState([]);
  const pendingPick = useRef(null);
  const [spinning, setSpinning] = useState(false);
  const [animation, setAnimation] = useState({ turn: 0 });
  const turnAngle = useRef(animation.turn);
  // The list as it was before the first "Remove and spin again", for "Put everything back".
  const [stash, setStash] = useState(null);
  const timers = useRef([]);
  const inputs = useRef([]);
  const focusRow = useRef(null);
  const resultBox = useRef(null);

  const clearSpinTimers = useCallback(() => {
    timers.current.forEach((timer) => clearTimeout(timer));
    timers.current.length = 0;
  }, []);
  useEffect(() => saveWheelEntries(entries), [entries.join('\u0000')]);
  useEffect(() => clearSpinTimers, [clearSpinTimers]);
  useEffect(() => {
    if (!listNotice?.undoRows) return;
    const timer = setTimeout(() => {
      setListNotice((current) => (current === listNotice ? null : current));
    }, 8000);
    return () => clearTimeout(timer);
  }, [listNotice]);
  useEffect(() => {
    if (focusRow.current !== null) inputs.current[focusRow.current]?.focus();
    focusRow.current = null;
  });

  const picked = selected !== null && !spinning ? entries[selected] : null;
  // On a short phone the result can land under the Spin bar; bring it in view.
  useEffect(() => {
    if (picked !== null) resultBox.current?.scrollIntoView({ block: 'nearest' });
  }, [picked, selected]);
  const problem = spinProblem(entries);
  const spinDisabled = !!problem || spinning;

  /** A change the group made by hand: the old pick no longer fits the list. */
  const edit = (next, notice = null) => {
    setRows(next);
    setSelected(null);
    setStash(null);
    setListNotice(notice);
  };

  const paste = (event, index) => {
    const { selectionStart, selectionEnd } = event.currentTarget;
    const parsed = pasteRows(rows, index, selectionStart, selectionEnd, event.clipboardData.getData('text/plain'));
    if (!parsed) return;
    event.preventDefault();
    edit(parsed.rows, parsed.dropped ? { key: 'wheel.pasteOverflow', params: { count: parsed.dropped } } : null);
  };

  const finishSpin = () => {
    const landed = pendingPick.current;
    if (landed === null) return;
    pendingPick.current = null;
    clearSpinTimers();
    setSpinning(false);
    setHistory((previous) => [landed, ...previous].slice(0, 8));
    play('land');
    try {
      navigator.vibrate?.(18);
    } catch {
      /* no haptics here */
    }
  };

  const onTransitionEnd = (event) => {
    if (timers.current.length && event.target === event.currentTarget && event.propertyName === 'transform') finishSpin();
  };

  const dragTurn = (nextTurn) => {
    turnAngle.current = nextTurn;
    setAnimation((before) => ({ ...before, turn: nextTurn }));
  };

  const turn = (list) => {
    if (spinning || !canSpin(list)) return;
    setListNotice(null);
    clearSpinTimers();
    const rng = mulberry32(randomSeed());
    const pick = spin(list, rng);
    pendingPick.current = list[pick];
    setSelected(pick);
    const landing = landingFor(rng);
    const baseMs = motionMs('--motion-spin');
    if (baseMs === 0) {
      finishSpin();
      return;
    }
    const durationMs = spinMs(landing.laps, baseMs);
    const from = turnAngle.current;
    const target = turnFor(from, pick, list.length, landing);
    prepareSound();
    turnAngle.current = target;
    setAnimation({ turn: target, durationMs });
    setSpinning(true);
    for (const time of seamTimes(from, target, list.length, durationMs)) {
      timers.current.push(setTimeout(() => play('clack'), time));
    }
    // Keep the result reachable if the browser never delivers transitionend.
    timers.current.push(setTimeout(finishSpin, durationMs + 60));
  };

  const spinEntries = () => turn(entries);

  const removeAndSpin = () => {
    const rest = without(entries, selected);
    if (!canSpin(rest)) return;
    setStash((before) => before ?? entries);
    setRows(rest);
    turn(rest);
  };

  const putBack = () => {
    setRows(stash);
    setStash(null);
    setSelected(null);
  };

  const addRow = (after = rows.length - 1) => {
    if (rows.length >= WHEEL_STORED_MAX) return;
    const next = [...rows];
    next.splice(after + 1, 0, '');
    focusRow.current = after + 1;
    edit(next);
  };

  const restAfterRemoval = selected === null ? null : spinProblem(without(entries, selected));

  return (
    <Shell onBack={onExit} frame>
      <div className="stack tight">
        <h1 className="title">{t('game.wheel.name')}</h1>
        <p className="subtitle">{t('game.wheel.pitch')}</p>
      </div>

      <LazySusan
        entries={entries}
        faces={faces}
        selected={selected}
        spinning={spinning}
        onDragTurn={dragTurn}
        onFlick={spinDisabled ? undefined : spinEntries}
        {...animation}
        onTransitionEnd={onTransitionEnd}
      />

      {/* Always on the page, so what appears in it is announced. */}
      <div className="wheel-result" ref={resultBox} aria-live="polite" aria-atomic="true">
        {picked !== null && (
          <div className="card wheel-plate">
            <p className="eyebrow">{t('wheel.resultLabel')}</p>
            <p className="wheel-pick">
              {faces[selected] ? (
                <>
                  <Avatar name={picked} />
                  <span>{picked}</span>
                </>
              ) : picked}
            </p>
            <div className="wheel-after">
              <button type="button" className="btn block" disabled={restAfterRemoval !== null} onClick={removeAndSpin}>
                {t('wheel.removeSpin')}
              </button>
              {restAfterRemoval && <p className="hint">{errorText(restAfterRemoval)}</p>}
              {stash && (
                <button type="button" className="btn block ghost" onClick={putBack}>
                  {t('wheel.putBack')}
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      <PickedSoFar picks={history} onClear={() => setHistory([])} />

      <section className="card stack" aria-labelledby="wheel-list-title">
        <div className="wheel-head">
          <div className="stack tight">
            <h2 className="settings-group-title" id="wheel-list-title">{t('wheel.listTitle')}</h2>
            <p className="hint">{t('wheel.count', { count: entries.length })}</p>
          </div>
          <button
            type="button"
            className="btn"
            disabled={spinning || party.names.length === 0}
            onClick={() => edit([...party.names], entries.length ? { key: 'wheel.listReplaced', undoRows: rows } : null)}
          >
            {t('wheel.useParty')}
          </button>
        </div>

        <ul className="wheel-rows">
          {rows.map((row, i) => (
            <li className="wheel-row" key={i}>
              <input
                className="input"
                ref={(el) => {
                  inputs.current[i] = el;
                }}
                value={row}
                maxLength={MAX_LENGTH}
                disabled={spinning}
                autoComplete="off"
                aria-label={t('wheel.entryLabel', { n: i + 1 })}
                placeholder={t('wheel.entryPlaceholder')}
                onChange={(e) => edit(rows.map((r, j) => (j === i ? e.target.value : r)))}
                onPaste={(e) => paste(e, i)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && row.trim()) {
                    e.preventDefault();
                    addRow(i);
                  }
                }}
              />
              <button
                type="button"
                className="btn wheel-remove"
                disabled={spinning}
                aria-label={t('wheel.removeEntry', { name: row.trim() || t('wheel.entryLabel', { n: i + 1 }) })}
                onClick={() => edit(without(rows, i), {
                  key: row.trim() ? 'wheel.entryRemoved' : 'wheel.blankRemoved',
                  params: { name: row.trim() },
                  undoRows: rows,
                })}
              >
                <XIcon size={20} />
              </button>
            </li>
          ))}
        </ul>

        <div>
          <div className="hint wheel-list-status" role="status">
            {listNotice && t(listNotice.key, listNotice.params)}
            {listNotice?.undoRows && (
              <>
                {' · '}
                <button type="button" className="btn-link" disabled={spinning} onClick={() => edit(listNotice.undoRows)}>
                  {t('wheel.undo')}
                </button>
              </>
            )}
          </div>
          <button type="button" className="btn block" disabled={spinning || rows.length >= WHEEL_STORED_MAX} onClick={() => addRow()}>
            <PlusIcon size={20} /> {t('wheel.add')}
          </button>
        </div>
        {entries.length > 0 && (
          <button type="button" className="btn block ghost" disabled={spinning} onClick={() => edit([], { key: 'wheel.listCleared', undoRows: rows })}>
            {t('wheel.clear')}
          </button>
        )}
        {party.names.length === 0 && <p className="hint">{t('wheel.partyEmpty')}</p>}
      </section>

      <ActionBar>
        {problem && <p className="hint center wheel-problem">{errorText(problem)}</p>}
        <button type="button" className="btn primary block lg" disabled={spinDisabled} onClick={spinEntries}>
          {spinning ? t('wheel.spinning') : picked !== null ? t('wheel.again') : t('wheel.spin')}
        </button>
      </ActionBar>
    </Shell>
  );
}
