import type { ReactNode } from 'react'
import { ResponsiveImage } from '@/components/atoms/ResponsiveImage'
import type { Memory } from '@/types/domain'
import { formatMonthYear } from '@/utils/format'

type MemoryRowsProps = {
  memories: Memory[]
  renderAction?: (memory: Memory) => ReactNode
}

export function MemoryRows({ memories, renderAction }: MemoryRowsProps) {
  if (memories.length === 0) {
    return <p className="my-5 rounded-control bg-paper px-4 py-6 text-center text-sm text-ash">Bu salonun duvarları boş.</p>
  }

  return (
    <ol aria-label="Bu salondaki anılar" className="my-5 grid gap-2">
      {memories.map((memory) => (
        <li
          key={memory.id}
          className="grid grid-cols-[56px_1fr_auto] items-center gap-4 rounded-control border border-transparent bg-paper px-3 py-2.5 sm:grid-cols-[72px_1fr_auto]"
        >
          <ResponsiveImage src={memory.image} alt="" sizes="72px" className="h-11 w-14 rounded-frame object-cover sm:h-[54px] sm:w-[72px]" />
          <div className="min-w-0">
            <b className="block truncate font-display text-md font-normal italic">{memory.title}</b>
            <small className="text-xs text-ash">
              {formatMonthYear(memory.date)}
              {memory.location ? ` · ${memory.location}` : ''}
            </small>
          </div>
          {renderAction?.(memory)}
        </li>
      ))}
    </ol>
  )
}
