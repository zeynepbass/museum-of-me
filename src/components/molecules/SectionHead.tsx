import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

type SectionHeadProps = {
  id?: string
  title: ReactNode
  aside?: ReactNode
  className?: string
}

export function SectionHead({ id, title, aside, className }: SectionHeadProps) {
  return (
    <div
      className={cn(
        'mb-8 flex flex-col items-start justify-between gap-6 sm:mb-12 sm:flex-row sm:items-end',
        className,
      )}
    >
      <h2 id={id} className="text-2xl sm:text-3xl">
        {title}
      </h2>
      {aside ? <div className="max-w-[46ch] text-ash">{aside}</div> : null}
    </div>
  )
}
