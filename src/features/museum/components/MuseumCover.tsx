import { Heart, Pencil, Share2 } from 'lucide-react'
import { Link } from 'react-router'
import { Badge } from '@/components/atoms/Badge'
import { ResponsiveImage } from '@/components/atoms/ResponsiveImage'
import { Byline } from '@/components/molecules/Byline'
import { StatList } from '@/components/molecules/StatList'
import { Button } from '@/components/ui/button'
import { paths } from '@/app/router/paths'
import { cn } from '@/lib/cn'
import type { MuseumDetail } from '@/types/domain'
import { formatNumber } from '@/utils/format'

type MuseumCoverProps = {
  museum: MuseumDetail
  isOwner: boolean
  liked: boolean
  onLike: () => void
  onShare: () => void
}

export function MuseumCover({ museum, isOwner, liked, onLike, onShare }: MuseumCoverProps) {
  return (
    <section className="relative overflow-hidden sm:h-[600px] lg:h-[640px]">
      <ResponsiveImage
        src={museum.coverImage}
        alt={`${museum.title} müzesinin kapak görseli`}
        priority
        sizes="100vw"
        className="h-[340px] w-full object-cover object-[50%_45%] sm:absolute sm:inset-0 sm:h-full"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 hidden bg-[linear-gradient(180deg,rgba(36,33,31,0)_40%,rgba(36,33,31,.35)_100%)] sm:block"
      />
      <div className="shell relative z-[1] -mt-12 flex h-auto flex-col items-start justify-end gap-4 max-sm:px-0 sm:mt-0 sm:h-full sm:gap-6 sm:pb-12 lg:flex-row lg:items-end lg:justify-between">
        <div className="w-full bg-paper p-6 sm:max-w-[560px] sm:p-8 sm:pb-6 sm:shadow-float">
          {museum.isPublic ? (
            <Badge tone="live" dot>
              Yayında
            </Badge>
          ) : (
            <Badge dot>Taslak · yalnızca sen görüyorsun</Badge>
          )}
          <h1 className="mt-4 mb-3 text-2xl sm:text-4xl">{museum.title}</h1>
          <p className="font-display text-md text-ash">{museum.description}</p>
          <div className="mt-6 flex flex-col items-start justify-between gap-6 border-t border-plaster pt-4 sm:flex-row sm:items-center">
            <Link to={paths.publicProfile(museum.owner.username)} className="rounded-control hover:opacity-80">
              <Byline
                name={museum.owner.fullName}
                avatar={museum.owner.avatar}
                detail={museum.owner.location || 'Müze sahibi'}
              />
            </Link>
            <StatList
              align="end"
              className="max-sm:[&>div]:text-left"
              stats={[
                { label: 'Salon', value: String(museum.exhibitionCount) },
                { label: 'Anı', value: String(museum.memoryCount) },
                { label: 'Ziyaretçi', value: formatNumber(museum.visitorCount) },
              ]}
            />
          </div>
        </div>
        <div className="flex w-full gap-2 px-6 sm:w-auto sm:px-0">
          <Button
            variant="light"
            size="sm"
            aria-pressed={liked}
            onClick={onLike}
            className={cn('max-sm:flex-1', liked && 'text-burgundy')}
          >
            <Heart className={cn(liked && 'fill-burgundy')} aria-hidden="true" />
            {liked ? 'Beğendin' : 'Beğen'} · {formatNumber(museum.likedBy.length)}
          </Button>
          <Button variant="light" size="sm" onClick={onShare} className="max-sm:flex-1">
            <Share2 aria-hidden="true" />
            Paylaş
          </Button>
          {isOwner ? (
            <Button asChild variant="dark" size="sm" className="max-sm:flex-1">
              <Link to={paths.studio}>
                <Pencil aria-hidden="true" />
                Müzeyi düzenle
              </Link>
            </Button>
          ) : null}
        </div>
      </div>
    </section>
  )
}
