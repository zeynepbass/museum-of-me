import { Pencil, Trash2 } from 'lucide-react'
import type { ReactNode } from 'react'
import { ResponsiveImage } from '@/components/atoms/ResponsiveImage'
import { Button } from '@/components/ui/button'
import type { MuseumDetail } from '@/types/domain'

type EditorSidebarProps = {
  museum: MuseumDetail
  onEditMuseum: () => void
  onDeleteMuseum: () => void
  rooms: ReactNode
}

export function EditorSidebar({ museum, onEditMuseum, onDeleteMuseum, rooms }: EditorSidebarProps) {
  return (
    <aside
      aria-label="Müze yapısı"
      className="flex min-w-0 flex-col gap-3 border-b border-stone bg-paper p-4 md:gap-6 md:border-r md:border-b-0 md:p-6"
    >
      <section className="max-md:hidden">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-ui text-sm font-medium">Müze bilgileri</h2>
          <Button variant="ghost" size="sm" onClick={onEditMuseum}>
            <Pencil aria-hidden="true" />
            Düzenle
          </Button>
        </div>
        <div className="flex items-center gap-3 text-sm">
          <ResponsiveImage src={museum.coverImage} alt="" sizes="64px" className="h-12 w-16 rounded-frame object-cover" />
          <div>
            <b className="font-medium">{museum.title}</b>
            <small className="block text-xs text-ash">
              {museum.exhibitionCount} salon · {museum.memoryCount} anı
            </small>
          </div>
        </div>
      </section>
      <section className="min-w-0">{rooms}</section>
      <section className="mt-auto flex justify-between gap-2 border-t border-plaster pt-4 max-md:border-0 max-md:pt-0">
        <Button variant="ghost" size="sm" className="md:hidden" onClick={onEditMuseum}>
          <Pencil aria-hidden="true" />
          Müze bilgileri
        </Button>
        <Button variant="dangerGhost" size="sm" onClick={onDeleteMuseum}>
          <Trash2 aria-hidden="true" />
          Müzeyi sil
        </Button>
      </section>
    </aside>
  )
}
