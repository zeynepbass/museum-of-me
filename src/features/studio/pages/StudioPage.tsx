import { useIsMutating } from '@tanstack/react-query'
import { useCallback, useState } from 'react'
import { Navigate, useNavigate } from 'react-router'
import { toast } from 'sonner'
import { Alert } from '@/components/molecules/Alert'
import { ConfirmDialog } from '@/components/organisms/ConfirmDialog'
import { ErrorPage } from '@/components/templates/ErrorPage'
import { PageLoader } from '@/components/templates/PageLoader'
import { paths } from '@/app/router/paths'
import { useCurrentUser } from '@/features/auth/api/authQueries'
import {
  useDeleteMuseum,
  useSetMuseumVisibility,
  useUpdateMuseum,
} from '@/features/museum/api/museumMutations'
import { useOwnedMuseum } from '@/features/museum/api/museumQueries'
import { MuseumForm } from '@/features/museum/components/MuseumForm'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { errorMessage } from '@/services/errors'
import type { ID, MuseumDetail } from '@/types/domain'
import { toRoman } from '@/utils/roman'
import { EditorCanvas } from '../components/EditorCanvas'
import { EditorInspector } from '../components/EditorInspector'
import { EditorSidebar } from '../components/EditorSidebar'
import { EditorTopBar } from '../components/EditorTopBar'
import { InspectorActions } from '../components/InspectorActions'
import { MemoryRows } from '../components/MemoryRows'
import { RoomList } from '../components/RoomList'
import { EDITOR_FORM_ID, type EditorPanel } from '../types'

export default function StudioPage() {
  useDocumentTitle('Müze editörü')
  const { user } = useCurrentUser()
  const userId = user?.id ?? ''
  const { data: museum, isPending, isError, refetch } = useOwnedMuseum(userId)

  if (isPending) return <PageLoader />
  if (isError) {
    return (
      <ErrorPage
        code="!"
        title="Editör açılamadı"
        description="Müzenin bilgileri okunamadı. Tekrar dene."
        onRetry={() => void refetch()}
      />
    )
  }
  if (!museum) return <Navigate to={paths.studioNew} replace />
  return <Studio museum={museum} actorId={userId} />
}

function Studio({ museum, actorId }: { museum: MuseumDetail; actorId: ID }) {
  const navigate = useNavigate()
  const [selectedRoomId, setSelectedRoomId] = useState<ID | null>(museum.exhibitions[0]?.id ?? null)
  const [panel, setPanel] = useState<EditorPanel | null>(null)
  const [isDirty, setIsDirty] = useState(false)
  const [confirmDelete, setConfirmDelete] = useState(false)
  const isSaving = useIsMutating() > 0

  const updateMuseum = useUpdateMuseum(actorId, museum.id)
  const visibility = useSetMuseumVisibility(actorId, museum.id)
  const deleteMuseum = useDeleteMuseum(actorId)

  const room = museum.exhibitions.find((entry) => entry.id === selectedRoomId) ?? museum.exhibitions[0] ?? null
  const handleDirtyChange = useCallback((dirty: boolean) => setIsDirty(dirty), [])

  const openPanel = (next: EditorPanel | null) => {
    setIsDirty(false)
    setPanel(next)
  }

  const handlePublishChange = (isPublic: boolean) => {
    visibility.mutate(isPublic, {
      onSuccess: (updated) =>
        isPublic
          ? toast.success('Müzen yayında.', { description: `${updated.slug} bağlantısı artık herkese açık.` })
          : toast.success('Müzen yayından kaldırıldı.', { description: 'Artık yalnızca sen görebilirsin.' }),
      onError: (error) => toast.error('Yayın durumu değiştirilemedi.', { description: errorMessage(error) }),
    })
  }

  const handleDelete = () => {
    deleteMuseum.mutate(museum.id, {
      onSuccess: () => {
        setConfirmDelete(false)
        toast.success('Müze silindi.', { description: 'Salonlar ve anılar da kaldırıldı.' })
        navigate(paths.home, { replace: true })
      },
      onError: (error) => toast.error('Müze silinemedi.', { description: errorMessage(error) }),
    })
  }

  const inspectorTitle = panel?.type === 'museum' ? 'Müze bilgileri' : null

  return (
    <div className="min-h-dvh bg-plaster">
      <EditorTopBar
        museum={museum}
        crumb={room ? `Salon ${toRoman(room.position + 1)} · ${room.title}` : null}
        hasForm={panel !== null}
        isDirty={isDirty}
        isSaving={isSaving}
        isPublishing={visibility.isPending}
        onPublishChange={handlePublishChange}
      />
      <div className="grid min-h-[calc(100dvh-64px)] grid-cols-1 md:grid-cols-[260px_minmax(0,1fr)] xl:grid-cols-[300px_minmax(0,1fr)_380px]">
        <EditorSidebar
          museum={museum}
          onEditMuseum={() => openPanel({ type: 'museum' })}
          onDeleteMuseum={() => setConfirmDelete(true)}
          rooms={<RoomList rooms={museum.exhibitions} selectedId={room?.id ?? null} onSelect={setSelectedRoomId} />}
        />
        <EditorCanvas room={room}>{room ? <MemoryRows memories={room.memories} /> : null}</EditorCanvas>
        <EditorInspector
          title={inspectorTitle}
          onClose={() => openPanel(null)}
          footer={
            panel?.type === 'museum' ? (
              <InspectorActions submitLabel="Bilgileri kaydet" pendingLabel="Kaydediliyor" isPending={updateMuseum.isPending} />
            ) : null
          }
        >
          {panel?.type === 'museum' ? (
            <>
              {updateMuseum.isError ? (
                <Alert tone="error" title={errorMessage(updateMuseum.error)} className="mb-4" />
              ) : null}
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
                onDirtyChange={handleDirtyChange}
                onSubmit={(values) =>
                  updateMuseum.mutate(values, {
                    onSuccess: () => {
                      setIsDirty(false)
                      toast.success('Müze bilgileri kaydedildi.')
                    },
                  })
                }
              />
            </>
          ) : null}
        </EditorInspector>
      </div>

      <ConfirmDialog
        open={confirmDelete}
        onOpenChange={setConfirmDelete}
        title={`“${museum.title}” müzesi silinsin mi?`}
        description={`${museum.exhibitionCount} salon ve ${museum.memoryCount} anı da silinir. Bu işlem geri alınamaz.`}
        confirmLabel="Müzeyi sil"
        pendingLabel="Siliniyor"
        isPending={deleteMuseum.isPending}
        onConfirm={handleDelete}
      />
    </div>
  )
}
