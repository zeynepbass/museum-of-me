import { Link } from 'react-router'
import { Badge } from '@/components/atoms/Badge'
import { Frame } from '@/components/molecules/Artwork'
import { Byline } from '@/components/molecules/Byline'
import { buttonVariants } from '@/components/ui/button'
import { paths } from '@/app/router/paths'
import type { MuseumSummary } from '@/types/domain'
import { formatNumber } from '@/utils/format'

export function Spotlight({ museum }: { museum: MuseumSummary }) {
  return (
    <section aria-labelledby="spotlight-title" className="py-12">
      <div className="shell">
        <h2 id="spotlight-title" className="mb-6 text-2xl">
          Öne çıkanlar
        </h2>
        <Link
          to={paths.museum(museum.slug)}
          className="group grid items-center gap-6 bg-plaster p-5 max-sm:bleed sm:p-12 lg:grid-cols-[7fr_5fr] lg:gap-16"
        >
          <Frame src={museum.coverImage} alt={`${museum.title} müzesinin kapak görseli`} interactive sizes="(min-width: 1025px) 640px, 100vw" className="aspect-[16/10]" />
          <div>
            <Badge>Haftanın müzesi</Badge>
            <h3 className="mt-4 mb-3 text-2xl sm:text-4xl">{museum.title}</h3>
            <p className="mb-6 font-display text-lg text-ash">{museum.description}</p>
            <Byline
              name={museum.owner.fullName}
              avatar={museum.owner.avatar}
              detail={`${museum.exhibitionCount} salon · ${museum.memoryCount} anı · ${formatNumber(museum.visitorCount)} ziyaretçi`}
            />
            <span className={buttonVariants({ variant: 'dark', className: 'mt-8 max-sm:w-full' })}>Müzeyi gez</span>
          </div>
        </Link>
      </div>
    </section>
  )
}
