import { clearAdminSession, getAdminToken } from './adminAuth.js'

const API_BASE_URL = (import.meta.env.VITE_API_URL || 'http://localhost:4000').replace(/\/+$/, '')

async function request(path, options = {}) {
  const token = getAdminToken()
  const headers = {
    ...(options.body ? { 'Content-Type': 'application/json' } : {}),
    ...(options.headers || {}),
  }

  if (token) {
    headers.Authorization = `Bearer ${token}`
  }

  let response
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      headers,
    })
  } catch {
    throw new Error('Could not reach the API. Make sure the backend server is running.')
  }

  let body = null
  try {
    body = await response.json()
  } catch {
    // ignore non-JSON
  }

  if (!response.ok) {
    if (response.status === 401) {
      clearAdminSession()
    }
    const message = body?.error?.message || `Request failed (HTTP ${response.status}).`
    const error = new Error(message)
    error.status = response.status
    error.details = body?.error?.details
    throw error
  }

  return body
}

export async function adminLogin({ username, password }) {
  return request('/api/admin/login', {
    method: 'POST',
    body: JSON.stringify({ username, password }),
  })
}

export async function adminLogout() {
  try {
    return await request('/api/admin/logout', { method: 'POST' })
  } finally {
    clearAdminSession()
  }
}

export async function getAdminSession() {
  return request('/api/admin/session')
}

export async function listContacts(params = {}) {
  const search = new URLSearchParams()
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null && value !== '') search.set(key, String(value))
  }
  const query = search.toString()
  return request(`/api/contacts${query ? `?${query}` : ''}`)
}

export async function getContact(id) {
  return request(`/api/contacts/${id}`)
}

export async function updateContactStatus(id, status) {
  return request(`/api/contacts/${id}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  })
}
