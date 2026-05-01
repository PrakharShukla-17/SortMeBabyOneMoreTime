function Stat({ label, value }) {
  return (
    <div className="flex flex-col gap-0.5">
      <span className="text-xs text-neutral-600 uppercase tracking-wide">{label}</span>
      <span className="text-xl font-medium text-neutral-200">{value ?? '—'}</span>
    </div>
  );
}

export default function StatsPanel({ meta, timeMs, comparisons, swaps }) {
  const displayTime = timeMs == null ? '—' : timeMs < 1 ? `${timeMs.toFixed(2)}ms` : `${Math.round(timeMs)}ms`;

  return (
    <div className="flex flex-col gap-5 text-sm">
      <Stat label="time elapsed"   value={displayTime} />
      <Stat label="comparisons"    value={comparisons == null ? null : comparisons.toLocaleString()} />
      <Stat label="swaps / writes" value={swaps == null ? null : swaps.toLocaleString()} />

      <div className="border-t border-neutral-800 pt-4 flex flex-col gap-3">
        {meta.tc ? (
          <>
            <div>
              <p className="text-xs text-neutral-600 mb-0.5">time complexity</p>
              <p className="font-mono text-neutral-300">{meta.tc}</p>
            </div>
            <div>
              <p className="text-xs text-neutral-600 mb-0.5">space complexity</p>
              <p className="font-mono text-neutral-300">{meta.sc}</p>
            </div>
          </>
        ) : null}

        {meta.pun && (
          <p className="text-xs text-neutral-500 italic leading-relaxed whitespace-pre-line pt-1">
            {meta.pun}
          </p>
        )}
      </div>
    </div>
  );
}