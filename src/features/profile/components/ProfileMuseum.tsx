import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { Badge } from '@/components/atoms/Badge'
import { RoomNumeral } from '@/components/atoms/RoomNumeral'
import { ResponsiveImage } from '@/components/atoms/ResponsiveImage'
import { paths } from '@/app/router/paths'
import { cn } from '@/lib/cn'
import { thumbnailSrc } from '@/lib/images'
import { wallThemes } from '@/lib/wallColors'
import type { ExhibitionWithMemories, MuseumSummary } from '@/types/domain'
import { formatRelative } from '@/utils/format'

type ProfileMuseumProps = {
  title: string
  museum: MuseumSummary
}

export function ProfileMuseum({ title, museum }: ProfileMuseumProps) {
  return (
    <section aria-labelledby="profile-museum" className="py-16 sm:py-24">
      <div className="shell">
        <h2 id="profile-museum" className="mb-6 text-2xl sm:text-3xl">
          {title}
        </h2>
        <Link to={paths.museum(museum.slug)} className="group relative block h-[300px] overflow-hidden max-sm:bleed sm:h-[420px]">
          <ResponsiveImage
            src={museum.coverImage}
            alt={`${museum.title} müzesinin kapağı`}
            sizes="100vw"
            className="size-full object-cover transition-transform duration-900 ease-gallery group-hover:scale-[1.02]"
          />
          <div className="absolute inset-x-4 bottom-4 bg-paper p-6 sm:inset-x-auto sm:bottom-8 sm:left-8 sm:min-w-[320px]">
            {museum.isPublic ? (
              <Badge tone="live" dot>
                Yayında
              </Badge>
            ) : (
              <Badge dot>Taslak</Badge>
            )}
            <h3 className="mt-3 mb-1 text-2xl">{museum.title}</h3>
            <p className="text-sm text-ash">
              {museum.exhibitionCount} salon · {museum.memoryCount} anı · son güncelleme {formatRelative(museum.updatedAt)}
            </p>
          </div>
        </Link>
      </div>
    </section>
  )
}

type ProfileRoomsProps = {
  title: string
  slug: string
  rooms: ExhibitionWithMemories[]
  action?: ReactNode
}

export function ProfileRooms({ title, slug, rooms, action }: ProfileRoomsProps) {
  if (rooms.length === 0) return null
  return (
    <section aria-labelledby="profile-rooms" className="pb-16 sm:pb-24">
      <div className="shell">
        <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <h2 id="profile-rooms" className="text-2xl sm:text-3xl">
            {title}
          </h2>
          {action}
        </div>
        <ol className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 lg:grid-cols-5">
          {rooms.map((room) => {
            const cover = room.memories[0]?.image ?? room.coverImage
            return (
              <li key={room.id}>
                <Link to={paths.exhibition(slug, room.id)} className="group block">
                  <div className={cn('mb-3 grid aspect-square place-items-center p-[18px]', wallThemes[room.wallColor].swatch)}>
                    {cover ? (
                      <img
                        src={thumbnailSrc(cover)}
                        alt=""
                        loading="lazy"
                        className="aspect-[4/5] w-[76%] border-[5px] border-paper object-cover shadow-hang transition-transform duration-(--duration-room) ease-gallery group-hover:-translate-y-1"
                      />
                    ) : (
                      <span aria-hidden="true" className="aspect-[4/5] w-[76%] border-[1.5px] border-dashed border-current/30" />
                    )}
                  </div>
                  <RoomNumeral position={room.position + 1} />
                  <h3 className="ml-1.5 inline text-lg">{room.title}</h3>
                  <small className="block text-xs text-ash">{room.memories.length} anı</small>
                </Link>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
