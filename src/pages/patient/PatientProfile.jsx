import { useState } from 'react'
import { useAuth } from '../../context/AuthContext.jsx'
import { Card, SectionTitle, Badge, Button, Modal } from '../../components/ui.jsx'
import HealthIdCard from '../../components/HealthIdCard.jsx'
import '../portal.css'

function KV({ label, value }) {
  return (
    <div className="kv">
      <span className="k">{label}</span>
      <span className="v">{value || '—'}</span>
    </div>
  )
}

export default function PatientProfile() {
  const { user } = useAuth()
  const [qrOpen, setQrOpen] = useState(false)
  const p = user || {}

  return (
    <div className="stack">
      <SectionTitle
        title="My Profile"
        subtitle="Your complete digital health record on file."
        action={<Button variant="ghost" onClick={() => setQrOpen(true)}>View QR Health ID</Button>}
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
          <KV label="Height" value={p.height} />
          <KV label="Weight" value={p.weight} />
          <KV label="Phone" value={p.phone} />
          <KV label="Email" value={p.email} />
          <KV label="Address" value={p.address} />
          <KV label="National ID (Aadhaar)" value={p.nationalId} />
          <KV label="Health ID" value={p.healthId} />
        </div>
      </Card>

      <div className="grid grid-2">
        <Card>
          <div className="card-title">Emergency Contact</div>
          <div className="kv-grid">
            <KV label="Contact Name" value={p.emergencyContact?.name} />
            <KV label="Relationship" value={p.emergencyContact?.relation} />
            <KV label="Phone" value={p.emergencyContact?.phone} />
          </div>
        </Card>
        <Card>
          <div className="card-title">Donor & Insurance</div>
          <div className="kv-grid">
            <KV label="Organ Donor" value={p.organDonor ? 'Yes' : 'No'} />
            <KV label="Disability Info" value={p.disability} />
            <KV label="Insurance Provider" value={p.insurance?.provider} />
            <KV label="Policy No." value={p.insurance?.policyNo} />
          </div>
        </Card>
      </div>

      <Card>
        <div className="card-title">Clinical Summary</div>
        <div className="stack" style={{ gap: 'var(--space-4)' }}>
          <div>
            <div className="k" style={k}>Allergies</div>
            <div className="tag-row">
              {(p.allergies || []).length ? p.allergies.map((a) => <Badge key={a} variant="danger">{a}</Badge>) : <span className="muted">None reported</span>}
            </div>
          </div>
          <div>
            <div className="k" style={k}>Chronic Diseases</div>
            <div className="tag-row">
              {(p.chronicDiseases || []).length ? p.chronicDiseases.map((a) => <Badge key={a} variant="warning">{a}</Badge>) : <span className="muted">None reported</span>}
            </div>
          </div>
          <div>
            <div className="k" style={k}>Existing Conditions</div>
            <div className="tag-row">
              {(p.conditions || []).length ? p.conditions.map((a) => <Badge key={a} variant="info">{a}</Badge>) : <span className="muted">None reported</span>}
            </div>
          </div>
          <div>
            <div className="k" style={k}>Current Medications</div>
            <div className="tag-row">
              {(p.currentMedications || []).length ? p.currentMedications.map((a) => <Badge key={a} variant="primary">{a}</Badge>) : <span className="muted">None</span>}
            </div>
          </div>
        </div>
      </Card>

      <Modal open={qrOpen} onClose={() => setQrOpen(false)} title="Your QR Health ID" size={460}>
        <HealthIdCard patient={p} />
      </Modal>
    </div>
  )
}

const k = { display: 'block', fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-subtle)', fontWeight: 600, marginBottom: 6 }
