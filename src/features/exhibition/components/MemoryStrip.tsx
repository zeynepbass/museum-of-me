import { cn } from '@/lib/cn'
import type { WallTheme } from '@/lib/wallColors'
import { thumbnailSrc } from '@/lib/images'
import type { ID, Memory } from '@/types/domain'
import { formatYear } from '@/utils/format'

type MemoryStripProps = {
  memories: Memory[]
  currentId: ID
  theme: WallTheme
  onSelect: (memoryId: ID) => void
}

export function MemoryStrip({ memories, currentId, theme, onSelect }: MemoryStripProps) {
  const isDark = theme.isDark
  return (
    <section aria-label="Salondaki anılar" className="shell">
      <ol className="mt-12 flex gap-3 overflow-x-auto pb-2 scrollbar-none">
        {memories.map((memory) => {
          const current = memory.id === currentId
          return (
            <li key={memory.id} className="shrink-0">
              <button
                type="button"
                onClick={() => onSelect(memory.id)}
                aria-current={current ? 'true' : undefined}
                aria-label={`${memory.title}, ${formatYear(memory.date)}`}
                className={cn(
                  'block border-2 transition-opacity duration-(--duration-quick)',
                  current ? (isDark ? 'border-paper opacity-100' : 'border-charcoal opacity-100') : 'border-transparent opacity-55 hover:opacity-90',
                )}
              >
                <img
                  src={thumbnailSrc(memory.image)}
                  alt=""
                  loading="lazy"
                  className="h-16 w-[88px] object-cover sm:h-[84px] sm:w-[120px]"
                />
              </button>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
