export type Wind = 'east' | 'south' | 'west' | 'north';
export type RoundWind = 'east' | 'south';

export const WIND_LABELS: Record<Wind, string> = {
  east: '東',
  south: '南',
  west: '西',
  north: '北',
};

export const WINDS: Wind[] = ['east', 'south', 'west', 'north'];

export interface Player {
  id: number;
  name: string;
  score: number;
}

export interface Round {
  roundWind: RoundWind;
  roundNumber: number; // 1-4
  honba: number;
  riichiDeposit: number;
  riichiPlayers: number[];
  dealerIndex: number; // 0-3
}

export interface GameState {
  phase: 'setup' | 'seat-order' | 'playing' | 'finished';
  players: [Player, Player, Player, Player];
  round: Round;
  history: GameSnapshot[];
}

export interface GameSnapshot {
  players: [Player, Player, Player, Player];
  round: Round;
}

export type GameAction =
  | { type: 'START_GAME'; names: [string, string, string, string] }
  | { type: 'RON'; winnerId: number; loserId: number; points: number }
  | { type: 'TSUMO'; winnerId: number; pointsFromChild: number; pointsFromParent: number }
  | { type: 'DRAW'; tenpaiIds: number[] }
  | { type: 'RIICHI'; playerId: number }
  | { type: 'UNDO' }
  | { type: 'RESET' }
  | { type: 'CONTINUE_WITH_MEMBERS' }
  | { type: 'SEAT_ORDER'; names: [string, string, string, string] };

export function getSeatWind(playerIndex: number, dealerIndex: number): Wind {
  return WINDS[(playerIndex - dealerIndex + 4) % 4];
}

export function isDealer(playerIndex: number, dealerIndex: number): boolean {
  return playerIndex === dealerIndex;
}

export function getRoundLabel(round: Round): string {
  const windLabel = WIND_LABELS[round.roundWind];
  const honbaLabel = round.honba > 0 ? ` ${round.honba}本場` : '';
  return `${windLabel}${round.roundNumber}局${honbaLabel}`;
}
