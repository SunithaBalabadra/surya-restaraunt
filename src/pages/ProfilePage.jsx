import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchMe, selectAuthToken, selectAuthUser } from '../store/slices/authSlice'
import { getMyOrders } from '../api/client'
import './AuthPages.css'

function formatDate(iso) {
  return new Date(iso).toLocaleString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export default function ProfilePage() {
  const dispatch = useDispatch()
  const token = useSelector(selectAuthToken)
  const user = useSelector(selectAuthUser)

  const [orders, setOrders] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [loadError, setLoadError] = useState('')

  useEffect(() => {
    if (!user) dispatch(fetchMe())
  }, [dispatch, user])

  useEffect(() => {
    let cancelled = false
    setIsLoading(true)
    getMyOrders(token)
      .then((data) => {
        if (!cancelled) setOrders(data)
      })
      .catch((err) => {
        if (!cancelled) setLoadError(err.message || 'Could not load your orders.')
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [token])

  return (
    <div className="profile-page">
      <div className="profile-page__header">
        <h1>My Account</h1>
      </div>

      <div className="profile-card">
        <h2>Profile</h2>
        <div className="profile-card__row">
          <strong>Name</strong>
          <span>{user?.name || '—'}</span>
        </div>
        <div className="profile-card__row">
          <strong>Email</strong>
          <span>{user?.email || '—'}</span>
        </div>
        <div className="profile-card__row">
          <strong>Phone</strong>
          <span>{user?.phone || '—'}</span>
        </div>
      </div>

      <div className="profile-page__header">
        <h1 style={{ fontSize: '1.4rem' }}>My Orders</h1>
      </div>

      {isLoading && <p className="profile-empty">Loading your orders…</p>}

      {!isLoading && loadError && <p className="profile-empty">{loadError}</p>}

      {!isLoading && !loadError && orders.length === 0 && (
        <p className="profile-empty">No orders yet — your placed orders will show up here.</p>
      )}

      {!isLoading && !loadError && orders.length > 0 && (
        <div className="orders-list">
          {orders.map((order) => (
            <div className="order-card" key={order.id}>
              <div className="order-card__top">
                <div>
                  <div className="order-card__restaurant">{order.restaurantName}</div>
                  <div className="order-card__id">Order ID: {order.id}</div>
                </div>
                <span className="order-card__status">{order.status}</span>
              </div>

              <div className="order-card__date">{formatDate(order.createdAt)}</div>

              <div className="order-card__items" style={{ marginTop: 12 }}>
                {order.items.map((item) => (
                  <div className="order-card__item" key={item.dishSlug}>
                    <span>
                      {item.name} × {item.qty}
                    </span>
                    <span>₹{item.price * item.qty}</span>
                  </div>
                ))}
              </div>

              <div className="order-card__bottom">
                <span>Total</span>
                <span>₹{order.total}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
