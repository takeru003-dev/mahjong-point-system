import type { Round } from '../types/game';

export interface RoundAdvanceResult {
  newRound: Round;
  gameOver: boolean;
}

// 親があがった場合（連荘）
export function advanceRoundDealerWin(current: Round): RoundAdvanceResult {
  return {
    newRound: {
      ...current,
      honba: current.honba + 1,
      riichiDeposit: 0,
      riichiPlayers: [],
    },
    gameOver: false,
  };
}

// 親以外があがった場合
export function advanceRoundNonDealerWin(current: Round): RoundAdvanceResult {
  const nextDealer = (current.dealerIndex + 1) % 4;

  // 南4局で親以外があがり → 終了
  if (current.roundWind === 'south' && current.roundNumber === 4) {
    return {
      newRound: { ...current, riichiDeposit: 0, riichiPlayers: [] },
      gameOver: true,
    };
  }

  // 親が一周した場合、場が進む
  let nextRoundWind = current.roundWind;
  let nextRoundNumber = current.roundNumber;

  if (current.roundNumber === 4) {
    nextRoundWind = 'south';
    nextRoundNumber = 1;
  } else {
    nextRoundNumber = current.roundNumber + 1;
  }

  return {
    newRound: {
      roundWind: nextRoundWind,
      roundNumber: nextRoundNumber,
      honba: 0,
      riichiDeposit: 0,
      riichiPlayers: [],
      dealerIndex: nextDealer,
    },
    gameOver: false,
  };
}

// 流局時
export function advanceRoundDraw(current: Round, dealerTenpai: boolean): RoundAdvanceResult {
  if (dealerTenpai) {
    // 親テンパイ → 連荘
    return {
      newRound: {
        ...current,
        honba: current.honba + 1,
        riichiPlayers: [],
        // 供託リーチ棒はそのまま
      },
      gameOver: false,
    };
  }

  // 親ノーテン → 局進行
  const nextDealer = (current.dealerIndex + 1) % 4;

  // 南4局で親ノーテン → 終了
  if (current.roundWind === 'south' && current.roundNumber === 4) {
    return {
      newRound: { ...current, honba: current.honba + 1 },
      gameOver: true,
    };
  }

  let nextRoundWind = current.roundWind;
  let nextRoundNumber = current.roundNumber;

  if (current.roundNumber === 4) {
    nextRoundWind = 'south';
    nextRoundNumber = 1;
  } else {
    nextRoundNumber = current.roundNumber + 1;
  }

  return {
    newRound: {
      roundWind: nextRoundWind,
      roundNumber: nextRoundNumber,
      honba: current.honba + 1,
      riichiDeposit: current.riichiDeposit,
      riichiPlayers: [],
      dealerIndex: nextDealer,
    },
    gameOver: false,
  };
}

// 飛びチェック（いずれかのプレイヤーが0点未満）
export function checkTobi(scores: number[]): boolean {
  return scores.some(s => s < 0);
}
