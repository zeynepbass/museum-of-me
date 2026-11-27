import type { User } from '@/types/domain'
import { slugify } from '@/utils/slugify'
import { createId, hashPassword, now, readDb, simulateLatency, writeDb, type Database } from './db'
import { ServiceError } from './errors'
import { findUser } from './selectors'

const RESET_TOKEN_TTL_MS = 30 * 60 * 1000

export type RegisterInput = {
  fullName: string
  email: string
  password: string
}

export type LoginInput = {
  email: string
  password: string
}

export type ResetPasswordInput = {
  token: string
  password: string
}

function normalizeEmail(email: string): string {
  return email.trim().toLocaleLowerCase('tr-TR')
}

function uniqueUsername(db: Database, fullName: string): string {
  const base = slugify(fullName).replace(/-/g, '') || 'ziyaretci'
  let candidate = base
  let suffix = 2
  while (db.users.some((entry) => entry.username === candidate)) {
    candidate = `${base}${suffix}`
    suffix += 1
  }
  return candidate
}

export const authService = {
  async register(input: RegisterInput): Promise<User> {
    await simulateLatency()
    const email = normalizeEmail(input.email)
    const passwordHash = await hashPassword(input.password)
    return writeDb((db) => {
      if (db.users.some((entry) => entry.email === email)) {
        throw new ServiceError('CONFLICT', 'Bu e-posta adresiyle zaten bir hesap var. Giriş yapmayı dene.')
      }
      const user: User = {
        id: createId('u'),
        username: uniqueUsername(db, input.fullName),
        email,
        fullName: input.fullName.trim(),
        avatar: null,
        bio: '',
        location: '',
        website: '',
        socials: [],
        createdAt: now(),
      }
      db.users.push(user)
      db.credentials.push({ userId: user.id, passwordHash })
      return user
    })
  },

  async login(input: LoginInput): Promise<User> {
    await simulateLatency()
    const email = normalizeEmail(input.email)
    const passwordHash = await hashPassword(input.password)
    return readDb((db) => {
      const user = db.users.find((entry) => entry.email === email)
      const credential = user && db.credentials.find((entry) => entry.userId === user.id)
      if (!user || credential?.passwordHash !== passwordHash) {
        throw new ServiceError('UNAUTHORIZED', 'E-posta adresi ya da şifre hatalı.')
      }
      return user
    })
  },

  async getUser(userId: string): Promise<User> {
    return readDb((db) => findUser(db, userId))
  },

  async requestPasswordReset(rawEmail: string): Promise<{ token: string | null }> {
    await simulateLatency()
    const email = normalizeEmail(rawEmail)
    return writeDb((db) => {
      const user = db.users.find((entry) => entry.email === email)
      if (!user) return { token: null }
      const token = crypto.randomUUID()
      db.resetTokens = db.resetTokens.filter((entry) => entry.userId !== user.id)
      db.resetTokens.push({
        token,
        userId: user.id,
        expiresAt: new Date(Date.now() + RESET_TOKEN_TTL_MS).toISOString(),
      })
      return { token }
    })
  },

  async getResetTarget(token: string): Promise<{ email: string }> {
    return readDb((db) => {
      const entry = db.resetTokens.find((item) => item.token === token)
      if (!entry || new Date(entry.expiresAt).getTime() < Date.now()) {
        throw new ServiceError('EXPIRED', 'Bağlantının süresi dolmuş. Yeni bir sıfırlama bağlantısı iste.')
      }
      return { email: findUser(db, entry.userId).email }
    })
  },

  async resetPassword(input: ResetPasswordInput): Promise<void> {
    await simulateLatency()
    const passwordHash = await hashPassword(input.password)
    await writeDb((db) => {
      const entry = db.resetTokens.find((item) => item.token === input.token)
      if (!entry || new Date(entry.expiresAt).getTime() < Date.now()) {
        throw new ServiceError('EXPIRED', 'Bağlantının süresi dolmuş. Yeni bir sıfırlama bağlantısı iste.')
      }
      const credential = db.credentials.find((item) => item.userId === entry.userId)
      if (credential) credential.passwordHash = passwordHash
      else db.credentials.push({ userId: entry.userId, passwordHash })
      db.resetTokens = db.resetTokens.filter((item) => item.token !== input.token)
    })
  },
}
