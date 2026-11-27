import { useQuery } from '@tanstack/react-query'
import { exhibitionService } from '@/services/exhibitionService'

export function usePopularExhibitions() {
  return useQuery({ queryKey: ['exhibitions', 'popular'], queryFn: () => exhibitionService.listPopular(4) })
}
