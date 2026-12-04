import { useCallback } from 'react'
import { toast } from 'sonner'

export function useShare() {
  return useCallback(async (title: string, path: string) => {
    const url = new URL(import.meta.env.BASE_URL + path.replace(/^\//, ''), window.location.origin).toString()
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({ title, url })
        return
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') return
      }
    }
    try {
      await navigator.clipboard.writeText(url)
      toast.success('Bağlantı kopyalandı.', { description: url })
    } catch {
      toast.error('Bağlantı kopyalanamadı.', { description: url })
    }
  }, [])
}
