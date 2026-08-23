import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import {
  selectCartItems,
  selectIsCartOpen,
  selectCartTotalPrice,
  setCartOpen,
  updateQty,
  removeItem,
  clearCart,
} from '../store/slices/cartSlice'
import { selectAuthToken, selectIsLoggedIn } from '../store/slices/authSlice'
import { placeOrder } from '../api/client'
import { handleImageError } from '../utils/imageFallback'
import './CartDrawer.css'

const INITIAL_DETAILS = {
  name: '',
  phone: '',
  orderType: 'delivery', // 'delivery' | 'dine-in'
  address: '',
}

export default function CartDrawer() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const items = useSelector(selectCartItems)
  const isCartOpen = useSelector(selectIsCartOpen)
  const totalPrice = useSelector(selectCartTotalPrice)
  const token = useSelector(selectAuthToken)
  const isLoggedIn = useSelector(selectIsLoggedIn)

  const [checkoutState, setCheckoutState] = useState('idle') // idle | loading | error
  const [checkoutError, setCheckoutError] = useState('')
  const [details, setDetails] = useState(INITIAL_DETAILS)
  const [errors, setErrors] = useState({})

  const closeDrawer = () => dispatch(setCartOpen(false))

  const updateField = (field) => (e) => {
    setDetails((prev) => ({ ...prev, [field]: e.target.value }))
  }

  const validate = () => {
    const next = {}
    if (!details.name.trim()) next.name = 'Enter your name'
    if (!/^\d{10}$/.test(details.phone.trim())) next.phone = 'Enter a valid 10-digit phone number'
    if (details.orderType === 'delivery' && !details.address.trim()) {
      next.address = 'Enter a delivery address'
    }
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleCheckout = async () => {
    if (!isLoggedIn) {
      closeDrawer()
      navigate('/login', { state: { from: '/', reason: 'Please log in to place your order.' } })
      return
    }

    if (!validate()) return
    setCheckoutState('loading')
    setCheckoutError('')
    try {
      const order = await placeOrder(
        {
          items: items.map((i) => ({ id: i.id, qty: i.qty })),
          customer: {
            name: details.name.trim(),
            phone: details.phone.trim(),
            orderType: details.orderType,
            address: details.orderType === 'delivery' ? details.address.trim() : 'Dine-in',
          },
        },
        token
      )
      dispatch(clearCart())
      setDetails(INITIAL_DETAILS)
      setCheckoutState('idle')
      closeDrawer()
      navigate(`/order-confirmation/${order.id}`)
    } catch (err) {
      setCheckoutState('error')
      setCheckoutError(err.message || "Couldn't place your order.")
    }
  }

  return (
    <>
      <div
        className={`cart-drawer__scrim ${isCartOpen ? 'is-visible' : ''}`}
        onClick={closeDrawer}
        aria-hidden="true"
      />
      <aside
        className={`cart-drawer ${isCartOpen ? 'is-open' : ''}`}
        aria-label="Your order"
        aria-hidden={!isCartOpen}
      >
        <div className="cart-drawer__header">
          <h3>Your Order</h3>
          <button className="cart-drawer__close" onClick={closeDrawer} aria-label="Close cart">
            ✕
          </button>
        </div>

        {items.length === 0 ? (
          <p className="cart-drawer__empty">Nothing here yet — add a dish from the menu.</p>
        ) : (
          <ul className="cart-drawer__list">
            {items.map((item) => (
              <li key={item.id} className="cart-drawer__item">
                <img src={item.image} alt={item.name} onError={handleImageError} />
                <div className="cart-drawer__item-info">
                  <span className="cart-drawer__item-name">{item.name}</span>
                  <span className="cart-drawer__item-price">₹{item.price}</span>
                  <div className="cart-drawer__qty">
                    <button
                      onClick={() => dispatch(updateQty({ id: item.id, qty: item.qty - 1 }))}
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>
                    <span>{item.qty}</span>
                    <button
                      onClick={() => dispatch(updateQty({ id: item.id, qty: item.qty + 1 }))}
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>
                </div>
                <button
                  className="cart-drawer__remove"
                  onClick={() => dispatch(removeItem(item.id))}
                  aria-label={`Remove ${item.name}`}
                >
                  🗑
                </button>
              </li>
            ))}
          </ul>
        )}

        {items.length > 0 && !isLoggedIn && (
          <p className="cart-drawer__note">
            You'll need to log in to place this order — we'll bring you right back here.
          </p>
        )}

        {items.length > 0 && isLoggedIn && (
          <div className="cart-drawer__details">
            <h4 className="cart-drawer__details-title">Delivery details</h4>

            <div className="cart-drawer__order-type">
              <button
                type="button"
                className={`cart-drawer__type-pill ${details.orderType === 'delivery' ? 'is-active' : ''}`}
                onClick={() => setDetails((prev) => ({ ...prev, orderType: 'delivery' }))}
              >
                🛵 Delivery
              </button>
              <button
                type="button"
                className={`cart-drawer__type-pill ${details.orderType === 'dine-in' ? 'is-active' : ''}`}
                onClick={() => setDetails((prev) => ({ ...prev, orderType: 'dine-in' }))}
              >
                🍽️ Dine-in
              </button>
            </div>

            <label className="cart-drawer__field">
              <span>Full name</span>
              <input
                type="text"
                placeholder="Your name"
                value={details.name}
                onChange={updateField('name')}
              />
              {errors.name && <em className="cart-drawer__field-error">{errors.name}</em>}
            </label>

            <label className="cart-drawer__field">
              <span>Phone number</span>
              <input
                type="tel"
                placeholder="10-digit mobile number"
                value={details.phone}
                onChange={updateField('phone')}
              />
              {errors.phone && <em className="cart-drawer__field-error">{errors.phone}</em>}
            </label>

            {details.orderType === 'delivery' && (
              <label className="cart-drawer__field">
                <span>Delivery address</span>
                <textarea
                  placeholder="House/flat no., street, area, landmark"
                  value={details.address}
                  onChange={updateField('address')}
                  rows={3}
                />
                {errors.address && <em className="cart-drawer__field-error">{errors.address}</em>}
              </label>
            )}
          </div>
        )}

        {items.length > 0 && (
          <div className="cart-drawer__footer">
            <div className="cart-drawer__total">
              <span>Total</span>
              <span>₹{totalPrice}</span>
            </div>
            <button
              className="btn btn-primary cart-drawer__checkout"
              onClick={handleCheckout}
              disabled={checkoutState === 'loading'}
            >
              {checkoutState === 'loading'
                ? 'Placing order…'
                : isLoggedIn
                ? 'Checkout'
                : 'Log in to checkout'}
            </button>
            {checkoutState === 'error' && (
              <p className="cart-drawer__note cart-drawer__note--error">{checkoutError}</p>
            )}
          </div>
        )}
      </aside>
    </>
  )
}
