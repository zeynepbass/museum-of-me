import { cn } from '@/lib/cn'

const SIZES = {
  xs: 'size-6',
  sm: 'size-10',
  lg: 'size-24',
  xl: 'size-[148px]',
} as const

type AvatarProps = {
  src: string | null
  name: string
  size?: keyof typeof SIZES
  decorative?: boolean
  className?: string
}

function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toLocaleUpperCase('tr-TR'))
    .join('')
}

export function Avatar({ src, name, size = 'sm', decorative = false, className }: AvatarProps) {
  const classes = cn('shrink-0 rounded-full object-cover', SIZES[size], className)

  if (!src) {
    return (
      <span
        role={decorative ? undefined : 'img'}
        aria-label={decorative ? undefined : name}
        aria-hidden={decorative || undefined}
        className={cn(classes, 'inline-flex items-center justify-center bg-burgundy-tint font-display text-burgundy')}
      >
        {initials(name)}
      </span>
    )
  }

  return <img src={src} alt={decorative ? '' : name} loading="lazy" decoding="async" className={classes} />
}
