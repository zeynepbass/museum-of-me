import { ErrorPage } from '@/components/templates/ErrorPage'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'

export default function NotFoundPage() {
  useDocumentTitle('Sayfa bulunamadı')
  return (
    <ErrorPage
      code="404"
      title="Bu salon kapalı"
      description="Aradığın sayfa taşınmış ya da hiç var olmamış olabilir."
    />
  )
}
