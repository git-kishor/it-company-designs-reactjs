import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import { env } from './config/env.js'
import routes from './routes/index.js'
import { errorHandler } from './middleware/error-handler.js'
import { notFoundHandler } from './middleware/not-found.js'
import { HttpError } from './utils/http-error.js'

const app = express()

app.disable('x-powered-by')

if (env.trustProxy) {
  app.set('trust proxy', 1)
}

app.use(helmet())
app.use(
  cors({
    origin(origin, callback) {
      if (!origin || env.corsOrigins.includes('*') || env.corsOrigins.includes(origin)) {
        return callback(null, true)
      }
      return callback(new HttpError(403, `Origin ${origin} is not allowed by CORS`))
    },
    methods: ['GET', 'POST', 'PATCH', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'x-api-key'],
    maxAge: 86400,
  }),
)
app.use(express.json({ limit: '100kb' }))
app.use(morgan(env.isProduction ? 'combined' : 'dev'))

app.get('/', (req, res) => {
  res.json({
    name: 'Code Ka Kida API',
    version: '1.0.0',
    endpoints: {
      health: 'GET /api/health',
      createContact: 'POST /api/contacts',
      listContacts: 'GET /api/contacts (admin)',
      getContact: 'GET /api/contacts/:id (admin)',
      updateStatus: 'PATCH /api/contacts/:id/status (admin)',
    },
  })
})

app.use('/api', routes)
app.use(notFoundHandler)
app.use(errorHandler)

export default app
