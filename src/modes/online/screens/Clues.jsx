/**
 * Clues typed rather than spoken, because everybody is reading their own
 * screen: the grid fills in as they arrive.
 */

import { useEffect, useRef, useState } from 'react';
import { speakingOrder } from '../../../core/engine.js';
import { play } from '../../../ui/sound/index.js';
import { useT } from '../../../i18n/index.jsx';
import { CallButton, CallPanel, ClueGrid, ClueInput, ClueList, TurnOrder, roundLabel } from '../../../features/round/index.js';
import { PackChip } from '../../../features/packs/index.js';
import { TableScene } from '../../../ui/table/TableScene.jsx';
import { ActionBar } from '../../../ui/primitives/ActionBar.jsx';

export function OnlineClues({ payload, act }) {
  const { t } = useT();
  const { state, you } = payload;
  const [calling, setCalling] = useState(false);

  // Only an imposter is ever shown the button, so no crew member can learn
  // anything by pressing it.
  const mayCall =
    state.config.allowCall &&
    payload.private?.role === 'imposter' &&
    !state.eliminated.includes(you);

  const order = speakingOrder(state);

  const thisRound = state.clues.filter((c) => c.round === state.round);
  const spoken = thisRound.map((c) => c.playerId);
  const turn = order.find((id) => !spoken.includes(id)) ?? null;
  const myTurn = turn === you;
  const turnName = state.players.find((p) => p.id === turn)?.name;

  // A soft tick when the turn passes to the next speaker (#118), not on the
  // first draw of the screen.
  const lastTurn = useRef(turn);
  useEffect(() => {
    if (lastTurn.current !== turn && turn) play('turn');
    lastTurn.current = turn;
  }, [turn]);

  if (calling) {
    return (
      <CallPanel
        onCall={(text) => {
          setCalling(false);
          act({ type: 'CALL_WORD', text });
        }}
        onCancel={() => setCalling(false)}
      />
    );
  }

  return (
    <div className="stack">
      <div className="stack tight">
        <div className="eyebrow row-eyebrow">
          {roundLabel(t, state.round, state.config.maxRounds)}
          <PackChip
            lang={state.config.wordLang}
            packId={state.packId}
            customPacks={state.customPacks}
          />
        </div>
        <h1 className="title">
          {myTurn ? t('clues.yours') : t('clues.thinking', { name: turnName })}
        </h1>
        {state.round > 1 && <p className="subtitle">{t('clues.oneMore')}</p>}
        {payload.private?.word ? (
          <p className="subtitle">
            {t('clues.yourWord', { word: payload.private.word })}
          </p>
        ) : (
          <p className="subtitle">{t('clues.noWord')}</p>
        )}
      </div>

      <TableScene
        seated={state.players.map((p) => ({
          key: p.id,
          name: p.name,
          you: p.id === you,
          away: payload.seats?.away?.includes(p.id),
          speaking: p.id === turn,
          out: state.eliminated.includes(p.id),
        }))}
        // A round in play: one chair each, and no open seat to invite anyone to.
        chairs={state.players.length}
        className="ts-round"
      />

      <div className="card stack tight">
        <div className="eyebrow">{t('clues.order')}</div>
        <TurnOrder order={order} players={state.players} current={turn} done={spoken} />
      </div>

      {myTurn ? (
        <ActionBar>
          <ClueInput onSubmit={(text) => act({ type: 'SUBMIT_CLUE', text })} />
        </ActionBar>
      ) : (
        <p className="hint center dots">{t('clues.waitingFor', { name: turnName })}</p>
      )}

      {mayCall && <CallButton onClick={() => setCalling(true)} />}

      <div className="stack tight">
        <div className="eyebrow">
          {state.round > 1 ? t('clues.grid') : t('clues.thisRound')}
        </div>
        {state.round > 1 ? (
          <ClueGrid
            clues={state.clues}
            players={state.players}
            round={state.round}
            eliminated={state.eliminated}
          />
        ) : (
          <ClueList clues={thisRound} players={state.players} />
        )}
      </div>
    </div>
  );
}
