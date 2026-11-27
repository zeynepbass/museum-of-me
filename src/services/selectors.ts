import type {
  Exhibition,
  ExhibitionWithMemories,
  ID,
  Museum,
  MuseumDetail,
  MuseumSummary,
  PublicUser,
  User,
} from '@/types/domain'
import { byPosition } from '@/utils/reorder'
import type { Database } from './db'
import { ServiceError } from './errors'

export function toPublicUser(user: User): PublicUser {
  const { email: _email, ...rest } = user
  return rest
}

export function findUser(db: Database, userId: ID): User {
  const user = db.users.find((entry) => entry.id === userId)
  if (!user) throw new ServiceError('NOT_FOUND', 'Kullanıcı bulunamadı.')
  return user
}

export function findMuseum(db: Database, museumId: ID): Museum {
  const museum = db.museums.find((entry) => entry.id === museumId)
  if (!museum) throw new ServiceError('NOT_FOUND', 'Müze bulunamadı.')
  return museum
}

export function findExhibition(db: Database, exhibitionId: ID): Exhibition {
  const exhibition = db.exhibitions.find((entry) => entry.id === exhibitionId)
  if (!exhibition) throw new ServiceError('NOT_FOUND', 'Salon bulunamadı.')
  return exhibition
}

export function assertOwner(museum: Museum, actorId: ID | null): void {
  if (!actorId) throw new ServiceError('UNAUTHORIZED', 'Bu işlem için giriş yapmalısın.')
  if (museum.userId !== actorId) throw new ServiceError('FORBIDDEN', 'Bu müzeyi yalnızca sahibi düzenleyebilir.')
}

export function exhibitionsOf(db: Database, museumId: ID): Exhibition[] {
  return db.exhibitions.filter((entry) => entry.museumId === museumId).sort(byPosition)
}

export function withMemories(db: Database, exhibition: Exhibition): ExhibitionWithMemories {
  return {
    ...exhibition,
    memories: db.memories.filter((entry) => entry.exhibitionId === exhibition.id).sort(byPosition),
  }
}

export function toSummary(db: Database, museum: Museum): MuseumSummary {
  const exhibitions = exhibitionsOf(db, museum.id)
  const exhibitionIds = new Set(exhibitions.map((entry) => entry.id))
  return {
    ...museum,
    owner: toPublicUser(findUser(db, museum.userId)),
    exhibitionCount: exhibitions.length,
    memoryCount: db.memories.filter((entry) => exhibitionIds.has(entry.exhibitionId)).length,
  }
}

export function toDetail(db: Database, museum: Museum): MuseumDetail {
  return {
    ...toSummary(db, museum),
    exhibitions: exhibitionsOf(db, museum.id).map((exhibition) => withMemories(db, exhibition)),
  }
}

export function canView(museum: Museum, viewerId: ID | null): boolean {
  return museum.isPublic || museum.userId === viewerId
}
