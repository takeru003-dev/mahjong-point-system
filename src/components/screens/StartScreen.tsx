import { useState } from 'react';
import { useGame } from '../../hooks/useGameReducer';
import { HistoryScreen } from './HistoryScreen';

export function StartScreen() {
  const { dispatch } = useGame();
  const [names, setNames] = useState(['', '', '', '']);
  const [showHistory, setShowHistory] = useState(false);

  const updateName = (index: number, value: string) => {
    setNames(prev => {
      const next = [...prev];
      next[index] = value;
      return next;
    });
  };

  const canStart = names.every(n => n.trim().length > 0);

  const handleStart = () => {
    if (!canStart) return;
    dispatch({
      type: 'START_GAME',
      names: names.map(n => n.trim()) as [string, string, string, string],
    });
  };

  const seatLabels = ['東家 (起家)', '南家', '西家', '北家'];

  return (
    <div className="h-full flex flex-col items-center justify-center p-6">
      <h1 className="text-2xl font-bold mb-8">麻雀点数管理</h1>

      <div className="w-full max-w-xs space-y-4">
        {seatLabels.map((label, i) => (
          <div key={i}>
            <label className="block text-sm text-gray-400 mb-1">{label}</label>
            <input
              type="text"
              value={names[i]}
              onChange={e => updateName(i, e.target.value)}
              placeholder={`プレイヤー${i + 1}`}
              className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
              maxLength={10}
            />
          </div>
        ))}
      </div>

      <div className="mt-8 flex flex-col gap-3 w-full max-w-xs">
        <button
          onClick={handleStart}
          disabled={!canStart}
          className="w-full px-8 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-700 disabled:text-gray-500 rounded-lg font-bold text-lg transition-colors"
        >
          ゲーム開始
        </button>
        <button
          onClick={() => setShowHistory(true)}
          className="w-full px-8 py-3 bg-gray-700 hover:bg-gray-600 rounded-lg font-bold text-lg transition-colors"
        >
          対戦履歴
        </button>
      </div>

      {showHistory && <HistoryScreen onClose={() => setShowHistory(false)} />}
    </div>
  );
}
