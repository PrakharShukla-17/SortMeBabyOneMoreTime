export default function ArrayInput({ value, onChange, error }) {
  return (
    <div className="flex flex-col gap-1">
      <input
        type="text"
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder="e.g. 5, 3, 8, 1, 9, 2, 7"
        className={`
          bg-neutral-900 border rounded px-3 py-1.5 text-sm text-neutral-100
          placeholder-neutral-600 outline-none transition-colors w-full
          ${error ? 'border-red-600 focus:border-red-500' : 'border-neutral-700 focus:border-neutral-500'}
        `}
      />
      {error && <span className="text-xs text-red-500">{error}</span>}
    </div>
  );
}