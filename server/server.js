import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import authRouter from './routes/auth.js'
import dishesRouter from './routes/dishes.js'
import offersRouter from './routes/offers.js'
import testimonialsRouter from './routes/testimonials.js'
import ordersRouter from './routes/orders.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

app.use(cors()) // for the assessment: open CORS. Restrict to your frontend origin in production.
app.use(express.json())

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'surya-restaurant-api' })
})

app.use('/api/auth', authRouter)
app.use('/api/dishes', dishesRouter)
app.use('/api/offers', offersRouter)
app.use('/api/testimonials', testimonialsRouter)
app.use('/api/orders', ordersRouter)

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Not found' })
})

// Central error handler
app.use((err, req, res, next) => {
  console.error(err)
  res.status(500).json({ error: 'Something went wrong on the server.' })
})

app.listen(PORT, () => {
  console.log(`SURYA API running at http://localhost:${PORT}`)
})
