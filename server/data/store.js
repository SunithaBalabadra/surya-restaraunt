import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const DB_FILE = path.join(__dirname, 'db.json')

function readDb() {
  if (!fs.existsSync(DB_FILE)) {
    const initial = { users: [], orders: [], nextUserId: 1, nextOrderId: 1 }
    fs.writeFileSync(DB_FILE, JSON.stringify(initial, null, 2))
    return initial
  }
  const raw = fs.readFileSync(DB_FILE, 'utf-8')
  return JSON.parse(raw)
}

function writeDb(data) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2))
}

// ---- Users ----

export function findUserByEmail(email) {
  const db = readDb()
  return db.users.find((u) => u.email === email.toLowerCase().trim()) || null
}

export function findUserById(id) {
  const db = readDb()
  return db.users.find((u) => u.id === id) || null
}

export function createUser({ name, email, phone, passwordHash }) {
  const db = readDb()
  const user = {
    id: String(db.nextUserId),
    name,
    email: email.toLowerCase().trim(),
    phone: phone || '',
    passwordHash,
    createdAt: new Date().toISOString(),
  }
  db.users.push(user)
  db.nextUserId += 1
  writeDb(db)
  return user
}

export function setPasswordResetToken(email, resetToken, resetTokenExpiresAt) {
  const db = readDb()
  const user = db.users.find((entry) => entry.email === email.toLowerCase().trim())
  if (!user) return null

  user.resetToken = resetToken
  user.resetTokenExpiresAt = resetTokenExpiresAt
  writeDb(db)
  return user
}

export function findUserByResetToken(resetToken) {
  const db = readDb()
  return db.users.find((user) => (
    user.resetToken === resetToken &&
    user.resetTokenExpiresAt > new Date().toISOString()
  )) || null
}

export function updateUserPassword(userId, passwordHash) {
  const db = readDb()
  const user = db.users.find((entry) => entry.id === userId)
  if (!user) return null

  user.passwordHash = passwordHash
  delete user.resetToken
  delete user.resetTokenExpiresAt
  writeDb(db)
  return user
}

export function toPublicUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    phone: user.phone || '',
    createdAt: user.createdAt,
  }
}

// ---- Orders ----

export function createOrder({ userId, restaurantName, items, total, customer }) {
  const db = readDb()
  const order = {
    id: String(db.nextOrderId),
    userId,
    restaurantName,
    items,
    total,
    customer,
    status: 'received',
    createdAt: new Date().toISOString(),
  }
  db.orders.push(order)
  db.nextOrderId += 1
  writeDb(db)
  return order
}

export function findOrdersByUser(userId) {
  const db = readDb()
  return db.orders
    .filter((o) => o.userId === userId)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
}

export function findOrderByIdForUser(orderId, userId) {
  const db = readDb()
  return db.orders.find((o) => o.id === orderId && o.userId === userId) || null
}
