import { config } from 'dotenv'

config()

function toInt(value, fallback) {
  const parsed = Number.parseInt(value ?? '', 10)
  return Number.isInteger(parsed) ? parsed : fallback
}

function toBool(value, fallback = false) {
  if (value === undefined || value === '') return fallback
  return value === 'true' || value === '1'
}

export const env = Object.freeze({
  nodeEnv: process.env.NODE_ENV ?? 'development',
  isProduction: process.env.NODE_ENV === 'production',
  port: toInt(process.env.PORT, 4000),
  trustProxy: toBool(process.env.TRUST_PROXY),
  corsOrigins: (process.env.CORS_ORIGIN ?? 'http://localhost:5173,http://127.0.0.1:5173')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean),
  adminApiKey: process.env.ADMIN_API_KEY?.trim() ?? '',
  admin: {
    username: process.env.ADMIN_USERNAME?.trim() ?? '',
    password: process.env.ADMIN_PASSWORD ?? '',
    sessionSecret: process.env.ADMIN_SESSION_SECRET?.trim() || process.env.ADMIN_API_KEY?.trim() || '',
    tokenTtlHours: toInt(process.env.ADMIN_TOKEN_TTL_HOURS, 8),
  },
  rateLimit: {
    windowMs: toInt(process.env.RATE_LIMIT_WINDOW_MS, 15 * 60 * 1000),
    max: toInt(process.env.RATE_LIMIT_MAX, 10),
  },
  db: {
    host: process.env.DB_HOST ?? '127.0.0.1',
    port: toInt(process.env.DB_PORT, 3306),
    user: process.env.DB_USER ?? 'root',
    password: process.env.DB_PASSWORD ?? '',
    name: process.env.DB_NAME ?? 'code_ka_kida',
    connectionLimit: toInt(process.env.DB_CONNECTION_LIMIT, 10),
    ssl: toBool(process.env.DB_SSL) ? { rejectUnauthorized: true } : undefined,
  },
})

if (!/^[A-Za-z0-9_]+$/.test(env.db.name)) {
  throw new Error(`DB_NAME must contain only letters, numbers, and underscores. Received: "${env.db.name}"`)
}
