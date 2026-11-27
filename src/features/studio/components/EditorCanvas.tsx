import type { ReactNode } from 'react'
import { RoomNumeral } from '@/components/atoms/RoomNumeral'
import { ResponsiveImage } from '@/components/atoms/ResponsiveImage'
import { EmptyWall, StateCard } from '@/components/molecules/StateCard'
import { cn } from '@/lib/cn'
import { wallThemes } from '@/lib/wallColors'
import type { ExhibitionWithMemories } from '@/types/domain'

type EditorCanvasProps = {
  room: ExhibitionWithMemories | null
  tools?: ReactNode
  coverAction?: ReactNode
  emptyAction?: ReactNode
  children?: ReactNode
}

export function EditorCanvas({ room, tools, coverAction, emptyAction, children }: EditorCanvasProps) {
  if (!room) {
    return (
      <main id="main" className="min-w-0 px-4 py-5 md:px-12 md:py-8">
        <StateCard
          visual={<EmptyWall />}
          title="Müzende henüz salon yok"
          description="Hayatını bölümlere ayır. Her salonun kendi rengi, başlığı ve anıları olur."
          actions={emptyAction}
        />
      </main>
    )
  }

  return (
    <main id="main" className="min-w-0 px-4 py-5 md:px-12 md:py-8">
      <div className="mb-6 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <RoomNumeral position={room.position + 1} prefix="Salon" />
          <h1 className="text-2xl sm:text-3xl">{room.title}</h1>
        </div>
        <div className="flex w-full gap-2 sm:w-auto [&>*]:max-sm:flex-1">{tools}</div>
      </div>
      <div className={cn('relative h-40 overflow-hidden rounded-frame sm:h-[220px]', wallThemes[room.wallColor].swatch)}>
        {room.coverImage ? (
          <ResponsiveImage src={room.coverImage} alt="Salon kapak görseli" sizes="800px" className="size-full object-cover opacity-85" />
        ) : null}
        <div className="absolute right-4 bottom-4">{coverAction}</div>
      </div>
      {children}
    </main>
  )
}
