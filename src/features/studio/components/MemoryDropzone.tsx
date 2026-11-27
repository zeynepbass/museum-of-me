import { useCallback } from 'react'
import { ImageDropzone } from '@/components/molecules/ImageDropzone'
import { useImageUpload } from '@/hooks/useImageUpload'
import { altFromFileName } from '@/lib/images'

export function MemoryDropzone({ onImageReady }: { onImageReady: (src: string, alt: string) => void }) {
  const handleReady = useCallback((dataUrl: string, file: File) => onImageReady(dataUrl, altFromFileName(file.name)), [onImageReady])
  const { upload, isProcessing, error } = useImageUpload(handleReady)

  return (
    <div>
      <ImageDropzone onFile={(file) => void upload(file)} isProcessing={isProcessing} />
      {error ? (
        <p role="alert" className="mt-2 text-xs text-danger">
          {error}
        </p>
      ) : null}
    </div>
  )
}
