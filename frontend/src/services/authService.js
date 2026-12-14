import { DEMO_CREDENTIALS } from '../data/credentials'
import { ROLES, ROUTES, STORAGE_KEYS } from '../constants'
import { delay, readSession, removeSession, writeSession } from '../utils/storage'

/**
 * Simulated authentication service.
 * Passwords are never stored in SessionStorage or LocalStorage.
 */
export async function login({ username, password, role }) {
  await delay(700)

  const match = DEMO_CREDENTIALS.find(
    (account) =>
      account.username.toLowerCase() === String(username || '').trim().toLowerCase() &&
      account.password === password &&
      (!role || account.role === role)
  )

  if (!match) {
    const error = new Error('Invalid username or password')
    error.code = 'INVALID_CREDENTIALS'
    throw error
  }

  if (role && match.role !== role) {
    const error = new Error(`Please sign in using the ${match.role} portal`)
    error.code = 'ROLE_MISMATCH'
    throw error
  }

  const session = {
    userId: match.userId,
    username: match.username,
    displayName: match.displayName,
    email: match.email,
    role: match.role,
    loggedInAt: new Date().toISOString(),
  }

  writeSession(STORAGE_KEYS.AUTH_SESSION, session)
  return session
}

export async function adminLogin({ username, password }) {
  return login({ username, password, role: ROLES.ADMIN })
}

export function logout() {
  removeSession(STORAGE_KEYS.AUTH_SESSION)
}

export function getSession() {
  return readSession(STORAGE_KEYS.AUTH_SESSION, null)
}

export function getDashboardPath(role) {
  if (role === ROLES.STUDENT) return ROUTES.STUDENT.DASHBOARD
  if (role === ROLES.TEACHER) return ROUTES.TEACHER.DASHBOARD
  if (role === ROLES.ADMIN) return ROUTES.ADMIN.DASHBOARD
  return ROUTES.LOGIN
}

export async function registerDemo() {
  await delay(800)
  return {
    success: true,
    message:
      'Registration successful. You can now sign in with your credentials.',
  }
}
