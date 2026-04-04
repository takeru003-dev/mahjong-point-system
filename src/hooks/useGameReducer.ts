import { createContext, useContext, useReducer, type Dispatch } from 'react';
import type { GameState, GameAction } from '../types/game';
import { gameReducer, initialGameState } from '../reducers/gameReducer';

export interface GameContextValue {
  state: GameState;
  dispatch: Dispatch<GameAction>;
}

export const GameContext = createContext<GameContextValue | null>(null);

export function useGame(): GameContextValue {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame must be used within GameProvider');
  return ctx;
}

export function useGameReducer() {
  return useReducer(gameReducer, initialGameState);
}
