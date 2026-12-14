import crypto from 'node:crypto'
import { env } from '../config/env.js'

function base64UrlEncode(value) {
  return Buffer.from(value).toString('base64url')
}

function base64UrlDecode(value) {
  return Buffer.from(value, 'base64url').toString('utf8')
}

function sign(data) {
  return crypto.createHmac('sha256', env.admin.sessionSecret).update(data).digest('base64url')
}

function safeEqual(a, b) {
  const left = Buffer.from(String(a))
  const right = Buffer.from(String(b))
  return left.length === right.length && crypto.timingSafeEqual(left, right)
}

export function issueAdminToken(username) {
  const now = Math.floor(Date.now() / 1000)
  const payload = {
    sub: username,
    iat: now,
    exp: now + env.admin.tokenTtlHours * 60 * 60,
  }

  const encodedPayload = base64UrlEncode(JSON.stringify(payload))
  const signature = sign(encodedPayload)
  return `${encodedPayload}.${signature}`
}

export function verifyAdminToken(token) {
  if (!token || typeof token !== 'string') return null
  if (!env.admin.sessionSecret) return null

  const [encodedPayload, signature] = token.split('.')
  if (!encodedPayload || !signature) return null

  const expected = sign(encodedPayload)
  if (!safeEqual(signature, expected)) return null

  let payload
  try {
    payload = JSON.parse(base64UrlDecode(encodedPayload))
  } catch {
    return null
  }

  if (!payload || typeof payload.sub !== 'string' || typeof payload.exp !== 'number') return null
  if (payload.exp <= Math.floor(Date.now() / 1000)) return null

  return payload
}
