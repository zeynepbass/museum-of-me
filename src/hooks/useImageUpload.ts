import { useCallback, useState } from 'react'
import { errorMessage } from '@/services/errors'
import { prepareImage } from '@/services/imageService'

export function useImageUpload(onReady: (dataUrl: string, file: File) => void) {
  const [isProcessing, setIsProcessing] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const upload = useCallback(
    async (file: File | undefined) => {
      if (!file) return
      setError(null)
      setIsProcessing(true)
      try {
        onReady(await prepareImage(file), file)
      } catch (cause) {
        setError(errorMessage(cause, 'Görsel yüklenemedi. Başka bir görsel dene.'))
      } finally {
        setIsProcessing(false)
      }
    },
    [onReady],
  )

  return { upload, isProcessing, error, clearError: () => setError(null) }
}
