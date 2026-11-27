import { Link } from 'react-router'
import { Button } from '@/components/ui/button'
import { paths } from '@/app/router/paths'
import { useCategoryCounts, useFeaturedMuseums, useMuseumList, useRecentMuseums } from '@/features/museum/api/museumQueries'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { CATEGORY_LABELS } from '@/lib/categories'
import { useSessionUserId } from '@/store/sessionStore'
import { useExploreParams } from '../hooks/useExploreParams'
import { ExploreHeader } from '../components/ExploreHeader'
import { MuseumGrid } from '../components/MuseumGrid'
import { PopularRooms } from '../components/PopularRooms'
import { Spotlight } from '../components/Spotlight'

export default function ExplorePage() {
  useDocumentTitle('Müzeleri keşfet')
  const { search, category, sort, update, clear, isFiltering } = useExploreParams()
  const results = useMuseumList({ search, category, sort })
  const all = useMuseumList({})
  const featured = useFeaturedMuseums()
  const recent = useRecentMuseums()
  const counts = useCategoryCounts()
  const spotlight = featured.data?.[0]
  const signedIn = Boolean(useSessionUserId())

  const filterDescription = [search.trim() ? `“${search.trim()}”` : null, category ? CATEGORY_LABELS[category] : null]
    .filter(Boolean)
    .join(' · ')

  return (
    <>
      <ExploreHeader
        total={all.data?.length}
        search={search}
        category={category}
        sort={sort}
        counts={counts.data}
        onSearch={(value) => update({ q: value })}
        onCategory={(value) => update({ kategori: value })}
        onSort={(value) => update({ sirala: value })}
      />

      {results.isError ? (
        <div className="shell py-12">
          <p role="alert" className="text-danger">
            Müzeler yüklenemedi. Sayfayı yenileyip tekrar dene.
          </p>
        </div>
      ) : isFiltering ? (
        <>
          <p aria-live="polite" className="sr-only">
            {results.isPending ? 'Aranıyor' : `${results.data?.length ?? 0} müze bulundu`}
          </p>
          {results.data && results.data.length === 0 ? (
            <section aria-label="Arama sonucu" className="py-12">
              <div className="shell">
                <div className="grid items-center gap-6 border border-dashed border-taupe p-6 sm:grid-cols-[220px_1fr]">
                  <img
                    src="/images/gallery-corridor-stone-800.jpg"
                    alt=""
                    className="h-[150px] w-full object-cover opacity-70 grayscale-[.6] sm:w-[220px]"
                  />
                  <div>
                    <h2 className="mb-2 text-xl">{filterDescription} için müze bulunamadı</h2>
                    <p className="mb-4 text-sm text-ash">
                      Kategori filtresini kaldırmayı ya da daha kısa bir arama denemeyi dene.
                    </p>
                    <Button variant="outline" size="sm" onClick={clear}>
                      Filtreleri temizle
                    </Button>
                  </div>
                </div>
              </div>
            </section>
          ) : (
            <MuseumGrid
              id="results-title"
              title={filterDescription}
              aside={results.data ? `${results.data.length} müze` : undefined}
              museums={results.data}
              isPending={results.isPending}
            />
          )}
        </>
      ) : (
        <>
          {spotlight ? <Spotlight museum={spotlight} /> : null}
          <MuseumGrid id="recent-title" title="Yeni açılanlar" aside="Son yayınlananlar" museums={recent.data} isPending={recent.isPending} scroller />
          <PopularRooms />
          <MuseumGrid id="all-title" title="Tüm müzeler" museums={results.data} isPending={results.isPending} />
          <div className="shell pb-16 text-center sm:pb-24">
            <p className="font-display text-lg text-ash">
              {signedIn ? 'Müzene yeni bir salon eklemeye ne dersin?' : 'Kendi müzeni de bu duvarlara as.'}
            </p>
            <Button asChild className="mt-4">
              <Link to={signedIn ? paths.studio : paths.register}>{signedIn ? 'Müzeni düzenle' : 'Müzeni oluştur'}</Link>
            </Button>
          </div>
        </>
      )}
    </>
  )
}
