import { useState } from 'react'
import { useAuth } from '../../context/AuthContext.jsx'
import { useFetch } from '../../hooks/useFetch.js'
import { recordsService, reportsService } from '../../services/api.js'
import { SectionTitle, Loader, ErrorState, EmptyState, Badge, Modal, Button } from '../../components/ui.jsx'
import '../portal.css'

export default function MedicalRecords() {
  const { user } = useAuth()
  const pid = user?.id || 'p-001'
  const { data: records, error, loading } = useFetch(() => recordsService.list(pid), [pid])
  const { data: reports } = useFetch(() => reportsService.list(pid), [pid])
  const [open, setOpen] = useState(null)

  if (loading) return <Loader label="Loading medical records…" />
  if (error) return <ErrorState message="Could not load your medical records." />
  if (!records || records.length === 0)
    return <EmptyState icon="📋" title="No medical records yet" message="When your doctor adds a record, it will appear here." />

  const reportById = (id) => (reports || []).find((r) => r.id === id)

  return (
    <div className="stack">
      <SectionTitle title="Medical Records" subtitle="Every consultation recorded by your doctors. View-only." />
      <div className="records-list">
        {records.map((r) => (
          <div key={r.id} className="record-card">
            <div className="record-card-head">
              <div>
                <h3>{r.diagnosis}</h3>
                <div className="text-sm muted">{r.visitDate} · {r.hospital} · {r.doctor}</div>
              </div>
              <div className="row" style={{ gap: 6 }}>
                <Badge variant="primary">{r.department}</Badge>
                <Button size="sm" variant="ghost" onClick={() => setOpen(r)}>Details</Button>
              </div>
            </div>
            <div className="record-card-grid">
              <Field2 label="Symptoms" value={r.symptoms.join(', ')} />
              <Field2 label="Treatment" value={r.treatmentProvided} />
              <Field2 label="Medicines" value={r.medicines.join(', ')} />
              <Field2 label="Lab Results" value={r.labResults} />
              <Field2 label="Follow-up" value={r.followUp} />
              <Field2 label="Attached Reports" value={r.attachedReports.map(reportById).filter(Boolean).map((x) => x.title).join(', ') || 'None'} />
            </div>
          </div>
        ))}
      </div>

      <Modal open={!!open} onClose={() => setOpen(null)} title={open?.diagnosis} size={600}>
        {open && (
          <div className="stack" style={{ gap: 'var(--space-4)' }}>
            <div className="row" style={{ gap: 8 }}>
              <Badge variant="primary">{open.department}</Badge>
              <Badge variant="neutral">{open.visitDate}</Badge>
            </div>
            <Detail label="Hospital" value={open.hospital} />
            <Detail label="Doctor" value={open.doctor} />
            <Detail label="Symptoms" value={open.symptoms.join(', ')} />
            <Detail label="Treatment Provided" value={open.treatmentProvided} />
            <Detail label="Prescribed Medicines" value={open.medicines.join('; ')} />
            <Detail label="Laboratory Results" value={open.labResults} />
            <Detail label="Follow-up Instructions" value={open.followUp} />
          </div>
        )}
      </Modal>
    </div>
  )
}

function Field2({ label, value }) {
  return (
    <div>
      <span style={k}>{label}</span>
      <div>{value || '—'}</div>
    </div>
  )
}
function Detail({ label, value }) {
  return (
    <div>
      <div style={k}>{label}</div>
      <div>{value || '—'}</div>
    </div>
  )
}
const k = { display: 'block', fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-subtle)', fontWeight: 600, marginBottom: 4 }
