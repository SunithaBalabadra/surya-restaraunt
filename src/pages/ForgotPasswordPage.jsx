import { useState } from 'react'
import { Link } from 'react-router-dom'
import { requestPasswordReset } from '../api/client'
import './AuthPages.css'

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [resetUrl, setResetUrl] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setMessage('')
    setResetUrl('')
    setLoading(true)
    try {
      const result = await requestPasswordReset({ email })
      setMessage(result.message)
      setResetUrl(result.resetUrl || '')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <p className="auth-card__eyebrow">Account recovery</p>
        <h1>Forgot your password?</h1>
        <p className="auth-card__sub">Enter your email and we&apos;ll create a password reset link.</p>

        <form onSubmit={handleSubmit} noValidate>
          <label className="auth-field">
            <span>Email</span>
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
              autoComplete="email"
              required
            />
          </label>

          {error && <p className="auth-card__error">{error}</p>}
          {message && <p className="auth-card__success">{message}</p>}
          {resetUrl && (
            <a className="auth-card__reset-link" href={resetUrl}>
              Open password reset page
            </a>
          )}

          <button type="submit" className="btn btn-primary auth-card__submit" disabled={loading}>
            {loading ? 'Creating link...' : 'Send reset link'}
          </button>
        </form>

        <p className="auth-card__switch"><Link to="/login">Back to log in</Link></p>
      </div>
    </div>
  )
}
