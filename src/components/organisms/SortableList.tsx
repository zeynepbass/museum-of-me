import {
  closestCenter,
  DndContext,
  KeyboardSensor,
  PointerSensor,
  TouchSensor,
  useSensor,
  useSensors,
  type Announcements,
  type DragEndEvent,
  type DraggableAttributes,
  type DraggableSyntheticListeners,
} from '@dnd-kit/core'
import {
  rectSortingStrategy,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { moveItem } from '@/utils/reorder'

export type SortableHandle = {
  attributes: DraggableAttributes
  listeners: DraggableSyntheticListeners
  setActivatorNodeRef: (element: HTMLElement | null) => void
  isDragging: boolean
}

type SortableListProps<T extends { id: string }> = {
  items: T[]
  label: string
  itemLabel: (item: T) => string
  onReorder: (orderedIds: string[]) => void
  renderItem: (item: T, handle: SortableHandle) => ReactNode
  className?: string
  itemClassName?: string
}

const SCREEN_READER_INSTRUCTIONS = {
  draggable:
    'Sıralamayı değiştirmek için boşluk ya da Enter tuşuna bas. Ok tuşlarıyla taşı, bırakmak için yeniden boşluk ya da Enter, vazgeçmek için Escape tuşuna bas.',
}

function SortableItem<T extends { id: string }>({
  item,
  className,
  renderItem,
}: {
  item: T
  className?: string
  renderItem: SortableListProps<T>['renderItem']
}) {
  const { attributes, listeners, setNodeRef, setActivatorNodeRef, transform, transition, isDragging } = useSortable({
    id: item.id,
  })

  return (
    <li
      ref={setNodeRef}
      style={{ transform: CSS.Translate.toString(transform), transition }}
      className={cn('relative', isDragging && 'z-10', className)}
    >
      {renderItem(item, { attributes, listeners, setActivatorNodeRef, isDragging })}
    </li>
  )
}

export function SortableList<T extends { id: string }>({
  items,
  label,
  itemLabel,
  onReorder,
  renderItem,
  className,
  itemClassName,
}: SortableListProps<T>) {
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 220, tolerance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  )

  const nameOf = (id: string | number) => {
    const item = items.find((entry) => entry.id === id)
    return item ? `“${itemLabel(item)}”` : 'Öğe'
  }
  const positionOf = (id: string | number) => items.findIndex((entry) => entry.id === id) + 1

  const announcements: Announcements = {
    onDragStart: ({ active }) => `${nameOf(active.id)} alındı. Sıra: ${positionOf(active.id)} / ${items.length}.`,
    onDragOver: ({ active, over }) =>
      over ? `${nameOf(active.id)} ${positionOf(over.id)}. sıraya taşınıyor.` : `${nameOf(active.id)} listenin dışında.`,
    onDragEnd: ({ active, over }) =>
      over ? `${nameOf(active.id)} ${positionOf(over.id)}. sıraya bırakıldı.` : `${nameOf(active.id)} bırakıldı.`,
    onDragCancel: ({ active }) => `Sıralama iptal edildi. ${nameOf(active.id)} yerinde kaldı.`,
  }

  const handleDragEnd = ({ active, over }: DragEndEvent) => {
    if (!over || active.id === over.id) return
    const from = items.findIndex((entry) => entry.id === active.id)
    const to = items.findIndex((entry) => entry.id === over.id)
    if (from < 0 || to < 0) return
    onReorder(moveItem(items, from, to).map((entry) => entry.id))
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
      accessibility={{ announcements, screenReaderInstructions: SCREEN_READER_INSTRUCTIONS }}
    >
      <SortableContext items={items.map((entry) => entry.id)} strategy={rectSortingStrategy}>
        <ol aria-label={label} className={className}>
          {items.map((item) => (
            <SortableItem key={item.id} item={item} className={itemClassName} renderItem={renderItem} />
          ))}
        </ol>
      </SortableContext>
    </DndContext>
  )
}
