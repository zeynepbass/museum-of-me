import { ArrowLeft, Share2 } from 'lucide-react'
import { Link } from 'react-router'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/cn'
import type { WallTheme } from '@/lib/wallColors'
import { toRoman } from '@/utils/roman'

type ExhibitionTopBarProps = {
  museumTitle: string
  museumHref: string
  current: number
  total: number
  theme: WallTheme
  onShare: () => void
}

export function ExhibitionTopBar({ museumTitle, museumHref, current, total, theme, onShare }: ExhibitionTopBarProps) {
  const isDark = theme.isDark
  const variant = isDark ? 'ghostDark' : 'outline'
  return (
    <header className="flex h-[60px] items-center justify-between gap-3 gutter-x sm:h-[72px]">
      <Button asChild variant={variant} size="sm" className="max-sm:px-2.5">
        <Link to={museumHref}>
          <ArrowLeft aria-hidden="true" />
          Müzeye dön
        </Link>
      </Button>
      <div className={cn('flex items-center gap-2 text-xs sm:gap-4', theme.muted)}>
        <span className="sr-only">
          {museumTitle}, salon {current} / {total}
        </span>
        <span aria-hidden="true" className="max-sm:hidden">
          {museumTitle}
        </span>
        <ol aria-hidden="true" className="flex gap-1.5">
          {Array.from({ length: total }, (_, index) => (
            <li
              key={index}
              className={cn(
                'h-[3px] rounded-sm transition-[width,background-color] duration-(--duration-room) ease-gallery',
                index + 1 === current ? 'w-6 sm:w-11' : 'w-3.5 sm:w-7',
                index + 1 === current
                  ? isDark
                    ? 'bg-paper'
                    : 'bg-charcoal'
                  : index + 1 < current
                    ? isDark
                      ? 'bg-paper/60'
                      : 'bg-charcoal/50'
                    : isDark
                      ? 'bg-paper/22'
                      : 'bg-charcoal/15',
              )}
            />
          ))}
        </ol>
        <span aria-hidden="true" className="whitespace-nowrap">
          {toRoman(current)} / {toRoman(total)}
        </span>
      </div>
      <Button variant={variant} size="icon" aria-label="Salonu paylaş" onClick={onShare}>
        <Share2 className="size-4" aria-hidden="true" />
      </Button>
    </header>
  )
}
