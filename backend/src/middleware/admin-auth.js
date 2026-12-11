import crypto from 'node:crypto'
import { env } from '../config/env.js'
import { HttpError } from '../utils/http-error.js'

/**
 * Protects lead data. Configure ADMIN_API_KEY to enable these routes.
 * The key is sent in the `x-api-key` header.
 */
export function requireAdmin(req, res, next) {
  if (!env.adminApiKey) {
    return next(
      new HttpError(503, 'Admin API is disabled. Set ADMIN_API_KEY in the environment to enable it.'),
    )
  }

  const provided = req.get('x-api-key') ?? ''
  const expected = env.adminApiKey

  const providedBuffer = Buffer.from(provided)
  const expectedBuffer = Buffer.from(expected)

  const isValid =
    providedBuffer.length === expectedBuffer.length &&
    crypto.timingSafeEqual(providedBuffer, expectedBuffer)

  if (!isValid) {
    return next(new HttpError(401, 'Invalid or missing API key'))
  }

  return next()
}
