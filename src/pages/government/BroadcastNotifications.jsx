import { useState } from 'react'
import { govService } from '../../services/govApi.js'
import { useFetch } from '../../hooks/useFetch.js'
import { SectionTitle, Button, Loader, ErrorState, EmptyState, Badge, Field, Callout } from '../../components/ui.jsx'
import { broadcastPriorities, broadcastCategories, broadcastRecipients, govMock } from '../../services/govMockData.js'
import '../portal.css'

const priorityVariant = { Low: 'neutral', Medium: 'info', High: 'warning', Critical: 'danger' }

const emptyForm = {
  title: '', message: '', priority: 'Medium', category: 'Awareness',
  recipients: 'All Patients', districts: [], hospitals: [], scheduled: '',
}

export default function BroadcastNotifications() {
  const { data, error, loading } = useFetch(() => govService.broadcasts(), [])
  const [broadcasts, setBroadcasts] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [saving, setSaving] = useState(false)
  const [formError, setFormError] = useState('')
  const [done, setDone] = useState(false)

  const list = broadcasts ?? data
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))
  function setArr(k, v, checked) {
    setForm((f) => ({ ...f, [k]: checked ? [...f[k], v] : f[k].filter((x) => x !== v) }))
  }

  function submit(e) {
    e.preventDefault()
    if (!form.title.trim() || !form.message.trim()) { setFormError('Title and message are required.'); return }
    if ((form.recipients === 'Selected Districts' && form.districts.length === 0) ||
        (form.recipients === 'Selected Hospitals' && form.hospitals.length === 0)) {
      setFormError('Select at least one district / hospital for targeted broadcasts.')
      return
    }
    setSaving(true)
    setFormError('')
    const recipientsLabel =
      form.recipients === 'Selected Districts' ? form.districts.join(', ')
      : form.recipients === 'Selected Hospitals' ? form.hospitals.join(', ')
      : form.recipients
    const payload = { ...form, recipients: recipientsLabel, scheduled: form.scheduled || new Date().toISOString().slice(0, 16).replace('T', ' ') }
    govService
      .sendBroadcast(payload)
      .then(({ data: saved }) => {
        setBroadcasts((cur) => [saved, ...(cur ?? data)])
        setForm(emptyForm)
        setDone(true)
      })
      .catch((err) => setFormError(err.message || 'Could not send broadcast'))
      .finally(() => setSaving(false))
  }

  if (loading) return <Loader label="Loading broadcasts…" />
  if (error) return <ErrorState message="Could not load broadcasts." />

  return (
    <div className="stack">
      <SectionTitle
        title="Broadcast Notifications"
        subtitle="Compose and schedule announcements to patients, doctors, districts or hospitals."
      />

      <div className="grid grid-2">
        <div className="card card-pad">
          <div className="card-title">{done ? 'Broadcast scheduled' : 'Compose broadcast'}</div>
          {done ? (
            <div className="state-wrap">
              <div className="state-icon" style={{ color: 'var(--success)' }}>✓</div>
              <div className="state-title">Broadcast scheduled</div>
              <p className="muted">Your announcement has been queued (frontend only).</p>
              <Button variant="primary" onClick={() => setDone(false)}>Compose another</Button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              {formError && <div className="auth-error" style={{ marginBottom: 12 }}>{formError}</div>}
              <Field label="Title" required>
                <input className="input" value={form.title} onChange={set('title')} placeholder="e.g. Monsoon hygiene campaign" />
              </Field>
              <Field label="Message" required>
                <textarea className="textarea" value={form.message} onChange={set('message')} placeholder="Announcement body…" />
              </Field>
              <div className="grid grid-2">
                <Field label="Priority">
                  <select className="select" value={form.priority} onChange={set('priority')}>
                    {broadcastPriorities.map((p) => <option key={p}>{p}</option>)}
                  </select>
                </Field>
                <Field label="Category">
                  <select className="select" value={form.category} onChange={set('category')}>
                    {broadcastCategories.map((c) => <option key={c}>{c}</option>)}
                  </select>
                </Field>
              </div>
              <Field label="Recipients">
                <select className="select" value={form.recipients} onChange={set('recipients')}>
                  {broadcastRecipients.map((r) => <option key={r}>{r}</option>)}
                </select>
              </Field>

              {form.recipients === 'Selected Districts' && (
                <div className="stack" style={{ gap: 6, marginBottom: 12 }}>
                  <span className="field-label">Districts</span>
                  {govMock.districts.map((d) => (
                    <label key={d.id} className="row" style={{ gap: 8 }}>
                      <input type="checkbox" checked={form.districts.includes(d.name)} onChange={(e) => setArr('districts', d.name, e.target.checked)} />
                      <span>{d.name}</span>
                    </label>
                  ))}
                </div>
              )}
              {form.recipients === 'Selected Hospitals' && (
                <div className="stack" style={{ gap: 6, marginBottom: 12 }}>
                  <span className="field-label">Hospitals</span>
                  {govMock.hospitalWise.map((h) => (
                    <label key={h.label} className="row" style={{ gap: 8 }}>
                      <input type="checkbox" checked={form.hospitals.includes(h.label)} onChange={(e) => setArr('hospitals', h.label, e.target.checked)} />
                      <span>{h.label}</span>
                    </label>
                  ))}
                </div>
              )}

              <Field label="Scheduled date & time (UI only)">
                <input className="input" type="datetime-local" value={form.scheduled} onChange={set('scheduled')} />
              </Field>

              <Button type="submit" block disabled={saving}>{saving ? 'Scheduling…' : 'Schedule broadcast'}</Button>
            </form>
          )}
        </div>

        <div className="card card-pad">
          <div className="card-title">Recent broadcasts</div>
          {!list || list.length === 0 ? (
            <EmptyState icon="📨" title="No broadcasts yet" />
          ) : (
            <div className="stack" style={{ gap: 'var(--space-3)' }}>
              {list.map((b) => (
                <div key={b.id} className="list-card">
                  <div className="lc-icon" style={{ background: 'var(--primary-soft)', color: 'var(--primary)' }}>📨</div>
                  <div className="lc-body">
                    <div className="row spread" style={{ gap: 8, flexWrap: 'wrap' }}>
                      <strong className="lc-title">{b.title}</strong>
                      <div className="row" style={{ gap: 6 }}>
                        <Badge variant={priorityVariant[b.priority] || 'neutral'}>{b.priority}</Badge>
                        <Badge variant="info">{b.category}</Badge>
                        <Badge variant={b.status === 'Sent' ? 'success' : 'warning'}>{b.status}</Badge>
                      </div>
                    </div>
                    <div className="lc-sub">To: {b.recipients}</div>
                    <div className="lc-time">Scheduled: {b.scheduled}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
          <Callout variant="info" title="Frontend only">
            Broadcasts are kept in component state for this demo; no messages are actually sent.
          </Callout>
        </div>
      </div>
    </div>
  )
}
