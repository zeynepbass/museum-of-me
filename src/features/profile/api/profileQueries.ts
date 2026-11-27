import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { authKeys } from '@/features/auth/api/authQueries'
import { museumKeys } from '@/features/museum/api/museumQueries'
import { userService, type ProfileInput } from '@/services/userService'
import type { ID } from '@/types/domain'

export function usePublicProfile(username: string, viewerId: ID | null) {
  return useQuery({
    queryKey: ['profile', username, viewerId],
    queryFn: () => userService.getProfile(username, viewerId),
    retry: false,
  })
}

export function useUpdateProfile(actorId: ID) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (input: ProfileInput) => userService.updateProfile(actorId, input),
    onSuccess: (user) => {
      queryClient.setQueryData(authKeys.user(actorId), user)
      void queryClient.invalidateQueries({ queryKey: museumKeys.all })
      void queryClient.invalidateQueries({ queryKey: ['profile'] })
      void queryClient.invalidateQueries({ queryKey: ['guestbook'] })
    },
  })
}
