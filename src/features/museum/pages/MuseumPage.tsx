import { useNavigate, useParams } from 'react-router'
import { toast } from 'sonner'
import { Skeleton } from '@/components/atoms/Skeleton'
import { ErrorPage } from '@/components/templates/ErrorPage'
import { paths } from '@/app/router/paths'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { useShare } from '@/hooks/useShare'
import { errorMessage, isServiceError } from '@/services/errors'
import { useSessionUserId } from '@/store/sessionStore'
import { useMuseum } from '../api/museumQueries'
import { useRecordVisit, useToggleLike } from '../api/visitorQueries'
import { FeaturedMemory } from '../components/FeaturedMemory'
import { Guestbook } from '../components/Guestbook'
import { MemoryGallery } from '../components/MemoryGallery'
import { MilestoneTimeline, MuseumLedger } from '../components/MuseumChronicle'
import { MuseumCover } from '../components/MuseumCover'
import { MuseumIntro } from '../components/MuseumIntro'
import { RoomBand } from '../components/RoomBand'

export default function MuseumPage() {
  const { slug = '' } = useParams()
  const navigate = useNavigate()
  const viewerId = useSessionUserId()
  const { data: museum, isPending, isError, error, refetch } = useMuseum(slug, viewerId)
  const toggleLike = useToggleLike(viewerId, slug)
  const share = useShare()
  useRecordVisit(museum, viewerId)
  useDocumentTitle(museum ? `${museum.title} — ${museum.owner.fullName}` : isError ? 'Müze bulunamadı' : undefined)

  if (isPending) {
    return (
      <div aria-busy="true" aria-label="Müze yükleniyor" className="shell py-12">
        <Skeleton className="h-[340px] sm:h-[520px]" />
        <Skeleton className="mt-8 h-8 w-1/2" />
        <Skeleton className="mt-4 h-4 w-3/4" />
      </div>
    )
  }

  if (isError) {
    const notFound = isServiceError(error) && error.code === 'NOT_FOUND'
    return (
      <ErrorPage
        code={notFound ? '404' : '!'}
        title={notFound ? 'Bu müze kapalı' : 'Müze açılamadı'}
        description={errorMessage(error)}
        onRetry={notFound ? undefined : () => void refetch()}
      />
    )
  }

  const liked = viewerId ? museum.likedBy.includes(viewerId) : false
  const handleLike = () => {
    if (!viewerId) {
      navigate(`${paths.login}?redirect=${encodeURIComponent(paths.museum(slug))}`)
      return
    }
    toggleLike.mutate(museum.id, {
      onError: (cause) => toast.error('Beğeni kaydedilemedi.', { description: errorMessage(cause) }),
    })
  }

  return (
    <>
      <MuseumCover
        museum={museum}
        isOwner={museum.userId === viewerId}
        liked={liked}
        onLike={handleLike}
        onShare={() => void share(museum.title, paths.museum(museum.slug))}
      />
      <MuseumIntro museum={museum} />
      {museum.exhibitions.length > 0 ? (
        <section aria-label="Salonlar">
          {museum.exhibitions.map((room) => (
            <RoomBand key={room.id} room={room} href={paths.exhibition(museum.slug, room.id)} />
          ))}
        </section>
      ) : null}
      <FeaturedMemory rooms={museum.exhibitions} />
      <MilestoneTimeline museum={museum} />
      <MuseumLedger museum={museum} />
      <MemoryGallery rooms={museum.exhibitions} />
      <Guestbook museum={museum} viewerId={viewerId} />
    </>
  )
}
