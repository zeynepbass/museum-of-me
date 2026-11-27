import { useMutation, useQueryClient } from '@tanstack/react-query'
import { museumService, type MuseumInput } from '@/services/museumService'
import type { ID } from '@/types/domain'
import { museumKeys } from './museumQueries'

function useInvalidateMuseums() {
  const queryClient = useQueryClient()
  return () => queryClient.invalidateQueries({ queryKey: museumKeys.all })
}

export function useCreateMuseum(actorId: ID) {
  const invalidate = useInvalidateMuseums()
  return useMutation({
    mutationFn: (input: MuseumInput) => museumService.create(actorId, input),
    onSuccess: invalidate,
  })
}

export function useUpdateMuseum(actorId: ID, museumId: ID) {
  const invalidate = useInvalidateMuseums()
  return useMutation({
    mutationFn: (input: Partial<MuseumInput>) => museumService.update(actorId, museumId, input),
    onSuccess: invalidate,
  })
}

export function useSetMuseumVisibility(actorId: ID, museumId: ID) {
  const invalidate = useInvalidateMuseums()
  return useMutation({
    mutationFn: (isPublic: boolean) => museumService.setVisibility(actorId, museumId, isPublic),
    onSuccess: invalidate,
  })
}

export function useDeleteMuseum(actorId: ID) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (museumId: ID) => museumService.remove(actorId, museumId),
    onSuccess: () => {
      queryClient.removeQueries({ queryKey: museumKeys.owned(actorId) })
      return queryClient.invalidateQueries({ queryKey: museumKeys.all })
    },
  })
}
