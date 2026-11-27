import { GripVertical, Plus } from 'lucide-react'
import { RoomNumeral } from '@/components/atoms/RoomNumeral'
import { SortableList } from '@/components/organisms/SortableList'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/cn'
import { wallThemes } from '@/lib/wallColors'
import type { ExhibitionWithMemories, ID } from '@/types/domain'

type RoomListProps = {
  rooms: ExhibitionWithMemories[]
  selectedId: ID | null
  onSelect: (id: ID) => void
  onReorder: (orderedIds: ID[]) => void
  onAdd: () => void
}

export function RoomList({ rooms, selectedId, onSelect, onReorder, onAdd }: RoomListProps) {
  return (
    <>
      <div className="mb-3 flex items-center justify-between max-md:sr-only">
        <h2 className="font-ui text-sm font-medium">Salonlar</h2>
        {rooms.length > 1 ? <span className="text-xs text-ash">Sıralamak için sürükle</span> : null}
      </div>
      {rooms.length === 0 ? (
        <p className="mb-4 text-sm text-ash">Henüz salon yok.</p>
      ) : (
        <SortableList
          items={rooms}
          label="Salonlar"
          itemLabel={(room) => room.title}
          onReorder={onReorder}
          className="mb-4 grid auto-cols-max grid-flow-col gap-1 overflow-x-auto max-md:pb-1 md:auto-cols-auto md:grid-flow-row"
          renderItem={(room, handle) => {
            const active = room.id === selectedId
            return (
              <div
                className={cn(
                  'grid grid-cols-[16px_14px_22px_1fr_auto] items-center gap-2 rounded-control border px-2.5 text-sm transition-[box-shadow,transform]',
                  active ? 'border-[#e3c9ce] bg-burgundy-tint' : 'border-transparent hover:bg-ivory',
                  handle.isDragging && 'rotate-[-1.2deg] border-stone bg-paper shadow-float md:translate-x-2',
                )}
              >
                <button
                  type="button"
                  ref={handle.setActivatorNodeRef}
                  {...handle.attributes}
                  {...handle.listeners}
                  aria-label={`“${room.title}” salonunu taşı`}
                  className="flex cursor-grab touch-none py-2.5 text-taupe active:cursor-grabbing"
                >
                  <GripVertical className="size-4" aria-hidden="true" />
                </button>
                <span aria-hidden="true" className={cn('size-3.5 rounded-[2px] shadow-inset', wallThemes[room.wallColor].swatch)} />
                <RoomNumeral position={room.position + 1} className="text-sm" />
                <button
                  type="button"
                  onClick={() => onSelect(room.id)}
                  aria-current={active ? 'true' : undefined}
                  className={cn('truncate py-2.5 text-left max-md:pr-1', active && 'font-medium')}
                >
                  {room.title}
                </button>
                <small className="text-xs text-ash">{room.memories.length}</small>
              </div>
            )
          }}
        />
      )}
      <Button variant="outline" size="sm" className="md:w-full" onClick={onAdd}>
        <Plus aria-hidden="true" />
        Salon ekle
      </Button>
    </>
  )
}
