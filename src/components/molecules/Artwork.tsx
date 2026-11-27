import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { ResponsiveImage } from '@/components/atoms/ResponsiveImage'

type FrameVariant = 'default' | 'thin' | 'dark' | 'bare'

const FRAME_PADDING: Record<FrameVariant, string> = {
  default: 'p-3.5',
  thin: 'p-1.5',
  dark: 'p-3.5 bg-[#1d1917]',
  bare: 'p-0',
}

type FrameProps = {
  src: string
  alt: string
  variant?: FrameVariant
  interactive?: boolean
  sizes?: string
  priority?: boolean
  className?: string
  children?: ReactNode
}

export function Frame({
  src,
  alt,
  variant = 'default',
  interactive = false,
  sizes,
  priority = false,
  className,
  children,
}: FrameProps) {
  return (
    <figure
      className={cn(
        'relative m-0 rounded-frame bg-paper shadow-hang',
        FRAME_PADDING[variant],
        interactive &&
          'transition-[transform,box-shadow] duration-(--duration-room) ease-gallery group-hover:-translate-y-1 group-hover:shadow-hang-lift group-focus-visible:-translate-y-1',
        className,
      )}
    >
      <ResponsiveImage src={src} alt={alt} sizes={sizes} priority={priority} className="size-full object-cover" />
      {children}
    </figure>
  )
}

type PlacardProps = {
  title: string
  meta?: ReactNode
  note?: ReactNode
  onDark?: boolean
  className?: string
  as?: 'div' | 'figcaption'
}

export function Placard({ title, meta, note, onDark = false, className, as: Tag = 'div' }: PlacardProps) {
  return (
    <Tag
      className={cn(
        'max-w-[260px] border border-stone px-4 pt-3.5 pb-4 text-xs leading-normal text-ash',
        onDark ? 'bg-paper/96' : 'bg-paper',
        className,
      )}
    >
      <span className="block font-display text-md leading-tight text-charcoal italic">{title}</span>
      {meta ? <span className="mt-0.5 block">{meta}</span> : null}
      {note ? <span className="mt-2.5 block text-sm leading-normal text-charcoal">{note}</span> : null}
    </Tag>
  )
}
