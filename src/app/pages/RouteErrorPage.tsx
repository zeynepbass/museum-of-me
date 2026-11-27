import { isRouteErrorResponse, useRouteError } from 'react-router'
import { ErrorPage } from '@/components/templates/ErrorPage'

export function RouteErrorPage() {
  const error = useRouteError()
  const notFound = isRouteErrorResponse(error) && error.status === 404

  return (
    <ErrorPage
      code={notFound ? '404' : '!'}
      title={notFound ? 'Bu salon kapalı' : 'Bir şeyler ters gitti'}
      description={
        notFound
          ? 'Aradığın sayfa taşınmış ya da hiç var olmamış olabilir.'
          : 'Sayfa yüklenirken beklenmeyen bir hata oluştu. Sayfayı yenileyip tekrar dene.'
      }
      onRetry={notFound ? undefined : () => window.location.reload()}
    />
  )
}
