import { useEffect, useRef, useState } from 'react';
import { useGame } from '../../hooks/useGameReducer';
import { getRoundLabel } from '../../types/game';
import { saveRecord } from '../../utils/gameRecordStorage';
import { HistoryScreen } from './HistoryScreen';

export function ResultScreen() {
  const { state, dispatch } = useGame();
  const [showHistory, setShowHistory] = useState(false);
  const savedRef = useRef(false);

  const sorted = [...state.players].sort((a, b) => b.score - a.score);

  useEffect(() => {
    if (savedRef.current) return;
    savedRef.current = true;

    saveRecord({
      id: crypto.randomUUID(),
      date: new Date().toISOString(),
      players: sorted.map((player, i) => ({
        name: player.name,
        score: player.score,
        rank: i + 1,
      })),
    });
  }, [sorted]);

  const rankLabels = ['1st', '2nd', '3rd', '4th'];
  const rankColors = ['text-yellow-400', 'text-gray-300', 'text-amber-600', 'text-gray-500'];

  return (
    <div className="h-full flex flex-col items-center justify-center p-6">
      <h1 className="text-2xl font-bold mb-2">対局終了</h1>
      <p className="text-gray-400 mb-8">{getRoundLabel(state.round)}</p>

      <div className="w-full max-w-xs space-y-3">
        {sorted.map((player, i) => (
          <div
            key={player.id}
            className="flex items-center justify-between px-4 py-3 bg-gray-800 rounded-lg"
          >
            <div className="flex items-center gap-3">
              <span className={`font-bold ${rankColors[i]}`}>{rankLabels[i]}</span>
              <span className="font-medium">{player.name}</span>
            </div>
            <span className={`font-bold tabular-nums ${player.score >= 0 ? 'text-white' : 'text-red-400'}`}>
              {player.score.toLocaleString()}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-8 flex flex-col gap-3 w-full max-w-xs">
        <button
          onClick={() => dispatch({ type: 'CONTINUE_WITH_MEMBERS' })}
          className="w-full px-8 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-bold text-lg transition-colors"
        >
          同じメンバーで続ける
        </button>
        <button
          onClick={() => dispatch({ type: 'RESET' })}
          className="w-full px-8 py-3 bg-gray-700 hover:bg-gray-600 rounded-lg font-bold text-lg transition-colors"
        >
          メンバーを変更する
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
