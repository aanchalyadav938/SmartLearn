import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { ROLES, ROUTES } from '../constants'

export function useLogoutConfirm() {
  const { logout, user } = useAuth()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)

  function confirmLogout() {
    const role = user?.role
    logout()
    setOpen(false)
    navigate(role === ROLES.ADMIN ? ROUTES.ADMIN_LOGIN : ROUTES.LOGIN)
  }

  return {
    open,
    requestLogout: () => setOpen(true),
    cancelLogout: () => setOpen(false),
    confirmLogout,
  }
}
