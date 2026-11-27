import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useEffect } from 'react'
import { guestbookService } from '@/services/guestbookService'
import { museumService } from '@/services/museumService'
import type { ID, MuseumDetail } from '@/types/domain'
import { museumKeys } from './museumQueries'

export const guestbookKeys = {
  list: (museumId: ID) => ['guestbook', museumId] as const,
}

export function useGuestbook(museumId: ID) {
  return useQuery({ queryKey: guestbookKeys.list(museumId), queryFn: () => guestbookService.list(museumId) })
}

export function useAddGuestbookNote(actorId: ID | null, museumId: ID) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (message: string) => guestbookService.add(actorId ?? '', museumId, message),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: guestbookKeys.list(museumId) }),
  })
}

export function useToggleLike(actorId: ID | null, slug: string) {
  const queryClient = useQueryClient()
  const key = museumKeys.detail(slug, actorId)
  return useMutation({
    mutationFn: (museumId: ID) => museumService.toggleLike(actorId ?? '', museumId),
    onMutate: async () => {
      await queryClient.cancelQueries({ queryKey: key })
      const previous = queryClient.getQueryData<MuseumDetail>(key)
      if (previous && actorId) {
        const liked = previous.likedBy.includes(actorId)
        queryClient.setQueryData<MuseumDetail>(key, {
          ...previous,
          likedBy: liked ? previous.likedBy.filter((id) => id !== actorId) : [...previous.likedBy, actorId],
        })
      }
      return { previous }
    },
    onError: (_error, _id, context) => {
      if (context?.previous) queryClient.setQueryData(key, context.previous)
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: museumKeys.all }),
  })
}

const VISIT_KEY = 'museum-of-me:visited'

export function useRecordVisit(museum: MuseumDetail | undefined, viewerId: ID | null) {
  useEffect(() => {
    if (!museum || museum.userId === viewerId || !museum.isPublic) return
    const visited = new Set<string>(JSON.parse(sessionStorage.getItem(VISIT_KEY) ?? '[]') as string[])
    if (visited.has(museum.id)) return
    visited.add(museum.id)
    sessionStorage.setItem(VISIT_KEY, JSON.stringify([...visited]))
    void museumService.recordVisit(museum.id)
  }, [museum, viewerId])
}
