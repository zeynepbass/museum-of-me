import type { Exhibition, ID, MuseumSummary, WallColor } from '@/types/domain'
import { withPositions } from '@/utils/reorder'
import { createId, now, readDb, simulateLatency, writeDb } from './db'
import { ServiceError } from './errors'
import { assertOwner, exhibitionsOf, findExhibition, findMuseum, toSummary } from './selectors'

export type ExhibitionInput = {
  title: string
  description: string
  wallColor: WallColor
  coverImage: string | null
}

export type PopularExhibition = Exhibition & {
  museum: MuseumSummary
}

export const exhibitionService = {
  async create(actorId: ID, museumId: ID, input: ExhibitionInput): Promise<Exhibition> {
    await simulateLatency()
    return writeDb((db) => {
      assertOwner(findMuseum(db, museumId), actorId)
      const exhibition: Exhibition = {
        id: createId('e'),
        museumId,
        title: input.title.trim(),
        description: input.description.trim(),
        wallColor: input.wallColor,
        coverImage: input.coverImage,
        position: exhibitionsOf(db, museumId).length,
        visitorCount: 0,
        createdAt: now(),
      }
      db.exhibitions.push(exhibition)
      return exhibition
    })
  },

  async update(actorId: ID, exhibitionId: ID, input: Partial<ExhibitionInput>): Promise<Exhibition> {
    await simulateLatency()
    return writeDb((db) => {
      const exhibition = findExhibition(db, exhibitionId)
      assertOwner(findMuseum(db, exhibition.museumId), actorId)
      if (input.title !== undefined) exhibition.title = input.title.trim()
      if (input.description !== undefined) exhibition.description = input.description.trim()
      if (input.wallColor !== undefined) exhibition.wallColor = input.wallColor
      if (input.coverImage !== undefined) exhibition.coverImage = input.coverImage
      return exhibition
    })
  },

  async remove(actorId: ID, exhibitionId: ID): Promise<void> {
    await simulateLatency()
    await writeDb((db) => {
      const exhibition = findExhibition(db, exhibitionId)
      assertOwner(findMuseum(db, exhibition.museumId), actorId)
      db.memories = db.memories.filter((entry) => entry.exhibitionId !== exhibitionId)
      db.exhibitions = db.exhibitions.filter((entry) => entry.id !== exhibitionId)
      const remaining = withPositions(exhibitionsOf(db, exhibition.museumId))
      db.exhibitions = db.exhibitions.map((entry) => remaining.find((item) => item.id === entry.id) ?? entry)
    })
  },

  async reorder(actorId: ID, museumId: ID, orderedIds: ID[]): Promise<void> {
    await writeDb((db) => {
      assertOwner(findMuseum(db, museumId), actorId)
      const current = exhibitionsOf(db, museumId)
      if (orderedIds.length !== current.length || current.some((entry) => !orderedIds.includes(entry.id))) {
        throw new ServiceError('VALIDATION', 'Salon sıralaması güncel değil. Sayfayı yenileyip tekrar dene.')
      }
      db.exhibitions.forEach((entry) => {
        if (entry.museumId === museumId) entry.position = orderedIds.indexOf(entry.id)
      })
    })
  },

  async listPopular(limit = 4): Promise<PopularExhibition[]> {
    await simulateLatency()
    return readDb((db) =>
      db.exhibitions
        .map((exhibition) => ({ exhibition, museum: findMuseum(db, exhibition.museumId) }))
        .filter(({ museum }) => museum.isPublic)
        .sort((a, b) => b.exhibition.visitorCount - a.exhibition.visitorCount)
        .slice(0, limit)
        .map(({ exhibition, museum }) => ({ ...exhibition, museum: toSummary(db, museum) })),
    )
  },
}
