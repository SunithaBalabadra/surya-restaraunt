import { Router } from 'express'
import { dishes } from '../data/dishes.js'

const router = Router()

// GET /api/dishes — all dishes, optional ?category= filter
router.get('/', (req, res) => {
  const { category } = req.query
  if (category && category !== 'All') {
    return res.json(dishes.filter((d) => d.category === category))
  }
  res.json(dishes)
})

// GET /api/dishes/:id — single dish
router.get('/:id', (req, res) => {
  const dish = dishes.find((d) => d.id === req.params.id)
  if (!dish) return res.status(404).json({ error: 'Dish not found' })
  res.json(dish)
})

export default router
