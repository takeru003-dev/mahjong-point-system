import { useState } from 'react';
import { useGame } from '../../hooks/useGameReducer';
import { TableLayout } from '../table/TableLayout';
import { ActionMenu } from '../actions/ActionMenu';
import { RonModal } from '../actions/RonModal';
import { TsumoModal } from '../actions/TsumoModal';
import { DrawModal } from '../actions/DrawModal';
import { RiichiModal } from '../actions/RiichiModal';

type ModalType = 'none' | 'ron' | 'tsumo' | 'draw' | 'riichi';

export function GameScreen() {
  const { state, dispatch } = useGame();
  const [activeModal, setActiveModal] = useState<ModalType>('none');

  const closeModal = () => setActiveModal('none');

  return (
    <div className="h-full flex flex-col">
      <TableLayout state={state} />

      <ActionMenu
        onRon={() => setActiveModal('ron')}
        onTsumo={() => setActiveModal('tsumo')}
        onDraw={() => setActiveModal('draw')}
        onRiichi={() => setActiveModal('riichi')}
        onUndo={() => dispatch({ type: 'UNDO' })}
        canUndo={state.history.length > 0}
      />

      {activeModal === 'ron' && <RonModal onClose={closeModal} />}
      {activeModal === 'tsumo' && <TsumoModal onClose={closeModal} />}
      {activeModal === 'draw' && <DrawModal onClose={closeModal} />}
      {activeModal === 'riichi' && <RiichiModal onClose={closeModal} />}
    </div>
  );
}
