import { useState } from 'react';
import { useGame } from '../../hooks/useGameReducer';
import { Modal } from '../common/Modal';
import { PointSelector, type PointResult } from './PointSelector';

interface RonModalProps {
  onClose: () => void;
}

export function RonModal({ onClose }: RonModalProps) {
  const { state, dispatch } = useGame();
  const [step, setStep] = useState<'winner' | 'loser' | 'points'>('winner');
  const [winnerId, setWinnerId] = useState<number | null>(null);
  const [loserId, setLoserId] = useState<number | null>(null);

  const handleSelectWinner = (id: number) => {
    setWinnerId(id);
    setStep('loser');
  };

  const handleSelectLoser = (id: number) => {
    setLoserId(id);
    setStep('points');
  };

  const handleConfirmPoints = (result: PointResult) => {
    if (winnerId === null || loserId === null || result.totalPoints === undefined) return;
    dispatch({
      type: 'RON',
      winnerId,
      loserId,
      points: result.totalPoints,
    });
    onClose();
  };

  const isWinnerDealer = winnerId === state.round.dealerIndex;

  return (
    <Modal title="ロン" onClose={onClose}>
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

      {step === 'loser' && (
        <div>
          <p className="text-sm text-gray-400 mb-3">放銃者を選択</p>
          <div className="grid grid-cols-2 gap-2">
            {state.players
              .filter(p => p.id !== winnerId)
              .map(p => (
                <button
                  key={p.id}
                  onClick={() => handleSelectLoser(p.id)}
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
          mode="ron"
          honba={state.round.honba}
          onConfirm={handleConfirmPoints}
        />
      )}
    </Modal>
  );
}
