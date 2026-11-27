import { ResponsiveImage } from '@/components/atoms/ResponsiveImage'
import { FloorPlan } from '@/components/organisms/FloorPlan'
import { paths } from '@/app/router/paths'
import { useMuseum } from '@/features/museum/api/museumQueries'
import { EXAMPLE_MUSEUM_SLUG } from '@/lib/constants'
import { firstName, withGenitive } from '@/utils/turkish'
import { previewImage } from '../content'

export function PreviewSection() {
  const { data: museum } = useMuseum(EXAMPLE_MUSEUM_SLUG, null)
  const rooms = museum?.exhibitions.map((room) => ({ ...room, memoryCount: room.memories.length })) ?? []

  return (
    <section aria-labelledby="preview-title" className="relative overflow-hidden bg-room-burgundy lg:h-[680px]">
      <ResponsiveImage
        src={previewImage.src}
        alt={previewImage.alt}
        sizes="100vw"
        className="h-[300px] w-full object-cover object-[50%_62%] sm:h-[420px] lg:h-full"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden bg-[linear-gradient(90deg,rgba(36,12,18,.62)_0%,rgba(36,12,18,0)_55%)] lg:block"
      />
      <div className="shell flex flex-col items-start gap-8 pt-8 pb-12 lg:absolute lg:inset-0 lg:z-[1] lg:flex-row lg:items-end lg:justify-between lg:pt-0 lg:pb-16">
        <div className="max-w-[430px] text-paper">
          <h2 id="preview-title" className="text-2xl sm:text-3xl">
            Her bölüm bir salon. Her anı bir eser.
          </h2>
          <p className="mt-4 text-[#e6d9d2]">
            Hayatını salonlara ayır: çocukluk, yolculuklar, ilk iş, öğrendiklerin. Ziyaretçiler müzeni bir sergi gibi
            gezer.
          </p>
        </div>
        {museum && rooms.length > 0 ? (
          <FloorPlan
            variant="compact"
            title={`${withGenitive(firstName(museum.owner.fullName))} Müzesi · Salon planı`}
            label={`${museum.owner.fullName} adlı kullanıcının müzesinin salon planı`}
            rooms={rooms}
            currentId={rooms[1]?.id}
            roomHref={(roomId) => paths.exhibition(museum.slug, roomId)}
          />
        ) : null}
      </div>
    </section>
  )
}
