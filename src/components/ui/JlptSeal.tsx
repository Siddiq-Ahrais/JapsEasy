export type Jlpt = 'N5' | 'N4' | 'N3' | 'N2' | 'N1'

export function JlptSeal({ level }: { level: Jlpt }) {
  return (
    <span className="inline-grid size-8 shrink-0 place-items-center rounded border-2 border-vermilion text-sm font-bold text-vermilion tabular-nums">
      {level}
    </span>
  )
}
