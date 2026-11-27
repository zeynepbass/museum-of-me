import { Trash2 } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'
import { Alert } from '@/components/molecules/Alert'
import { ConfirmDialog } from '@/components/organisms/ConfirmDialog'
import { Button } from '@/components/ui/button'
import { useCreateMemory, useDeleteMemory, useUpdateMemory } from '@/features/memories/api/memoryMutations'
import { MemoryForm } from '@/features/memories/components/MemoryForm'
import type { MemoryValues } from '@/features/memories/schemas'
import { errorMessage } from '@/services/errors'
import type { ExhibitionWithMemories, ID, Memory } from '@/types/domain'
import { currentMonthInputValue, fromMonthInputValue, toMonthInputValue } from '@/utils/format'
import { EDITOR_FORM_ID } from '../../types'
import { EditorInspector } from '../EditorInspector'
import { InspectorActions } from '../InspectorActions'

type MemoryPanelProps = {
  actorId: ID
  rooms: ExhibitionWithMemories[]
  memory: Memory | null
  defaultRoomId: ID
  initialImage?: { src: string; alt: string }
  onClose: () => void
  onDirtyChange: (dirty: boolean) => void
  onSaved: (memory: Memory) => void
  onDeleted: () => void
}

function toInput(values: MemoryValues) {
  const { month, ...rest } = values
  return { ...rest, date: fromMonthInputValue(month) }
}

export function MemoryPanel({
  actorId,
  rooms,
  memory,
  defaultRoomId,
  initialImage,
  onClose,
  onDirtyChange,
  onSaved,
  onDeleted,
}: MemoryPanelProps) {
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [thisMonth] = useState(currentMonthInputValue)
  const create = useCreateMemory(actorId)
  const update = useUpdateMemory(actorId)
  const remove = useDeleteMemory(actorId)
  const mutation = memory ? update : create

  const defaultValues: MemoryValues = memory
    ? {
        image: memory.image,
        imageAlt: memory.imageAlt,
        title: memory.title,
        month: toMonthInputValue(memory.date),
        location: memory.location,
        exhibitionId: memory.exhibitionId,
        description: memory.description,
        isFeatured: memory.isFeatured,
      }
    : {
        image: initialImage?.src ?? '',
        imageAlt: initialImage?.alt ?? '',
        title: '',
        month: thisMonth,
        location: '',
        exhibitionId: defaultRoomId,
        description: '',
        isFeatured: false,
      }

  const handleSubmit = (values: MemoryValues) => {
    const onSuccess = (saved: Memory) => {
      onDirtyChange(false)
      const movedTo = memory && saved.exhibitionId !== memory.exhibitionId ? rooms.find((room) => room.id === saved.exhibitionId) : null
      toast.success(memory ? 'Anı kaydedildi.' : 'Anı duvara asıldı.', {
        description: movedTo ? `“${movedTo.title}” salonuna taşındı.` : undefined,
      })
      onSaved(saved)
    }
    if (memory) update.mutate({ id: memory.id, input: toInput(values) }, { onSuccess })
    else create.mutate(toInput(values), { onSuccess })
  }

  const handleDelete = () => {
    if (!memory) return
    remove.mutate(memory.id, {
      onSuccess: () => {
        setConfirmDelete(false)
        toast.success('Anı silindi.')
        onDeleted()
      },
      onError: (error) => toast.error('Anı silinemedi.', { description: errorMessage(error) }),
    })
  }

  return (
    <>
      <EditorInspector
        title={memory ? 'Anıyı düzenle' : 'Yeni anı'}
        onClose={onClose}
        footer={
          <InspectorActions
            submitLabel={memory ? 'Anıyı kaydet' : 'Anıyı ekle'}
            pendingLabel="Kaydediliyor"
            isPending={mutation.isPending}
            danger={
              memory ? (
                <Button variant="dangerGhost" size="sm" onClick={() => setConfirmDelete(true)}>
                  <Trash2 aria-hidden="true" />
                  Anıyı sil
                </Button>
              ) : null
            }
          />
        }
      >
        {mutation.isError ? <Alert tone="error" title={errorMessage(mutation.error)} className="mb-4" /> : null}
        <MemoryForm
          key={memory?.id ?? `new-${initialImage?.src ?? ''}`}
          id={EDITOR_FORM_ID}
          rooms={rooms}
          defaultValues={defaultValues}
          onDirtyChange={onDirtyChange}
          onSubmit={handleSubmit}
        />
      </EditorInspector>
      {memory ? (
        <ConfirmDialog
          open={confirmDelete}
          onOpenChange={setConfirmDelete}
          title={`“${memory.title}” anısı silinsin mi?`}
          description="Anı ve duvar etiketi kalıcı olarak silinir. Bu işlem geri alınamaz."
          confirmLabel="Anıyı sil"
          pendingLabel="Siliniyor"
          isPending={remove.isPending}
          onConfirm={handleDelete}
        />
      ) : null}
    </>
  )
}
