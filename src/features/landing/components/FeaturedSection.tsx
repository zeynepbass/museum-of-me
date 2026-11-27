import { Link } from 'react-router'
import { Skeleton } from '@/components/atoms/Skeleton'
import { Frame } from '@/components/molecules/Artwork'
import { Byline } from '@/components/molecules/Byline'
import { SectionHead } from '@/components/molecules/SectionHead'
import { paths } from '@/app/router/paths'
import { useFeaturedMuseums } from '@/features/museum/api/museumQueries'
import { EXAMPLE_MUSEUM_SLUG } from '@/lib/constants'
import { cn } from '@/lib/cn'

export function FeaturedSection() {
  const { data, isPending, isError } = useFeaturedMuseums()
  const museums = (data ?? []).filter((museum) => museum.slug !== EXAMPLE_MUSEUM_SLUG).slice(0, 3)

  return (
    <section aria-labelledby="featured-title" className="py-16 sm:py-24">
      <div className="shell">
        <SectionHead
          id="featured-title"
          title="Bu ay sergide"
          aside={
            <Link to={paths.explore} className="border-b border-stone pb-0.5 text-sm text-ash hover:text-charcoal">
              Tüm müzeler
            </Link>
          }
        />
        {isError ? (
          <p role="alert" className="text-sm text-danger">
            Öne çıkan müzeler yüklenemedi. Sayfayı yenileyip tekrar dene.
          </p>
        ) : (
          <div
            aria-busy={isPending}
            className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 max-sm:bleed max-sm:gutter-x max-sm:scroll-px-5 sm:grid sm:grid-cols-2 sm:gap-x-16 sm:gap-y-12 sm:overflow-visible sm:pb-0 lg:grid-cols-[7fr_5fr]"
          >
            {isPending
              ? [0, 1, 2].map((index) => (
                  <Skeleton
                    key={index}
                    className={cn(
                      'shrink-0 basis-[82%] snap-start sm:basis-auto',
                      index === 0 ? 'aspect-[5/4] sm:col-span-2 lg:col-span-1 lg:row-span-2' : 'aspect-[16/10]',
                    )}
                  />
                ))
              : museums.map((museum, index) => {
                  const large = index === 0
                  return (
                    <Link
                      key={museum.id}
                      to={paths.museum(museum.slug)}
                      className={cn(
                        'group block shrink-0 basis-[82%] snap-start sm:basis-auto',
                        large && 'sm:col-span-2 lg:col-span-1 lg:row-span-2',
                      )}
                    >
                      <Frame
                        src={museum.coverImage}
                        alt={`${museum.title} müzesinin kapak görseli`}
                        interactive
                        sizes={large ? '(min-width: 1025px) 700px, 90vw' : '(min-width: 1025px) 500px, 90vw'}
                        className={cn('aspect-[4/5]', large ? 'sm:aspect-[5/4]' : 'sm:aspect-[16/10]')}
                      />
                      <div className="mt-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
                        <h3 className={cn('text-xl', large && 'sm:text-2xl')}>{museum.title}</h3>
                        <Byline
                          name={museum.owner.fullName}
                          avatar={museum.owner.avatar}
                          detail={`${museum.exhibitionCount} salon · ${museum.memoryCount} anı`}
                        />
                      </div>
                    </Link>
                  )
                })}
          </div>
        )}
      </div>
    </section>
  )
}
