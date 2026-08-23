import { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { Link, useParams } from 'react-router-dom'
import { selectAuthToken } from '../store/slices/authSlice'
import { getOrderById } from '../api/client'
import './AuthPages.css'

export default function OrderConfirmationPage() {
  const { id } = useParams()
  const token = useSelector(selectAuthToken)
  const [order, setOrder] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false
    getOrderById(id, token)
      .then((data) => {
        if (!cancelled) setOrder(data)
      })
      .catch((err) => {
        if (!cancelled) setError(err.message || 'Could not find this order.')
      })
    return () => {
      cancelled = true
    }
  }, [id, token])

  return (
    <div className="confirmation-page">
      <div className="confirmation-card">
        <div className="confirmation-card__icon">✅</div>
        <h1>Order placed!</h1>
        <p className="confirmation-card__id">Order ID: {id}</p>

        {order && (
          <>
            <p style={{ color: 'var(--text-muted)', marginBottom: 6 }}>
              From <strong style={{ color: 'var(--text-primary)' }}>{order.restaurantName}</strong>
            </p>
            <p style={{ fontWeight: 700, fontSize: '1.1rem' }}>Total: ₹{order.total}</p>
          </>
        )}

        {error && <p className="auth-card__error">{error}</p>}

        <div className="confirmation-card__actions">
          <Link to="/" className="btn btn-ghost">
            Back to Home
          </Link>
          <Link to="/profile" className="btn btn-primary">
            View My Orders
          </Link>
        </div>
      </div>
    </div>
  )
}
