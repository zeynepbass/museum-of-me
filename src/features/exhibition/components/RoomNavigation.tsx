import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import { cn } from '@/lib/cn'
import type { WallTheme } from '@/lib/wallColors'
import { thumbnailSrc } from '@/lib/images'
import type { ExhibitionWithMemories } from '@/types/domain'
import { toRoman } from '@/utils/roman'

type RoomNavigationProps = {
  previous: ExhibitionWithMemories | null
  next: ExhibitionWithMemories | null
  hrefFor: (roomId: string) => string
  theme: WallTheme
}

function thumbnail(room: ExhibitionWithMemories): string | null {
  const src = room.coverImage ?? room.memories[0]?.image ?? null
  return src ? thumbnailSrc(src) : null
}

export function RoomNavigation({ previous, next, hrefFor, theme }: RoomNavigationProps) {
  const isDark = theme.isDark
  const border = isDark ? 'border-paper/16' : 'border-charcoal/12'
  const muted = theme.muted
  const numeral = isDark ? 'text-burgundy-soft' : 'text-burgundy'

  const item = (room: ExhibitionWithMemories, direction: 'previous' | 'next') => {
    const src = thumbnail(room)
    return (
      <Link
        to={hrefFor(room.id)}
        className={cn(
          'flex items-center gap-5 px-4 py-6 transition-colors hover:bg-current/5 sm:gutter-x sm:py-8',
          direction === 'next' && 'justify-end text-right',
          direction === 'previous' && cn('border-r', border),
        )}
      >
        {direction === 'previous' && src ? <img src={src} alt="" loading="lazy" className="hidden h-[84px] w-[120px] object-cover opacity-90 sm:block" /> : null}
        <span>
          <small className={cn('flex items-center gap-1.5 text-xs', muted, direction === 'next' && 'justify-end')}>
            {direction === 'previous' ? <ArrowLeft className="size-4" aria-hidden="true" /> : null}
            {direction === 'previous' ? 'Önceki salon' : 'Sonraki salon'}
            {direction === 'next' ? <ArrowRight className="size-4" aria-hidden="true" /> : null}
          </small>
          <b className="mt-1 block font-display text-lg font-normal sm:text-2xl">
            <i className={cn('mr-1.5', numeral)}>{toRoman(room.position + 1)}</i>
            {room.title}
          </b>
        </span>
        {direction === 'next' && src ? <img src={src} alt="" loading="lazy" className="hidden h-[84px] w-[120px] object-cover opacity-90 sm:block" /> : null}
      </Link>
    )
  }

  return (
    <nav aria-label="Salonlar arası geçiş" className={cn('grid grid-cols-2 border-t', border)}>
      {previous ? item(previous, 'previous') : <span className={cn('border-r', border)} />}
      {next ? item(next, 'next') : <span />}
    </nav>
  )
}
