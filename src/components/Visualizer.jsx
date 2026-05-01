import { useMemo } from 'react';

const COLOR_MAP = {
  default: 'bar-default',
  compare: 'bar-compare',
  swap:    'bar-swap',
  sorted:  'bar-sorted',
  pivot:   'bar-pivot',
};

export default function Visualizer({ array, colors, status }) {
  const max = useMemo(() => Math.max(...array, 1), [array]);

  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-end gap-px h-48 border-b border-neutral-800 pb-1">
        {array.length === 0 && (
          <span className="text-neutral-700 text-sm m-auto">enter numbers above and hit sort</span>
        )}
        {array.map((v, i) => (
          <div
            key={i}
            className={`flex-1 rounded-sm transition-all duration-[50ms] min-w-[3px] ${COLOR_MAP[colors[i]] || 'bar-default'}`}
            style={{ height: `${Math.max(4, (v / max) * 180)}px` }}
          />
        ))}
      </div>
      <p className="text-xs text-neutral-600 h-4">{status}</p>
    </div>
  );
}