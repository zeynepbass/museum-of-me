import { useIsMutating } from '@tanstack/react-query'
import { ImageIcon, Plus, SlidersHorizontal } from 'lucide-react'
import { useCallback, useState } from 'react'
import { Navigate, useNavigate } from 'react-router'
import { toast } from 'sonner'
import { SkipLink } from '@/components/atoms/SkipLink'
import { ConfirmDialog } from '@/components/organisms/ConfirmDialog'
import { ErrorPage } from '@/components/templates/ErrorPage'
import { PageLoader } from '@/components/templates/PageLoader'
import { Button } from '@/components/ui/button'
import { paths } from '@/app/router/paths'
import { useCurrentUser } from '@/features/auth/api/authQueries'
import { useReorderExhibitions } from '@/features/exhibition/api/exhibitionMutations'
import { useReorderMemories } from '@/features/memories/api/memoryMutations'
import { useDeleteMuseum, useSetMuseumVisibility } from '@/features/museum/api/museumMutations'
import { useOwnedMuseum } from '@/features/museum/api/museumQueries'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { errorMessage } from '@/services/errors'
import type { ID, MuseumDetail } from '@/types/domain'
import { toRoman } from '@/utils/roman'
import { EditorCanvas } from '../components/EditorCanvas'
import { EditorInspector } from '../components/EditorInspector'
import { EditorSidebar } from '../components/EditorSidebar'
import { EditorTopBar } from '../components/EditorTopBar'
import { MemoryDropzone } from '../components/MemoryDropzone'
import { MemoryRows } from '../components/MemoryRows'
import { MemoryPanel } from '../components/panels/MemoryPanel'
import { MuseumPanel } from '../components/panels/MuseumPanel'
import { RoomPanel } from '../components/panels/RoomPanel'
import { RoomList } from '../components/RoomList'
import type { EditorPanel } from '../types'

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

  const visibility = useSetMuseumVisibility(actorId, museum.id)
  const deleteMuseum = useDeleteMuseum(actorId)
  const reorderRooms = useReorderExhibitions(actorId, museum.id)
  const reorderMemories = useReorderMemories(actorId)

  const room = museum.exhibitions.find((entry) => entry.id === selectedRoomId) ?? museum.exhibitions[0] ?? null
  const handleDirtyChange = useCallback((dirty: boolean) => setIsDirty(dirty), [])

  const openPanel = (next: EditorPanel | null) => {
    setIsDirty(false)
    setPanel(next)
  }

  const selectRoom = (roomId: ID) => {
    setSelectedRoomId(roomId)
    if (panel?.type === 'room') openPanel({ type: 'room', id: roomId })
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

  const handleReorder = (orderedIds: ID[]) => {
    reorderRooms.mutate(orderedIds, {
      onError: (error) => toast.error('Salonlar sıralanamadı.', { description: errorMessage(error) }),
    })
  }

  const handleMemoryReorder = (orderedIds: ID[]) => {
    if (!room) return
    reorderMemories.mutate(
      { exhibitionId: room.id, orderedIds },
      { onError: (error) => toast.error('Anılar sıralanamadı.', { description: errorMessage(error) }) },
    )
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

  const panelRoom =
    panel?.type === 'room' ? (museum.exhibitions.find((entry) => entry.id === panel.id) ?? null) : null

  const allMemories = museum.exhibitions.flatMap((entry) => entry.memories)
  const panelMemory = panel?.type === 'memory' ? (allMemories.find((entry) => entry.id === panel.id) ?? null) : null

  const renderInspector = () => {
    const close = () => openPanel(null)
    if (room && (panel?.type === 'newMemory' || (panel?.type === 'memory' && panelMemory))) {
      return (
        <MemoryPanel
          actorId={actorId}
          rooms={museum.exhibitions}
          memory={panelMemory}
          defaultRoomId={room.id}
          initialImage={panel.type === 'newMemory' && panel.image ? { src: panel.image, alt: panel.imageAlt ?? '' } : undefined}
          onClose={close}
          onDirtyChange={handleDirtyChange}
          onSaved={(saved) => openPanel({ type: 'memory', id: saved.id })}
          onDeleted={close}
        />
      )
    }
    if (panel?.type === 'museum') {
      return <MuseumPanel museum={museum} actorId={actorId} onClose={close} onDirtyChange={handleDirtyChange} />
    }
    if (panel?.type === 'newRoom' || (panel?.type === 'room' && panelRoom)) {
      return (
        <RoomPanel
          actorId={actorId}
          museumId={museum.id}
          room={panelRoom}
          onClose={close}
          onDirtyChange={handleDirtyChange}
          onCreated={(roomId) => {
            setSelectedRoomId(roomId)
            openPanel({ type: 'room', id: roomId })
          }}
          onDeleted={() => {
            setSelectedRoomId(museum.exhibitions.find((entry) => entry.id !== panelRoom?.id)?.id ?? null)
            openPanel(null)
          }}
        />
      )
    }
    return (
      <EditorInspector title={null} onClose={close}>
        {null}
      </EditorInspector>
    )
  }

  const openRoomSettings = () => room && openPanel({ type: 'room', id: room.id })
  const addRoomButton = (
    <Button size="sm" onClick={() => openPanel({ type: 'newRoom' })}>
      <Plus aria-hidden="true" />
      Salon ekle
    </Button>
  )

  return (
    <div className="min-h-dvh bg-plaster">
      <SkipLink />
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
          rooms={
            <RoomList
              rooms={museum.exhibitions}
              selectedId={room?.id ?? null}
              onSelect={selectRoom}
              onReorder={handleReorder}
              onAdd={() => openPanel({ type: 'newRoom' })}
            />
          }
        />
        <EditorCanvas
          room={room}
          emptyAction={addRoomButton}
          tools={
            <>
              <Button variant="ghost" size="sm" onClick={openRoomSettings}>
                <SlidersHorizontal aria-hidden="true" />
                Salon ayarları
              </Button>
              <Button variant="dark" size="sm" onClick={() => openPanel({ type: 'newMemory' })}>
                <Plus aria-hidden="true" />
                Anı ekle
              </Button>
            </>
          }
          coverAction={
            <Button variant="light" size="sm" onClick={openRoomSettings}>
              <ImageIcon aria-hidden="true" />
              Kapağı değiştir
            </Button>
          }
        >
          {room ? (
            <>
              <MemoryRows
                memories={room.memories}
                selectedId={panelMemory?.id ?? null}
                onEdit={(memoryId) => openPanel({ type: 'memory', id: memoryId })}
                onReorder={handleMemoryReorder}
              />
              {room.memories.length === 0 ? (
                <p className="my-5 text-center font-display text-lg">Bu salonun duvarları boş. İlk anını ekle.</p>
              ) : null}
              <MemoryDropzone onImageReady={(src, alt) => openPanel({ type: 'newMemory', image: src, imageAlt: alt })} />
            </>
          ) : null}
        </EditorCanvas>
        {renderInspector()}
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
