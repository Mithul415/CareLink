import { useEffect, useState } from 'react'
import { useDoctorPatient } from '../../context/DoctorPatientContext.jsx'
import { patientService } from '../../services/api.js'
import { Loader, ErrorState, EmptyState, Button } from '../../components/ui.jsx'
import { Link } from 'react-router-dom'

// Loads the currently selected patient for doctor pages. Falls back to
// sessionStorage 'docPatient' (set from dashboard / search / scan).
export function useSelectedPatient() {
  const { patient, selectPatient } = useDoctorPatient()
  const [data, setData] = useState(patient)
  const [loading, setLoading] = useState(!patient)
  const [error, setError] = useState(null)

  useEffect(() => {
    let active = true
    if (patient) { setData(patient); setLoading(false); return }
    const id = sessionStorage.getItem('docPatient')
    if (!id) { setLoading(false); return }
    setLoading(true)
    patientService
      .getProfile(id)
      .then(({ data: p }) => { if (active) { setData(p); selectPatient(p) } })
      .catch((err) => { if (active) setError(err) })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [patient, selectPatient])

  return { patient: data, loading, error }
}

export function PatientGate({ children }) {
  const { patient, loading, error } = useSelectedPatient()
  if (loading) return <Loader label="Loading patient…" />
  if (error) return <ErrorState message="Could not load this patient." />
  if (!patient)
    return (
      <EmptyState
        icon="👤"
        title="No patient selected"
        message="Scan a QR or search for a patient first."
      />
    )
  return children(patient)
}

export function NoPatientActions() {
  return (
    <div className="row" style={{ gap: 8, marginTop: 12 }}>
      <Link to="/doctor/scan"><Button variant="primary" size="sm">Scan QR</Button></Link>
      <Link to="/doctor/search"><Button variant="ghost" size="sm">Search patient</Button></Link>
    </div>
  )
}
