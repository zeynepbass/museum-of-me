import { useEffect, useMemo, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router'
import { RoomNumeral } from '@/components/atoms/RoomNumeral'
import { Skeleton } from '@/components/atoms/Skeleton'
import { EmptyWall } from '@/components/molecules/StateCard'
import { StatList } from '@/components/molecules/StatList'
import { Lightbox } from '@/components/organisms/Lightbox'
import { ErrorPage } from '@/components/templates/ErrorPage'
import { Button } from '@/components/ui/button'
import { paths } from '@/app/router/paths'
import { useMuseum } from '@/features/museum/api/museumQueries'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { useShare } from '@/hooks/useShare'
import { cn } from '@/lib/cn'
import { wallThemes } from '@/lib/wallColors'
import { errorMessage, isServiceError } from '@/services/errors'
import { useSessionUserId } from '@/store/sessionStore'
import { formatPeriod } from '@/utils/format'
import { toRoman } from '@/utils/roman'
import { ArtworkViewer } from '../components/ArtworkViewer'
import { ExhibitionTopBar } from '../components/ExhibitionTopBar'
import { MemoryStrip } from '../components/MemoryStrip'
import { RoomNavigation } from '../components/RoomNavigation'
import { RoomTimeline } from '../components/RoomTimeline'

function isTypingTarget(target: EventTarget | null): boolean {
  return target instanceof HTMLElement && (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName))
}

export default function ExhibitionPage() {
  const { slug = '', roomId = '' } = useParams()
  const [params, setParams] = useSearchParams()
  const viewerId = useSessionUserId()
  const share = useShare()
  const [zoomIndex, setZoomIndex] = useState<number | null>(null)
  const { data: museum, isPending, isError, error, refetch } = useMuseum(slug, viewerId)

  const rooms = museum?.exhibitions ?? []
  const roomIndex = rooms.findIndex((entry) => entry.id === roomId)
  const room = roomIndex >= 0 ? rooms[roomIndex] : undefined
  const memories = useMemo(() => room?.memories ?? [], [room])
  const requestedId = params.get('memory')
  const memoryIndex = Math.max(0, memories.findIndex((entry) => entry.id === requestedId))
  const memory = memories[memoryIndex]

  useDocumentTitle(
    room && museum ? `Salon ${toRoman(room.position + 1)} · ${room.title} — ${museum.title}` : isError ? 'Salon bulunamadı' : undefined,
  )

  const showMemory = (index: number) => {
    const target = memories[(index + memories.length) % memories.length]
    if (target) setParams({ memory: target.id }, { replace: true, preventScrollReset: true })
  }

  useEffect(() => {
    if (memories.length < 2 || zoomIndex !== null) return
    const handleKey = (event: KeyboardEvent) => {
      if (isTypingTarget(event.target) || event.altKey || event.metaKey || event.ctrlKey) return
      if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
      const step = event.key === 'ArrowRight' ? 1 : -1
      const target = memories[(memoryIndex + step + memories.length) % memories.length]
      if (target) setParams({ memory: target.id }, { replace: true, preventScrollReset: true })
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [memories, memoryIndex, zoomIndex, setParams])

  if (isPending) {
    return (
      <div aria-busy="true" aria-label="Salon yükleniyor" className="min-h-dvh bg-room-ivory">
        <div className="shell grid gap-12 py-24 lg:grid-cols-[4fr_8fr]">
          <div className="grid content-start gap-4">
            <Skeleton className="h-6 w-24" />
            <Skeleton className="h-20 w-3/4" />
            <Skeleton className="h-4 w-full" />
          </div>
          <Skeleton className="aspect-[4/3]" />
        </div>
      </div>
    )
  }

  if (isError || !museum || !room) {
    const notFound = !isError || (isServiceError(error) && error.code === 'NOT_FOUND')
    return (
      <main id="main" className="min-h-dvh bg-ivory">
        <ErrorPage
          code={notFound ? '404' : '!'}
          title={notFound ? 'Bu salon kapalı' : 'Salon açılamadı'}
          description={isError ? errorMessage(error) : 'Aradığın salon taşınmış ya da kaldırılmış olabilir.'}
          onRetry={notFound ? undefined : () => void refetch()}
        />
      </main>
    )
  }

  const theme = wallThemes[room.wallColor]
  const roomHref = (id: string) => paths.exhibition(museum.slug, id)

  return (
    <div
      className={cn(
        'min-h-dvh transition-[background-color,color] duration-(--duration-room) ease-gallery',
        theme.surface,
      )}
    >
      <a
        href="#main"
        className="sr-only z-50 rounded-control bg-charcoal px-4 py-2 text-sm text-paper focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        İçeriğe geç
      </a>
      <ExhibitionTopBar
        museumTitle={museum.title}
        museumHref={paths.museum(museum.slug)}
        current={roomIndex + 1}
        total={rooms.length}
        isDark={theme.isDark}
        onShare={() => void share(`${room.title} — ${museum.title}`, roomHref(room.id))}
      />

      <main id="main">
        <section key={room.id} className="py-6 sm:py-12">
          <div className="shell grid items-center gap-12 lg:grid-cols-[4fr_8fr] lg:gap-16">
            <div className="animate-fade-up">
              <RoomNumeral position={room.position + 1} prefix="Salon" className={theme.numeral} />
              <h1 className="mt-3 mb-6 text-3xl leading-[0.95] tracking-[-0.025em] sm:text-4xl lg:text-5xl">{room.title}</h1>
              {room.description ? (
                <p className={cn('max-w-[32ch] font-display text-md sm:text-lg', theme.isDark ? 'text-paper/80' : 'text-ash')}>
                  {room.description}
                </p>
              ) : null}
              <StatList
                size="lg"
                tone={theme.isDark ? 'inverse' : 'default'}
                className={cn('mt-6 gap-12 border-t pt-4 sm:mt-12', theme.isDark ? 'border-paper/20' : 'border-charcoal/15')}
                stats={[
                  { label: 'Dönem', value: formatPeriod(memories.map((entry) => entry.date)) },
                  { label: 'Anı', value: String(memories.length) },
                ]}
              />
            </div>

            {memory ? (
              <div className="animate-fade-up [animation-delay:60ms]">
                <ArtworkViewer
                  memory={memory}
                  index={memoryIndex}
                  total={memories.length}
                  isDark={theme.isDark}
                  onPrevious={() => showMemory(memoryIndex - 1)}
                  onNext={() => showMemory(memoryIndex + 1)}
                  onZoom={() => setZoomIndex(memoryIndex)}
                />
              </div>
            ) : (
              <div className="grid justify-items-center gap-3 rounded-panel bg-paper/90 p-8 text-center text-charcoal">
                <EmptyWall />
                <h2 className="text-xl">Bu salonun duvarları boş</h2>
                <p className="max-w-[34ch] text-sm text-ash">Bu salona henüz anı asılmamış. Diğer salonları gezebilirsin.</p>
                <Button asChild variant="outline" size="sm">
                  <Link to={paths.museum(museum.slug)}>Salon planına dön</Link>
                </Button>
              </div>
            )}
          </div>
        </section>

        {memory && memories.length > 1 ? (
          <MemoryStrip
            memories={memories}
            currentId={memory.id}
            isDark={theme.isDark}
            onSelect={(id) => setParams({ memory: id }, { replace: true, preventScrollReset: true })}
          />
        ) : null}

        {memory ? (
          <RoomTimeline
            memories={memories}
            currentId={memory.id}
            isDark={theme.isDark}
            onSelect={(id) => {
              setParams({ memory: id }, { replace: true })
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
          />
        ) : null}
      </main>

      <RoomNavigation
        previous={rooms[roomIndex - 1] ?? null}
        next={rooms[roomIndex + 1] ?? null}
        hrefFor={roomHref}
        isDark={theme.isDark}
      />

      <Lightbox memories={memories} index={zoomIndex} onIndexChange={setZoomIndex} />
    </div>
  )
}
