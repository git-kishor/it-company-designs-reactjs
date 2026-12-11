import { env } from '../config/env.js'
import { HttpError } from '../utils/http-error.js'

export function errorHandler(error, req, res, next) {
  if (res.headersSent) return next(error)

  let status = error instanceof HttpError ? error.status : error.status ?? 500
  let message = error.message || 'Internal server error'

  // Malformed JSON body from express.json()
  if (error.type === 'entity.parse.failed') {
    status = 400
    message = 'Request body must be valid JSON'
  }

  if (status >= 500) {
    console.error(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl} failed:`, error)
    if (env.isProduction) message = 'Internal server error'
  }

  const body = {
    success: false,
    error: { message },
  }

  if (error.details && status < 500) {
    body.error.details = error.details
  }

  return res.status(status).json(body)
}
