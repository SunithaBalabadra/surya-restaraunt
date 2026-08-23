import { Router } from 'express'
import { testimonials } from '../data/testimonials.js'

const router = Router()

// GET /api/testimonials — all reviews
router.get('/', (req, res) => {
  res.json(testimonials)
})

export default router
