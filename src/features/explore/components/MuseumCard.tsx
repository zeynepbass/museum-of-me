import { Link } from 'react-router'
import { Avatar } from '@/components/atoms/Avatar'
import { Frame } from '@/components/molecules/Artwork'
import { paths } from '@/app/router/paths'
import type { MuseumSummary } from '@/types/domain'

export function MuseumCard({ museum }: { museum: MuseumSummary }) {
  return (
    <Link to={paths.museum(museum.slug)} className="group block">
      <Frame
        src={museum.coverImage}
        alt={`${museum.title} müzesinin kapak görseli`}
        variant="thin"
        interactive
        sizes="(min-width: 1025px) 300px, 70vw"
        className="aspect-[4/3]"
      />
      <h3 className="mt-4 mb-2 text-lg">{museum.title}</h3>
      <div className="flex items-center gap-2 text-sm text-ash">
        <Avatar src={museum.owner.avatar} name={museum.owner.fullName} size="xs" decorative className="text-[10px]" />
        <span className="truncate">{museum.owner.fullName}</span>
        <span className="ml-auto shrink-0 text-xs">{museum.exhibitionCount} salon</span>
      </div>
    </Link>
  )
}
