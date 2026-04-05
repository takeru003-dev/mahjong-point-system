import type { GameState, GameAction, GameSnapshot } from '../types/game';
import { getDrawPayments } from '../utils/pointCalculation';
import {
  advanceRoundDealerWin,
  advanceRoundNonDealerWin,
  advanceRoundDraw,
  checkTobi,
} from '../utils/gameLogic';

const INITIAL_SCORE = 25000;

function clonePlayers(players: GameState['players']): GameState['players'] {
  return players.map(p => ({ ...p })) as GameState['players'];
}

function snapshot(state: GameState): GameSnapshot {
  return {
    players: clonePlayers(state.players),
    round: { ...state.round },
  };
}

export const initialGameState: GameState = {
  phase: 'setup',
  players: [
    { id: 0, name: '', score: INITIAL_SCORE },
    { id: 1, name: '', score: INITIAL_SCORE },
    { id: 2, name: '', score: INITIAL_SCORE },
    { id: 3, name: '', score: INITIAL_SCORE },
  ],
  round: {
    roundWind: 'east',
    roundNumber: 1,
    honba: 0,
    riichiDeposit: 0,
    riichiPlayers: [],
    dealerIndex: 0,
  },
  history: [],
};

export function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'START_GAME': {
      const players: GameState['players'] = [
        { id: 0, name: action.names[0], score: INITIAL_SCORE },
        { id: 1, name: action.names[1], score: INITIAL_SCORE },
        { id: 2, name: action.names[2], score: INITIAL_SCORE },
        { id: 3, name: action.names[3], score: INITIAL_SCORE },
      ];
      return {
        phase: 'playing',
        players,
        round: {
          roundWind: 'east',
          roundNumber: 1,
          honba: 0,
          riichiDeposit: 0,
          riichiPlayers: [],
          dealerIndex: 0,
        },
        history: [],
      };
    }

    case 'RON': {
      const hist = snapshot(state);
      const players = clonePlayers(state.players);
      const { winnerId, loserId, points } = action;

      // 本場ボーナスは points に含まれている前提
      const riichiBonus = state.round.riichiDeposit * 1000;

      players[loserId].score -= points;
      players[winnerId].score += points + riichiBonus;

      const isDealerWin = winnerId === state.round.dealerIndex;

      // 飛びチェック
      if (checkTobi(players.map(p => p.score))) {
        return { ...state, phase: 'finished', players, history: [...state.history, hist] };
      }

      const { newRound, gameOver } = isDealerWin
        ? advanceRoundDealerWin(state.round)
        : advanceRoundNonDealerWin(state.round);

      return {
        ...state,
        phase: gameOver ? 'finished' : 'playing',
        players,
        round: newRound,
        history: [...state.history, hist],
      };
    }

    case 'TSUMO': {
      const hist = snapshot(state);
      const players = clonePlayers(state.players);
      const { winnerId, pointsFromChild, pointsFromParent } = action;
      const dealerIndex = state.round.dealerIndex;
      const isDealerWin = winnerId === dealerIndex;

      // 本場ボーナスは pointsFromChild/pointsFromParent に含まれている前提
      let totalGain = 0;

      if (isDealerWin) {
        // 親ツモ: 子3人が均等に支払い（pointsFromChild = 子1人分）
        for (let i = 0; i < 4; i++) {
          if (i !== winnerId) {
            players[i].score -= pointsFromChild;
            totalGain += pointsFromChild;
          }
        }
      } else {
        // 子ツモ
        for (let i = 0; i < 4; i++) {
          if (i === winnerId) continue;
          if (i === dealerIndex) {
            players[i].score -= pointsFromParent;
            totalGain += pointsFromParent;
          } else {
            players[i].score -= pointsFromChild;
            totalGain += pointsFromChild;
          }
        }
      }

      const riichiBonus = state.round.riichiDeposit * 1000;
      players[winnerId].score += totalGain + riichiBonus;

      if (checkTobi(players.map(p => p.score))) {
        return { ...state, phase: 'finished', players, history: [...state.history, hist] };
      }

      const { newRound, gameOver } = isDealerWin
        ? advanceRoundDealerWin(state.round)
        : advanceRoundNonDealerWin(state.round);

      return {
        ...state,
        phase: gameOver ? 'finished' : 'playing',
        players,
        round: newRound,
        history: [...state.history, hist],
      };
    }

    case 'DRAW': {
      const hist = snapshot(state);
      const players = clonePlayers(state.players);
      const payments = getDrawPayments(action.tenpaiIds, [0, 1, 2, 3]);

      payments.forEach((amount, id) => {
        players[id].score += amount;
      });

      if (checkTobi(players.map(p => p.score))) {
        return { ...state, phase: 'finished', players, history: [...state.history, hist] };
      }

      const dealerTenpai = action.tenpaiIds.includes(state.round.dealerIndex);
      const { newRound, gameOver } = advanceRoundDraw(state.round, dealerTenpai);

      return {
        ...state,
        phase: gameOver ? 'finished' : 'playing',
        players,
        round: newRound,
        history: [...state.history, hist],
      };
    }

    case 'RIICHI': {
      const hist = snapshot(state);
      const players = clonePlayers(state.players);
      players[action.playerId].score -= 1000;

      return {
        ...state,
        players,
        round: {
          ...state.round,
          riichiDeposit: state.round.riichiDeposit + 1,
          riichiPlayers: [...state.round.riichiPlayers, action.playerId],
        },
        history: [...state.history, hist],
      };
    }

    case 'UNDO': {
      if (state.history.length === 0) return state;
      const prev = state.history[state.history.length - 1];
      return {
        ...state,
        phase: 'playing',
        players: prev.players,
        round: prev.round,
        history: state.history.slice(0, -1),
      };
    }

    case 'RESET': {
      return initialGameState;
    }

    case 'CONTINUE_WITH_MEMBERS': {
      return {
        ...state,
        phase: 'seat-order',
      };
    }

    case 'SEAT_ORDER': {
      return gameReducer(initialGameState, { type: 'START_GAME', names: action.names });
    }

    default:
      return state;
  }
}
