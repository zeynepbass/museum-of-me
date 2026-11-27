import { Navigate } from 'react-router'
import { PageLoader } from '@/components/templates/PageLoader'
import { ErrorPage } from '@/components/templates/ErrorPage'
import { paths } from '@/app/router/paths'
import { useSessionUserId } from '@/store/sessionStore'
import { useOwnedMuseum } from '../api/museumQueries'

export default function MyMuseumRedirect() {
  const userId = useSessionUserId()
  const { data, isPending, isError, refetch } = useOwnedMuseum(userId)

  if (isPending) return <PageLoader />
  if (isError) {
    return (
      <ErrorPage
        code="!"
        title="Müzen yüklenemedi"
        description="Bilgilerin okunurken bir sorun oluştu. Tekrar dene."
        onRetry={() => void refetch()}
      />
    )
  }
  return <Navigate to={data ? paths.museum(data.slug) : paths.studioNew} replace />
}
