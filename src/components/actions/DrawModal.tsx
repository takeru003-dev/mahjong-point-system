import { useState } from 'react';
import { useGame } from '../../hooks/useGameReducer';
import { Modal } from '../common/Modal';

interface DrawModalProps {
  onClose: () => void;
}

export function DrawModal({ onClose }: DrawModalProps) {
  const { state, dispatch } = useGame();
  const [tenpaiIds, setTenpaiIds] = useState<Set<number>>(new Set());

  const toggleTenpai = (id: number) => {
    setTenpaiIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleConfirm = () => {
    dispatch({ type: 'DRAW', tenpaiIds: Array.from(tenpaiIds) });
    onClose();
  };

  const tenpaiCount = tenpaiIds.size;
  let description = '点数移動なし';
  if (tenpaiCount === 1) description = 'ノーテン者が各1,000点 → テンパイ者に3,000点';
  else if (tenpaiCount === 2) description = 'ノーテン者が各1,500点 → テンパイ者に各1,500点';
  else if (tenpaiCount === 3) description = 'ノーテン者が3,000点 → テンパイ者に各1,000点';

  return (
    <Modal title="流局" onClose={onClose}>
      <p className="text-sm text-gray-400 mb-3">テンパイ者を選択</p>

      <div className="space-y-2 mb-4">
        {state.players.map(p => (
          <button
            key={p.id}
            onClick={() => toggleTenpai(p.id)}
            className={`w-full px-4 py-3 rounded-lg text-sm font-medium text-left transition-colors ${
              tenpaiIds.has(p.id)
                ? 'bg-blue-600 text-white'
                : 'bg-gray-800 hover:bg-gray-700'
            }`}
          >
            {p.name}
            {tenpaiIds.has(p.id) && <span className="float-right">テンパイ</span>}
          </button>
        ))}
      </div>

      <p className="text-xs text-gray-500 mb-4">{description}</p>

      <button
        onClick={handleConfirm}
        className="w-full py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-bold transition-colors"
      >
        確定
      </button>
    </Modal>
  );
}
