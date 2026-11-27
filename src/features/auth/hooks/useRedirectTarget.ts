import { useSearchParams } from 'react-router'
import { paths } from '@/app/router/paths'

export function useRedirectTarget(): string {
  const [params] = useSearchParams()
  const target = params.get('redirect')
  return target && target.startsWith('/') && !target.startsWith('//') ? target : paths.myMuseum
}
