import { Frame, Placard } from '@/components/molecules/Artwork'
import { SectionHead } from '@/components/molecules/SectionHead'
import type { ExhibitionWithMemories } from '@/types/domain'
import { formatMonthYear } from '@/utils/format'
import { toRoman } from '@/utils/roman'

export function FeaturedMemory({ rooms }: { rooms: ExhibitionWithMemories[] }) {
  const entries = rooms.flatMap((room) => room.memories.map((memory) => ({ memory, room })))
  const featured = entries.find((entry) => entry.memory.isFeatured) ?? entries[0]
  if (!featured) return null
  const { memory, room } = featured

  return (
    <section aria-labelledby="featured-memory-title" className="py-16 sm:py-24">
      <div className="shell">
        <SectionHead
          id="featured-memory-title"
          title="Öne çıkan anı"
          aside={
            <a href="#galeri" className="border-b border-stone pb-0.5 text-sm text-ash hover:text-charcoal">
              Tüm anılar
            </a>
          }
        />
        <div className="grid items-end gap-8 lg:grid-cols-[8fr_4fr] lg:gap-16">
          <Frame src={memory.image} alt={memory.imageAlt} sizes="(min-width: 1025px) 800px, 100vw" className="aspect-[16/10]" />
          <Placard
            title={memory.title}
            meta={`${[formatMonthYear(memory.date), memory.location].filter(Boolean).join(', ')} · Salon ${toRoman(room.position + 1)}`}
            note={memory.description}
            className="max-w-[300px] lg:mb-8"
          />
        </div>
      </div>
    </section>
  )
}
