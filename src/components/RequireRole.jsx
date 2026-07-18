import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

const loginPath = (role) => {
  if (role === 'doctor') return '/doctor/login'
  if (role === 'government') return '/government/login'
  return '/login'
}

const homePath = (role) => {
  if (role === 'doctor') return '/doctor'
  if (role === 'government') return '/government'
  return '/portal'
}

// Wraps protected routes. Redirects to the appropriate login when there is
// no session or the role doesn't match.
export default function RequireRole({ role, children }) {
  const { session, role: currentRole } = useAuth()
  const loc = useLocation()

  if (!session) {
    return <Navigate to={loginPath(role)} state={{ from: loc }} replace />
  }
  if (currentRole !== role) {
    return <Navigate to={homePath(currentRole)} replace />
  }
  return children
}
