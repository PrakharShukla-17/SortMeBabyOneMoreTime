export default function AlgoPicker({ algos, current, onChange, disabled }) {
  return (
    <div className="flex flex-wrap gap-2">
      {algos.map(a => (
        <button
          key={a.id}
          onClick={() => onChange(a.id)}
          disabled={disabled}
          className={`
            px-3 py-1 text-sm rounded border transition-colors
            ${current === a.id
              ? 'bg-neutral-700 border-neutral-500 text-neutral-100'
              : 'bg-transparent border-neutral-700 text-neutral-400 hover:border-neutral-500 hover:text-neutral-200'}
            disabled:opacity-40 disabled:cursor-not-allowed
          `}
        >
          {a.label}
        </button>
      ))}
    </div>
  );
}