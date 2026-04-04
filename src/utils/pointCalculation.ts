import { RON_CHILD, RON_PARENT, TSUMO_CHILD, TSUMO_PARENT } from '../constants/points';

export interface RonResult {
  totalPoints: number; // 放銃者が支払う合計（本場込み）
}

export interface TsumoResult {
  fromChild: number;  // 子1人の支払い（本場込み）
  fromParent: number; // 親の支払い（本場込み）
}

export interface TsumoParentResult {
  fromEach: number; // 子1人の支払い（本場込み）
}

export function getRonPoints(han: number, fu: number, isDealer: boolean, honba: number): RonResult {
  const table = isDealer ? RON_PARENT : RON_CHILD;
  const basePoints = table[han]?.[fu] ?? 0;
  return { totalPoints: basePoints + honba * 300 };
}

export function getTsumoChildPoints(han: number, fu: number, honba: number): TsumoResult {
  const entry = TSUMO_CHILD[han]?.[fu];
  if (!entry) return { fromChild: 0, fromParent: 0 };
  return {
    fromChild: entry.fromChild + honba * 100,
    fromParent: entry.fromParent + honba * 100,
  };
}

export function getTsumoParentPoints(han: number, fu: number, honba: number): TsumoParentResult {
  const fromEach = TSUMO_PARENT[han]?.[fu] ?? 0;
  return { fromEach: fromEach + honba * 100 };
}

// ノーテン罰符計算
export function getDrawPayments(tenpaiIds: number[], playerIds: number[]): Map<number, number> {
  const payments = new Map<number, number>();
  const tenpaiCount = tenpaiIds.length;

  if (tenpaiCount === 0 || tenpaiCount === 4) {
    playerIds.forEach(id => payments.set(id, 0));
    return payments;
  }

  const tenpaiSet = new Set(tenpaiIds);

  if (tenpaiCount === 1) {
    playerIds.forEach(id => {
      payments.set(id, tenpaiSet.has(id) ? 3000 : -1000);
    });
  } else if (tenpaiCount === 2) {
    playerIds.forEach(id => {
      payments.set(id, tenpaiSet.has(id) ? 1500 : -1500);
    });
  } else if (tenpaiCount === 3) {
    playerIds.forEach(id => {
      payments.set(id, tenpaiSet.has(id) ? 1000 : -3000);
    });
  }

  return payments;
}
