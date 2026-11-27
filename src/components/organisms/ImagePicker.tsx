import { Check, ImageIcon, Upload } from 'lucide-react'
import { useCallback, useId, useRef, useState, type DragEvent } from 'react'
import { Spinner } from '@/components/atoms/Spinner'
import { ResponsiveImage } from '@/components/atoms/ResponsiveImage'
import { Button } from '@/components/ui/button'
import { useImageUpload } from '@/hooks/useImageUpload'
import { cn } from '@/lib/cn'
import { IMAGE_LIBRARY } from '@/lib/imageLibrary'

type ImagePickerProps = {
  label: string
  value: string | null
  onChange: (src: string, alt: string) => void
  error?: string
  aspect?: 'cover' | 'artwork'
}

export function ImagePicker({ label, value, onChange, error, aspect = 'cover' }: ImagePickerProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const libraryId = useId()
  const errorId = useId()
  const [showLibrary, setShowLibrary] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const handleReady = useCallback(
    (dataUrl: string, file: File) => onChange(dataUrl, file.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ')),
    [onChange],
  )
  const { upload, isProcessing, error: uploadError } = useImageUpload(handleReady)
  const message = uploadError ?? error

  const handleDrop = (event: DragEvent<HTMLButtonElement>) => {
    event.preventDefault()
    setIsDragging(false)
    void upload(event.dataTransfer.files[0])
  }

  return (
    <fieldset className="m-0 grid min-w-0 gap-3 border-0 p-0" aria-describedby={message ? errorId : undefined}>
      <legend className="mb-1.5 text-sm font-medium">{label}</legend>

      {value ? (
        <div className={cn('relative overflow-hidden rounded-frame bg-plaster', aspect === 'cover' ? 'aspect-[16/10]' : 'aspect-[4/3]')}>
          <ResponsiveImage src={value} alt="Seçili görselin önizlemesi" sizes="380px" className="size-full object-cover" />
          <Button
            variant="light"
            size="sm"
            className="absolute right-2.5 bottom-2.5"
            onClick={() => inputRef.current?.click()}
            disabled={isProcessing}
          >
            {isProcessing ? <Spinner /> : <Upload aria-hidden="true" />}
            Değiştir
          </Button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          onDragOver={(event) => {
            event.preventDefault()
            setIsDragging(true)
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          className={cn(
            'grid w-full justify-items-center gap-1.5 rounded-panel border-[1.5px] border-dashed px-6 py-12 text-sm text-ash transition-colors',
            isDragging ? 'border-burgundy bg-burgundy-tint' : 'border-taupe hover:bg-paper',
          )}
        >
          {isProcessing ? <Spinner className="size-7 text-burgundy" /> : <Upload className="size-7 text-burgundy" aria-hidden="true" />}
          <b className="font-medium text-charcoal">Görseli buraya bırak</b>
          <span className="text-xs">ya da bilgisayarından seç · JPG, PNG veya WEBP, en fazla 10 MB</span>
        </button>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="sr-only"
        tabIndex={-1}
        aria-hidden="true"
        onChange={(event) => {
          void upload(event.target.files?.[0])
          event.target.value = ''
        }}
      />

      {message ? (
        <p id={errorId} role="alert" className="text-xs text-danger">
          {message}
        </p>
      ) : null}

      <Button
        variant="ghost"
        size="sm"
        className="justify-self-start"
        aria-expanded={showLibrary}
        aria-controls={libraryId}
        onClick={() => setShowLibrary((open) => !open)}
      >
        <ImageIcon aria-hidden="true" />
        {showLibrary ? 'Hazır görselleri gizle' : 'Hazır görsellerden seç'}
      </Button>

      {showLibrary ? (
        <ul id={libraryId} className="grid grid-cols-4 gap-2" aria-label="Hazır görseller">
          {IMAGE_LIBRARY.map((image) => {
            const selected = image.src === value
            return (
              <li key={image.src}>
                <button
                  type="button"
                  aria-pressed={selected}
                  aria-label={image.alt}
                  onClick={() => onChange(image.src, image.alt)}
                  className={cn(
                    'relative block aspect-square w-full overflow-hidden rounded-frame border-2',
                    selected ? 'border-burgundy' : 'border-transparent opacity-80 hover:opacity-100',
                  )}
                >
                  <img src={image.src.replace('.jpg', '-800.jpg')} alt="" loading="lazy" className="size-full object-cover" />
                  {selected ? (
                    <span className="absolute top-1 right-1 rounded-full bg-burgundy p-0.5 text-paper">
                      <Check className="size-3" aria-hidden="true" />
                    </span>
                  ) : null}
                </button>
              </li>
            )
          })}
        </ul>
      ) : null}
    </fieldset>
  )
}
