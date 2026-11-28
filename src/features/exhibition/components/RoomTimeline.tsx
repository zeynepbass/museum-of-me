import { cn } from '@/lib/cn'
import type { WallTheme } from '@/lib/wallColors'
import type { ID, Memory } from '@/types/domain'
import { formatYear } from '@/utils/format'

type RoomTimelineProps = {
  memories: Memory[]
  currentId: ID
  theme: WallTheme
  onSelect: (memoryId: ID) => void
}

export function RoomTimeline({ memories, currentId, theme, onSelect }: RoomTimelineProps) {
  const isDark = theme.isDark
  const ordered = [...memories].sort((a, b) => a.date.localeCompare(b.date))
  return (
    <section aria-labelledby="room-timeline" className={cn('mt-24 py-16 sm:py-24', isDark ? 'bg-black/14' : 'bg-black/5')}>
      <div className="shell grid gap-8 lg:grid-cols-[4fr_8fr] lg:gap-16">
        <h2 id="room-timeline" className="max-w-[10ch] text-2xl sm:text-3xl">
          Bu salonun zaman çizgisi
        </h2>
        <ol>
          {ordered.map((memory) => {
            const current = memory.id === currentId
            return (
              <li
                key={memory.id}
                className={cn(
                  'grid grid-cols-[64px_1fr] gap-3 border-t py-6 sm:grid-cols-[96px_1fr] sm:gap-6',
                  isDark ? 'border-paper/16' : 'border-charcoal/12',
                )}
              >
                <time
                  dateTime={memory.date}
                  className={cn(
                    'font-display text-lg sm:text-xl',
                    current ? '' : theme.muted,
                  )}
                >
                  {formatYear(memory.date)}
                </time>
                <div>
                  <h3 className={cn('mb-1 text-lg', current && 'italic')}>
                    <button type="button" onClick={() => onSelect(memory.id)} className="text-left hover:underline" aria-current={current ? 'true' : undefined}>
                      {memory.title}
                    </button>
                  </h3>
                  {memory.location ? (
                    <p className={cn('text-sm', theme.muted)}>{memory.location}</p>
                  ) : null}
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
