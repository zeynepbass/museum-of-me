import { Link } from 'react-router'
import { cn } from '@/lib/cn'

type WordmarkProps = {
  to?: string
  className?: string
  tone?: 'default' | 'inverse'
}

export function Wordmark({ to = '/', className, tone = 'default' }: WordmarkProps) {
  return (
    <Link
      to={to}
      aria-label="Museum of Me ana sayfa"
      className={cn(
        'inline-flex items-baseline gap-1.5 font-display text-2xl tracking-[0.01em] whitespace-nowrap',
        tone === 'inverse' && 'text-paper',
        className,
      )}
    >
      Museum <i className={tone === 'inverse' ? 'text-[#d9a3ad]' : 'text-burgundy'}>of</i> Me
    </Link>
  )
}
