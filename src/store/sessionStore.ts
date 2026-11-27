import { create } from 'zustand'
import { createJSONStorage, persist, type StateStorage } from 'zustand/middleware'
import type { ID } from '@/types/domain'

const STORAGE_KEY = 'museum-of-me:session'

type SessionState = {
  userId: ID | null
  remember: boolean
  signIn: (userId: ID, remember: boolean) => void
  signOut: () => void
}

const sessionStorageAdapter: StateStorage = {
  getItem: (name) => localStorage.getItem(name) ?? sessionStorage.getItem(name),
  setItem: (name, value) => {
    const remember = (JSON.parse(value) as { state?: { remember?: boolean } }).state?.remember ?? true
    const target = remember ? localStorage : sessionStorage
    const other = remember ? sessionStorage : localStorage
    other.removeItem(name)
    target.setItem(name, value)
  },
  removeItem: (name) => {
    localStorage.removeItem(name)
    sessionStorage.removeItem(name)
  },
}

export const useSessionStore = create<SessionState>()(
  persist(
    (set) => ({
      userId: null,
      remember: true,
      signIn: (userId, remember) => set({ userId, remember }),
      signOut: () => set({ userId: null, remember: true }),
    }),
    {
      name: STORAGE_KEY,
      storage: createJSONStorage(() => sessionStorageAdapter),
      partialize: (state) => ({ userId: state.userId, remember: state.remember }),
    },
  ),
)

export const useSessionUserId = () => useSessionStore((state) => state.userId)
