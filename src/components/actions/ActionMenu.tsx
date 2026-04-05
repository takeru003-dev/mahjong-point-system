interface ActionMenuProps {
  onRon: () => void;
  onTsumo: () => void;
  onDraw: () => void;
  onRiichi: () => void;
  onUndo: () => void;
  canUndo: boolean;
}

export function ActionMenu({ onRon, onTsumo, onDraw, onRiichi, onUndo, canUndo }: ActionMenuProps) {
  return (
    <div className="flex-none bg-gray-900 border-t border-gray-800 px-3 py-3 safe-area-pb">
      <div className="flex gap-2 justify-center">
        <ActionButton label="ロン" color="bg-red-600 hover:bg-red-700" onClick={onRon} />
        <ActionButton label="ツモ" color="bg-green-600 hover:bg-green-700" onClick={onTsumo} />
        <ActionButton label="流局" color="bg-gray-600 hover:bg-gray-700" onClick={onDraw} />
        <ActionButton label="リーチ" color="bg-yellow-600 hover:bg-yellow-700" onClick={onRiichi} />
        <button
          onClick={onUndo}
          disabled={!canUndo}
          className="px-4 py-3 text-base rounded-lg bg-gray-700 hover:bg-gray-600 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        >
          戻す
        </button>
      </div>
    </div>
  );
}

function ActionButton({ label, color, onClick }: { label: string; color: string; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`px-5 py-3 text-base font-bold rounded-lg ${color} transition-colors`}
    >
      {label}
    </button>
  );
}
