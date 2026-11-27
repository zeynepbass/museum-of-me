import type { ComponentProps } from 'react'
import { cn } from '@/lib/cn'

type ChipProps = ComponentProps<'button'> & {
  active?: boolean
}

export function Chip({ active = false, className, type = 'button', ...props }: ChipProps) {
  return (
    <button
      type={type}
      aria-pressed={active}
      className={cn(
        'inline-flex h-9 shrink-0 items-center gap-2 rounded-pill border px-4 text-sm whitespace-nowrap transition-colors duration-(--duration-quick)',
        active
          ? 'border-charcoal bg-charcoal text-paper'
          : 'border-stone bg-transparent text-ash hover:border-taupe hover:text-charcoal',
        className,
      )}
      {...props}
    />
  )
}
