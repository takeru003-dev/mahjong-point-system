import type { GameState } from '../../types/game';
import { PlayerSeat } from './PlayerSeat';
import { CenterInfo } from './CenterInfo';

interface TableLayoutProps {
  state: GameState;
}

// 席順: index 0=下(自分), 1=右, 2=上(対面), 3=左
// dealerIndex=0 の場合: 0番が東家
export function TableLayout({ state }: TableLayoutProps) {
  const { players, round } = state;
  const topScore = Math.max(...players.map(p => p.score));

  return (
    <div className="w-full flex-1 grid grid-cols-[3rem_1fr_3rem] grid-rows-[4rem_1fr_4rem] min-h-0">
      {/* 上辺 (対面) */}
      <div className="col-span-3 row-start-1 bg-gray-900/50 border-b border-gray-800">
        <PlayerSeat
          name={players[2].name}
          score={players[2].score}
          playerIndex={2}
          dealerIndex={round.dealerIndex}
          position="top"
          topScore={topScore}
        />
      </div>

      {/* 左辺 */}
      <div className="col-start-1 row-start-2 bg-gray-900/30 border-r border-gray-800">
        <PlayerSeat
          name={players[3].name}
          score={players[3].score}
          playerIndex={3}
          dealerIndex={round.dealerIndex}
          position="left"
          topScore={topScore}
        />
      </div>

      {/* 中央 */}
      <div className="col-start-2 row-start-2 flex items-center justify-center bg-gray-900/10">
        <CenterInfo round={round} />
      </div>

      {/* 右辺 */}
      <div className="col-start-3 row-start-2 bg-gray-900/30 border-l border-gray-800">
        <PlayerSeat
          name={players[1].name}
          score={players[1].score}
          playerIndex={1}
          dealerIndex={round.dealerIndex}
          position="right"
          topScore={topScore}
        />
      </div>

      {/* 下辺 (自分) */}
      <div className="col-span-3 row-start-3 bg-gray-900/50 border-t border-gray-800">
        <PlayerSeat
          name={players[0].name}
          score={players[0].score}
          playerIndex={0}
          dealerIndex={round.dealerIndex}
          position="bottom"
          topScore={topScore}
        />
      </div>
    </div>
  );
}
