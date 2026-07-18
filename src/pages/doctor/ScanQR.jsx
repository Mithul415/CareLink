import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { doctorService } from '../../services/api.js'
import { SectionTitle, Button, Field, Callout, Spinner, Badge } from '../../components/ui.jsx'
import { useDoctorPatient } from '../../context/DoctorPatientContext.jsx'
import '../portal.css'

export default function ScanQR() {
  const navigate = useNavigate()
  const { selectPatient } = useDoctorPatient()
  const [healthId, setHealthId] = useState('AROG-IN-9347-2102')
  const [scanning, setScanning] = useState(false)
  const [error, setError] = useState('')

  function simulateScan() {
    setError('')
    setScanning(true)
    // Placeholder scan — a real implementation would read from a camera stream
    // and pass the decoded Health ID to doctorService.lookupByHealthId.
    doctorService
      .lookupByHealthId(healthId)
      .then(({ data }) => {
        selectPatient(data)
        sessionStorage.setItem('docPatient', data.id)
        navigate('/doctor/patient')
      })
      .catch((err) => setError(err.message || 'Lookup failed'))
      .finally(() => setScanning(false))
  }

  return (
    <div className="stack">
      <SectionTitle title="Scan Patient QR" subtitle="Scan a patient’s QR Health ID to open their record." />

      <div className="grid grid-2">
        <div className="card card-pad">
          <div className="card-title">Scanner</div>
          <div
            className="upload-zone"
            style={{ minHeight: 280, display: 'grid', placeItems: 'center', cursor: 'default' }}
          >
            {scanning ? (
              <div className="state-wrap">
                <Spinner />
                <div className="state-title">Scanning…</div>
                <div className="muted">Reading QR Health ID</div>
              </div>
            ) : (
              <div className="state-wrap">
                <div className="state-icon">📷</div>
                <div className="state-title">Camera preview placeholder</div>
                <div className="muted">Camera scanning will be wired to the device API later.</div>
              </div>
            )}
          </div>
          <div style={{ marginTop: 16 }}>
            <Callout variant="info" title="Placeholder scanner">
              For the demo, enter a Health ID below and click <strong>Simulate scan</strong>.
            </Callout>
          </div>
        </div>

        <div className="card card-pad">
          <div className="card-title">Manual lookup</div>
          <Field label="Patient Health ID" hint="Try AROG-IN-9347-2102 (Aarav Sharma)">
            <input className="input" value={healthId} onChange={(e) => setHealthId(e.target.value)} />
          </Field>
          {error && <div className="auth-error">{error}</div>}
          <Button onClick={simulateScan} disabled={scanning}>
            {scanning ? <><Spinner /> Scanning…</> : 'Simulate scan'}
          </Button>
          <hr className="divider" />
          <div className="text-sm muted">
            <Badge variant="neutral">Tip</Badge> After scanning, you’ll be taken to the patient’s profile, medical history and timeline.
          </div>
        </div>
      </div>
    </div>
  )
}
