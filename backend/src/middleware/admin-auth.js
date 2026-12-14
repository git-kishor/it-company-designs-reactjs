import crypto from 'node:crypto'
import { env } from '../config/env.js'
import { HttpError } from '../utils/http-error.js'
import { verifyAdminToken } from '../utils/admin-token.js'

function safeEqual(a, b) {
  const left = Buffer.from(String(a))
  const right = Buffer.from(String(b))
  return left.length === right.length && crypto.timingSafeEqual(left, right)
}

/**
 * Protects admin data.
 * Accepts either:
 * - Authorization: Bearer <signed-admin-token> (admin panel login)
 * - x-api-key: <ADMIN_API_KEY> (server-to-server / legacy)
 */
export function requireAdmin(req, res, next) {
  const authHeader = req.get('authorization') ?? ''
  if (authHeader.startsWith('Bearer ')) {
    const token = authHeader.slice('Bearer '.length).trim()
    const payload = verifyAdminToken(token)
    if (!payload) return next(new HttpError(401, 'Invalid or expired admin session'))
    req.admin = { username: payload.sub }
    return next()
  }

  if (!env.adminApiKey) {
    return next(
      new HttpError(503, 'Admin API is disabled. Set ADMIN_API_KEY in the environment to enable it.'),
    )
  }

  const provided = req.get('x-api-key') ?? ''
  if (!safeEqual(provided, env.adminApiKey)) {
    return next(new HttpError(401, 'Invalid or missing admin credentials'))
  }

  req.admin = { username: 'api-key' }
  return next()
}
