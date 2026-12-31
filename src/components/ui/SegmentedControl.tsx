import type { ReactNode } from 'react'

type Props<T extends string> = {
  label: string
  options: { value: T, label: ReactNode }[]
  value: T
  onChange: (value: T) => void
}

export function SegmentedControl<T extends string>({ label, options, value, onChange }: Props<T>) {
  return (
    <div role="group" aria-label={label} className="inline-flex rounded-lg border border-hairline bg-surface p-0.5">
      {options.map(option => (
        <button key={option.value} type="button" aria-pressed={value === option.value}
          className="min-h-8 min-w-8 rounded-md px-1.5 text-xs font-bold text-secondary hover:bg-subtle aria-pressed:bg-indigo-soft aria-pressed:text-indigo"
          onClick={() => onChange(option.value)}>
          {option.label}
        </button>
      ))}
    </div>
  )
}
