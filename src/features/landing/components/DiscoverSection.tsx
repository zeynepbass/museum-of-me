import { useState } from 'react'
import { Link } from 'react-router'
import { Chip } from '@/components/atoms/Chip'
import { Skeleton } from '@/components/atoms/Skeleton'
import { Frame } from '@/components/molecules/Artwork'
import { paths } from '@/app/router/paths'
import { useMuseumList } from '@/features/museum/api/museumQueries'
import { CATEGORY_LABELS } from '@/lib/categories'
import type { MuseumCategory } from '@/types/domain'

const FILTERS: Array<MuseumCategory | null> = [null, 'travel', 'career', 'art', 'family']

export function DiscoverSection() {
  const [category, setCategory] = useState<MuseumCategory | null>(null)
  const { data, isPending, isError } = useMuseumList({ category, sort: 'newest' })
  const museums = (data ?? []).filter((museum) => category || !museum.isFeatured).slice(0, 4)

  return (
    <section aria-labelledby="discover-title" className="pb-16 sm:pb-24">
      <div className="shell">
        <div className="mb-8 flex flex-col items-start justify-between gap-6 sm:mb-12 sm:flex-row sm:items-end">
          <h2 id="discover-title" className="text-2xl sm:text-3xl">
            Başkalarının müzelerini gez
          </h2>
          <fieldset
            className="m-0 flex min-w-0 border-0 p-0 w-[calc(100%+clamp(20px,4vw,56px))] gap-2 overflow-x-auto scrollbar-none sm:w-auto sm:flex-wrap"
          >
            <legend className="sr-only">Kategori filtresi</legend>
            {FILTERS.map((value) => (
              <Chip key={value ?? 'all'} active={category === value} onClick={() => setCategory(value)}>
                {value ? CATEGORY_LABELS[value] : 'Tümü'}
              </Chip>
            ))}
          </fieldset>
        </div>

        {isError ? (
          <p role="alert" className="text-sm text-danger">
            Müzeler yüklenemedi. Sayfayı yenileyip tekrar dene.
          </p>
        ) : isPending ? (
          <div className="grid grid-cols-2 gap-x-4 gap-y-6 sm:gap-8 lg:grid-cols-4">
            {[0, 1, 2, 3].map((index) => (
              <Skeleton key={index} className="aspect-[4/5]" />
            ))}
          </div>
        ) : museums.length === 0 ? (
          <p className="text-ash">Bu kategoride henüz yayınlanmış bir müze yok.</p>
        ) : (
          <ul className="grid grid-cols-2 gap-x-4 gap-y-6 sm:gap-8 lg:grid-cols-4">
            {museums.map((museum) => (
              <li key={museum.id}>
                <Link to={paths.museum(museum.slug)} className="group block">
                  <Frame
                    src={museum.coverImage}
                    alt={`${museum.title} müzesinin kapak görseli`}
                    variant="thin"
                    interactive
                    sizes="(min-width: 1025px) 300px, 45vw"
                    className="aspect-[4/5]"
                  />
                  <h3 className="mt-4 text-lg">{museum.title}</h3>
                  <p className="text-sm text-ash">
                    {museum.owner.fullName} · {CATEGORY_LABELS[museum.category]}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
