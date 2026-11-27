import type { ID, Memory } from '@/types/domain'
import { byPosition, withPositions } from '@/utils/reorder'
import { createId, now, simulateLatency, writeDb, type Database } from './db'
import { ServiceError } from './errors'
import { assertOwner, findExhibition, findMuseum } from './selectors'

export type MemoryInput = {
  exhibitionId: ID
  title: string
  description: string
  image: string
  imageAlt: string
  date: string
  location: string
  isFeatured: boolean
}

function memoriesOf(db: Database, exhibitionId: ID): Memory[] {
  return db.memories.filter((entry) => entry.exhibitionId === exhibitionId).sort(byPosition)
}

function assertExhibitionOwner(db: Database, exhibitionId: ID, actorId: ID) {
  const exhibition = findExhibition(db, exhibitionId)
  const museum = findMuseum(db, exhibition.museumId)
  assertOwner(museum, actorId)
  return museum
}

function reindex(db: Database, exhibitionId: ID) {
  const ordered = withPositions(memoriesOf(db, exhibitionId))
  db.memories = db.memories.map((entry) => ordered.find((item) => item.id === entry.id) ?? entry)
}

function findMemory(db: Database, memoryId: ID): Memory {
  const memory = db.memories.find((entry) => entry.id === memoryId)
  if (!memory) throw new ServiceError('NOT_FOUND', 'Anı bulunamadı.')
  return memory
}

export const memoryService = {
  async create(actorId: ID, input: MemoryInput): Promise<Memory> {
    await simulateLatency()
    return writeDb((db) => {
      assertExhibitionOwner(db, input.exhibitionId, actorId)
      const memory: Memory = {
        id: createId('mem'),
        ...input,
        title: input.title.trim(),
        description: input.description.trim(),
        location: input.location.trim(),
        imageAlt: input.imageAlt.trim() || input.title.trim(),
        position: memoriesOf(db, input.exhibitionId).length,
        createdAt: now(),
      }
      db.memories.push(memory)
      return memory
    })
  },

  async update(actorId: ID, memoryId: ID, input: Partial<MemoryInput>): Promise<Memory> {
    await simulateLatency()
    return writeDb((db) => {
      const memory = findMemory(db, memoryId)
      const museum = assertExhibitionOwner(db, memory.exhibitionId, actorId)
      const previousExhibitionId = memory.exhibitionId

      if (input.exhibitionId !== undefined && input.exhibitionId !== memory.exhibitionId) {
        const target = assertExhibitionOwner(db, input.exhibitionId, actorId)
        if (target.id !== museum.id) {
          throw new ServiceError('FORBIDDEN', 'Anı yalnızca aynı müzenin salonlarına taşınabilir.')
        }
        memory.exhibitionId = input.exhibitionId
        memory.position = memoriesOf(db, input.exhibitionId).length
      }
      if (input.title !== undefined) memory.title = input.title.trim()
      if (input.description !== undefined) memory.description = input.description.trim()
      if (input.image !== undefined) memory.image = input.image
      if (input.imageAlt !== undefined) memory.imageAlt = input.imageAlt.trim() || memory.title
      if (input.date !== undefined) memory.date = input.date
      if (input.location !== undefined) memory.location = input.location.trim()
      if (input.isFeatured !== undefined) memory.isFeatured = input.isFeatured

      if (previousExhibitionId !== memory.exhibitionId) reindex(db, previousExhibitionId)
      return memory
    })
  },

  async remove(actorId: ID, memoryId: ID): Promise<void> {
    await simulateLatency()
    await writeDb((db) => {
      const memory = findMemory(db, memoryId)
      assertExhibitionOwner(db, memory.exhibitionId, actorId)
      db.memories = db.memories.filter((entry) => entry.id !== memoryId)
      reindex(db, memory.exhibitionId)
    })
  },

  async reorder(actorId: ID, exhibitionId: ID, orderedIds: ID[]): Promise<void> {
    await writeDb((db) => {
      assertExhibitionOwner(db, exhibitionId, actorId)
      const current = memoriesOf(db, exhibitionId)
      if (orderedIds.length !== current.length || current.some((entry) => !orderedIds.includes(entry.id))) {
        throw new ServiceError('VALIDATION', 'Anı sıralaması güncel değil. Sayfayı yenileyip tekrar dene.')
      }
      db.memories.forEach((entry) => {
        if (entry.exhibitionId === exhibitionId) entry.position = orderedIds.indexOf(entry.id)
      })
    })
  },
}
