import { Router } from 'express'
import { offers } from '../data/offers.js'

const router = Router()

// GET /api/offers — all current offers
router.get('/', (req, res) => {
  res.json(offers)
})

export default router
