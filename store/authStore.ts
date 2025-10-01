import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface User {
  id: string
  email: string
  name: string
  isGuest?: boolean
}

interface AuthStore {
  user: User | null
  isAuthenticated: boolean
  login: (user: User) => void
  logout: () => void
  setGuestUser: (guestInfo: { email: string; name: string }) => void
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      
      login: (user) => {
        set({
          user,
          isAuthenticated: true
        })
      },
      
      logout: () => {
        set({
          user: null,
          isAuthenticated: false
        })
      },
      
      setGuestUser: (guestInfo) => {
        set({
          user: {
            id: `guest_${Date.now()}`,
            ...guestInfo,
            isGuest: true
          },
          isAuthenticated: false
        })
      }
    }),
    {
      name: 'auth-storage',
    }
  )
)
