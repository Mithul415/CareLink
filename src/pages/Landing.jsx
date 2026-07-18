import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import './auth.css'

const features = [
  { icon: '🪪', title: 'Digital Health ID', desc: 'A unique QR Health ID for every patient.' },
  { icon: '🩺', title: 'Unified Records', desc: 'All visits, prescriptions and reports in one place.' },
  { icon: '⚡', title: 'Doctor QR Scan', desc: 'Doctors retrieve a full history in seconds.' },
  { icon: '🔒', title: 'Secure & Private', desc: 'JWT-secured access, patient-owned data.' },
]

export default function Landing() {
  const { session } = useAuth()
  const go = session?.role === 'doctor' ? '/doctor' : session?.role === 'government' ? '/government' : '/portal'

  return (
    <div className="landing">
      <section className="landing-hero">
        <div className="landing-brand">
          <div className="brand-mark">A+</div>
          <div className="brand-text">
            <strong>ArogyaSetu Mobility+</strong>
            <span>Cloud Electronic Health Records</span>
          </div>
        </div>
        <div className="landing-hero-body">
          <h1>Your health records, securely in your pocket.</h1>
          <p>
            ArogyaSetu Mobility+ is a cloud-based EHR platform. Patients carry a verified
            QR Health ID; doctors scan it to instantly retrieve medical history, allergies
            and active medications — no paperwork, no delays.
          </p>
          <Link to={go} className="btn btn-primary" style={{ padding: '12px 22px', fontSize: 15 }}>
            {session ? 'Go to your portal →' : 'Get started — it’s free'}
          </Link>
        </div>
        <div className="landing-features">
          {features.map((f) => (
            <div className="landing-feature" key={f.title}>
              <div className="feat-icon">{f.icon}</div>
              <strong>{f.title}</strong>
              <span>{f.desc}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="landing-panel">
        <div className="auth-card">
          <h2>Welcome</h2>
          <p className="auth-sub">Choose how you want to continue.</p>
          <div className="role-grid">
            <Link to="/login" className="role-card" style={{ textDecoration: 'none' }}>
              <div className="role-icon">🧑</div>
              <strong>I am a Patient</strong>
              <span>Access my health records & ID</span>
            </Link>
            <Link to="/doctor/login" className="role-card" style={{ textDecoration: 'none' }}>
              <div className="role-icon">🩺</div>
              <strong>I am a Doctor</strong>
              <span>Scan QR & manage records</span>
            </Link>
            <Link to="/government/login" className="role-card" style={{ textDecoration: 'none', gridColumn: '1 / -1' }}>
              <div className="role-icon">🏛️</div>
              <strong>I am a Government Official</strong>
              <span>Public health analytics, alerts & broadcasts</span>
            </Link>
          </div>
          <p className="auth-switch">
            New patient? <Link to="/register">Create an account</Link>
          </p>
        </div>
      </section>
    </div>
  )
}
