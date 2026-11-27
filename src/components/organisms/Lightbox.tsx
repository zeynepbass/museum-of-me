import { ArrowLeft, ArrowRight, X } from 'lucide-react'
import { Dialog as DialogPrimitive } from 'radix-ui'
import { useRef, type KeyboardEvent } from 'react'
import { ResponsiveImage } from '@/components/atoms/ResponsiveImage'
import { Button } from '@/components/ui/button'
import type { Memory } from '@/types/domain'
import { formatMonthYear } from '@/utils/format'

type LightboxProps = {
  memories: Memory[]
  index: number | null
  onIndexChange: (index: number | null) => void
}

export function Lightbox({ memories, index, onIndexChange }: LightboxProps) {
  const returnFocusRef = useRef<HTMLElement | null>(null)
  const memory = index === null ? null : memories[index]
  const total = memories.length

  const go = (step: number) => {
    if (index === null || total === 0) return
    onIndexChange((index + step + total) % total)
  }

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'ArrowRight') go(1)
    if (event.key === 'ArrowLeft') go(-1)
  }

  return (
    <DialogPrimitive.Root open={Boolean(memory)} onOpenChange={(open) => (open ? undefined : onIndexChange(null))}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-[#171312]/96 data-[state=open]:animate-room-in" />
        <DialogPrimitive.Content
          onKeyDown={handleKeyDown}
          onOpenAutoFocus={() => {
            returnFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
          }}
          onCloseAutoFocus={(event) => {
            if (!returnFocusRef.current?.isConnected) return
            event.preventDefault()
            returnFocusRef.current.focus()
          }}
          aria-describedby={undefined}
          className="fixed inset-0 z-50 grid place-items-center px-4 py-16 outline-none sm:px-24"
        >
          {memory ? (
            <figure className="grid max-h-full max-w-[1100px] gap-3">
              <ResponsiveImage
                key={memory.id}
                src={memory.image}
                alt={memory.imageAlt}
                priority
                sizes="(min-width: 1100px) 1100px, 100vw"
                className="max-h-[72vh] w-auto animate-room-in object-contain"
              />
              <figcaption className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 text-sm text-[#cfc8bd]">
                <DialogPrimitive.Title className="font-display text-lg text-paper italic">{memory.title}</DialogPrimitive.Title>
                <span>
                  {[formatMonthYear(memory.date), memory.location].filter(Boolean).join(', ')} · {(index ?? 0) + 1} / {total}
                </span>
              </figcaption>
            </figure>
          ) : null}
          <DialogPrimitive.Close asChild>
            <Button variant="ghostDark" size="icon" aria-label="Kapat" className="absolute top-4 right-4">
              <X className="size-5" aria-hidden="true" />
            </Button>
          </DialogPrimitive.Close>
          {total > 1 ? (
            <>
              <Button
                variant="ghostDark"
                size="icon"
                aria-label="Önceki anı"
                onClick={() => go(-1)}
                className="absolute bottom-4 left-4 sm:top-1/2 sm:bottom-auto sm:left-6"
              >
                <ArrowLeft className="size-5" aria-hidden="true" />
              </Button>
              <Button
                variant="ghostDark"
                size="icon"
                aria-label="Sonraki anı"
                onClick={() => go(1)}
                className="absolute right-4 bottom-4 sm:top-1/2 sm:right-6 sm:bottom-auto"
              >
                <ArrowRight className="size-5" aria-hidden="true" />
              </Button>
            </>
          ) : null}
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  )
}
