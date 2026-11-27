import { Navigate, Outlet, useLocation } from 'react-router'
import { PageLoader } from '@/components/templates/PageLoader'
import { useCurrentUser } from '@/features/auth/api/authQueries'
import { useRedirectTarget } from '@/features/auth/hooks/useRedirectTarget'
import { paths } from './paths'

export function RequireAuth() {
  const { userId, user, isLoading } = useCurrentUser()
  const location = useLocation()

  if (!userId) {
    const redirect = encodeURIComponent(`${location.pathname}${location.search}`)
    return <Navigate to={`${paths.login}?redirect=${redirect}`} replace />
  }
  if (isLoading || !user) return <PageLoader />
  return <Outlet />
}

export function GuestOnly() {
  const { userId } = useCurrentUser()
  const redirectTo = useRedirectTarget()
  return userId ? <Navigate to={redirectTo} replace /> : <Outlet />
}
