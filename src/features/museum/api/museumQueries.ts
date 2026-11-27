import { useQuery } from '@tanstack/react-query'
import { museumService, type MuseumQuery } from '@/services/museumService'
import type { ID } from '@/types/domain'

export const museumKeys = {
  all: ['museums'] as const,
  list: (query: MuseumQuery) => ['museums', 'list', query] as const,
  featured: () => ['museums', 'featured'] as const,
  recent: () => ['museums', 'recent'] as const,
  categories: () => ['museums', 'categories'] as const,
  detail: (slug: string, viewerId: ID | null) => ['museums', 'detail', slug, viewerId] as const,
  owned: (userId: ID) => ['museums', 'owned', userId] as const,
}

export function useMuseumList(query: MuseumQuery) {
  return useQuery({
    queryKey: museumKeys.list(query),
    queryFn: () => museumService.list(query),
    placeholderData: (previous) => previous,
  })
}

export function useFeaturedMuseums() {
  return useQuery({ queryKey: museumKeys.featured(), queryFn: () => museumService.listFeatured() })
}

export function useRecentMuseums() {
  return useQuery({ queryKey: museumKeys.recent(), queryFn: () => museumService.listRecent() })
}

export function useCategoryCounts() {
  return useQuery({ queryKey: museumKeys.categories(), queryFn: () => museumService.categoryCounts() })
}

export function useMuseum(slug: string, viewerId: ID | null) {
  return useQuery({
    queryKey: museumKeys.detail(slug, viewerId),
    queryFn: () => museumService.getBySlug(slug, viewerId),
    enabled: Boolean(slug),
    retry: false,
  })
}

export function useOwnedMuseum(userId: ID | null) {
  return useQuery({
    queryKey: museumKeys.owned(userId ?? ''),
    queryFn: () => museumService.getByOwner(userId ?? ''),
    enabled: Boolean(userId),
  })
}
