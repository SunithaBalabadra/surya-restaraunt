import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { register, selectAuthStatus, selectAuthError } from '../store/slices/authSlice'
import './AuthPages.css'

export default function RegisterPage() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const status = useSelector(selectAuthStatus)
  const error = useSelector(selectAuthError)

  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' })
  const [fieldErrors, setFieldErrors] = useState({})

  const redirectTo = location.state?.from || '/'

  const updateField = (field) => (e) => setForm((prev) => ({ ...prev, [field]: e.target.value }))

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Enter your name'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Enter a valid email'
    if (form.phone && !/^\d{10}$/.test(form.phone.trim())) next.phone = 'Enter a valid 10-digit number'
    if (form.password.length < 6) next.password = 'At least 6 characters'
    setFieldErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return
    const result = await dispatch(register(form))
    if (register.fulfilled.match(result)) {
      navigate(redirectTo, { replace: true })
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <p className="auth-card__eyebrow">Join SURYA</p>
        <h1>Create your account</h1>
        <p className="auth-card__sub">Save your details, order faster, and track every order.</p>

        <form onSubmit={handleSubmit} noValidate>
          <label className="auth-field">
            <span>Full name</span>
            <input type="text" value={form.name} onChange={updateField('name')} placeholder="Your name" />
            {fieldErrors.name && <em className="auth-field__error">{fieldErrors.name}</em>}
          </label>

          <label className="auth-field">
            <span>Email</span>
            <input
              type="email"
              value={form.email}
              onChange={updateField('email')}
              placeholder="you@example.com"
              autoComplete="email"
            />
            {fieldErrors.email && <em className="auth-field__error">{fieldErrors.email}</em>}
          </label>

          <label className="auth-field">
            <span>Phone (optional)</span>
            <input
              type="tel"
              value={form.phone}
              onChange={updateField('phone')}
              placeholder="10-digit mobile number"
            />
            {fieldErrors.phone && <em className="auth-field__error">{fieldErrors.phone}</em>}
          </label>

          <label className="auth-field">
            <span>Password</span>
            <input
              type="password"
              value={form.password}
              onChange={updateField('password')}
              placeholder="At least 6 characters"
              autoComplete="new-password"
            />
            {fieldErrors.password && <em className="auth-field__error">{fieldErrors.password}</em>}
          </label>

          {error && <p className="auth-card__error">{error}</p>}

          <button type="submit" className="btn btn-primary auth-card__submit" disabled={status === 'loading'}>
            {status === 'loading' ? 'Creating account…' : 'Sign Up'}
          </button>
        </form>

        <p className="auth-card__switch">
          Already have an account? <Link to="/login">Log in</Link>
        </p>
      </div>
    </div>
  )
}
