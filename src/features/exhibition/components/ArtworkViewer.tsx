import type { WallTheme } from '@/lib/wallColors'
import { ArrowLeft, ArrowRight, Maximize2 } from 'lucide-react'
import { Placard } from '@/components/molecules/Artwork'
import { ResponsiveImage } from '@/components/atoms/ResponsiveImage'
import { Button } from '@/components/ui/button'
import type { Memory } from '@/types/domain'
import { formatMonthYear } from '@/utils/format'

type ArtworkViewerProps = {
  memory: Memory
  index: number
  total: number
  theme: WallTheme
  onPrevious: () => void
  onNext: () => void
  onZoom: () => void
}

export function ArtworkViewer({ memory, index, total, theme, onPrevious, onNext, onZoom }: ArtworkViewerProps) {
  const isDark = theme.isDark
  const variant = isDark ? 'ghostDark' : 'outline'
  return (
    <figure className="relative m-0 max-sm:bleed">
      <div className="aspect-[4/3] bg-ivory p-2 shadow-spot sm:p-3.5">
        <ResponsiveImage
          key={memory.id}
          src={memory.image}
          alt={memory.imageAlt}
          priority
          sizes="(min-width: 1025px) 800px, 100vw"
          className="size-full animate-room-in object-cover"
        />
      </div>
      <Placard
        as="figcaption"
        title={memory.title}
        meta={`${[formatMonthYear(memory.date), memory.location].filter(Boolean).join(', ')} · ${index + 1} / ${total}`}
        note={memory.description}
        className="relative mx-5 -mt-7 ml-auto max-w-[82%] shadow-float sm:absolute sm:right-4 sm:-bottom-10 sm:m-0 sm:max-w-[280px] lg:-right-6"
      />
      <div className="mt-5 flex gap-2 max-sm:justify-center">
        <Button variant={variant} size="icon" aria-label="Önceki anı" onClick={onPrevious} disabled={total < 2}>
          <ArrowLeft className="size-5" aria-hidden="true" />
        </Button>
        <Button variant={variant} size="icon" aria-label="Anıyı büyüt" onClick={onZoom}>
          <Maximize2 className="size-5" aria-hidden="true" />
        </Button>
        <Button variant={variant} size="icon" aria-label="Sonraki anı" onClick={onNext} disabled={total < 2}>
          <ArrowRight className="size-5" aria-hidden="true" />
        </Button>
      </div>
    </figure>
  )
}
