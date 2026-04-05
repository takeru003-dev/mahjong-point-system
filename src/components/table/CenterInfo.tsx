import type { Round } from '../../types/game';
import { getRoundLabel } from '../../types/game';

interface CenterInfoProps {
  round: Round;
}

export function CenterInfo({ round }: CenterInfoProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-1">
      <span className="text-xl font-bold text-white">{getRoundLabel(round)}</span>
      {round.riichiDeposit > 0 && (
        <div className="flex items-center gap-1 text-xs text-yellow-400">
          <span className="inline-block w-4 h-1 bg-yellow-400 rounded-full" />
          <span>供託 {round.riichiDeposit}本</span>
        </div>
      )}
    </div>
  );
}
