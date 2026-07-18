import { useEffect, useState } from 'react'
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { Button } from './ui.jsx'
import './PortalLayout.css'

export default function PortalLayout({ role, navItems }) {
  const { user, logout } = useAuth()
  const [open, setOpen] = useState(false)
  const loc = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    setOpen(false)
  }, [loc.pathname])

  const initials = (user?.fullName || user?.name || 'U')
    .split(' ')
    .map((s) => s[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

  const displayName = user?.fullName || user?.name || 'User'
  const subLabel =
    role === 'doctor' ? user?.specialty || 'Doctor'
    : role === 'government' ? user?.role || 'Government Official'
    : 'Patient'

  return (
    <div className="app-layout">
      <div className={`sidebar-scrim ${open ? 'show' : ''}`} onClick={() => setOpen(false)} />
      <aside className={`sidebar ${open ? 'open' : ''}`}>
        <div className="sidebar-brand">
          <div className="brand-mark">A+</div>
          <div className="brand-text">
            <strong>ArogyaSetu Mobility+</strong>
            <span>Digital Health Records</span>
          </div>
        </div>
        <div className="sidebar-role">
          {role === 'doctor' ? 'Doctor Portal' : role === 'government' ? 'Government Portal' : 'Patient Portal'}
        </div>
        <nav className="sidebar-nav">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            >
              <span className="nav-icon">{item.icon}</span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-footer">
          <Button variant="ghost" block onClick={() => { logout(); navigate('/') }}>
            ⎋ Logout
          </Button>
        </div>
      </aside>

      <div className="main-area">
        <header className="topbar">
          <div className="row" style={{ gap: 'var(--space-3)' }}>
            <button className="menu-toggle" onClick={() => setOpen(true)} aria-label="Open menu">☰</button>
            <div className="topbar-title">
              {navItems.find((n) => n.to === loc.pathname)?.label || 'ArogyaSetu Mobility+'}
            </div>
          </div>
          <div className="topbar-right">
            <div className="topbar-user">
              <div className="avatar">{initials}</div>
              <div className="user-meta">
                <strong>{displayName}</strong>
                <span>{subLabel}</span>
              </div>
            </div>
          </div>
        </header>
        <main className="page-content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
