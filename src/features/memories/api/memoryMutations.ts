import { useMutation, useQueryClient } from '@tanstack/react-query'
import { museumKeys } from '@/features/museum/api/museumQueries'
import { memoryService, type MemoryInput } from '@/services/memoryService'
import type { ID, MuseumDetail } from '@/types/domain'

function useInvalidateMuseums() {
  const queryClient = useQueryClient()
  return () => queryClient.invalidateQueries({ queryKey: museumKeys.all })
}

export function useCreateMemory(actorId: ID) {
  const invalidate = useInvalidateMuseums()
  return useMutation({ mutationFn: (input: MemoryInput) => memoryService.create(actorId, input), onSuccess: invalidate })
}

export function useUpdateMemory(actorId: ID) {
  const invalidate = useInvalidateMuseums()
  return useMutation({
    mutationFn: ({ id, input }: { id: ID; input: Partial<MemoryInput> }) => memoryService.update(actorId, id, input),
    onSuccess: invalidate,
  })
}

export function useDeleteMemory(actorId: ID) {
  const invalidate = useInvalidateMuseums()
  return useMutation({ mutationFn: (memoryId: ID) => memoryService.remove(actorId, memoryId), onSuccess: invalidate })
}

export function useReorderMemories(actorId: ID) {
  const queryClient = useQueryClient()
  const key = museumKeys.owned(actorId)
  return useMutation({
    mutationFn: ({ exhibitionId, orderedIds }: { exhibitionId: ID; orderedIds: ID[] }) =>
      memoryService.reorder(actorId, exhibitionId, orderedIds),
    onMutate: async ({ exhibitionId, orderedIds }) => {
      await queryClient.cancelQueries({ queryKey: key })
      const previous = queryClient.getQueryData<MuseumDetail | null>(key)
      if (previous) {
        queryClient.setQueryData<MuseumDetail>(key, {
          ...previous,
          exhibitions: previous.exhibitions.map((room) => {
            if (room.id !== exhibitionId) return room
            const byId = new Map(room.memories.map((memory) => [memory.id, memory]))
            return {
              ...room,
              memories: orderedIds.flatMap((id, position) => {
                const memory = byId.get(id)
                return memory ? [{ ...memory, position }] : []
              }),
            }
          }),
        })
      }
      return { previous }
    },
    onError: (_error, _variables, context) => {
      if (context?.previous) queryClient.setQueryData(key, context.previous)
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: museumKeys.all }),
  })
}
