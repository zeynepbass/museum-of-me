import { createStore, del, get, set, type UseStore } from 'idb-keyval'
import { buildSeed, seedUsers, SEED_PASSWORD, type SeedData } from '@/data/seed'
import type { ID } from '@/types/domain'

export type Credential = {
  userId: ID
  passwordHash: string
}

export type ResetToken = {
  token: string
  userId: ID
  expiresAt: string
}

export type Database = SeedData & {
  version: number
  credentials: Credential[]
  resetTokens: ResetToken[]
}

const DB_VERSION = 1
const DB_KEY = 'database'

let store: UseStore | null = null
let cache: Promise<Database> | null = null
let writeQueue: Promise<unknown> = Promise.resolve()

function getStore(): UseStore {
  store ??= createStore('museum-of-me', 'state')
  return store
}

export async function hashPassword(password: string): Promise<string> {
  const data = new TextEncoder().encode(`museum-of-me:${password}`)
  const digest = await crypto.subtle.digest('SHA-256', data)
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('')
}

async function createDatabase(): Promise<Database> {
  const seedHash = await hashPassword(SEED_PASSWORD)
  return {
    version: DB_VERSION,
    ...buildSeed(),
    credentials: seedUsers.map((entry) => ({ userId: entry.id, passwordHash: seedHash })),
    resetTokens: [],
  }
}

async function load(): Promise<Database> {
  const stored = await get<Database>(DB_KEY, getStore())
  if (stored && stored.version === DB_VERSION) return stored
  const fresh = await createDatabase()
  await set(DB_KEY, fresh, getStore())
  return fresh
}

function database(): Promise<Database> {
  cache ??= load()
  return cache
}

export async function readDb<T>(reader: (db: Database) => T): Promise<T> {
  await writeQueue
  const db = await database()
  return structuredClone(reader(db))
}

export function writeDb<T>(writer: (db: Database) => T | Promise<T>): Promise<T> {
  const run = async () => {
    const db = await database()
    const draft = structuredClone(db)
    const result = await writer(draft)
    await set(DB_KEY, draft, getStore())
    cache = Promise.resolve(draft)
    return structuredClone(result)
  }
  const next = writeQueue.then(run, run)
  writeQueue = next.catch(() => undefined)
  return next
}

export async function resetDatabase(): Promise<void> {
  await writeQueue
  await del(DB_KEY, getStore())
  cache = null
}

export function createId(prefix: string): ID {
  return `${prefix}-${crypto.randomUUID()}`
}

export function now(): string {
  return new Date().toISOString()
}

export function simulateLatency(): Promise<void> {
  if (import.meta.env.MODE === 'test') return Promise.resolve()
  const delay = 180 + Math.round(Math.random() * 220)
  return new Promise((resolve) => setTimeout(resolve, delay))
}
