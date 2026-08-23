import { Router } from 'express'
import { dishes } from '../data/dishes.js'
import { createOrder, findOrdersByUser, findOrderByIdForUser } from '../data/store.js'
import { protect } from '../middleware/auth.js'

const router = Router()

const RESTAURANT_NAME = 'SURYA Multicuisine Restaurant'

function findDish(id) {
  return dishes.find((d) => d.id === id) || null
}

// POST /api/orders — place an order (requires login)
// body: { items: [{ id, qty }], customer: { name, phone, orderType, address } }
router.post('/', protect, (req, res) => {
  try {
    const { items, customer } = req.body || {}

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: 'Order must include at least one item.' })
    }
    if (!customer || !customer.name || !customer.phone) {
      return res.status(400).json({ error: 'Customer name and phone number are required.' })
    }
    if (customer.orderType === 'delivery' && !customer.address) {
      return res.status(400).json({ error: 'Delivery address is required for delivery orders.' })
    }

    const resolvedItems = []
    for (const line of items) {
      const dish = findDish(line.id)
      if (!dish) {
        return res.status(400).json({ error: `Unknown dish id: ${line.id}` })
      }
      const qty = Number(line.qty) || 0
      if (qty <= 0) {
        return res.status(400).json({ error: `Invalid quantity for ${dish.name}` })
      }
      resolvedItems.push({ dishSlug: dish.id, name: dish.name, price: dish.price, qty })
    }

    const total = resolvedItems.reduce((sum, i) => sum + i.price * i.qty, 0)

    const order = createOrder({
      userId: req.user.id,
      restaurantName: RESTAURANT_NAME,
      items: resolvedItems,
      total,
      customer: {
        name: customer.name,
        phone: customer.phone,
        orderType: customer.orderType === 'dine-in' ? 'dine-in' : 'delivery',
        address: customer.address || '',
      },
    })

    res.status(201).json(order)
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Could not place order.' })
  }
})

// GET /api/orders/myorders — the logged-in user's own order history
router.get('/myorders', protect, (req, res) => {
  try {
    const orders = findOrdersByUser(req.user.id)
    res.json(orders)
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Could not load your orders.' })
  }
})

// GET /api/orders/:id — look up one order (must belong to the requester)
router.get('/:id', protect, (req, res) => {
  const order = findOrderByIdForUser(req.params.id, req.user.id)
  if (!order) return res.status(404).json({ error: 'Order not found' })
  res.json(order)
})

export default router
