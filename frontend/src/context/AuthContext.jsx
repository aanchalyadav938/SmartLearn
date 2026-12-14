import { createContext, useContext, useMemo, useState } from 'react'
import * as authService from '../services/authService'
import { STORAGE_KEYS } from '../constants'
import { writeLocal, removeLocal, readLocal } from '../utils/storage'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => authService.getSession())
  const [loading, setLoading] = useState(false)

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      loading,
      async login(credentials) {
        setLoading(true)
        try {
          const session = await authService.login(credentials)
          setUser(session)
          if (credentials.remember) {
            writeLocal(STORAGE_KEYS.REMEMBER_USERNAME, credentials.username)
          } else {
            removeLocal(STORAGE_KEYS.REMEMBER_USERNAME)
          }
          return session
        } finally {
          setLoading(false)
        }
      },
      async adminLogin(credentials) {
        setLoading(true)
        try {
          const session = await authService.adminLogin(credentials)
          setUser(session)
          return session
        } finally {
          setLoading(false)
        }
      },
      logout() {
        authService.logout()
        setUser(null)
      },
      rememberedUsername: readLocal(STORAGE_KEYS.REMEMBER_USERNAME, ''),
      getDashboardPath: authService.getDashboardPath,
    }),
    [user, loading]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within AuthProvider')
  return context
}
