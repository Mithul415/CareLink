import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { recordsService } from '../../services/api.js'
import { useAuth } from '../../context/AuthContext.jsx'
import { PatientGate } from './useSelectedPatient.jsx'
import { Button, Field, Card, SectionTitle, Callout, Spinner, Badge } from '../../components/ui.jsx'
import '../portal.css'

function medicinesList(s) {
  return s.split('\n').map((x) => x.trim()).filter(Boolean)
}
function arrFromCSV(s) {
  return s.split(',').map((x) => x.trim()).filter(Boolean)
}

export default function AddMedicalRecord() {
  return (
    <PatientGate>
      {(p) => <Form patient={p} />}
    </PatientGate>
  )
}

function Form({ patient }) {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({
    visitDate: new Date().toISOString().slice(0, 10),
    hospital: user?.hospital || '',
    department: '',
    diagnosis: '',
    symptoms: '',
    vitalsBP: '', vitalsPulse: '', vitalsTemp: '', vitalsSpO2: '',
    treatment: '',
    medicines: '',
    labTests: '',
    followUpDate: '',
    notes: '',
  })
  const [touched, setTouched] = useState({})
  const [saving, setSaving] = useState(false)
  const [done, setDone] = useState(false)
  const [error, setError] = useState('')

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const errs = {
    visitDate: !form.visitDate ? 'Required' : '',
    hospital: !form.hospital ? 'Required' : '',
    department: !form.department ? 'Required' : '',
    diagnosis: !form.diagnosis.trim() ? 'Required' : '',
    treatment: !form.treatment.trim() ? 'Required' : '',
  }

  function submit(e) {
    e.preventDefault()
    setTouched(Object.keys(errs).reduce((a, k) => ({ ...a, [k]: true }), {}))
    if (Object.values(errs).some(Boolean)) return
    setSaving(true)
    setError('')
    const payload = {
      patientId: patient.id,
      visitDate: form.visitDate,
      hospital: form.hospital,
      doctor: user?.name || 'Doctor',
      department: form.department,
      diagnosis: form.diagnosis,
      symptoms: arrFromCSV(form.symptoms),
      treatmentProvided: form.treatment,
      medicines: medicinesList(form.medicines),
      labResults: form.labTests,
      followUp: form.followUpDate ? `Follow-up on ${form.followUpDate}` : '',
      attachedReports: [],
      notes: form.notes,
      vitals: {
        bp: form.vitalsBP, pulse: form.vitalsPulse, temp: form.vitalsTemp, spo2: form.vitalsSpO2,
      },
    }
    recordsService
      .add(payload)
      .then(() => setDone(true))
      .catch((err) => setError(err.message || 'Could not save record'))
      .finally(() => setSaving(false))
  }

  if (done) {
    return (
      <div className="stack">
        <SectionTitle title="Add Medical Record" subtitle={`${patient.fullName} · ${patient.healthId}`} />
        <Card>
          <div className="state-wrap">
            <div className="state-icon" style={{ color: 'var(--success)' }}>✓</div>
            <div className="state-title">Record appended successfully</div>
            <p className="muted">Medical records are append-only — this entry cannot be edited or deleted.</p>
            <div className="row" style={{ gap: 8, marginTop: 12 }}>
              <Button variant="ghost" onClick={() => { setDone(false); navigate('/doctor/history') }}>View history</Button>
              <Button variant="primary" onClick={() => { setDone(false); setTouched({}) }}>Add another</Button>
            </div>
          </div>
        </Card>
      </div>
    )
  }

  return (
    <div className="stack">
      <SectionTitle title="Add Medical Record" subtitle={`${patient.fullName} · ${patient.healthId} · append-only`} />
      <Callout variant="warning" title="Append-only">
        Once saved, a record cannot be edited or deleted. Verify the details before submitting.
      </Callout>

      <form onSubmit={submit} noValidate>
        <Card>
          <div className="card-title">Visit Details</div>
          <div className="grid grid-2">
            <Field label="Visit Date" required error={touched.visitDate && errs.visitDate}>
              <input className="input" type="date" value={form.visitDate} onChange={set('visitDate')} />
            </Field>
            <Field label="Hospital" required error={touched.hospital && errs.hospital}>
              <input className="input" value={form.hospital} onChange={set('hospital')} />
            </Field>
            <Field label="Department" required error={touched.department && errs.department}>
              <input className="input" value={form.department} onChange={set('department')} placeholder="e.g. Cardiology" />
            </Field>
            <Field label="Diagnosis" required error={touched.diagnosis && errs.diagnosis}>
              <input className="input" value={form.diagnosis} onChange={set('diagnosis')} />
            </Field>
            <Field label="Symptoms (comma separated)">
              <input className="input" value={form.symptoms} onChange={set('symptoms')} placeholder="Fever, cough, fatigue" />
            </Field>
            <Field label="Follow-up Date">
              <input className="input" type="date" value={form.followUpDate} onChange={set('followUpDate')} />
            </Field>
          </div>
        </Card>

        <Card>
          <div className="card-title">Vital Signs</div>
          <div className="grid grid-4">
            <Field label="BP (mmHg)"><input className="input" value={form.vitalsBP} onChange={set('vitalsBP')} placeholder="120/80" /></Field>
            <Field label="Pulse (bpm)"><input className="input" value={form.vitalsPulse} onChange={set('vitalsPulse')} placeholder="78" /></Field>
            <Field label="Temp (°C)"><input className="input" value={form.vitalsTemp} onChange={set('vitalsTemp')} placeholder="98.6" /></Field>
            <Field label="SpO₂ (%)"><input className="input" value={form.vitalsSpO2} onChange={set('vitalsSpO2')} placeholder="98" /></Field>
          </div>
        </Card>

        <Card>
          <div className="card-title">Treatment & Medication</div>
          <div className="stack" style={{ gap: 'var(--space-4)' }}>
            <Field label="Treatment Provided" required error={touched.treatment && errs.treatment}>
              <textarea className="textarea" value={form.treatment} onChange={set('treatment')} />
            </Field>
            <Field label="Medicines Prescribed (one per line)">
              <textarea className="textarea" value={form.medicines} onChange={set('medicines')} placeholder={'Amlodipine 5mg (1x/day)\nParacetamol 650mg (3x/day x5 days)'} />
            </Field>
            <Field label="Lab Tests Ordered / Results">
              <textarea className="textarea" value={form.labTests} onChange={set('labTests')} placeholder="CBC, lipid profile…" />
            </Field>
            <Field label="Additional Notes">
              <textarea className="textarea" value={form.notes} onChange={set('notes')} />
            </Field>
          </div>
        </Card>

        {error && <div className="auth-error">{error}</div>}
        <div className="row" style={{ gap: 8 }}>
          <Button type="submit" disabled={saving}>{saving ? <><Spinner /> Saving…</> : 'Append record'}</Button>
          <Button type="button" variant="ghost" onClick={() => navigate('/doctor/patient')}>Cancel</Button>
        </div>
      </form>
    </div>
  )
}
