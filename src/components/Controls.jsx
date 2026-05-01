export default function Controls({ onSort, onReset, speed, onSpeedChange, running }) {
  return (
    <div className="flex items-center gap-4 flex-wrap">
      <div className="flex gap-2">
        <button
          onClick={onSort}
          disabled={running}
          className="px-4 py-1.5 text-sm rounded border border-neutral-600 hover:border-neutral-400
                     text-neutral-200 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          sort
        </button>
        <button
          onClick={onReset}
          className="px-4 py-1.5 text-sm rounded border border-neutral-700 hover:border-neutral-500
                     text-neutral-400 hover:text-neutral-200 transition-colors"
        >
          reset
        </button>
      </div>

      <div className="flex items-center gap-2 text-sm text-neutral-500">
        <span>speed</span>
        <input
          type="range"
          min="1" max="10"
          value={speed}
          onChange={e => onSpeedChange(Number(e.target.value))}
          className="w-24 accent-neutral-400"
        />
        <span className="text-neutral-400 w-4 text-center">{speed}</span>
      </div>
    </div>
  );
}