const express = require('express')
const cors = require('cors')
const helmet = require('helmet')
const morgan = require('morgan')
const rateLimit = require('express-rate-limit')
const swaggerUi = require('swagger-ui-express')

const { connectDB } = require('./config/db')
const { requireEnv } = require('./utils/env')
const { authRouter } = require('./routes/authRoutes')
const { taskRouter } = require('./routes/taskRoutes')
const { adminRouter } = require('./routes/adminRoutes')
const { notFound } = require('./middleware/notFound')
const { errorHandler } = require('./middleware/errorHandler')
const { buildSwaggerSpec } = require('./docs/swagger')

async function start() {
  require('dotenv').config()

  const app = express()

  app.set('trust proxy', 1)

  app.use(helmet())
  app.use(
    cors({
      origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
      credentials: false,
    })
  )

  app.use(express.json({ limit: '100kb' }))
  app.use(morgan('dev'))

  app.use(
    rateLimit({
      windowMs: 60 * 1000,
      limit: 120,
      standardHeaders: true,
      legacyHeaders: false,
    })
  )

  // Health
  app.get('/api/health', (req, res) => res.status(200).json({ status: 'ok' }))

  // Routes
  app.use('/api/auth', authRouter)
  app.use('/api/tasks', taskRouter)
  app.use('/api/admin', adminRouter)

  // Swagger
  const port = Number(process.env.PORT || 4000)
  const baseUrl = `http://localhost:${port}`
  const spec = buildSwaggerSpec({ baseUrl })
  app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(spec))

  app.use(notFound)
  app.use(errorHandler)

  const mongoUri = requireEnv('MONGO_URI')
  await connectDB(mongoUri)

  app.listen(port, () => {
    // eslint-disable-next-line no-console
    console.log(`API listening on ${baseUrl}`)
  })
}

start().catch((err) => {
  // eslint-disable-next-line no-console
  console.error(err)
  process.exit(1)
})
