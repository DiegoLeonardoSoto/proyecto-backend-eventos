import express from 'express'
import healthRouter from './routes/health.router.js'
import eventsRouter from './routes/events.router.js'
import sessionRouter from './routes/sessions.router.js'
import passportRouter from './routes/passport.authenticate.route.js'
import cookieParser from 'cookie-parser'
import passport from 'passport'
import './config/passport.config.js'

const app = express()

app.use(express.json())
app.use(cookieParser())

app.use(passport.initialize())

//Routes
app.use('/api/health', healthRouter)
app.use('/api/events', eventsRouter)
app.use('/api/sessions', passportRouter)

export default app
