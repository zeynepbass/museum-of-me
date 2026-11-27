import { Trash2 } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'
import { Alert } from '@/components/molecules/Alert'
import { ConfirmDialog } from '@/components/organisms/ConfirmDialog'
import { Button } from '@/components/ui/button'
import {
  useCreateExhibition,
  useDeleteExhibition,
  useUpdateExhibition,
} from '@/features/exhibition/api/exhibitionMutations'
import { ExhibitionForm } from '@/features/exhibition/components/ExhibitionForm'
import type { ExhibitionValues } from '@/features/exhibition/schemas'
import { errorMessage } from '@/services/errors'
import type { ExhibitionWithMemories, ID } from '@/types/domain'
import { EDITOR_FORM_ID } from '../../types'
import { EditorInspector } from '../EditorInspector'
import { InspectorActions } from '../InspectorActions'

type RoomPanelProps = {
  actorId: ID
  museumId: ID
  room: ExhibitionWithMemories | null
  onClose: () => void
  onDirtyChange: (dirty: boolean) => void
  onCreated: (roomId: ID) => void
  onDeleted: () => void
}

const NEW_ROOM: ExhibitionValues = { title: '', description: '', wallColor: 'ivory', coverImage: null }

export function RoomPanel({ actorId, museumId, room, onClose, onDirtyChange, onCreated, onDeleted }: RoomPanelProps) {
  const [confirmDelete, setConfirmDelete] = useState(false)
  const create = useCreateExhibition(actorId, museumId)
  const update = useUpdateExhibition(actorId)
  const remove = useDeleteExhibition(actorId)
  const mutation = room ? update : create

  const handleSubmit = (values: ExhibitionValues) => {
    if (room) {
      update.mutate(
        { id: room.id, input: values },
        {
          onSuccess: () => {
            onDirtyChange(false)
            toast.success('Salon kaydedildi.')
          },
        },
      )
      return
    }
    create.mutate(values, {
      onSuccess: (created) => {
        onDirtyChange(false)
        toast.success('Salon eklendi.', { description: 'Şimdi duvarlarına anılarını asabilirsin.' })
        onCreated(created.id)
      },
    })
  }

  const handleDelete = () => {
    if (!room) return
    remove.mutate(room.id, {
      onSuccess: () => {
        setConfirmDelete(false)
        toast.success('Salon silindi.')
        onDeleted()
      },
      onError: (error) => toast.error('Salon silinemedi.', { description: errorMessage(error) }),
    })
  }

  return (
    <>
      <EditorInspector
        title={room ? 'Salon ayarları' : 'Yeni salon'}
        onClose={onClose}
        footer={
          <InspectorActions
            submitLabel={room ? 'Salonu kaydet' : 'Salonu ekle'}
            pendingLabel="Kaydediliyor"
            isPending={mutation.isPending}
            danger={
              room ? (
                <Button variant="dangerGhost" size="sm" onClick={() => setConfirmDelete(true)}>
                  <Trash2 aria-hidden="true" />
                  Salonu sil
                </Button>
              ) : null
            }
          />
        }
      >
        {mutation.isError ? <Alert tone="error" title={errorMessage(mutation.error)} className="mb-4" /> : null}
        <ExhibitionForm
          key={room?.id ?? 'new'}
          id={EDITOR_FORM_ID}
          defaultValues={
            room
              ? { title: room.title, description: room.description, wallColor: room.wallColor, coverImage: room.coverImage }
              : NEW_ROOM
          }
          onDirtyChange={onDirtyChange}
          onSubmit={handleSubmit}
        />
      </EditorInspector>
      {room ? (
        <ConfirmDialog
          open={confirmDelete}
          onOpenChange={setConfirmDelete}
          title={`“${room.title}” salonu silinsin mi?`}
          description={
            room.memories.length > 0
              ? `Salondaki ${room.memories.length} anı da silinir. Bu işlem geri alınamaz.`
              : 'Salon boş. Bu işlem geri alınamaz.'
          }
          confirmLabel="Salonu sil"
          pendingLabel="Siliniyor"
          isPending={remove.isPending}
          onConfirm={handleDelete}
        />
      ) : null}
    </>
  )
}
