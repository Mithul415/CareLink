import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'
import { Button, Field, Callout } from '../../components/ui.jsx'
import '../auth.css'

const empty = {
  fullName: '', dob: '', gender: '', bloodGroup: '', phone: '', email: '',
  password: '', confirm: '', healthId: 'AROG-IN-' + Math.floor(1000 + Math.random() * 9000) + '-' + Math.floor(1000 + Math.random() * 9000),
}

export default function PatientRegister() {
  const { registerPatient, loading } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState(empty)
  const [touched, setTouched] = useState({})
  const [error, setError] = useState('')

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const errs = {
    fullName: form.fullName.trim().length < 2 ? 'Enter your full name' : '',
    email: !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email) ? 'Enter a valid email' : '',
    phone: form.phone.replace(/[^0-9+]/g, '').length < 8 ? 'Enter a valid phone number' : '',
    dob: !form.dob ? 'Select your date of birth' : '',
    gender: !form.gender ? 'Select gender' : '',
    bloodGroup: !form.bloodGroup ? 'Select blood group' : '',
    password: form.password.length < 6 ? 'Minimum 6 characters' : '',
    confirm: form.confirm !== form.password ? 'Passwords do not match' : '',
  }

  function submit(e) {
    e.preventDefault()
    setTouched(Object.keys(errs).reduce((a, k) => ({ ...a, [k]: true }), {}))
    if (Object.values(errs).some(Boolean)) return
    setError('')
    const { confirm, ...payload } = form
    registerPatient(payload)
      .then(() => navigate('/portal'))
      .catch((err) => setError(err.message || 'Registration failed'))
  }

  return (
    <div className="landing">
      <section className="landing-hero">
        <div className="landing-brand">
          <div className="brand-mark">A+</div>
          <div className="brand-text">
            <strong>ArogyaSetu Mobility+</strong>
            <span>Patient Registration</span>
          </div>
        </div>
        <div className="landing-hero-body">
          <h1>Create your digital health record.</h1>
          <p>Join ArogyaSetu Mobility+ to receive a unique QR Health ID and carry your medical history anywhere.</p>
        </div>
      </section>
      <section className="landing-panel">
        <div className="auth-card" style={{ maxWidth: 560 }}>
          <Link to="/" className="auth-back">← Back to home</Link>
          <h2>Patient Registration</h2>
          <p className="auth-sub">Fill in your basic details to get started.</p>
          {error && <div className="auth-error">{error}</div>}
          <form onSubmit={submit} noValidate>
            <div className="grid grid-2">
              <Field label="Full Name" required error={touched.fullName && errs.fullName}>
                <input className="input" value={form.fullName} onChange={set('fullName')} placeholder="e.g. Aarav Sharma" />
              </Field>
              <Field label="Date of Birth" required error={touched.dob && errs.dob}>
                <input className="input" type="date" value={form.dob} onChange={set('dob')} />
              </Field>
              <Field label="Gender" required error={touched.gender && errs.gender}>
                <select className="select" value={form.gender} onChange={set('gender')}>
                  <option value="">Select…</option>
                  <option>Male</option><option>Female</option><option>Other</option>
                </select>
              </Field>
              <Field label="Blood Group" required error={touched.bloodGroup && errs.bloodGroup}>
                <select className="select" value={form.bloodGroup} onChange={set('bloodGroup')}>
                  <option value="">Select…</option>
                  {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map((b) => <option key={b}>{b}</option>)}
                </select>
              </Field>
              <Field label="Phone Number" required error={touched.phone && errs.phone}>
                <input className="input" value={form.phone} onChange={set('phone')} placeholder="+91 …" />
              </Field>
              <Field label="Email" required error={touched.email && errs.email}>
                <input className="input" type="email" value={form.email} onChange={set('email')} placeholder="you@example.com" />
              </Field>
              <Field label="Password" required error={touched.password && errs.password}>
                <input className="input" type="password" value={form.password} onChange={set('password')} placeholder="••••••••" />
              </Field>
              <Field label="Confirm Password" required error={touched.confirm && errs.confirm}>
                <input className="input" type="password" value={form.confirm} onChange={set('confirm')} placeholder="••••••••" />
              </Field>
            </div>
            <Button type="submit" block disabled={loading}>{loading ? 'Creating account…' : 'Create account'}</Button>
          </form>
          <p className="auth-switch">
            Already registered? <Link to="/login">Sign in</Link>
          </p>
        </div>
      </section>
    </div>
  )
}
