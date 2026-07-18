import { useAuth } from '../../context/AuthContext.jsx'
import { Button, SectionTitle } from '../../components/ui.jsx'
import HealthIdCard from '../../components/HealthIdCard.jsx'

export default function PatientHealthId() {
  const { user } = useAuth()

  function download() {
    // Placeholder — a real backend would render a PDF version of the card.
    const data = JSON.stringify(
      { healthId: user.healthId, name: user.fullName, bloodGroup: user.bloodGroup, dob: user.dob, allergies: user.allergies, emergency: user.emergencyContact?.phone },
      null, 2,
    )
    const blob = new Blob([data], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${user.healthId || 'health-id'}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="stack">
      <SectionTitle
        title="Digital Health ID"
        subtitle="Show this card or QR to any enrolled doctor to share your verified health summary."
        action={<Button variant="ghost" onClick={download}>Download card (JSON)</Button>}
      />
      <HealthIdCard patient={user} />
      <div className="card card-pad" style={{ maxWidth: 520 }}>
        <div className="card-title">How it works</div>
        <ol style={{ paddingLeft: 18, color: 'var(--text-muted)', lineHeight: 1.7, margin: 0 }}>
          <li>Your Health ID is unique and permanent.</li>
          <li>Doctors scan the QR with the Doctor Portal scanner.</li>
          <li>Your verified summary appears instantly — no paperwork.</li>
          <li>Only enrolled, authenticated doctors can view your records.</li>
        </ol>
      </div>
    </div>
  )
}
