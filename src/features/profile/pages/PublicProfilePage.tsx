import { useParams } from 'react-router'
import { PageLoader } from '@/components/templates/PageLoader'
import { ErrorPage } from '@/components/templates/ErrorPage'
import { useMuseum } from '@/features/museum/api/museumQueries'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { errorMessage } from '@/services/errors'
import { useSessionUserId } from '@/store/sessionStore'
import { formatMonthYear, formatNumber } from '@/utils/format'
import { firstName, withGenitive } from '@/utils/turkish'
import { usePublicProfile } from '../api/profileQueries'
import { ProfileHeader } from '../components/ProfileHeader'
import { ProfileMuseum, ProfileRooms } from '../components/ProfileMuseum'

export default function PublicProfilePage() {
  const { username = '' } = useParams()
  const viewerId = useSessionUserId()
  const profile = usePublicProfile(username, viewerId)
  const summary = profile.data?.museum ?? null
  const detail = useMuseum(summary?.slug ?? '', viewerId)
  useDocumentTitle(profile.data ? profile.data.user.fullName : profile.isError ? 'Kullanıcı bulunamadı' : undefined)

  if (profile.isPending) return <PageLoader />
  if (profile.isError) {
    return <ErrorPage code="404" title="Bu profil bulunamadı" description={errorMessage(profile.error)} />
  }

  const { user } = profile.data
  const name = withGenitive(firstName(user.fullName))

  return (
    <>
      <ProfileHeader
        user={user}
        stats={[
          { label: 'Müze', value: summary ? '1' : '0' },
          { label: 'Salon', value: String(summary?.exhibitionCount ?? 0) },
          { label: 'Ziyaretçi', value: formatNumber(summary?.visitorCount ?? 0) },
          { label: 'Katıldı', value: formatMonthYear(user.createdAt) },
        ]}
      />
      {summary ? (
        <>
          <ProfileMuseum title={`${name} müzesi`} museum={summary} />
          {detail.data ? <ProfileRooms title="Salonlar" slug={summary.slug} rooms={detail.data.exhibitions} /> : null}
        </>
      ) : (
        <p className="shell py-16 text-center font-display text-lg text-ash">
          {user.fullName} henüz müzesini ziyaretçilere açmadı.
        </p>
      )}
    </>
  )
}
