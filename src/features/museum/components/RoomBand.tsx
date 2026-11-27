import { Link } from 'react-router'
import { RoomNumeral } from '@/components/atoms/RoomNumeral'
import { Frame, Placard } from '@/components/molecules/Artwork'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/cn'
import { wallThemes } from '@/lib/wallColors'
import type { ExhibitionWithMemories } from '@/types/domain'
import { formatMonthYear } from '@/utils/format'

type RoomBandProps = {
  room: ExhibitionWithMemories
  href: string
}

export function RoomBand({ room, href }: RoomBandProps) {
  const theme = wallThemes[room.wallColor]
  const [first, second] = room.memories

  return (
    <article aria-labelledby={`room-${room.id}`} className={cn('py-16 sm:py-24', theme.surface)}>
      <div className="shell grid items-center gap-8 lg:grid-cols-[4fr_8fr] lg:gap-16">
        <header>
          <RoomNumeral position={room.position + 1} prefix="Salon" className={theme.numeral} />
          <h2 id={`room-${room.id}`} className="mt-2 mb-4 text-2xl sm:text-3xl">
            {room.title}
          </h2>
          {room.description ? <p className={cn('mb-8 max-w-[34ch]', theme.muted)}>{room.description}</p> : null}
          <Button asChild variant={theme.isDark ? 'light' : 'outline'} size="sm">
            <Link to={href}>Salona gir</Link>
          </Button>
        </header>

        {first ? (
          <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-5 max-sm:bleed max-sm:gutter-x max-sm:scroll-px-5 sm:relative sm:h-[380px] sm:overflow-visible sm:pb-0">
            <Link to={`${href}?memory=${first.id}`} className="group w-[78%] shrink-0 snap-start sm:absolute sm:top-2.5 sm:left-0 sm:w-[52%]">
              <Frame
                src={first.image}
                alt={first.imageAlt}
                variant={theme.isDark ? 'dark' : 'default'}
                interactive
                sizes="(min-width: 1025px) 420px, 78vw"
                className="aspect-[4/3]"
              />
            </Link>
            {second ? (
              <Link to={`${href}?memory=${second.id}`} className="group w-[44%] shrink-0 snap-start sm:absolute sm:top-0 sm:left-[60%] sm:w-[28%]">
                <Frame
                  src={second.image}
                  alt={second.imageAlt}
                  variant={theme.isDark ? 'default' : 'thin'}
                  interactive
                  sizes="(min-width: 1025px) 230px, 44vw"
                  className="aspect-[3/4]"
                />
              </Link>
            ) : null}
            <Placard
              title={first.title}
              meta={[formatMonthYear(first.date), first.location].filter(Boolean).join(', ')}
              onDark={theme.isDark}
              className="w-[60%] shrink-0 snap-start self-end sm:absolute sm:bottom-2.5 sm:left-[60%] sm:w-auto"
            />
          </div>
        ) : (
          <div aria-hidden="true" className="flex h-[200px] items-center justify-around rounded-frame border border-dashed border-current/30 sm:h-[300px]">
            <span className="h-28 w-24 border-[1.5px] border-dashed border-current/40" />
            <span className="h-36 w-28 border-[1.5px] border-dashed border-current/40" />
          </div>
        )}
      </div>
    </article>
  )
}
