import crypto from 'node:crypto'
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import mysql from 'mysql2/promise'
import { env } from '../src/config/env.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const migrationsDirectory = path.join(__dirname, '..', 'migrations')

function checksum(contents) {
  return crypto.createHash('sha256').update(contents).digest('hex')
}

async function main() {
  const { host, port, user, password, name } = env.db

  console.log(`Running migrations for "${name}" on ${host}:${port}...`)

  const connection = await mysql.createConnection({
    host,
    port,
    user,
    password,
    database: name,
    multipleStatements: true,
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

    const [appliedRows] = await connection.query('SELECT id, checksum FROM schema_migrations')
    const applied = new Map(appliedRows.map((row) => [row.id, row.checksum]))

    const files = (await fs.readdir(migrationsDirectory))
      .filter((file) => file.endsWith('.sql'))
      .sort()

    if (files.length === 0) {
      console.log('No migration files found.')
      return
    }

    let appliedCount = 0

    for (const file of files) {
      const sql = await fs.readFile(path.join(migrationsDirectory, file), 'utf8')
      const hash = checksum(sql)
      const previousHash = applied.get(file)

      if (previousHash) {
        if (previousHash !== hash) {
          console.warn(`WARNING: ${file} was modified after it was applied (checksum mismatch).`)
        }
        console.log(`skip  ${file}`)
        continue
      }

      console.log(`apply ${file}`)
      await connection.query(sql)
      await connection.execute(
        'INSERT INTO schema_migrations (id, checksum) VALUES (?, ?)',
        [file, hash],
      )
      appliedCount += 1
    }

    console.log(
      appliedCount === 0
        ? 'Database is already up to date.'
        : `Done. ${appliedCount} migration(s) applied.`,
    )
  } finally {
    await connection.end()
  }
}

main().catch((error) => {
  console.error('\nMigration failed:', error.message)
  if (error.code === 'ER_BAD_DB_ERROR') {
    console.error('The database does not exist yet. Run `npm run db:create` first.')
  }
  if (error.code === 'ER_ACCESS_DENIED_ERROR') {
    console.error('Check DB_USER and DB_PASSWORD in your .env file.')
  }
  process.exit(1)
})
