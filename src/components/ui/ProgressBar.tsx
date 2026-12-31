export function ProgressBar({ label, value, max }: { label: string, value: number, max: number }) {
  const total = Math.max(max, 0)
  const progress = Math.max(0, Math.min(value, total))
  return (
    <label className="grid gap-2 text-sm">
      <span className="flex justify-between gap-2">
        {label}<span className="tabular-nums">{progress}/{total}</span>
      </span>
      <progress className="h-1 w-full accent-indigo" max={total || 1} value={progress} />
    </label>
  )
}
