import { Eye } from 'lucide-react'
import { Link } from 'react-router'
import { Skeleton } from '@/components/atoms/Skeleton'
import { paths } from '@/app/router/paths'
import { thumbnailSrc } from '@/lib/images'
import { cn } from '@/lib/cn'
import { wallThemes } from '@/lib/wallColors'
import { formatNumber } from '@/utils/format'
import { usePopularExhibitions } from '../api/exploreQueries'

export function PopularRooms() {
  const { data, isPending, isError } = usePopularExhibitions()

  return (
    <section aria-labelledby="popular-title" className="py-12">
      <div className="shell">
        <div className="mb-6 flex items-baseline justify-between">
          <h2 id="popular-title" className="text-2xl">
            Popüler salonlar
          </h2>
          <span className="text-xs text-ash">Bu ay en çok gezilenler</span>
        </div>
        {isError ? (
          <p role="alert" className="text-sm text-danger">
            Popüler salonlar yüklenemedi.
          </p>
        ) : (
          <ol className="grid gap-x-12 lg:grid-cols-2" aria-busy={isPending}>
            {isPending
              ? [0, 1, 2, 3].map((index) => (
                  <li key={index} className="border-t border-stone py-4">
                    <Skeleton className="h-16" />
                  </li>
                ))
              : data.map((room, index) => {
                  const cover = room.coverImage ?? room.museum.coverImage
                  return (
                    <li key={room.id}>
                      <Link
                        to={paths.exhibition(room.museum.slug, room.id)}
                        className="grid grid-cols-[24px_64px_1fr] items-center gap-4 border-t border-stone py-4 hover:bg-plaster/60 sm:grid-cols-[32px_96px_1fr_auto]"
                      >
                        <span className="font-display text-xl text-burgundy italic">{index + 1}</span>
                        <span className={cn('block h-12 w-16 sm:h-16 sm:w-24', wallThemes[room.wallColor].swatch)}>
                          <img src={thumbnailSrc(cover)} alt="" loading="lazy" className="size-full object-cover" />
                        </span>
                        <span className="min-w-0">
                          <b className="block truncate font-display text-lg font-normal">{room.title}</b>
                          <small className="text-xs text-ash">
                            {room.museum.title} · {room.museum.owner.fullName}
                          </small>
                        </span>
                        <span className="hidden items-center gap-1.5 text-xs text-ash sm:inline-flex">
                          <Eye className="size-4" aria-hidden="true" />
                          <span className="sr-only">Ziyaret:</span>
                          {formatNumber(room.visitorCount)}
                        </span>
                      </Link>
                    </li>
                  )
                })}
          </ol>
        )}
      </div>
    </section>
  )
}
