import { useState } from 'react';
import type { GameRecord } from '../../types/gameRecord';
import { loadRecords, deleteRecord } from '../../utils/gameRecordStorage';

interface HistoryScreenProps {
  onClose: () => void;
}

export function HistoryScreen({ onClose }: HistoryScreenProps) {
  const [records, setRecords] = useState<GameRecord[]>(() => loadRecords());

  const handleDelete = (id: string) => {
    deleteRecord(id);
    setRecords(loadRecords());
  };

  const formatDate = (iso: string) => {
    const d = new Date(iso);
    return d.toLocaleDateString('ja-JP', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const rankLabels = ['1st', '2nd', '3rd', '4th'];
  const rankColors = ['text-yellow-400', 'text-gray-300', 'text-amber-600', 'text-gray-500'];

  return (
    <div className="fixed inset-0 bg-gray-900 bg-opacity-95 z-50 overflow-y-auto">
      <div className="min-h-full flex flex-col items-center p-6">
        <div className="w-full max-w-md">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-bold">対戦履歴</h1>
            <button
              onClick={onClose}
              className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg font-medium transition-colors"
            >
              戻る
            </button>
          </div>

          {records.length === 0 ? (
            <p className="text-gray-400 text-center mt-12">記録がありません</p>
          ) : (
            <div className="space-y-4">
              {records.map((record) => (
                <div key={record.id} className="bg-gray-800 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm text-gray-400">{formatDate(record.date)}</span>
                    <button
                      onClick={() => handleDelete(record.id)}
                      className="text-sm text-red-400 hover:text-red-300 transition-colors"
                    >
                      削除
                    </button>
                  </div>
                  <div className="space-y-1">
                    {record.players.map((player, i) => (
                      <div key={i} className="flex items-center justify-between px-2 py-1">
                        <div className="flex items-center gap-2">
                          <span className={`text-sm font-bold ${rankColors[i]}`}>{rankLabels[i]}</span>
                          <span className="text-sm font-medium">{player.name}</span>
                        </div>
                        <span className={`text-sm font-bold tabular-nums ${player.score >= 0 ? 'text-white' : 'text-red-400'}`}>
                          {player.score.toLocaleString()}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
