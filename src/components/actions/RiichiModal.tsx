import { useGame } from '../../hooks/useGameReducer';
import { Modal } from '../common/Modal';

interface RiichiModalProps {
  onClose: () => void;
}

export function RiichiModal({ onClose }: RiichiModalProps) {
  const { state, dispatch } = useGame();

  const handleSelect = (id: number) => {
    dispatch({ type: 'RIICHI', playerId: id });
    onClose();
  };

  return (
    <Modal title="リーチ宣言" onClose={onClose}>
      <p className="text-sm text-gray-400 mb-3">リーチするプレイヤーを選択 (-1,000点)</p>

      <div className="grid grid-cols-2 gap-2">
        {state.players.map(p => {
          const isRiichi = state.round.riichiPlayers.includes(p.id);
          return (
            <button
              key={p.id}
              onClick={() => handleSelect(p.id)}
              disabled={p.score < 1000 || isRiichi}
              className="px-4 py-3 bg-gray-800 hover:bg-gray-700 disabled:opacity-30 disabled:cursor-not-allowed rounded-lg text-sm font-medium transition-colors"
            >
              <div>{p.name}{isRiichi && ' (リーチ中)'}</div>
              <div className="text-xs text-gray-400">{p.score.toLocaleString()}点</div>
            </button>
          );
        })}
      </div>
    </Modal>
  );
}
