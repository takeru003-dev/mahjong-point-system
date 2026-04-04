import { useState } from 'react';
import {
  RON_CHILD, RON_PARENT,
  TSUMO_CHILD, TSUMO_PARENT,
  PRESETS,
  getAvailableFu,
} from '../../constants/points';

interface PointSelectorProps {
  isDealer: boolean;
  mode: 'ron' | 'tsumo';
  honba: number;
  onConfirm: (result: PointResult) => void;
}

export interface PointResult {
  // ロンの場合: totalPoints (放銃者→あがり者)
  // ツモの場合: fromChild, fromParent
  totalPoints?: number;
  fromChild?: number;
  fromParent?: number;
  label: string;
}

export function PointSelector({ isDealer, mode, honba, onConfirm }: PointSelectorProps) {
  const [han, setHan] = useState<number | null>(null);
  const [fu, setFu] = useState<number | null>(null);

  const isTsumo = mode === 'tsumo';
  const availableFu = han !== null && han <= 4 ? getAvailableFu(han, isTsumo) : [];

  const handlePreset = (preset: typeof PRESETS[0]) => {
    const honbaBonus = honba * 300;
    const honbaPer = honba * 100;

    if (mode === 'ron') {
      const base = isDealer ? preset.parentRon : preset.childRon;
      onConfirm({ totalPoints: base + honbaBonus, label: preset.label });
    } else {
      if (isDealer) {
        onConfirm({
          fromChild: preset.parentTsumoFromEach + honbaPer,
          fromParent: 0,
          label: `${preset.label} ツモ`,
        });
      } else {
        onConfirm({
          fromChild: preset.childTsumoFromChild + honbaPer,
          fromParent: preset.childTsumoFromParent + honbaPer,
          label: `${preset.label} ツモ`,
        });
      }
    }
  };

  const handleFuSelect = (selectedFu: number) => {
    if (han === null) return;
    setFu(selectedFu);

    const honbaBonus = honba * 300;
    const honbaPer = honba * 100;

    if (mode === 'ron') {
      const table = isDealer ? RON_PARENT : RON_CHILD;
      const base = table[han]?.[selectedFu] ?? 0;
      onConfirm({ totalPoints: base + honbaBonus, label: `${han}翻${selectedFu}符` });
    } else {
      if (isDealer) {
        const fromEach = TSUMO_PARENT[han]?.[selectedFu] ?? 0;
        onConfirm({
          fromChild: fromEach + honbaPer,
          fromParent: 0,
          label: `${han}翻${selectedFu}符 ツモ`,
        });
      } else {
        const entry = TSUMO_CHILD[han]?.[selectedFu];
        if (!entry) return;
        onConfirm({
          fromChild: entry.fromChild + honbaPer,
          fromParent: entry.fromParent + honbaPer,
          label: `${han}翻${selectedFu}符 ツモ`,
        });
      }
    }
  };

  return (
    <div className="space-y-4">
      {/* プリセットボタン (満貫以上) */}
      <div>
        <p className="text-sm text-gray-400 mb-2">満貫以上</p>
        <div className="grid grid-cols-3 gap-2">
          {PRESETS.map(preset => (
            <button
              key={preset.label}
              onClick={() => handlePreset(preset)}
              className="px-3 py-2.5 text-sm font-bold bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      <div className="border-t border-gray-800 pt-4">
        <p className="text-sm text-gray-400 mb-2">翻数選択</p>
        <div className="flex gap-2">
          {[1, 2, 3, 4].map(h => (
            <button
              key={h}
              onClick={() => { setHan(h); setFu(null); }}
              className={`flex-1 py-2.5 text-sm font-bold rounded-lg transition-colors ${
                han === h ? 'bg-blue-600 text-white' : 'bg-gray-800 hover:bg-gray-700'
              }`}
            >
              {h}翻
            </button>
          ))}
        </div>
      </div>

      {han !== null && availableFu.length > 0 && (
        <div>
          <p className="text-sm text-gray-400 mb-2">符選択</p>
          <div className="grid grid-cols-4 gap-2">
            {availableFu.map(f => (
              <button
                key={f}
                onClick={() => handleFuSelect(f)}
                className={`py-2.5 text-sm font-bold rounded-lg transition-colors ${
                  fu === f ? 'bg-blue-600 text-white' : 'bg-gray-800 hover:bg-gray-700'
                }`}
              >
                {f}符
              </button>
            ))}
          </div>
        </div>
      )}

      {honba > 0 && (
        <p className="text-xs text-gray-500">
          ※ {honba}本場: {mode === 'ron' ? `+${honba * 300}点` : `各+${honba * 100}点`} が加算されます
        </p>
      )}
    </div>
  );
}
