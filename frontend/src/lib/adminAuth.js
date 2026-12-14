const TOKEN_KEY = 'ckk_admin_token'
const EXPIRES_KEY = 'ckk_admin_expires_at'
const USER_KEY = 'ckk_admin_user'

export function getAdminToken() {
  const token = localStorage.getItem(TOKEN_KEY)
  const expiresAt = localStorage.getItem(EXPIRES_KEY)

  if (!token || !expiresAt) return null

  const expiresMs = Date.parse(expiresAt)
  if (!Number.isFinite(expiresMs) || expiresMs <= Date.now()) {
    clearAdminSession()
    return null
  }

  return token
}

export function getAdminUser() {
  const raw = localStorage.getItem(USER_KEY)
  if (!raw) return null
  try {
    return JSON.parse(raw)
  } catch {
    return null
  }
}

export function setAdminSession({ token, expiresAt, admin }) {
  localStorage.setItem(TOKEN_KEY, token)
  localStorage.setItem(EXPIRES_KEY, expiresAt)
  localStorage.setItem(USER_KEY, JSON.stringify(admin ?? null))
}

export function clearAdminSession() {
  localStorage.removeItem(TOKEN_KEY)
  localStorage.removeItem(EXPIRES_KEY)
  localStorage.removeItem(USER_KEY)
}

export function isAdminAuthenticated() {
  return Boolean(getAdminToken())
}
