/**
 * Before the cards go out: who is here, what the night has cost so far, and
 * every setting the table can change.
 */

import { MAX_PLAYERS, MIN_PLAYERS } from '../../../core/engine.js';
import { useT } from '../../../i18n/index.jsx';
import { useState } from 'react';
import { Avatar } from '../../../ui/primitives/Avatar.jsx';
import { AddPlayerForm, LobbyHint, Scoreboard, SeatActions, Settings, WinValues } from '../../../features/lobby/index.js';
import { useWords } from '../../../features/packs/useWords.js';
import { TableScene, chairsFor } from '../../../ui/table/TableScene.jsx';
import { defaultEmblem } from '../../../ui/icons/emblems.js';
import { CLUE_TIMER_CHOICES, loadClueTimer, saveClueTimer } from '../storage.js';

/* ------------------------------------------------------------------ *
 * Lobby
 * ------------------------------------------------------------------ */

export function Lobby({ state, run, emblems = {}, onSeat, onEditPack, onBrowsePacks }) {
  const { t } = useT();
  // The words for this language are fetched rather than bundled, so a table
  // that has just switched language waits a moment. Almost always already
  // true by the time anybody has finished typing in names.
  const haveWords = useWords(state.config.wordLang);
  const ready = state.players.length >= MIN_PLAYERS && haveWords;
  const [picked, setPicked] = useState(null);
  const [perSpeaker, setPerSpeaker] = useState(loadClueTimer);
  // The party was usually seated at the hub already, so seating is folded
  // away behind Edit; it opens by itself while the table is short (#54).
  const [editing, setEditing] = useState(() => state.players.length < MIN_PLAYERS);
  const seating = editing || state.players.length < MIN_PLAYERS;
  const pickedPlayer = state.players.find((p) => p.id === picked);
  const taken = state.players.map((p) => emblems[p.name] ?? defaultEmblem(p.name));
  const add = (name, emblem) => {
    // The reducer turns away a name already at the table; the emblem must not
    // quietly move to that person either.
    const known = state.players.some((p) => p.name.toLowerCase() === name.toLowerCase());
    if (!known && state.players.length < MAX_PLAYERS && emblem) onSeat?.(name, emblem);
    run({ type: 'ADD_PLAYER', name });
  };
  return (
    <div className="stack">
      <div className="stack tight">
        <h1 className="title">{t('game.imposter.name')}</h1>
        <p className="subtitle">{t('lobby.sub')}</p>
      </div>

      <section className="card party-strip" aria-labelledby="party-strip-title">
        <div className="party-strip-head">
          <h2 className="settings-group-title" id="party-strip-title">{t('lobby.title')}</h2>
          {state.players.length >= MIN_PLAYERS && (
            <button
              type="button"
              className="btn"
              aria-expanded={seating}
              onClick={() => setEditing((e) => !e)}
            >
              {seating ? t('lobby.done') : t('lobby.edit')}
            </button>
          )}
        </div>
        {!seating && (
          <ul className="party-strip-list">
            {state.players.map((p) => (
              <li key={p.id}>
                <Avatar name={p.name} size={32} />
                <span>{p.name}</span>
              </li>
            ))}
          </ul>
        )}
        {seating && (
          <div className="stack">
            <TableScene
              seated={state.players.map((p) => ({ key: p.id, name: p.name }))}
              chairs={chairsFor(state.players.length, MAX_PLAYERS)}
              picked={pickedPlayer ? picked : null}
              onPick={setPicked}
            >
              <LobbyHint count={state.players.length} />
            </TableScene>
            {pickedPlayer ? (
              <SeatActions
                player={pickedPlayer}
                onClose={() => setPicked(null)}
                onRemove={(id) => {
                  run({ type: 'REMOVE_PLAYER', playerId: id });
                  setPicked(null);
                }}
              />
            ) : (
              state.players.length > 0 && <p className="hint center">{t('lobby.pickSeat')}</p>
            )}
            <AddPlayerForm onAdd={add} taken={taken} disabled={state.players.length >= MAX_PLAYERS} />
          </div>
        )}
      </section>

      <button
        className="btn primary block lg"
        disabled={!ready}
        onClick={() => run({ type: 'START_GAME' })}
      >
        {haveWords ? t('lobby.deal') : t('lobby.fetchingWords')}
      </button>
      {state.players.length < MIN_PLAYERS && <LobbyHint count={state.players.length} />}


      <h2 className="section-title">{t('lobby.settings')}</h2>
      <Settings
        config={state.config}
        playerCount={state.players.length}
        customPacks={state.customPacks}
        onEditPack={onEditPack}
        onBrowsePacks={onBrowsePacks}
        onChange={(config) => run({ type: 'SET_CONFIG', config })}
        clueTimer={{
          value: perSpeaker,
          choices: CLUE_TIMER_CHOICES,
          onChange: (n) => {
            setPerSpeaker(n);
            saveClueTimer(n);
          },
        }}
      />

      {/* The night's points come after the settings, so switching scoring
          on never pushes the settings away under the finger (#124). */}
      {state.config.scoring && (
        <Scoreboard
          players={state.players}
          scores={state.scores}
          onClear={() => run({ type: 'CLEAR_SCORES' })}
        />
      )}
      {state.config.scoring && <WinValues roles={state.config.roles} roleCards={state.config.roleCards} />}
    </div>
  );
}
