import { useCallback } from 'react'
import { useSearchParams } from 'react-router'
import type { MuseumSort } from '@/services/museumService'
import { MUSEUM_CATEGORIES, type MuseumCategory } from '@/types/domain'

export const SORT_OPTIONS: Array<{ value: MuseumSort; label: string }> = [
  { value: 'visited', label: 'En çok ziyaret edilen' },
  { value: 'newest', label: 'En yeni' },
  { value: 'liked', label: 'En çok beğenilen' },
  { value: 'rooms', label: 'En çok salonu olan' },
]

function parseCategory(value: string | null): MuseumCategory | null {
  return MUSEUM_CATEGORIES.find((category) => category === value) ?? null
}

function parseSort(value: string | null): MuseumSort {
  return SORT_OPTIONS.find((option) => option.value === value)?.value ?? 'visited'
}

export function useExploreParams() {
  const [params, setParams] = useSearchParams()
  const search = params.get('q') ?? ''
  const category = parseCategory(params.get('kategori'))
  const sort = parseSort(params.get('sirala'))

  const update = useCallback(
    (changes: { q?: string; kategori?: MuseumCategory | null; sirala?: MuseumSort }) => {
      setParams(
        (current) => {
          const next = new URLSearchParams(current)
          Object.entries(changes).forEach(([key, value]) => {
            if (value === null || value === '' || value === undefined || (key === 'sirala' && value === 'visited')) next.delete(key)
            else next.set(key, value)
          })
          return next
        },
        { replace: true, preventScrollReset: true },
      )
    },
    [setParams],
  )

  const clear = useCallback(() => setParams({}, { replace: true, preventScrollReset: true }), [setParams])

  return { search, category, sort, update, clear, isFiltering: Boolean(search.trim() || category) }
}
