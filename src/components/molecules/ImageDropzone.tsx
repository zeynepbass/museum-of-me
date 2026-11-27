import { Upload } from 'lucide-react'
import { useRef, useState, type DragEvent } from 'react'
import { Spinner } from '@/components/atoms/Spinner'
import { cn } from '@/lib/cn'

type ImageDropzoneProps = {
  onFile: (file: File | undefined) => void
  isProcessing: boolean
  className?: string
}

export function ImageDropzone({ onFile, isProcessing, className }: ImageDropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [isDragging, setIsDragging] = useState(false)

  const handleDrop = (event: DragEvent<HTMLButtonElement>) => {
    event.preventDefault()
    setIsDragging(false)
    onFile(event.dataTransfer.files[0])
  }

  return (
    <>
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        onDragOver={(event) => {
          event.preventDefault()
          setIsDragging(true)
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        disabled={isProcessing}
        className={cn(
          'grid w-full justify-items-center gap-1.5 rounded-panel border-[1.5px] border-dashed px-6 py-12 text-sm text-ash transition-colors',
          isDragging ? 'border-burgundy bg-burgundy-tint' : 'border-taupe hover:bg-ivory',
          className,
        )}
      >
        {isProcessing ? (
          <Spinner className="size-7 text-burgundy" />
        ) : (
          <Upload className="size-7 text-burgundy" aria-hidden="true" />
        )}
        <b className="font-medium text-charcoal">{isProcessing ? 'Görsel hazırlanıyor' : 'Görseli buraya bırak'}</b>
        <span className="text-xs">ya da bilgisayarından seç · JPG, PNG veya WEBP, en fazla 10 MB</span>
      </button>
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="sr-only"
        tabIndex={-1}
        aria-hidden="true"
        data-testid="image-file-input"
        onChange={(event) => {
          onFile(event.target.files?.[0])
          event.target.value = ''
        }}
      />
    </>
  )
}
