import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { login, selectAuthStatus, selectAuthError } from '../store/slices/authSlice'
import './AuthPages.css'

export default function LoginPage() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const status = useSelector(selectAuthStatus)
  const error = useSelector(selectAuthError)

  const [form, setForm] = useState({ email: '', password: '' })
  const [fieldErrors, setFieldErrors] = useState({})

  const redirectTo = location.state?.from || '/'
  const reason = location.state?.reason

  const updateField = (field) => (e) => setForm((prev) => ({ ...prev, [field]: e.target.value }))

  const validate = () => {
    const next = {}
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Enter a valid email'
    if (!form.password) next.password = 'Enter your password'
    setFieldErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return
    const result = await dispatch(login(form))
    if (login.fulfilled.match(result)) {
      navigate(redirectTo, { replace: true })
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <p className="auth-card__eyebrow">Welcome back</p>
        <h1>Log in to SURYA</h1>
        <p className="auth-card__sub">Track your orders and check out faster next time.</p>

        {reason && <div className="auth-card__notice">{reason}</div>}

        <form onSubmit={handleSubmit} noValidate>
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
            <span>Password</span>
            <input
              type="password"
              value={form.password}
              onChange={updateField('password')}
              placeholder="••••••••"
              autoComplete="current-password"
            />
            {fieldErrors.password && <em className="auth-field__error">{fieldErrors.password}</em>}
          </label>

          <p className="auth-card__forgot"><Link to="/forgot-password">Forgot password?</Link></p>

          {error && <p className="auth-card__error">{error}</p>}

          <button type="submit" className="btn btn-primary auth-card__submit" disabled={status === 'loading'}>
            {status === 'loading' ? 'Logging in…' : 'Log In'}
          </button>
        </form>

        <p className="auth-card__switch">
          New to SURYA? <Link to="/register">Create an account</Link>
        </p>
      </div>
    </div>
  )
}
