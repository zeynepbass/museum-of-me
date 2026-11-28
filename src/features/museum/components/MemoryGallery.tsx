import { Maximize2 } from 'lucide-react'
import { useState } from 'react'
import { Chip } from '@/components/atoms/Chip'
import { ResponsiveImage } from '@/components/atoms/ResponsiveImage'
import { Lightbox } from '@/components/organisms/Lightbox'
import { cn } from '@/lib/cn'
import type { ExhibitionWithMemories, ID } from '@/types/domain'
import { formatYear } from '@/utils/format'
import { toRoman } from '@/utils/roman'

const SHAPES = ['sm:row-span-2', '', '', 'sm:col-span-2', '', '', ''] as const

export function MemoryGallery({ rooms }: { rooms: ExhibitionWithMemories[] }) {
  const [roomId, setRoomId] = useState<ID | null>(null)
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const all = rooms.flatMap((room) => room.memories)
  const memories = roomId ? (rooms.find((room) => room.id === roomId)?.memories ?? []) : all
  if (all.length === 0) return null

  return (
    <section id="galeri" aria-labelledby="gallery-title" className="scroll-mt-20 py-16 sm:py-24">
      <div className="shell">
        <div className="mb-8 flex flex-col items-start justify-between gap-6 sm:mb-12 sm:flex-row sm:items-end">
          <h2 id="gallery-title" className="text-2xl sm:text-3xl">
            Galeri
          </h2>
          <fieldset className="m-0 flex w-full min-w-0 gap-2 overflow-x-auto border-0 p-0 scrollbar-none sm:w-auto sm:flex-wrap">
            <legend className="sr-only">Salona göre filtrele</legend>
            <Chip active={roomId === null} onClick={() => setRoomId(null)}>
              Tümü · {all.length}
            </Chip>
            {rooms
              .filter((room) => room.memories.length > 0)
              .map((room) => (
                <Chip key={room.id} active={roomId === room.id} onClick={() => setRoomId(room.id)}>
                  Salon {toRoman(room.position + 1)}
                </Chip>
              ))}
          </fieldset>
        </div>

        <ul className="grid grid-flow-dense auto-rows-[150px] grid-cols-2 gap-2 sm:auto-rows-[240px] sm:grid-cols-3 sm:gap-4">
          {memories.map((memory, index) => (
            <li
              key={memory.id}
              className={cn(SHAPES[index % SHAPES.length], index === memories.length - 1 && index % 2 === 0 && 'max-sm:col-span-2')}
            >
              <button
                type="button"
                onClick={() => setOpenIndex(index)}
                aria-label={`${memory.title}, ${formatYear(memory.date)}: büyüt`}
                className="group relative block size-full cursor-zoom-in overflow-hidden rounded-frame bg-plaster"
              >
                <ResponsiveImage
                  src={memory.image}
                  alt=""
                  sizes="(min-width: 641px) 420px, 50vw"
                  className="size-full object-cover transition-transform duration-(--duration-room) ease-gallery group-hover:scale-[1.04] group-focus-visible:scale-[1.04]"
                />
                <span className="absolute inset-x-0 bottom-0 bg-[linear-gradient(transparent,rgba(20,16,14,.65))] px-2.5 pt-5 pb-2 text-left font-display text-sm text-paper italic transition-opacity duration-(--duration-quick) sm:px-3.5 sm:pt-7 sm:pb-3 sm:text-md sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100">
                  {memory.title}, {formatYear(memory.date)}
                </span>
                <Maximize2
                  aria-hidden="true"
                  className="absolute top-3 right-3 size-5 text-paper opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
                />
              </button>
            </li>
          ))}
        </ul>
      </div>
      <Lightbox memories={memories} index={openIndex} onIndexChange={setOpenIndex} />
    </section>
  )
}
