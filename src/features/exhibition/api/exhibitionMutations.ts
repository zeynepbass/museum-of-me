import { useMutation, useQueryClient } from '@tanstack/react-query'
import { museumKeys } from '@/features/museum/api/museumQueries'
import { exhibitionService, type ExhibitionInput } from '@/services/exhibitionService'
import type { ID, MuseumDetail } from '@/types/domain'

function useInvalidateMuseums() {
  const queryClient = useQueryClient()
  return () => queryClient.invalidateQueries({ queryKey: museumKeys.all })
}

export function useCreateExhibition(actorId: ID, museumId: ID) {
  const invalidate = useInvalidateMuseums()
  return useMutation({
    mutationFn: (input: ExhibitionInput) => exhibitionService.create(actorId, museumId, input),
    onSuccess: invalidate,
  })
}

export function useUpdateExhibition(actorId: ID) {
  const invalidate = useInvalidateMuseums()
  return useMutation({
    mutationFn: ({ id, input }: { id: ID; input: Partial<ExhibitionInput> }) =>
      exhibitionService.update(actorId, id, input),
    onSuccess: invalidate,
  })
}

export function useDeleteExhibition(actorId: ID) {
  const invalidate = useInvalidateMuseums()
  return useMutation({
    mutationFn: (exhibitionId: ID) => exhibitionService.remove(actorId, exhibitionId),
    onSuccess: invalidate,
  })
}

export function useReorderExhibitions(actorId: ID, museumId: ID) {
  const queryClient = useQueryClient()
  const key = museumKeys.owned(actorId)
  return useMutation({
    mutationFn: (orderedIds: ID[]) => exhibitionService.reorder(actorId, museumId, orderedIds),
    onMutate: async (orderedIds) => {
      await queryClient.cancelQueries({ queryKey: key })
      const previous = queryClient.getQueryData<MuseumDetail | null>(key)
      if (previous) {
        const byId = new Map(previous.exhibitions.map((entry) => [entry.id, entry]))
        const exhibitions = orderedIds.flatMap((id, position) => {
          const entry = byId.get(id)
          return entry ? [{ ...entry, position }] : []
        })
        queryClient.setQueryData<MuseumDetail>(key, { ...previous, exhibitions })
      }
      return { previous }
    },
    onError: (_error, _ids, context) => {
      if (context?.previous) queryClient.setQueryData(key, context.previous)
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: museumKeys.all }),
  })
}
