import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { ROLES, ROUTES } from '../constants'

export default function ProtectedRoute({ children, roles }) {
  const { user, isAuthenticated, getDashboardPath } = useAuth()
  const location = useLocation()

  if (!isAuthenticated) {
    const loginPath = roles?.includes(ROLES.ADMIN) ? ROUTES.ADMIN_LOGIN : ROUTES.LOGIN
    return <Navigate to={loginPath} replace state={{ from: location.pathname }} />
  }

  if (roles && !roles.includes(user.role)) {
    return <Navigate to={getDashboardPath(user.role)} replace />
  }

  return children
}
