import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'
import { Button, Field, Callout } from '../../components/ui.jsx'
import '../auth.css'

export default function GovernmentLogin() {
  const { loginGovernment, loading } = useAuth()
  const navigate = useNavigate()
  const loc = useLocation()
  const [email, setEmail] = useState('rajesh.kumar@gov.in')
  const [password, setPassword] = useState('demo1234')
  const [error, setError] = useState('')
  const [touched, setTouched] = useState({})

  const errs = {
    email: !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) ? 'Enter a valid email' : '',
    password: password.length < 6 ? 'Minimum 6 characters' : '',
  }

  function submit(e) {
    e.preventDefault()
    setTouched({ email: true, password: true })
    if (errs.email || errs.password) return
    setError('')
    loginGovernment({ email, password })
      .then(() => navigate(loc.state?.from?.pathname || '/government'))
      .catch((err) => setError(err.message || 'Login failed'))
  }

  return (
    <div className="landing">
      <section className="landing-hero">
        <div className="landing-brand">
          <div className="brand-mark">A+</div>
          <div className="brand-text">
            <strong>ArogyaSetu Mobility+</strong>
            <span>Government Portal</span>
          </div>
        </div>
        <div className="landing-hero-body">
          <h1>Public health, at a glance.</h1>
          <p>
            Sign in to the Government Portal to view population-level health
            analytics, manage public health alerts and broadcast advisories.
          </p>
        </div>
      </section>
      <section className="landing-panel">
        <div className="auth-card">
          <Link to="/" className="auth-back">← Back to home</Link>
          <h2>Government Login</h2>
          <p className="auth-sub">Access restricted to authorised government officials.</p>
          {error && <div className="auth-error">{error}</div>}
          <form onSubmit={submit} noValidate>
            <Field label="Official Email" required error={touched.email && errs.email}>
              <input className="input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="official@gov.in" />
            </Field>
            <Field label="Password" required error={touched.password && errs.password}>
              <input className="input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
            </Field>
            <Button type="submit" block disabled={loading}>{loading ? 'Signing in…' : 'Sign in'}</Button>
          </form>
          <Callout variant="info" title="Demo account">
            Pre-filled with a sample official. Just click <strong>Sign in</strong> to explore.
          </Callout>
        </div>
      </section>
    </div>
  )
}
