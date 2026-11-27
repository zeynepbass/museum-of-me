import { FloorPlan } from '@/components/organisms/FloorPlan'
import { paths } from '@/app/router/paths'
import type { MuseumDetail } from '@/types/domain'

export function MuseumIntro({ museum }: { museum: MuseumDetail }) {
  const roomCount = museum.exhibitions.length
  const welcome =
    museum.welcome ||
    `Bu müzede ${roomCount} salon var. İstediğin salondan başlayabilirsin. Her eserin yanındaki etiket, o anın kısa hikâyesini anlatıyor.`

  return (
    <section aria-labelledby="welcome-title" className="py-16 sm:py-24">
      <div className="shell grid items-center gap-12 lg:grid-cols-[6fr_5fr] lg:gap-24">
        <div>
          <h2 id="welcome-title" className="mb-6 text-2xl sm:text-3xl">
            Müzeye hoş geldin.
          </h2>
          <p className="max-w-[44ch] font-display text-lg text-ash">{welcome}</p>
        </div>
        {roomCount > 0 ? (
          <FloorPlan
            title="Salon planı"
            label="Salon planı"
            rooms={museum.exhibitions.map((room) => ({ ...room, memoryCount: room.memories.length }))}
            roomHref={(roomId) => paths.exhibition(museum.slug, roomId)}
          />
        ) : (
          <p className="rounded-panel border border-dashed border-taupe p-8 text-center text-ash">
            Bu müzenin salonları henüz hazırlanıyor.
          </p>
        )}
      </div>
    </section>
  )
}
