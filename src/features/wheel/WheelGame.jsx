/**
 * The Random Wheel on one phone (#204): a list of entries on a Lazy Susan,
 * one Spin, and a pick the group decides what to do with.
 *
 * The rules are `src/games/wheel/core` (clean the list, say why it cannot
 * turn, choose a slice); the drawing is `ui/table/LazySusan`, which knows
 * neither. This screen is the glue: the list editor, the buttons, the result
 * on a plate that is announced, and the list saved on the phone.
 *
 * The pick is chosen the moment Spin is pressed. The same seeded RNG then
 * supplies the resting offset and lap count. The turn time scales from
 * `--motion-spin`, and the result appears when the disc stops or at once
 * when the reader asked for reduced motion.
 */

import { useEffect, useRef, useState } from 'react';
import { mulberry32, randomSeed } from '../../core/rng.js';
import { MAX_LENGTH, canSpin, cleanEntries, spin, spinProblem, without } from '../../games/wheel/core/index.js';
import { useErrorText, useT } from '../../i18n/index.jsx';
import { loadWheelEntries, saveWheelEntries, WHEEL_STORED_MAX } from '../../modes/local/storage.js';
import { useParty } from '../../party/index.js';
import { PlusIcon, XIcon } from '../../ui/icons/index.jsx';
import { motionMs } from '../../ui/motionMs.js';
import { ActionBar, Shell } from '../../ui/primitives/index.js';
import { LazySusan } from '../../ui/table/LazySusan.jsx';
import { landingFor, spinMs } from '../../ui/table/susan.js';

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
  const [selected, setSelected] = useState(null);
  const [spinning, setSpinning] = useState(false);
  const [animation, setAnimation] = useState(null);
  // The list as it was before the first "Remove and spin again", for "Put everything back".
  const [stash, setStash] = useState(null);
  const timer = useRef(null);
  const inputs = useRef([]);
  const focusRow = useRef(null);
  const resultBox = useRef(null);

  useEffect(() => saveWheelEntries(entries), [entries.join('\u0000')]);
  useEffect(() => () => clearTimeout(timer.current), []);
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

  /** A change the group made by hand: the old pick no longer fits the list. */
  const edit = (next) => {
    setRows(next);
    setSelected(null);
    setStash(null);
  };

  const turn = (list) => {
    if (!canSpin(list)) return;
    const rng = mulberry32(randomSeed());
    setSelected(spin(list, rng));
    const landing = landingFor(rng);
    clearTimeout(timer.current);
    const baseMs = motionMs('--motion-spin');
    if (baseMs === 0) {
      setSpinning(false);
      return;
    }
    const durationMs = spinMs(landing.laps, baseMs);
    setAnimation({ ...landing, durationMs });
    setSpinning(true);
    timer.current = setTimeout(() => setSpinning(false), durationMs + 60);
  };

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

      <LazySusan entries={entries} selected={selected} spinning={spinning} {...animation} />

      {/* Always on the page, so what appears in it is announced. */}
      <div className="wheel-result" ref={resultBox} aria-live="polite" aria-atomic="true">
        {picked !== null && (
          <div className="card wheel-plate">
            <p className="eyebrow">{t('wheel.resultLabel')}</p>
            <p className="wheel-pick">{picked}</p>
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
            onClick={() => edit([...party.names])}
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
                onClick={() => edit(rows.filter((_, j) => j !== i))}
              >
                <XIcon size={20} />
              </button>
            </li>
          ))}
        </ul>

        <button type="button" className="btn block" disabled={spinning || rows.length >= WHEEL_STORED_MAX} onClick={() => addRow()}>
          <PlusIcon size={20} /> {t('wheel.add')}
        </button>
        {party.names.length === 0 && <p className="hint">{t('wheel.partyEmpty')}</p>}
      </section>

      <ActionBar>
        {problem && <p className="hint center wheel-problem">{errorText(problem)}</p>}
        <button type="button" className="btn primary block lg" disabled={!!problem || spinning} onClick={() => turn(entries)}>
          {spinning ? t('wheel.spinning') : picked !== null ? t('wheel.again') : t('wheel.spin')}
        </button>
      </ActionBar>
    </Shell>
  );
}
