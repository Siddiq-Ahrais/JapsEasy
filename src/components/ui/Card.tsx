import type { ComponentProps } from 'react'

export function Card({ className = '', ...props }: ComponentProps<'div'>) {
  return <div className={`rounded-[10px] border border-hairline bg-surface ${className}`} {...props} />
}
