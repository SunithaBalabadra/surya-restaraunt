import { Router } from 'express'
import bcrypt from 'bcryptjs'
import { findUserByEmail, createUser, toPublicUser } from '../data/store.js'
import { signToken, protect } from '../middleware/auth.js'

const router = Router()

// POST /api/auth/register — { name, email, password, phone? }
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, phone } = req.body || {}

    if (!name || !name.trim()) return res.status(400).json({ error: 'Name is required.' })
    if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
      return res.status(400).json({ error: 'A valid email is required.' })
    }
    if (!password || password.length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters.' })
    }

    const existing = findUserByEmail(email)
    if (existing) {
      return res.status(409).json({ error: 'An account with this email already exists.' })
    }

    const passwordHash = await bcrypt.hash(password, 10)
    const user = createUser({ name: name.trim(), email, phone, passwordHash })

    const token = signToken(user.id)
    res.status(201).json({ token, user: toPublicUser(user) })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Could not create account.' })
  }
})

// POST /api/auth/login — { email, password }
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body || {}
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required.' })
    }

    const user = findUserByEmail(email)
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password.' })
    }

    const matches = await bcrypt.compare(password, user.passwordHash)
    if (!matches) {
      return res.status(401).json({ error: 'Invalid email or password.' })
    }

    const token = signToken(user.id)
    res.json({ token, user: toPublicUser(user) })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Could not log in.' })
  }
})

// GET /api/auth/me — current user from the bearer token
router.get('/me', protect, async (req, res) => {
  res.json({ user: toPublicUser(req.user) })
})

export default router
