import { useState } from 'react';
import { useGame } from '../../hooks/useGameReducer';

const SEAT_LABELS = ['東家 (起家)', '南家', '西家', '北家'];

export function SeatOrderScreen() {
  const { state, dispatch } = useGame();
  const memberNames = state.players.map(p => p.name);

  const [order, setOrder] = useState<(number | null)[]>([null, null, null, null]);

  const assigned = new Set(order.filter((v): v is number => v !== null));
  const unassigned = memberNames.map((_, i) => i).filter(i => !assigned.has(i));

  const handleAssign = (seatIndex: number, memberIndex: number) => {
    setOrder(prev => {
      const next = [...prev];
      next[seatIndex] = memberIndex;
      return next;
    });
  };

  const handleRemove = (seatIndex: number) => {
    setOrder(prev => {
      const next = [...prev];
      next[seatIndex] = null;
      return next;
    });
  };

  const handleAutoFill = () => {
    const shuffled = [...memberNames.keys()].sort(() => Math.random() - 0.5);
    setOrder(shuffled);
  };

  const handleKeepSame = () => {
    setOrder([0, 1, 2, 3]);
  };

  const handleRotate = () => {
    // 1つずらす: [1,2,3,4] → [2,3,4,1] (東家だった人が北家へ)
    const base = order.every(v => v !== null) ? (order as number[]) : [0, 1, 2, 3];
    setOrder([base[1], base[2], base[3], base[0]]);
  };

  const allAssigned = order.every(v => v !== null);

  const handleStart = () => {
    if (!allAssigned) return;
    const names = order.map(i => memberNames[i!]) as [string, string, string, string];
    dispatch({ type: 'SEAT_ORDER', names });
  };

  return (
    <div className="h-full flex flex-col items-center justify-center p-6">
      <h1 className="text-2xl font-bold mb-2">席順を決める</h1>
      <p className="text-sm text-gray-400 mb-6">各席にプレイヤーを配置してください</p>

      <div className="w-full max-w-xs space-y-3 mb-6">
        {SEAT_LABELS.map((label, seatIdx) => (
          <div key={seatIdx} className="flex items-center gap-3">
            <span className="text-sm text-gray-400 w-20 shrink-0">{label}</span>
            {order[seatIdx] !== null ? (
              <button
                onClick={() => handleRemove(seatIdx)}
                className="flex-1 px-4 py-2.5 bg-blue-600 rounded-lg text-sm font-medium text-left flex items-center justify-between"
              >
                {memberNames[order[seatIdx]!]}
                <span className="text-blue-300 text-xs">変更</span>
              </button>
            ) : (
              <div className="flex-1 flex gap-1.5 flex-wrap">
                {unassigned.map(mi => (
                  <button
                    key={mi}
                    onClick={() => handleAssign(seatIdx, mi)}
                    className="px-3 py-2.5 bg-gray-800 hover:bg-gray-700 rounded-lg text-sm font-medium transition-colors"
                  >
                    {memberNames[mi]}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="flex gap-3 mb-6">
        <button
          onClick={handleKeepSame}
          className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg text-sm transition-colors"
        >
          前回と同じ
        </button>
        <button
          onClick={handleRotate}
          className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg text-sm transition-colors"
        >
          1つずらす
        </button>
        <button
          onClick={handleAutoFill}
          className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg text-sm transition-colors"
        >
          ランダム
        </button>
      </div>

      <button
        onClick={handleStart}
        disabled={!allAssigned}
        className="px-8 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-700 disabled:text-gray-500 rounded-lg font-bold text-lg transition-colors"
      >
        ゲーム開始
      </button>
    </div>
  );
}
