import { GripVertical, Pencil, Star } from 'lucide-react'
import { ResponsiveImage } from '@/components/atoms/ResponsiveImage'
import { SortableList } from '@/components/organisms/SortableList'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/cn'
import type { ID, Memory } from '@/types/domain'
import { formatMonthYear } from '@/utils/format'

type MemoryRowsProps = {
  memories: Memory[]
  selectedId: ID | null
  onEdit: (memoryId: ID) => void
  onReorder: (orderedIds: ID[]) => void
}

export function MemoryRows({ memories, selectedId, onEdit, onReorder }: MemoryRowsProps) {
  if (memories.length === 0) return null

  return (
    <SortableList
      items={memories}
      label="Bu salondaki anılar"
      itemLabel={(memory) => memory.title}
      onReorder={onReorder}
      className="my-5 grid gap-2"
      renderItem={(memory, handle) => {
        const selected = memory.id === selectedId
        return (
          <div
            className={cn(
              'grid grid-cols-[56px_1fr_auto] items-center gap-3 rounded-control border bg-paper px-3 py-2.5 sm:grid-cols-[20px_72px_1fr_auto] sm:gap-4',
              selected ? 'border-charcoal shadow-halo' : 'border-transparent',
              handle.isDragging && 'shadow-float',
            )}
          >
            <button
              type="button"
              ref={handle.setActivatorNodeRef}
              {...handle.attributes}
              {...handle.listeners}
              aria-label={`“${memory.title}” anısını taşı`}
              className="hidden cursor-grab touch-none text-taupe active:cursor-grabbing sm:flex"
            >
              <GripVertical className="size-4" aria-hidden="true" />
            </button>
            <ResponsiveImage
              src={memory.image}
              alt=""
              sizes="72px"
              className="h-11 w-14 rounded-frame object-cover sm:h-[54px] sm:w-[72px]"
            />
            <div className="min-w-0">
              <b className="flex items-center gap-1.5 truncate font-display text-md font-normal italic">
                {memory.title}
                {memory.isFeatured ? (
                  <Star className="size-3.5 shrink-0 fill-brass text-brass" aria-label="Öne çıkan anı" />
                ) : null}
              </b>
              <small className="text-xs text-ash">
                {formatMonthYear(memory.date)}
                {memory.location ? ` · ${memory.location}` : ''}
              </small>
            </div>
            <Button
              variant="ghost"
              size="icon"
              aria-label={`“${memory.title}” anısını düzenle`}
              aria-pressed={selected}
              onClick={() => onEdit(memory.id)}
            >
              <Pencil aria-hidden="true" />
            </Button>
          </div>
        )
      }}
    />
  )
}
