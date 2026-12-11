import mysql from 'mysql2/promise'
import { env } from '../src/config/env.js'

const { host, port, user, password, name } = env.db

const connection = await mysql.createConnection({ host, port, user, password })

try {
  await connection.query(
    `CREATE DATABASE IF NOT EXISTS \`${name}\`
     CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci`,
  )
  console.log(`Database "${name}" is ready.`)
} finally {
  await connection.end()
}
