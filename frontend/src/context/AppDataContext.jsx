import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { loadAppData, resetAppData, saveAppData } from '../services/storageService'
import { generateId } from '../utils/storage'

const AppDataContext = createContext(null)

export function AppDataProvider({ children }) {
  const [data, setData] = useState(() => loadAppData())
  const [toasts, setToasts] = useState([])

  const persist = useCallback((updater) => {
    setData((current) => {
      const next = typeof updater === 'function' ? updater(current) : updater
      saveAppData(next)
      return next
    })
  }, [])

  const pushToast = useCallback((message, type = 'info') => {
    const id = generateId('TST')
    setToasts((current) => [...current, { id, message, type }])
    setTimeout(() => {
      setToasts((current) => current.filter((toast) => toast.id !== id))
    }, 3200)
  }, [])

  const dismissToast = useCallback((id) => {
    setToasts((current) => current.filter((toast) => toast.id !== id))
  }, [])

  const value = useMemo(
    () => ({
      data,
      toasts,
      pushToast,
      dismissToast,
      setData: persist,
      resetDemoData() {
        const seed = resetAppData()
        setData(seed)
        pushToast('Application data has been reset', 'success')
      },
      markNotificationRead(id) {
        persist((current) => ({
          ...current,
          notifications: current.notifications.map((item) =>
            item.id === id ? { ...item, read: true } : item
          ),
        }))
      },
      markAllNotificationsRead(userId) {
        persist((current) => ({
          ...current,
          notifications: current.notifications.map((item) =>
            item.userId === userId ? { ...item, read: true } : item
          ),
        }))
      },
    }),
    [data, toasts, persist, pushToast, dismissToast]
  )

  return <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>
}

export function useAppData() {
  const context = useContext(AppDataContext)
  if (!context) throw new Error('useAppData must be used within AppDataProvider')
  return context
}
