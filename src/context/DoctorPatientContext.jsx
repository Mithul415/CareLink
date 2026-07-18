import { createContext, useContext, useState, useCallback } from 'react'

// Tracks which patient the doctor is currently viewing across the doctor
// portal's patient-related pages (profile, history, timeline, add record…).
const DoctorPatientContext = createContext(null)

export function DoctorPatientProvider({ children }) {
  const [patient, setPatient] = useState(null)

  const selectPatient = useCallback((p) => setPatient(p), [])
  const clear = useCallback(() => setPatient(null), [])

  return (
    <DoctorPatientContext.Provider value={{ patient, selectPatient, clear }}>
      {children}
    </DoctorPatientContext.Provider>
  )
}

export function useDoctorPatient() {
  const ctx = useContext(DoctorPatientContext)
  if (!ctx) throw new Error('useDoctorPatient must be used within DoctorPatientProvider')
  return ctx
}
