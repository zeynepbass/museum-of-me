import type { CSSProperties } from 'react'
import { Link } from 'react-router'
import { RoomNumeral } from '@/components/atoms/RoomNumeral'
import { cn } from '@/lib/cn'
import { wallThemes } from '@/lib/wallColors'
import type { Exhibition } from '@/types/domain'

type FloorPlanRoom = Pick<Exhibition, 'id' | 'title' | 'wallColor' | 'position'> & {
  memoryCount: number
}

type FloorPlanProps = {
  title: string
  label: string
  rooms: FloorPlanRoom[]
  currentId?: string
  roomHref: (roomId: string) => string
  variant?: 'compact' | 'full'
  className?: string
}

export function FloorPlan({
  title,
  label,
  rooms,
  currentId,
  roomHref,
  variant = 'full',
  className,
}: FloorPlanProps) {
  if (variant === 'compact') {
    return (
      <nav aria-label={label} className={cn('w-full rounded-frame bg-paper/96 p-6 shadow-float sm:w-[340px]', className)}>
        <span className="mb-3 block text-xs text-ash">{title}</span>
        <div className="grid grid-cols-2 grid-rows-[70px_70px] gap-1">
          {rooms.slice(0, 4).map((room, index) => {
            const isHere = room.id === currentId
            return (
              <Link
                key={room.id}
                to={roomHref(room.id)}
                aria-current={isHere ? 'location' : undefined}
                className={cn(
                  'flex flex-col justify-between border px-2.5 py-2 text-sm transition-colors duration-(--duration-quick)',
                  index === 0 && 'row-span-2',
                  isHere ? 'border-burgundy bg-burgundy text-paper' : 'border-stone hover:bg-burgundy-tint',
                )}
              >
                <RoomNumeral position={room.position + 1} className={cn('text-sm', isHere && 'text-burgundy-soft')} />
                {room.title}
              </Link>
            )
          })}
        </div>
      </nav>
    )
  }

  return (
    <nav aria-label={label} className={className}>
      <h3 className="mb-3 font-ui text-sm font-medium">{title}</h3>
      <div className="grid grid-cols-3 grid-rows-[repeat(var(--plan-rows),84px)_36px] border-2 border-charcoal bg-paper sm:grid-rows-[repeat(var(--plan-rows),96px)_40px]" style={{ '--plan-rows': Math.max(2, Math.ceil((rooms.length + 1) / 3)) } as CSSProperties}>
        {rooms.map((room, index) => {
          const theme = wallThemes[room.wallColor]
          const isHere = room.id === currentId
          return (
            <Link
              key={room.id}
              to={roomHref(room.id)}
              aria-current={isHere ? 'location' : undefined}
              className={cn(
                'flex flex-col border border-stone p-2 text-xs transition-[filter] duration-(--duration-quick) hover:brightness-95 sm:px-3 sm:py-2.5 sm:text-sm',
                theme.surface,
                index === 0 && 'row-span-2',
                isHere && 'outline-2 -outline-offset-4 outline-burgundy',
              )}
            >
              <RoomNumeral position={room.position + 1} className={cn('text-sm', theme.numeral)} />
              <b className="mt-auto font-medium">{room.title}</b>
              <small className={cn('text-xs', theme.isDark ? 'text-paper/70' : 'text-ash')}>
                {room.memoryCount} anı
              </small>
            </Link>
          )
        })}
        <span className="col-span-full flex items-center justify-center border border-dashed border-stone text-xs text-ash">
          Giriş
        </span>
      </div>
    </nav>
  )
}
