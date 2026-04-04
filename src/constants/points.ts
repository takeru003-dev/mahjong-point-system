// 子のロン点数テーブル: RON_CHILD[翻][符] = 点数
export const RON_CHILD: Record<number, Record<number, number>> = {
  1: { 30: 1000, 40: 1300, 50: 1600, 60: 2000, 70: 2300, 80: 2600, 90: 2900, 100: 3200, 110: 3600 },
  2: { 25: 1600, 30: 2000, 40: 2600, 50: 3200, 60: 3900, 70: 4500, 80: 5200, 90: 5800, 100: 6400, 110: 7100 },
  3: { 25: 3200, 30: 3900, 40: 5200, 50: 6400, 60: 8000, 70: 8000, 80: 8000, 90: 8000, 100: 8000, 110: 8000 },
  4: { 25: 6400, 30: 8000, 40: 8000, 50: 8000, 60: 8000, 70: 8000, 80: 8000, 90: 8000, 100: 8000, 110: 8000 },
};

// 親のロン点数テーブル: RON_PARENT[翻][符] = 点数
export const RON_PARENT: Record<number, Record<number, number>> = {
  1: { 30: 1500, 40: 2000, 50: 2400, 60: 2900, 70: 3400, 80: 3900, 90: 4400, 100: 4800, 110: 5300 },
  2: { 25: 2400, 30: 2900, 40: 3900, 50: 4800, 60: 5800, 70: 6800, 80: 7700, 90: 8700, 100: 9600, 110: 10600 },
  3: { 25: 4800, 30: 5800, 40: 7700, 50: 9600, 60: 12000, 70: 12000, 80: 12000, 90: 12000, 100: 12000, 110: 12000 },
  4: { 25: 9600, 30: 12000, 40: 12000, 50: 12000, 60: 12000, 70: 12000, 80: 12000, 90: 12000, 100: 12000, 110: 12000 },
};

// 子のツモ点数テーブル: TSUMO_CHILD[翻][符] = { fromChild, fromParent }
export const TSUMO_CHILD: Record<number, Record<number, { fromChild: number; fromParent: number }>> = {
  1: {
    30: { fromChild: 300, fromParent: 500 },
    40: { fromChild: 400, fromParent: 700 },
    50: { fromChild: 400, fromParent: 800 },
    60: { fromChild: 500, fromParent: 1000 },
    70: { fromChild: 600, fromParent: 1200 },
    80: { fromChild: 700, fromParent: 1300 },
    90: { fromChild: 800, fromParent: 1500 },
    100: { fromChild: 800, fromParent: 1600 },
    110: { fromChild: 900, fromParent: 1800 },
  },
  2: {
    20: { fromChild: 400, fromParent: 700 },
    25: { fromChild: 400, fromParent: 800 },
    30: { fromChild: 500, fromParent: 1000 },
    40: { fromChild: 700, fromParent: 1300 },
    50: { fromChild: 800, fromParent: 1600 },
    60: { fromChild: 1000, fromParent: 2000 },
    70: { fromChild: 1200, fromParent: 2300 },
    80: { fromChild: 1300, fromParent: 2600 },
    90: { fromChild: 1500, fromParent: 2900 },
    100: { fromChild: 1600, fromParent: 3200 },
    110: { fromChild: 1800, fromParent: 3600 },
  },
  3: {
    20: { fromChild: 700, fromParent: 1300 },
    25: { fromChild: 800, fromParent: 1600 },
    30: { fromChild: 1000, fromParent: 2000 },
    40: { fromChild: 1300, fromParent: 2600 },
    50: { fromChild: 1600, fromParent: 3200 },
    60: { fromChild: 2000, fromParent: 4000 },
    70: { fromChild: 2000, fromParent: 4000 },
    80: { fromChild: 2000, fromParent: 4000 },
    90: { fromChild: 2000, fromParent: 4000 },
    100: { fromChild: 2000, fromParent: 4000 },
    110: { fromChild: 2000, fromParent: 4000 },
  },
  4: {
    20: { fromChild: 1300, fromParent: 2600 },
    25: { fromChild: 1600, fromParent: 3200 },
    30: { fromChild: 2000, fromParent: 4000 },
    40: { fromChild: 2000, fromParent: 4000 },
    50: { fromChild: 2000, fromParent: 4000 },
    60: { fromChild: 2000, fromParent: 4000 },
    70: { fromChild: 2000, fromParent: 4000 },
    80: { fromChild: 2000, fromParent: 4000 },
    90: { fromChild: 2000, fromParent: 4000 },
    100: { fromChild: 2000, fromParent: 4000 },
    110: { fromChild: 2000, fromParent: 4000 },
  },
};

// 親のツモ点数テーブル: TSUMO_PARENT[翻][符] = fromEach (子1人分)
export const TSUMO_PARENT: Record<number, Record<number, number>> = {
  1: { 30: 500, 40: 700, 50: 800, 60: 1000, 70: 1200, 80: 1300, 90: 1500, 100: 1600, 110: 1800 },
  2: { 20: 700, 25: 800, 30: 1000, 40: 1300, 50: 1600, 60: 2000, 70: 2300, 80: 2600, 90: 2900, 100: 3200, 110: 3600 },
  3: { 20: 1300, 25: 1600, 30: 2000, 40: 2600, 50: 3200, 60: 4000, 70: 4000, 80: 4000, 90: 4000, 100: 4000, 110: 4000 },
  4: { 20: 2600, 25: 3200, 30: 4000, 40: 4000, 50: 4000, 60: 4000, 70: 4000, 80: 4000, 90: 4000, 100: 4000, 110: 4000 },
};

// 満貫以上のプリセット
export interface PresetPoint {
  label: string;
  childRon: number;
  parentRon: number;
  childTsumoFromChild: number;
  childTsumoFromParent: number;
  parentTsumoFromEach: number;
}

export const PRESETS: PresetPoint[] = [
  { label: '満貫', childRon: 8000, parentRon: 12000, childTsumoFromChild: 2000, childTsumoFromParent: 4000, parentTsumoFromEach: 4000 },
  { label: '跳満', childRon: 12000, parentRon: 18000, childTsumoFromChild: 3000, childTsumoFromParent: 6000, parentTsumoFromEach: 6000 },
  { label: '倍満', childRon: 16000, parentRon: 24000, childTsumoFromChild: 4000, childTsumoFromParent: 8000, parentTsumoFromEach: 8000 },
  { label: '三倍満', childRon: 24000, parentRon: 36000, childTsumoFromChild: 6000, childTsumoFromParent: 12000, parentTsumoFromEach: 12000 },
  { label: '役満', childRon: 32000, parentRon: 48000, childTsumoFromChild: 8000, childTsumoFromParent: 16000, parentTsumoFromEach: 16000 },
];

// 翻数選択で使う符の選択肢
export function getAvailableFu(han: number, isTsumo: boolean): number[] {
  if (han >= 5) return []; // 満貫以上はプリセット
  if (isTsumo) {
    if (han === 1) return [30, 40, 50, 60, 70, 80, 90, 100, 110];
    return [20, 25, 30, 40, 50, 60, 70, 80, 90, 100, 110];
  }
  if (han === 1) return [30, 40, 50, 60, 70, 80, 90, 100, 110];
  return [25, 30, 40, 50, 60, 70, 80, 90, 100, 110];
}
