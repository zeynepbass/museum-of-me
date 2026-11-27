import { toast } from 'sonner'
import { Alert } from '@/components/molecules/Alert'
import { useUpdateMuseum } from '@/features/museum/api/museumMutations'
import { MuseumForm } from '@/features/museum/components/MuseumForm'
import { errorMessage } from '@/services/errors'
import type { ID, MuseumDetail } from '@/types/domain'
import { EDITOR_FORM_ID } from '../../types'
import { EditorInspector } from '../EditorInspector'
import { InspectorActions } from '../InspectorActions'

type MuseumPanelProps = {
  museum: MuseumDetail
  actorId: ID
  onClose: () => void
  onDirtyChange: (dirty: boolean) => void
}

export function MuseumPanel({ museum, actorId, onClose, onDirtyChange }: MuseumPanelProps) {
  const update = useUpdateMuseum(actorId, museum.id)

  return (
    <EditorInspector
      title="Müze bilgileri"
      onClose={onClose}
      footer={<InspectorActions submitLabel="Bilgileri kaydet" pendingLabel="Kaydediliyor" isPending={update.isPending} />}
    >
      {update.isError ? <Alert tone="error" title={errorMessage(update.error)} className="mb-4" /> : null}
      <MuseumForm
        key={museum.updatedAt}
        id={EDITOR_FORM_ID}
        defaultValues={{
          title: museum.title,
          description: museum.description,
          welcome: museum.welcome,
          category: museum.category,
          coverImage: museum.coverImage,
        }}
        onDirtyChange={onDirtyChange}
        onSubmit={(values) =>
          update.mutate(values, {
            onSuccess: () => {
              onDirtyChange(false)
              toast.success('Müze bilgileri kaydedildi.')
            },
          })
        }
      />
    </EditorInspector>
  )
}
