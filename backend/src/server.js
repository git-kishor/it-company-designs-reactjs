import app from './app.js'
import { env } from './config/env.js'
import { checkDatabaseConnection, closePool } from './config/database.js'

const server = app.listen(env.port, () => {
  console.log(`Code Ka Kida API listening on http://localhost:${env.port}`)
  console.log(`Environment: ${env.nodeEnv} | Database: ${env.db.name} @ ${env.db.host}:${env.db.port}`)
})

checkDatabaseConnection()
  .then(() => console.log('MySQL connection OK'))
  .catch((error) => {
    console.error(`MySQL connection failed: ${error.message}`)
    console.error('Check your .env credentials and make sure the database exists (npm run db:create).')
  })

let shuttingDown = false

async function shutdown(signal) {
  if (shuttingDown) return
  shuttingDown = true
  console.log(`\n${signal} received. Shutting down gracefully...`)

  const forceExit = setTimeout(() => {
    console.error('Graceful shutdown timed out. Exiting.')
    process.exit(1)
  }, 10000)
  forceExit.unref()

  server.close(async () => {
    try {
      await closePool()
    } catch (error) {
      console.error('Failed to close MySQL pool:', error.message)
    }
    clearTimeout(forceExit)
    process.exit(0)
  })
}

process.on('SIGINT', () => shutdown('SIGINT'))
process.on('SIGTERM', () => shutdown('SIGTERM'))
