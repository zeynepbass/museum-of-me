import type { ComponentProps } from 'react'
import { cn } from '@/lib/cn'

export function Skeleton({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'animate-shimmer rounded-frame bg-[linear-gradient(90deg,var(--color-plaster)_0%,#efe9df_50%,var(--color-plaster)_100%)] bg-size-[200%_100%]',
        className,
      )}
      {...props}
    />
  )
}
