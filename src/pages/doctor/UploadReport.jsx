import { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { reportsService } from '../../services/api.js'
import { useAuth } from '../../context/AuthContext.jsx'
import { PatientGate } from './useSelectedPatient.jsx'
import { Button, Field, Card, SectionTitle, Callout, Spinner, Badge } from '../../components/ui.jsx'
import '../portal.css'

export default function UploadReport() {
  return (
    <PatientGate>
      {(p) => <Upload patient={p} />}
    </PatientGate>
  )
}

function Upload({ patient }) {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [file, setFile] = useState(null)
  const [form, setForm] = useState({
    title: '', type: 'Lab Test', date: new Date().toISOString().slice(0, 10),
    hospital: user?.hospital || '', preview: '',
  })
  const [saving, setSaving] = useState(false)
  const [done, setDone] = useState(false)
  const [error, setError] = useState('')
  const [drag, setDrag] = useState(false)
  const inputRef = useRef(null)

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  function onFile(f) {
    setFile(f)
    if (!form.title) setForm((p) => ({ ...p, title: f.name.replace(/\.[^.]+$/, '') }))
  }

  function submit(e) {
    e.preventDefault()
    if (!file) { setError('Choose a report file to upload.'); return }
    if (!form.title.trim()) { setError('Enter a report title.'); return }
    setSaving(true)
    setError('')
    const payload = {
      patientId: patient.id,
      title: form.title,
      type: form.type,
      date: form.date,
      hospital: form.hospital,
      doctor: user?.name || 'Doctor',
      fileName: file.name,
      preview: form.preview || 'No summary provided.',
    }
    reportsService
      .upload(payload)
      .then(() => setDone(true))
      .catch((err) => setError(err.message || 'Upload failed'))
      .finally(() => setSaving(false))
  }

  if (done) {
    return (
      <div className="stack">
        <SectionTitle title="Upload Medical Report" subtitle={`${patient.fullName} · ${patient.healthId}`} />
        <Card>
          <div className="state-wrap">
            <div className="state-icon" style={{ color: 'var(--success)' }}>✓</div>
            <div className="state-title">Report uploaded</div>
            <p className="muted">The report is now associated with {patient.fullName}.</p>
            <div className="row" style={{ gap: 8, marginTop: 12 }}>
              <Button variant="ghost" onClick={() => { setDone(false); navigate('/doctor/history') }}>View history</Button>
              <Button variant="primary" onClick={() => { setDone(false); setFile(null); }}>Upload another</Button>
            </div>
          </div>
        </Card>
      </div>
    )
  }

  return (
    <div className="stack">
      <SectionTitle title="Upload Medical Report" subtitle={`${patient.fullName} · ${patient.healthId}`} />

      <form onSubmit={submit} noValidate>
        <Card>
          <div className="card-title">Report File</div>
          <div
            className={`upload-zone ${drag ? 'drag' : ''}`}
            onClick={() => inputRef.current?.click()}
            onDragOver={(e) => { e.preventDefault(); setDrag(true) }}
            onDragLeave={() => setDrag(false)}
            onDrop={(e) => { e.preventDefault(); setDrag(false); if (e.dataTransfer.files[0]) onFile(e.dataTransfer.files[0]) }}
          >
            <div className="uz-icon">⬆</div>
            {file ? (
              <div>
                <strong>{file.name}</strong>
                <div className="text-sm muted">{(file.size / 1024).toFixed(0)} KB · {file.type || 'unknown type'}</div>
              </div>
            ) : (
              <div>
                <div><strong>Click to choose</strong> or drag a file here</div>
                <div className="text-sm muted">PDF, image or document — frontend only, no actual upload occurs.</div>
              </div>
            )}
            <input ref={inputRef} type="file" hidden onChange={(e) => e.target.files[0] && onFile(e.target.files[0])} />
          </div>
        </Card>

        <Card>
          <div className="card-title">Report Details</div>
          <div className="grid grid-2">
            <Field label="Title" required>
              <input className="input" value={form.title} onChange={set('title')} placeholder="e.g. Lipid Profile" />
            </Field>
            <Field label="Type">
              <select className="select" value={form.type} onChange={set('type')}>
                {['Lab Test', 'Radiology', 'Cardiology', 'Consultation Note', 'Discharge Summary', 'Other'].map((t) => <option key={t}>{t}</option>)}
              </select>
            </Field>
            <Field label="Date"><input className="input" type="date" value={form.date} onChange={set('date')} /></Field>
            <Field label="Hospital"><input className="input" value={form.hospital} onChange={set('hospital')} /></Field>
          </div>
          <Field label="Summary / Preview text">
            <textarea className="textarea" value={form.preview} onChange={set('preview')} placeholder="A short summary that will be visible to the patient…" />
          </Field>
        </Card>

        {error && <div className="auth-error">{error}</div>}
        <div className="row" style={{ gap: 8 }}>
          <Button type="submit" disabled={saving}>{saving ? <><Spinner /> Uploading…</> : 'Upload report'}</Button>
          <Button type="button" variant="ghost" onClick={() => navigate('/doctor/patient')}>Cancel</Button>
        </div>
      </form>
    </div>
  )
}
