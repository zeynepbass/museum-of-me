import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

type BadgeProps = {
  tone?: 'live' | 'draft'
  dot?: boolean
  children: ReactNode
  className?: string
}

export function Badge({ tone = 'draft', dot = false, children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex h-6 items-center gap-1.5 rounded-pill px-2.5 text-xs font-medium',
        tone === 'live' ? 'bg-success-tint text-success' : 'bg-plaster text-ash',
        className,
      )}
    >
      {dot ? <span aria-hidden="true" className="size-1.5 rounded-full bg-current" /> : null}
      {children}
    </span>
  )
}
