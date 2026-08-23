import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { resetPassword } from '../api/client'
import './AuthPages.css'

export default function ResetPasswordPage() {
  const [searchParams] = useSearchParams()
  const token = searchParams.get('token') || ''
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setMessage('')
    if (!token) return setError('This reset link is missing its token.')
    if (password.length < 6) return setError('Password must be at least 6 characters.')
    if (password !== confirmPassword) return setError('Passwords do not match.')

    setLoading(true)
    try {
      const result = await resetPassword({ token, password })
      setMessage(result.message)
      setPassword('')
      setConfirmPassword('')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <p className="auth-card__eyebrow">New password</p>
        <h1>Reset your password</h1>
        <p className="auth-card__sub">Choose a new password for your SURYA account.</p>

        <form onSubmit={handleSubmit} noValidate>
          <label className="auth-field">
            <span>New password</span>
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="At least 6 characters"
              autoComplete="new-password"
            />
          </label>
          <label className="auth-field">
            <span>Confirm password</span>
            <input
              type="password"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              placeholder="Repeat your password"
              autoComplete="new-password"
            />
          </label>

          {error && <p className="auth-card__error">{error}</p>}
          {message && <p className="auth-card__success">{message}</p>}

          <button type="submit" className="btn btn-primary auth-card__submit" disabled={loading || Boolean(message)}>
            {loading ? 'Updating password...' : 'Update password'}
          </button>
        </form>

        <p className="auth-card__switch"><Link to="/login">Back to log in</Link></p>
      </div>
    </div>
  )
}
