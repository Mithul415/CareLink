import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'
import { Button, Field, Callout } from '../../components/ui.jsx'
import '../auth.css'

export default function PatientLogin() {
  const { loginPatient, loading } = useAuth()
  const navigate = useNavigate()
  const loc = useLocation()
  const [email, setEmail] = useState('aarav.sharma@example.com')
  const [password, setPassword] = useState('demo1234')
  const [error, setError] = useState('')
  const [touched, setTouched] = useState({})

  const errors = {
    email: !email ? 'Email is required' : !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) ? 'Enter a valid email' : '',
    password: !password ? 'Password is required' : password.length < 6 ? 'Minimum 6 characters' : '',
  }

  function submit(e) {
    e.preventDefault()
    setTouched({ email: true, password: true })
    if (errors.email || errors.password) return
    setError('')
    loginPatient({ email, password })
      .then(() => navigate(loc.state?.from?.pathname || '/portal'))
      .catch((err) => setError(err.message || 'Login failed'))
  }

  return (
    <div className="landing">
      <section className="landing-hero">
        <div className="landing-brand">
          <div className="brand-mark">A+</div>
          <div className="brand-text">
            <strong>ArogyaSetu Mobility+</strong>
            <span>Patient Portal</span>
          </div>
        </div>
        <div className="landing-hero-body">
          <h1>Welcome back, patient.</h1>
          <p>Sign in to view your medical records, Health ID, prescriptions and reports.</p>
        </div>
      </section>
      <section className="landing-panel">
        <div className="auth-card">
          <Link to="/" className="auth-back">← Back to home</Link>
          <h2>Patient Login</h2>
          <p className="auth-sub">Use your registered email and password.</p>
          {error && <div className="auth-error">{error}</div>}
          <form onSubmit={submit} noValidate>
            <Field label="Email" required error={touched.email && errors.email}>
              <input className="input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} onBlur={() => setTouched((t) => ({ ...t, email: true }))} placeholder="you@example.com" />
            </Field>
            <Field label="Password" required error={touched.password && errors.password}>
              <input className="input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} onBlur={() => setTouched((t) => ({ ...t, password: true }))} placeholder="••••••••" />
            </Field>
            <Button type="submit" block disabled={loading}>{loading ? 'Signing in…' : 'Sign in'}</Button>
          </form>
          <Callout variant="info" title="Demo account">
            Pre-filled with a sample patient. Just click <strong>Sign in</strong> to explore.
          </Callout>
          <p className="auth-switch">
            Don’t have an account? <Link to="/register">Register here</Link>
          </p>
        </div>
      </section>
    </div>
  )
}
