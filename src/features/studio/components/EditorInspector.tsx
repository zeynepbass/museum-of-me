import { X } from 'lucide-react'
import type { ReactNode } from 'react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetDescription, SheetTitle } from '@/components/ui/sheet'
import { useMediaQuery } from '@/hooks/useMediaQuery'

type EditorInspectorProps = {
  title: string | null
  onClose: () => void
  children: ReactNode
  footer?: ReactNode
}

export function EditorInspector({ title, onClose, children, footer }: EditorInspectorProps) {
  const isMobile = useMediaQuery('(max-width: 640px)')

  if (isMobile) {
    return (
      <Sheet open={Boolean(title)} onOpenChange={(open) => (open ? undefined : onClose())}>
        <SheetContent side="bottom" className="gap-4">
          <SheetTitle className="pr-12">{title}</SheetTitle>
          <SheetDescription className="sr-only">Seçili öğenin ayarları</SheetDescription>
          {children}
          {footer}
        </SheetContent>
      </Sheet>
    )
  }

  return (
    <aside
      aria-label="Düzenleyici"
      className="min-w-0 border-t border-stone bg-paper p-6 max-xl:col-span-full xl:border-t-0 xl:border-l"
    >
      {title ? (
        <>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl">{title}</h2>
            <Button variant="ghost" size="icon" aria-label="Düzenleyiciyi kapat" onClick={onClose}>
              <X aria-hidden="true" />
            </Button>
          </div>
          {children}
          {footer}
        </>
      ) : (
        <div className="grid h-full content-center justify-items-center gap-2 py-12 text-center text-sm text-ash">
          <p className="font-display text-lg text-charcoal">Düzenleyici</p>
          <p className="max-w-[28ch]">Düzenlemek için bir anı, salon ya da müze bilgilerini seç.</p>
        </div>
      )}
    </aside>
  )
}
