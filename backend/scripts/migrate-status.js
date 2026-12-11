import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import mysql from 'mysql2/promise'
import { env } from '../src/config/env.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const migrationsDirectory = path.join(__dirname, '..', 'migrations')

async function main() {
  const { host, port, user, password, name } = env.db

  const connection = await mysql.createConnection({
    host,
    port,
    user,
    password,
    database: name,
  })

  try {
    await connection.query(`
      CREATE TABLE IF NOT EXISTS schema_migrations (
        id VARCHAR(255) NOT NULL,
        checksum CHAR(64) NOT NULL,
        applied_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        PRIMARY KEY (id)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci
    `)

    const [rows] = await connection.query(
      'SELECT id, checksum, applied_at FROM schema_migrations ORDER BY id',
    )
    const applied = new Set(rows.map((row) => row.id))

    const files = (await fs.readdir(migrationsDirectory))
      .filter((file) => file.endsWith('.sql'))
      .sort()

    console.log(`Database: ${name} (${host}:${port})\n`)

    if (files.length === 0) {
      console.log('No migration files found.')
      return
    }

    for (const file of files) {
      const row = rows.find((migration) => migration.id === file)
      const status = applied.has(file) ? 'applied' : 'pending'
      const appliedAt = row ? ` at ${new Date(row.applied_at).toISOString()}` : ''
      console.log(`${status.padEnd(8)} ${file}${appliedAt}`)
    }
  } finally {
    await connection.end()
  }
}

main().catch((error) => {
  console.error('\nCould not read migration status:', error.message)
  process.exit(1)
})
