import { Navigate, useNavigate } from 'react-router'
import { toast } from 'sonner'
import { SkipLink } from '@/components/atoms/SkipLink'
import { Wordmark } from '@/components/atoms/Wordmark'
import { Alert } from '@/components/molecules/Alert'
import { PageLoader } from '@/components/templates/PageLoader'
import { paths } from '@/app/router/paths'
import { useCurrentUser } from '@/features/auth/api/authQueries'
import { useCreateMuseum } from '@/features/museum/api/museumMutations'
import { useOwnedMuseum } from '@/features/museum/api/museumQueries'
import { MuseumForm } from '@/features/museum/components/MuseumForm'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { errorMessage } from '@/services/errors'
import { firstName, withGenitive } from '@/utils/turkish'
import { InspectorActions } from '../components/InspectorActions'
import { EDITOR_FORM_ID } from '../types'

export default function CreateMuseumPage() {
  useDocumentTitle('Müzeni oluştur')
  const navigate = useNavigate()
  const { user } = useCurrentUser()
  const userId = user?.id ?? ''
  const owned = useOwnedMuseum(userId)
  const create = useCreateMuseum(userId)

  if (owned.isPending) return <PageLoader />
  if (owned.data) return <Navigate to={paths.studio} replace />


  return (
    <div className="min-h-dvh bg-plaster">
      <SkipLink />
      <header className="flex h-16 items-center border-b border-stone bg-paper px-6">
        <Wordmark className="text-xl" />
      </header>
      <main id="main" className="shell grid gap-8 py-12 lg:grid-cols-[4fr_6fr] lg:gap-16 lg:py-16">
        <div>
          <span className="font-display text-md text-burgundy italic">Giriş</span>
          <h1 className="mt-2 text-2xl sm:text-4xl">Müzenin kapısını birlikte açalım.</h1>
          <p className="mt-4 max-w-[40ch] font-display text-lg text-ash">
            Müzene bir ad ver, kapak görselini seç ve kendini birkaç cümleyle anlat. Müzen sen yayınlayana kadar
            yalnızca sana görünür.
          </p>
        </div>
        <section aria-labelledby="create-title" className="rounded-panel bg-paper p-6 shadow-inset sm:p-8">
          <h2 id="create-title" className="mb-6 text-xl">
            Müze bilgileri
          </h2>
          {create.isError ? <Alert tone="error" title={errorMessage(create.error)} className="mb-4" /> : null}
          <MuseumForm
            id={EDITOR_FORM_ID}
            defaultValues={{
              title: user ? `${withGenitive(firstName(user.fullName))} Müzesi` : '',
              description: '',
              welcome: '',
              category: 'travel',
              coverImage: '/images/gallery-hall-ivory.jpg',
            }}
            onSubmit={(values) =>
              create.mutate(values, {
                onSuccess: () => {
                  toast.success('Müzen hazır.', { description: 'Şimdi ilk salonunu ekleyebilirsin.' })
                  navigate(paths.studio, { replace: true })
                },
              })
            }
          />
          <InspectorActions submitLabel="Müzemi oluştur" pendingLabel="Oluşturuluyor" isPending={create.isPending} />
        </section>
      </main>
    </div>
  )
}
