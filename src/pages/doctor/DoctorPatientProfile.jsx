import { useNavigate } from 'react-router-dom'
import { PatientGate } from './useSelectedPatient.jsx'
import { Card, SectionTitle, Badge, Button, EmptyState } from '../../components/ui.jsx'
import HealthIdCard from '../../components/HealthIdCard.jsx'
import '../portal.css'

function KV({ label, value }) {
  return <div className="kv"><span className="k">{label}</span><span className="v">{value || '—'}</span></div>
}

export default function DoctorPatientProfile() {
  const navigate = useNavigate()

  return (
    <PatientGate>
      {(p) => (
        <div className="stack">
          <SectionTitle
            title={p.fullName}
            subtitle={`${p.healthId} · ${p.gender}, ${p.age}y · ${p.bloodGroup}`}
            action={
              <div className="row" style={{ gap: 8 }}>
                <Button size="sm" variant="ghost" onClick={() => navigate('/doctor/history')}>Medical history</Button>
                <Button size="sm" variant="primary" onClick={() => navigate('/doctor/add-record')}>Add record</Button>
              </div>
            }
          />

          <HealthIdCard patient={p} compact />

          <Card>
            <div className="card-title">Personal Details</div>
            <div className="kv-grid">
              <KV label="Full Name" value={p.fullName} />
              <KV label="Date of Birth" value={p.dob} />
              <KV label="Age" value={p.age ? `${p.age} yrs` : ''} />
              <KV label="Gender" value={p.gender} />
              <KV label="Blood Group" value={p.bloodGroup} />
              <KV label="Height / Weight" value={`${p.height || '—'} / ${p.weight || '—'}`} />
              <KV label="Phone" value={p.phone} />
              <KV label="Email" value={p.email} />
              <KV label="Address" value={p.address} />
              <KV label="National ID" value={p.nationalId} />
              <KV label="Emergency Contact" value={`${p.emergencyContact?.name || ''} (${p.emergencyContact?.relation || ''}) ${p.emergencyContact?.phone || ''}`} />
              <KV label="Organ Donor" value={p.organDonor ? 'Yes' : 'No'} />
            </div>
          </Card>

          <Card>
            <div className="card-title">Clinical Summary</div>
            <div className="stack" style={{ gap: 'var(--space-4)' }}>
              <Row label="Allergies" items={p.allergies} variant="danger" />
              <Row label="Chronic Conditions" items={p.chronicDiseases} variant="warning" />
              <Row label="Existing Conditions" items={p.conditions} variant="info" />
              <Row label="Current Medications" items={p.currentMedications} variant="primary" />
            </div>
          </Card>
        </div>
      )}
    </PatientGate>
  )
}

function Row({ label, items, variant }) {
  return (
    <div>
      <div style={k}>{label}</div>
      <div className="tag-row">
        {items?.length ? items.map((a) => <Badge key={a} variant={variant}>{a}</Badge>) : <span className="muted">None reported</span>}
      </div>
    </div>
  )
}
const k = { display: 'block', fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-subtle)', fontWeight: 600, marginBottom: 6 }
