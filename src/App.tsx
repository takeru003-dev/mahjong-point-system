import { GameContext, useGameReducer } from './hooks/useGameReducer';
import { StartScreen } from './components/screens/StartScreen';
import { SeatOrderScreen } from './components/screens/SeatOrderScreen';
import { GameScreen } from './components/screens/GameScreen';
import { ResultScreen } from './components/screens/ResultScreen';

function App() {
  const [state, dispatch] = useGameReducer();

  return (
    <GameContext value={{ state, dispatch }}>
      <div className="h-full bg-gray-950 text-white">
        {state.phase === 'setup' && <StartScreen />}
        {state.phase === 'seat-order' && <SeatOrderScreen />}
        {state.phase === 'playing' && <GameScreen />}
        {state.phase === 'finished' && <ResultScreen />}
      </div>
    </GameContext>
  );
}

export default App;
