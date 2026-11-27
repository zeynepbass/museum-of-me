import type { GuestbookEntry, ID } from '@/types/domain'
import { createId, now, readDb, simulateLatency, writeDb } from './db'
import { ServiceError } from './errors'
import { canView, findMuseum, findUser, toPublicUser } from './selectors'

export const guestbookService = {
  async list(museumId: ID): Promise<GuestbookEntry[]> {
    await simulateLatency()
    return readDb((db) =>
      db.guestbook
        .filter((entry) => entry.museumId === museumId)
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
        .map((entry) => ({ ...entry, author: toPublicUser(findUser(db, entry.userId)) })),
    )
  },

  async add(actorId: ID, museumId: ID, message: string): Promise<GuestbookEntry> {
    await simulateLatency()
    return writeDb((db) => {
      const museum = findMuseum(db, museumId)
      if (!canView(museum, actorId)) throw new ServiceError('NOT_FOUND', 'Müze bulunamadı.')
      const note = { id: createId('gb'), museumId, userId: actorId, message: message.trim(), createdAt: now() }
      db.guestbook.push(note)
      return { ...note, author: toPublicUser(findUser(db, actorId)) }
    })
  },
}
