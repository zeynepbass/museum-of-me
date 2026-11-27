import type { ID, MuseumSummary, PublicUser, SocialLink, User } from '@/types/domain'
import { readDb, simulateLatency, writeDb } from './db'
import { ServiceError } from './errors'
import { canView, findUser, toPublicUser, toSummary } from './selectors'

export type ProfileInput = {
  fullName: string
  username: string
  bio: string
  location: string
  website: string
  avatar: string | null
  socials: SocialLink[]
}

export type PublicProfile = {
  user: PublicUser
  museum: MuseumSummary | null
}

export const userService = {
  async getProfile(username: string, viewerId: ID | null): Promise<PublicProfile> {
    await simulateLatency()
    return readDb((db) => {
      const user = db.users.find((entry) => entry.username === username)
      if (!user) throw new ServiceError('NOT_FOUND', 'Bu kullanıcı bulunamadı.')
      const museum = db.museums.find((entry) => entry.userId === user.id)
      return {
        user: toPublicUser(user),
        museum: museum && canView(museum, viewerId) ? toSummary(db, museum) : null,
      }
    })
  },

  async updateProfile(actorId: ID, input: ProfileInput): Promise<User> {
    await simulateLatency()
    return writeDb((db) => {
      const user = findUser(db, actorId)
      const username = input.username.trim().toLocaleLowerCase('tr-TR')
      if (db.users.some((entry) => entry.username === username && entry.id !== actorId)) {
        throw new ServiceError('CONFLICT', 'Bu kullanıcı adı alınmış. Başka bir ad dene.')
      }
      user.fullName = input.fullName.trim()
      user.username = username
      user.bio = input.bio.trim()
      user.location = input.location.trim()
      user.website = input.website.trim()
      user.avatar = input.avatar
      user.socials = input.socials
      return user
    })
  },
}
