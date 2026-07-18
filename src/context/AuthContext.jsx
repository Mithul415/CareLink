import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { authService, token } from '../services/api.js'
import { govAuthService } from '../services/govApi.js'

const AuthContext = createContext(null)
const STORAGE_KEY = 'asmt_session'

function loadSession() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(loadSession)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (session) {
      token.set(session.token)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(session))
    } else {
      token.clear()
      localStorage.removeItem(STORAGE_KEY)
    }
  }, [session])

  const value = useMemo(
    () => ({
      session,
      role: session?.role || null,
      user: session?.user || null,
      loading,
      async loginPatient(creds) {
        setLoading(true)
        try {
          const { data } = await authService.loginPatient(creds)
          setSession({ role: 'patient', user: data.user, token: data.token })
          return data
        } finally {
          setLoading(false)
        }
      },
      async registerPatient(payload) {
        setLoading(true)
        try {
          const { data } = await authService.registerPatient(payload)
          setSession({ role: 'patient', user: data.user, token: data.token })
          return data
        } finally {
          setLoading(false)
        }
      },
      async loginDoctor(creds) {
        setLoading(true)
        try {
          const { data } = await authService.loginDoctor(creds)
          setSession({ role: 'doctor', user: data.user, token: data.token })
          return data
        } finally {
          setLoading(false)
        }
      },
      async loginGovernment(creds) {
        setLoading(true)
        try {
          const { data } = await govAuthService.login(creds)
          setSession({ role: 'government', user: data.user, token: data.token })
          return data
        } finally {
          setLoading(false)
        }
      },
      logout() {
        setSession(null)
      },
    }),
    [session, loading],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
