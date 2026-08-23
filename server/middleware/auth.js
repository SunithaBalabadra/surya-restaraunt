import jwt from 'jsonwebtoken'
import { findUserById } from '../data/store.js'

export function signToken(userId) {
  const secret = process.env.JWT_SECRET || 'dev-secret-change-me'
  const expiresIn = process.env.JWT_EXPIRES_IN || '7d'
  return jwt.sign({ sub: userId }, secret, { expiresIn })
}

export function protect(req, res, next) {
  const header = req.headers.authorization || ''
  const [scheme, token] = header.split(' ')

  if (scheme !== 'Bearer' || !token) {
    return res.status(401).json({ error: 'Not authorized — please log in.' })
  }

  try {
    const secret = process.env.JWT_SECRET || 'dev-secret-change-me'
    const payload = jwt.verify(token, secret)
    const user = findUserById(payload.sub)
    if (!user) {
      return res.status(401).json({ error: 'Not authorized — please log in.' })
    }
    req.user = user
    next()
  } catch (err) {
    return res.status(401).json({ error: 'Session expired — please log in again.' })
  }
}
