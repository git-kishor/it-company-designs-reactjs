import { useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { LogoLink } from '../../components/Logo.jsx'
import { Icon } from '../../components/ui.jsx'
import { adminLogin } from '../../lib/adminApi.js'
import { isAdminAuthenticated, setAdminSession } from '../../lib/adminAuth.js'

export default function AdminLogin() {
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from?.pathname || '/admin/contacts'

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  if (isAdminAuthenticated()) {
    return <Navigate to="/admin/contacts" replace />
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setSubmitting(true)
    setError('')

    try {
      const result = await adminLogin({ username, password })
      setAdminSession(result.data)
      navigate(from, { replace: true })
    } catch (err) {
      setError(err.message || 'Login failed. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-light-surface-container-low flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 flex flex-col items-center gap-4 text-center">
          <LogoLink />
          <div>
            <p className="font-label text-label-sm tracking-[0.08em] uppercase text-light-primary">Code Ka Kida</p>
            <h1 className="font-display text-display-sm text-light-on-surface mt-2">Admin Panel</h1>
            <p className="font-body text-body-md text-light-on-surface-variant mt-2">
              Sign in to view contact form submissions.
            </p>
          </div>
        </div>

        <div className="bg-light-surface border-[1.5px] border-light-outline-variant rounded-sm shadow-tactile p-6 sm:p-8">
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <label className="flex flex-col gap-1.5" htmlFor="admin-username">
              <span className="font-label text-label-md text-light-on-surface">Username</span>
              <input
                id="admin-username"
                type="text"
                autoComplete="username"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="field"
                placeholder="Enter admin username"
              />
            </label>

            <label className="flex flex-col gap-1.5" htmlFor="admin-password">
              <span className="font-label text-label-md text-light-on-surface">Password</span>
              <input
                id="admin-password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="field"
                placeholder="Enter password"
              />
            </label>

            {error && (
              <div role="alert" className="p-3 rounded bg-light-error-container/40 border border-light-error/30 text-light-on-surface flex items-start gap-2">
                <Icon name="error" size="text-[20px]" className="text-light-error shrink-0 mt-0.5" />
                <p className="font-body text-body-sm">{error}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              aria-busy={submitting}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-light-primary text-light-on-primary border border-light-primary font-body text-label-lg shadow-tactile hover:bg-light-primary-container hover:-translate-y-0.5 active:translate-y-0 transition-transform duration-state-change ease-state-change disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
            >
              <Icon name="lock" size="text-[18px]" />
              {submitting ? 'Signing in…' : 'Sign in'}
            </button>
          </form>
        </div>

        <p className="mt-6 text-center font-body text-body-sm text-light-on-surface-variant">
          <a href="/" className="underline decoration-light-outline-variant hover:text-light-primary">Back to website</a>
        </p>
      </div>
    </div>
  )
}
