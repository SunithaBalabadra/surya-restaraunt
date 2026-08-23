import { Router } from 'express'
import bcrypt from 'bcryptjs'
import crypto from 'crypto'
import {
  findUserByEmail,
  createUser,
  toPublicUser,
  setPasswordResetToken,
  findUserByResetToken,
  updateUserPassword,
} from '../data/store.js'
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

// POST /api/auth/forgot-password — { email }
router.post('/forgot-password', (req, res) => {
  const email = req.body?.email
  if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
    return res.status(400).json({ error: 'A valid email is required.' })
  }

  const user = findUserByEmail(email)
  if (!user) {
    return res.json({ message: 'If an account exists, a reset link has been created.' })
  }

  const resetToken = crypto.randomBytes(32).toString('hex')
  const resetTokenExpiresAt = new Date(Date.now() + 15 * 60 * 1000).toISOString()
  setPasswordResetToken(email, resetToken, resetTokenExpiresAt)

  // This URL is returned for local/demo deployments. Connect an email provider here in production.
  const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173'
  res.json({
    message: 'Reset link created. It expires in 15 minutes.',
    resetUrl: `${frontendUrl}/reset-password?token=${resetToken}`,
  })
})

// POST /api/auth/reset-password — { token, password }
router.post('/reset-password', async (req, res) => {
  try {
    const { token, password } = req.body || {}
    if (!token || !password || password.length < 6) {
      return res.status(400).json({ error: 'A valid reset token and password of at least 6 characters are required.' })
    }

    const user = findUserByResetToken(token)
    if (!user) return res.status(400).json({ error: 'This reset link is invalid or has expired.' })

    await updateUserPassword(user.id, await bcrypt.hash(password, 10))
    res.json({ message: 'Your password has been reset. You can now log in.' })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Could not reset password.' })
  }
})

// GET /api/auth/me — current user from the bearer token
router.get('/me', protect, async (req, res) => {
  res.json({ user: toPublicUser(req.user) })
})

export default router
