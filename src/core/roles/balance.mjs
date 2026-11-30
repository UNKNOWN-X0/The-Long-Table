/**
 * Plays many quick games with a role in (#151) and counts who won and what
 * it paid. No strategy: everybody votes, clues and calls at random, the same
 * for every role, so a role that tips the result shows up as a difference
 * from the plain game rather than as a judgement about play.
 */

import { createGame, reduce, alivePlayers, currentTurn, pendingVoters, PHASE } from '../engine.js';
import { mulberry32 } from '../rng.js';

const NAMES = ['Ann', 'Ben', 'Cal', 'Dee', 'Eli', 'Fay', 'Gus', 'Hal', 'Ida', 'Jon'];

function next(state, rnd) {
  const pick = (list) => list[Math.floor(rnd() * list.length)];
  const alive = alivePlayers(state);
  switch (state.phase) {
    case PHASE.REVEAL:
      return { type: 'MARK_REVEALED', playerId: state.players.find((p) => !state.revealed.includes(p.id)).id };
    case PHASE.CLUES:
      if (rnd() < 0.03) {
        const caller = pick(state.imposterIds.filter((id) => !state.eliminated.includes(id)));
        if (caller) return { type: 'CALL_WORD', playerId: caller, text: rnd() < 0.4 ? state.secretWord : 'no' };
      }
      return { type: 'SUBMIT_CLUE', playerId: currentTurn(state), text: `c${state.clues.length}` };
    case PHASE.VOTE: {
      const voter = pendingVoters(state)[0];
      const options = alive.filter((p) => p.id !== (voter?.id ?? voter));
      return { type: 'CAST_VOTE', voterId: voter?.id ?? voter, targetId: pick(options).id };
    }
    case PHASE.VERDICT:
      return { type: 'CONTINUE' };
    case PHASE.STEAL:
      return { type: 'STEAL_GUESS', text: rnd() < 0.3 ? state.secretWord : 'no' };
    default:
      return null;
  }
}

/** { games, wins: { crew, imposters, <role> }, points: { side: average per player per game } } */
export function playMany({ roles = [], roleCards, players = 6, games = 200, seed = 1, wordLang } = {}) {
  const rnd = mulberry32(seed);
  const wins = {};
  // Points earned per game, summed by what each player was dealt.
  const earned = {};
  const seats = {};
  for (let g = 0; g < games; g++) {
    let state = createGame({ roles, roleCards, scoring: true, imposterCount: 1, maxRounds: 3, ...(wordLang ? { wordLang } : {}) });
    for (const name of NAMES.slice(0, players)) state = reduce(state, { type: 'ADD_PLAYER', name });
    state = reduce(state, { type: 'START_GAME', seed: Math.floor(rnd() * 1e9) });
    for (let step = 0; step < 500 && state.phase !== PHASE.GAME_OVER; step++) {
      const action = next(state, rnd);
      if (!action) break;
      try {
        state = reduce(state, action);
      } catch {
        break;
      }
    }
    const winner = state.result?.winner ?? 'unfinished';
    wins[winner] = (wins[winner] ?? 0) + 1;
    for (const p of state.players) {
      const dealt = state.imposterIds.includes(p.id) ? 'imposter' : state.roles[p.id] ?? 'crew';
      seats[dealt] = (seats[dealt] ?? 0) + 1;
      earned[dealt] = (earned[dealt] ?? 0) + (state.lastWinners.includes(p.id) ? state.lastAward + (state.lastBonus?.[p.id] ?? 0) : 0);
    }
  }
  return {
    games,
    share: Object.fromEntries(Object.entries(wins).map(([k, v]) => [k, v / games])),
    // Average points one player earns in one game, by what they were dealt.
    perGame: Object.fromEntries(Object.entries(earned).map(([k, v]) => [k, v / seats[k]])),
  };
}

/** How far a role may move the game (#151); set with margin over the three shipped roles. */
export const BALANCE = {
  sizes: [5, 6, 8],
  games: 300,
  /** The imposters' share of wins may move this much from the plain game. */
  maxSwing: 0.25,
  /** A role that wins alone ('nobody' side) may take this share of games. */
  maxSoloWins: 0.35,
  /** Its holder may earn this many times the best-paid plain seat, per game. */
  maxPointsRatio: 1.6,
};

// The plain game is the same for every role, so it is played once per size.
const plainGames = new Map();
const plainAt = (players, wordLang) => {
  const key = `${players}:${wordLang ?? ''}`;
  if (!plainGames.has(key)) plainGames.set(key, playMany({ players, games: BALANCE.games, seed: players, wordLang }));
  return plainGames.get(key);
};

/** Why a registered role would tip the game, as readable lines; empty when it is fair. */
export function balanceProblems(roleId, { solo, cards, limits = BALANCE, wordLang } = {}) {
  const problems = [];
  for (const players of BALANCE.sizes) {
    const plain = plainAt(players, wordLang);
    const withRole = playMany({ roles: [roleId], roleCards: cards, players, games: BALANCE.games, seed: players, wordLang });
    const imposterSide = (r) => r.share.imposters ?? 0;
    const swing = imposterSide(withRole) - imposterSide(plain);
    if (Math.abs(swing) > limits.maxSwing) {
      problems.push(`${players} players: imposters win ${Math.round(imposterSide(withRole) * 100)}% instead of ${Math.round(imposterSide(plain) * 100)}%`);
    }
    if (solo && (withRole.share[solo] ?? 0) > limits.maxSoloWins) {
      problems.push(`${players} players: wins alone in ${Math.round(withRole.share[solo] * 100)}% of games`);
    }
    const best = Math.max(...Object.values(plain.perGame));
    const holder = withRole.perGame[roleId] ?? 0;
    if (holder > best * limits.maxPointsRatio) {
      problems.push(`${players} players: earns ${holder.toFixed(2)} points a game, more than ${limits.maxPointsRatio}x the best plain seat (${best.toFixed(2)})`);
    }
  }
  return problems;
}

/** The same check for a table's own card (#153): why it would tip the game, or nothing. */
export const ownBalanceProblems = (card, limits, wordLang) =>
  balanceProblems(card.id, { cards: [card], solo: card.side === 'nobody' ? card.id : undefined, limits, wordLang });
