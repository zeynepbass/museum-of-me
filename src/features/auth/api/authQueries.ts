import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useEffect } from 'react'
import { authService, type LoginInput, type RegisterInput, type ResetPasswordInput } from '@/services/authService'
import { isServiceError } from '@/services/errors'
import { useSessionStore, useSessionUserId } from '@/store/sessionStore'

export const authKeys = {
  user: (userId: string | null) => ['auth', 'user', userId] as const,
  resetTarget: (token: string) => ['auth', 'reset', token] as const,
}

export function useCurrentUser() {
  const userId = useSessionUserId()
  const signOut = useSessionStore((state) => state.signOut)
  const query = useQuery({
    queryKey: authKeys.user(userId),
    queryFn: () => authService.getUser(userId ?? ''),
    enabled: Boolean(userId),
    staleTime: Infinity,
  })

  useEffect(() => {
    if (isServiceError(query.error) && query.error.code === 'NOT_FOUND') signOut()
  }, [query.error, signOut])

  return { userId, user: query.data ?? null, isLoading: Boolean(userId) && query.isPending }
}

export function useLogin() {
  const signIn = useSessionStore((state) => state.signIn)
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ remember: _remember, ...input }: LoginInput & { remember: boolean }) => authService.login(input),
    onSuccess: (user, variables) => {
      queryClient.setQueryData(authKeys.user(user.id), user)
      signIn(user.id, variables.remember)
    },
  })
}

export function useRegister() {
  const signIn = useSessionStore((state) => state.signIn)
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (input: RegisterInput) => authService.register(input),
    onSuccess: (user) => {
      queryClient.setQueryData(authKeys.user(user.id), user)
      signIn(user.id, true)
    },
  })
}

export function useLogout() {
  const signOut = useSessionStore((state) => state.signOut)
  const queryClient = useQueryClient()
  return () => {
    signOut()
    queryClient.removeQueries({ queryKey: ['auth'] })
    queryClient.removeQueries({ queryKey: ['museums', 'owned'] })
  }
}

export function useRequestPasswordReset() {
  return useMutation({ mutationFn: (email: string) => authService.requestPasswordReset(email) })
}

export function useResetTarget(token: string) {
  return useQuery({
    queryKey: authKeys.resetTarget(token),
    queryFn: () => authService.getResetTarget(token),
    enabled: Boolean(token),
    retry: false,
  })
}

export function useResetPassword() {
  return useMutation({ mutationFn: (input: ResetPasswordInput) => authService.resetPassword(input) })
}
