const BASE_URL = import.meta.env.VITE_API_URL || (
  import.meta.env.DEV ? 'http://localhost:5000/api' : '/api'
)

async function request(path, { token, ...options } = {}) {
  const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) }
  if (token) headers.Authorization = `Bearer ${token}`

  let res
  try {
    res = await fetch(`${BASE_URL}${path}`, {
      ...options,
      headers,
    })
  } catch {
    throw new Error('Unable to connect to the restaurant server. Please try again shortly.')
  }
  if (!res.ok) {
    const body = await res.json().catch(() => ({}))
    throw new Error(body.error || `Request failed: ${res.status}`)
  }
  return res.json()
}

export function getDishes() {
  return request('/dishes')
}

export function getOffers() {
  return request('/offers')
}

export function getTestimonials() {
  return request('/testimonials')
}

export function placeOrder(payload, token) {
  return request('/orders', {
    method: 'POST',
    body: JSON.stringify(payload),
    token,
  })
}

export function getMyOrders(token) {
  return request('/orders/myorders', { token })
}

export function getOrderById(id, token) {
  return request(`/orders/${id}`, { token })
}

export function registerUser(payload) {
  return request('/auth/register', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function loginUser(payload) {
  return request('/auth/login', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function requestPasswordReset(payload) {
  return request('/auth/forgot-password', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function resetPassword(payload) {
  return request('/auth/reset-password', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function getMe(token) {
  return request('/auth/me', { token })
}
