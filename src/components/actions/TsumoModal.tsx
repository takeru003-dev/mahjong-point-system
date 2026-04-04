import { useState } from 'react';
import { useGame } from '../../hooks/useGameReducer';
import { Modal } from '../common/Modal';
import { PointSelector, type PointResult } from './PointSelector';

interface TsumoModalProps {
  onClose: () => void;
}

export function TsumoModal({ onClose }: TsumoModalProps) {
  const { state, dispatch } = useGame();
  const [step, setStep] = useState<'winner' | 'points'>('winner');
  const [winnerId, setWinnerId] = useState<number | null>(null);

  const handleSelectWinner = (id: number) => {
    setWinnerId(id);
    setStep('points');
  };

  const handleConfirmPoints = (result: PointResult) => {
    if (winnerId === null) return;

    const isDealer = winnerId === state.round.dealerIndex;

    if (isDealer) {
      // 親ツモ: fromChild = 子1人分
      dispatch({
        type: 'TSUMO',
        winnerId,
        pointsFromChild: result.fromChild ?? 0,
        pointsFromParent: 0,
      });
    } else {
      dispatch({
        type: 'TSUMO',
        winnerId,
        pointsFromChild: result.fromChild ?? 0,
        pointsFromParent: result.fromParent ?? 0,
      });
    }
    onClose();
  };

  const isWinnerDealer = winnerId === state.round.dealerIndex;

  return (
    <Modal title="ツモ" onClose={onClose}>
      {step === 'winner' && (
        <div>
          <p className="text-sm text-gray-400 mb-3">あがり者を選択</p>
          <div className="grid grid-cols-2 gap-2">
            {state.players.map(p => (
              <button
                key={p.id}
                onClick={() => handleSelectWinner(p.id)}
                className="px-4 py-3 bg-gray-800 hover:bg-gray-700 rounded-lg text-sm font-medium transition-colors"
              >
                {p.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {step === 'points' && winnerId !== null && (
        <PointSelector
          isDealer={isWinnerDealer}
          mode="tsumo"
          honba={state.round.honba}
          onConfirm={handleConfirmPoints}
        />
      )}
    </Modal>
  );
}
