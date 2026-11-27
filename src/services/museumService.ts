import {
  MUSEUM_CATEGORIES,
  type ID,
  type Museum,
  type MuseumCategory,
  type MuseumDetail,
  type MuseumSummary,
} from '@/types/domain'
import { slugify } from '@/utils/slugify'
import { createId, now, readDb, simulateLatency, writeDb, type Database } from './db'
import { ServiceError } from './errors'
import { assertOwner, canView, exhibitionsOf, findMuseum, toDetail, toSummary } from './selectors'

export type MuseumSort = 'visited' | 'newest' | 'liked' | 'rooms'

export type MuseumQuery = {
  search?: string
  category?: MuseumCategory | null
  sort?: MuseumSort
}

export type MuseumInput = {
  title: string
  description: string
  welcome: string
  category: MuseumCategory
  coverImage: string
}

function normalize(value: string): string {
  return value.toLocaleLowerCase('tr-TR').trim()
}

function matchesSearch(db: Database, summary: MuseumSummary, terms: string[]): boolean {
  const roomTitles = exhibitionsOf(db, summary.id).map((entry) => entry.title)
  const haystack = normalize(
    [summary.title, summary.description, summary.owner.fullName, summary.owner.username, ...roomTitles].join(' '),
  )
  return terms.every((term) => haystack.includes(term))
}

const SORTERS: Record<MuseumSort, (a: MuseumSummary, b: MuseumSummary) => number> = {
  visited: (a, b) => b.visitorCount - a.visitorCount,
  newest: (a, b) => (b.publishedAt ?? '').localeCompare(a.publishedAt ?? ''),
  liked: (a, b) => b.likedBy.length - a.likedBy.length,
  rooms: (a, b) => b.exhibitionCount - a.exhibitionCount,
}

function uniqueSlug(db: Database, title: string, ignoreId?: ID): string {
  const base = slugify(title) || 'muze'
  let candidate = base
  let suffix = 2
  while (db.museums.some((entry) => entry.slug === candidate && entry.id !== ignoreId)) {
    candidate = `${base}-${suffix}`
    suffix += 1
  }
  return candidate
}

function publicSummaries(db: Database): MuseumSummary[] {
  return db.museums.filter((entry) => entry.isPublic).map((entry) => toSummary(db, entry))
}

export const museumService = {
  async list(query: MuseumQuery = {}): Promise<MuseumSummary[]> {
    await simulateLatency()
    const terms = normalize(query.search ?? '').split(/\s+/).filter(Boolean)
    return readDb((db) =>
      publicSummaries(db)
        .filter((entry) => !query.category || entry.category === query.category)
        .filter((entry) => terms.length === 0 || matchesSearch(db, entry, terms))
        .sort(SORTERS[query.sort ?? 'visited']),
    )
  },

  async listFeatured(): Promise<MuseumSummary[]> {
    await simulateLatency()
    return readDb((db) => publicSummaries(db).filter((entry) => entry.isFeatured).sort(SORTERS.visited))
  },

  async listRecent(limit = 4): Promise<MuseumSummary[]> {
    await simulateLatency()
    return readDb((db) => publicSummaries(db).sort(SORTERS.newest).slice(0, limit))
  },

  async categoryCounts(): Promise<Record<MuseumCategory, number>> {
    return readDb((db) => {
      const counts = Object.fromEntries(MUSEUM_CATEGORIES.map((category) => [category, 0])) as Record<
        MuseumCategory,
        number
      >
      db.museums.filter((entry) => entry.isPublic).forEach((entry) => (counts[entry.category] += 1))
      return counts
    })
  },

  async getBySlug(slug: string, viewerId: ID | null): Promise<MuseumDetail> {
    await simulateLatency()
    return readDb((db) => {
      const museum = db.museums.find((entry) => entry.slug === slug)
      if (!museum || !canView(museum, viewerId)) {
        throw new ServiceError('NOT_FOUND', 'Aradığın müze yayından kaldırılmış ya da hiç var olmamış olabilir.')
      }
      return toDetail(db, museum)
    })
  },

  async getByOwner(userId: ID): Promise<MuseumDetail | null> {
    await simulateLatency()
    return readDb((db) => {
      const museum = db.museums.find((entry) => entry.userId === userId)
      return museum ? toDetail(db, museum) : null
    })
  },

  async create(actorId: ID, input: MuseumInput): Promise<Museum> {
    await simulateLatency()
    return writeDb((db) => {
      if (db.museums.some((entry) => entry.userId === actorId)) {
        throw new ServiceError('CONFLICT', 'Her hesabın bir müzesi olabilir. Mevcut müzeni düzenleyebilirsin.')
      }
      const timestamp = now()
      const museum: Museum = {
        id: createId('m'),
        userId: actorId,
        slug: uniqueSlug(db, input.title),
        title: input.title.trim(),
        description: input.description.trim(),
        welcome: input.welcome.trim(),
        coverImage: input.coverImage,
        category: input.category,
        isPublic: false,
        isFeatured: false,
        visitorCount: 0,
        likedBy: [],
        milestones: [],
        achievements: [],
        goals: [],
        learning: [],
        publishedAt: null,
        createdAt: timestamp,
        updatedAt: timestamp,
      }
      db.museums.push(museum)
      return museum
    })
  },

  async update(actorId: ID, museumId: ID, input: Partial<MuseumInput>): Promise<Museum> {
    await simulateLatency()
    return writeDb((db) => {
      const museum = findMuseum(db, museumId)
      assertOwner(museum, actorId)
      if (input.title !== undefined && input.title.trim() !== museum.title) {
        museum.title = input.title.trim()
      }
      if (input.description !== undefined) museum.description = input.description.trim()
      if (input.welcome !== undefined) museum.welcome = input.welcome.trim()
      if (input.category !== undefined) museum.category = input.category
      if (input.coverImage !== undefined) museum.coverImage = input.coverImage
      museum.updatedAt = now()
      return museum
    })
  },

  async setVisibility(actorId: ID, museumId: ID, isPublic: boolean): Promise<Museum> {
    await simulateLatency()
    return writeDb((db) => {
      const museum = findMuseum(db, museumId)
      assertOwner(museum, actorId)
      museum.isPublic = isPublic
      museum.publishedAt = isPublic ? (museum.publishedAt ?? now()) : museum.publishedAt
      museum.updatedAt = now()
      return museum
    })
  },

  async remove(actorId: ID, museumId: ID): Promise<void> {
    await simulateLatency()
    await writeDb((db) => {
      const museum = findMuseum(db, museumId)
      assertOwner(museum, actorId)
      const exhibitionIds = new Set(exhibitionsOf(db, museumId).map((entry) => entry.id))
      db.memories = db.memories.filter((entry) => !exhibitionIds.has(entry.exhibitionId))
      db.exhibitions = db.exhibitions.filter((entry) => entry.museumId !== museumId)
      db.guestbook = db.guestbook.filter((entry) => entry.museumId !== museumId)
      db.museums = db.museums.filter((entry) => entry.id !== museumId)
    })
  },

  async toggleLike(actorId: ID, museumId: ID): Promise<{ liked: boolean; count: number }> {
    return writeDb((db) => {
      const museum = findMuseum(db, museumId)
      const liked = museum.likedBy.includes(actorId)
      museum.likedBy = liked ? museum.likedBy.filter((id) => id !== actorId) : [...museum.likedBy, actorId]
      return { liked: !liked, count: museum.likedBy.length }
    })
  },

  async recordVisit(museumId: ID): Promise<void> {
    await writeDb((db) => {
      const museum = findMuseum(db, museumId)
      museum.visitorCount += 1
    })
  },
}
