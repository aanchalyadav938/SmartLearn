export function readLocal(key, fallback = null) {
  try {
    const raw = localStorage.getItem(key)
    if (raw == null) return fallback
    return JSON.parse(raw)
  } catch {
    return fallback
  }
}

export function writeLocal(key, value) {
  localStorage.setItem(key, JSON.stringify(value))
}

export function removeLocal(key) {
  localStorage.removeItem(key)
}

export function readSession(key, fallback = null) {
  try {
    const raw = sessionStorage.getItem(key)
    if (raw == null) return fallback
    return JSON.parse(raw)
  } catch {
    return fallback
  }
}

export function writeSession(key, value) {
  sessionStorage.setItem(key, JSON.stringify(value))
}

export function removeSession(key) {
  sessionStorage.removeItem(key)
}

export function delay(ms = 400) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export function generateId(prefix = 'ID') {
  return `${prefix}${Date.now().toString(36).toUpperCase()}${Math.random()
    .toString(36)
    .slice(2, 6)
    .toUpperCase()}`
}
