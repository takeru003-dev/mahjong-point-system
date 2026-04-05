import { WIND_LABELS, getSeatWind, isDealer } from '../../types/game';

interface PlayerSeatProps {
  name: string;
  score: number;
  playerIndex: number;
  dealerIndex: number;
  position: 'bottom' | 'right' | 'top' | 'left';
  topScore: number;
}

export function PlayerSeat({ name, score, playerIndex, dealerIndex, position, topScore }: PlayerSeatProps) {
  const wind = getSeatWind(playerIndex, dealerIndex);
  const dealer = isDealer(playerIndex, dealerIndex);

  const isVertical = position === 'left' || position === 'right';

  const rotationClass = {
    bottom: '',
    right: '-rotate-90',
    top: 'rotate-180',
    left: 'rotate-90',
  }[position];

  return (
    <div
      className={`flex items-center justify-center ${isVertical ? 'w-full h-full' : 'w-full h-full'}`}
    >
      <div className={`${rotationClass} flex flex-col items-center gap-0.5 select-none`}>
        <div className="flex items-center gap-1.5">
          <span className={`text-xs font-bold px-1.5 py-0.5 rounded ${dealer ? 'bg-red-600 text-white' : 'bg-gray-700 text-gray-300'}`}>
            {WIND_LABELS[wind]}
          </span>
          <span className="text-base font-medium text-gray-300 max-w-[5rem] truncate">{name}</span>
        </div>
        <span className={`text-2xl font-bold tabular-nums ${score < 0 ? 'text-red-400' : 'text-white'}`}>
          {score.toLocaleString()}
        </span>
        {score < topScore && (
          <span className="text-xs tabular-nums text-gray-500">
            {(score - topScore).toLocaleString()}
          </span>
        )}
      </div>
    </div>
  );
}
