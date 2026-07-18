import { useState } from 'react'
import { govService } from '../../services/govApi.js'
import { SectionTitle, Button, Loader, ErrorState, EmptyState, Badge, Modal, Callout } from '../../components/ui.jsx'
import { useFetch } from '../../hooks/useFetch.js'
import '../portal.css'

export default function GovPatientSearch() {
  const [q, setQ] = useState('')
  const [by, setBy] = useState('healthId')
  const [results, setResults] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [open, setOpen] = useState(null)
  const { data: records, loading: recLoad } = useFetch(
    () => (open ? govService.patientRecords(open.id) : Promise.resolve({ data: [] })),
    [open?.id],
  )

  function search(e) {
    e?.preventDefault?.()
    if (!q.trim()) { setError('Enter a search term.'); setResults([]); return }
    setError('')
    setLoading(true)
    const params = by === 'healthId' ? { healthId: q } : by === 'name' ? { name: q } : { phone: q }
    govService
      .searchPatients(params)
      .then(({ data }) => setResults(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }

  return (
    <div className="stack">
      <SectionTitle title="Patient Search" subtitle="Read-only lookup. Government officials cannot edit, add, or delete any record." />
      <Callout variant="info" title="Read-only access">
        You may view basic patient information and existing medical records only. Editing, record creation and report upload are disabled in this portal.
      </Callout>

      <div className="card card-pad">
        <form className="search-bar" onSubmit={search}>
          <select className="select" style={{ flex: '0 0 160px' }} value={by} onChange={(e) => setBy(e.target.value)}>
            <option value="healthId">Health ID</option>
            <option value="name">Name</option>
            <option value="phone">Phone</option>
          </select>
          <input className="input" placeholder={by === 'healthId' ? 'AROG-IN-…' : by === 'name' ? 'Patient name' : 'Phone number'} value={q} onChange={(e) => setQ(e.target.value)} />
          <Button type="submit" disabled={loading}>{loading ? <Loader /> : 'Search'}</Button>
        </form>
        {error && <div className="auth-error">{error}</div>}
      </div>

      {results && (
        <div className="stack">
          <div className="text-sm muted">{results.length} result(s)</div>
          {results.length === 0 ? (
            <EmptyState icon="🔍" title="No matches" message="Try a different Health ID, name or phone." />
          ) : (
            <div className="records-list">
              {results.map((p) => (
                <div key={p.id} className="record-card">
                  <div className="record-card-head">
                    <div>
                      <h3 style={{ margin: 0, fontSize: 15 }}>{p.fullName}</h3>
                      <div className="text-sm muted">
                        <span className="mono">{p.healthId}</span> · {p.gender}, {p.age}y · {p.bloodGroup} · {p.phone}
                      </div>
                    </div>
                    <div className="row" style={{ gap: 6 }}>
                      {p.allergies?.length ? <Badge variant="danger">Allergies</Badge> : null}
                      {p.chronicDiseases?.length ? <Badge variant="warning">Chronic</Badge> : null}
                      <Button size="sm" variant="ghost" onClick={() => setOpen(p)}>View (read-only)</Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      <Modal open={!!open} onClose={() => setOpen(null)} title={open ? `${open.fullName} — Read-only` : ''} size={620}>
        {open && (
          <div className="stack" style={{ gap: 'var(--space-4)' }}>
            <Callout variant="warning" title="Read-only view">This is a government read-only view. No edits are permitted.</Callout>
            <div className="kv-grid">
              <div className="kv"><span className="k">Health ID</span><span className="v mono">{open.healthId}</span></div>
              <div className="kv"><span className="k">Date of Birth</span><span className="v">{open.dob}</span></div>
              <div className="kv"><span className="k">Gender / Age</span><span className="v">{open.gender}, {open.age}y</span></div>
              <div className="kv"><span className="k">Blood Group</span><span className="v">{open.bloodGroup}</span></div>
              <div className="kv"><span className="k">Phone</span><span className="v">{open.phone}</span></div>
              <div className="kv"><span className="k">Email</span><span className="v">{open.email}</span></div>
              <div className="kv"><span className="k">Allergies</span><span className="v">{(open.allergies || []).join(', ') || 'None'}</span></div>
              <div className="kv"><span className="k">Chronic Diseases</span><span className="v">{(open.chronicDiseases || []).join(', ') || 'None'}</span></div>
              <div className="kv"><span className="k">Current Medications</span><span className="v">{(open.currentMedications || []).join(', ') || 'None'}</span></div>
              <div className="kv"><span className="k">Emergency Contact</span><span className="v">{open.emergencyContact?.phone || '—'}</span></div>
            </div>

            <div>
              <h4 style={{ fontSize: 14, margin: '0 0 8px 0' }}>Existing Medical Records</h4>
              {recLoad ? <Loader /> : records && records.length ? (
                <div className="stack" style={{ gap: 8 }}>
                  {records.map((r) => (
                    <div key={r.id} className="kv" style={{ background: 'var(--surface-muted)' }}>
                      <span className="k">{r.visitDate} · {r.hospital} · {r.doctor}</span>
                      <span className="v">{r.diagnosis}</span>
                      <span className="text-sm muted">{r.treatmentProvided}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <EmptyState icon="📋" title="No records on file" />
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
