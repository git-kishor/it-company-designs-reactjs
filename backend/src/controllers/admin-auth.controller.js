import { env } from '../config/env.js'
import { HttpError } from '../utils/http-error.js'
import { issueAdminToken } from '../utils/admin-token.js'

export async function loginAdmin(req, res) {
  const { username, password } = req.validatedBody

  if (!env.admin.username || !env.admin.password) {
    throw new HttpError(503, 'Admin login is not configured. Set ADMIN_USERNAME and ADMIN_PASSWORD.')
  }

  const usernameOk = username === env.admin.username
  const passwordOk = password === env.admin.password

  if (!usernameOk || !passwordOk) {
    throw new HttpError(401, 'Invalid username or password')
  }

  const token = issueAdminToken(env.admin.username)
  const expiresAt = new Date(Date.now() + env.admin.tokenTtlHours * 60 * 60 * 1000).toISOString()

  res.json({
    success: true,
    data: {
      token,
      expiresAt,
      admin: { username: env.admin.username },
    },
  })
}

export async function getAdminSession(req, res) {
  res.json({
    success: true,
    data: {
      admin: { username: req.admin?.username ?? 'admin' },
    },
  })
}

export async function logoutAdmin(req, res) {
  // Token-based sessions are stateless; the client clears its token.
  res.json({ success: true })
}
