import { RoomNumeral } from '@/components/atoms/RoomNumeral'
import { cn } from '@/lib/cn'
import { wallThemes } from '@/lib/wallColors'
import type { ExhibitionWithMemories, ID } from '@/types/domain'

type RoomListProps = {
  rooms: ExhibitionWithMemories[]
  selectedId: ID | null
  onSelect: (id: ID) => void
}

export function RoomList({ rooms, selectedId, onSelect }: RoomListProps) {
  return (
    <>
      <h2 className="mb-3 font-ui text-sm font-medium max-md:sr-only">Salonlar</h2>
      {rooms.length === 0 ? (
        <p className="text-sm text-ash">Henüz salon yok.</p>
      ) : (
        <ol className="mb-4 grid auto-cols-max grid-flow-col gap-1 overflow-x-auto max-md:pb-1 md:grid-flow-row md:auto-cols-auto">
          {rooms.map((room) => {
            const active = room.id === selectedId
            return (
              <li key={room.id}>
                <button
                  type="button"
                  onClick={() => onSelect(room.id)}
                  aria-current={active ? 'true' : undefined}
                  className={cn(
                    'grid w-full grid-cols-[14px_22px_1fr_auto] items-center gap-2 rounded-control border px-2.5 py-2.5 text-left text-sm',
                    active ? 'border-[#e3c9ce] bg-burgundy-tint' : 'border-transparent hover:bg-ivory',
                  )}
                >
                  <span className={cn('size-3.5 rounded-[2px] shadow-inset', wallThemes[room.wallColor].swatch)} />
                  <RoomNumeral position={room.position + 1} className="text-sm" />
                  <span className={cn('truncate', active && 'font-medium')}>{room.title}</span>
                  <small className="text-xs text-ash">{room.memories.length}</small>
                </button>
              </li>
            )
          })}
        </ol>
      )}
    </>
  )
}
