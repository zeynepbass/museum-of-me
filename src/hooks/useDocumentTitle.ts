import { useEffect } from 'react'

const SUFFIX = 'Museum of Me'

export function useDocumentTitle(title: string | null | undefined) {
  useEffect(() => {
    if (title === undefined) return
    document.title = title ? `${title} — ${SUFFIX}` : `${SUFFIX} — Your life deserves its own museum`
  }, [title])
}
