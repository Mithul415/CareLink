import { useState } from 'react'
import { govService } from '../../services/govApi.js'
import { useFetch } from '../../hooks/useFetch.js'
import { SectionTitle, Button, Loader, ErrorState, EmptyState, Badge, Modal, Field, Callout } from '../../components/ui.jsx'
import { alertCategories, alertSeverities, govMock } from '../../services/govMockData.js'
import '../portal.css'

const sevVariant = { danger: 'danger', warning: 'warning', info: 'info' }
const sevIcon = { danger: '⛔', warning: '⚠', info: 'ℹ' }

const emptyForm = { title: '', category: 'Disease', severity: 'warning', district: 'All Districts', message: '' }

export default function HealthAlertManagement() {
  const { data, error, loading } = useFetch(() => govService.alerts(), [])
  const [alerts, setAlerts] = useState(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [saving, setSaving] = useState(false)
  const [formError, setFormError] = useState('')

  const list = alerts ?? data

  function openNew() { setEditing(null); setForm(emptyForm); setFormError(''); setModalOpen(true) }
  function openEdit(a) { setEditing(a); setForm({ title: a.title, category: a.category, severity: a.severity, district: a.district, message: a.message }); setFormError(''); setModalOpen(true) }

  function set(k) { return (e) => setForm((f) => ({ ...f, [k]: e.target.value })) }

  function save(e) {
    e.preventDefault()
    if (!form.title.trim() || !form.message.trim()) { setFormError('Title and message are required.'); return }
    setSaving(true)
    setFormError('')
    const payload = { ...form, active: editing?.active ?? true, date: editing?.date || new Date().toISOString().slice(0, 10) }
    const op = editing ? govService.updateAlert(editing.id, payload) : govService.createAlert(payload)
    op
      .then(({ data: saved }) => {
        setAlerts((cur) => {
          const base = cur ?? data
          return editing ? base.map((a) => (a.id === editing.id ? saved : a)) : [saved, ...base]
        })
        setModalOpen(false)
      })
      .catch((err) => setFormError(err.message || 'Could not save alert'))
      .finally(() => setSaving(false))
  }

  function toggleActive(a) {
    const updated = { ...a, active: !a.active }
    govService.updateAlert(a.id, updated).then(({ data: saved }) => {
      setAlerts((cur) => (cur ?? data).map((x) => (x.id === a.id ? saved : x)))
    })
  }

  if (loading) return <Loader label="Loading health alerts…" />
  if (error) return <ErrorState message="Could not load health alerts." />

  return (
    <div className="stack">
      <SectionTitle
        title="Health Alert Management"
        subtitle="Create, edit and toggle public health alerts (frontend only)."
        action={<Button variant="primary" onClick={openNew}>+ New Alert</Button>}
      />

      {!list || list.length === 0 ? (
        <EmptyState icon="⚠" title="No alerts yet" message="Create your first public health alert." />
      ) : (
        <div className="stack" style={{ gap: 'var(--space-3)' }}>
          {list.map((a) => (
            <div key={a.id} className="list-card" style={{ borderLeft: `4px solid var(--${a.severity === 'danger' ? 'danger' : a.severity === 'warning' ? 'warning' : 'info'})`, opacity: a.active ? 1 : 0.6 }}>
              <div className="lc-icon" style={{ background: `var(--${a.severity === 'danger' ? 'danger' : a.severity === 'warning' ? 'warning' : 'info'}-soft)`, color: `var(--${a.severity === 'danger' ? 'danger' : a.severity === 'warning' ? 'warning' : 'info'})` }}>{sevIcon[a.severity]}</div>
              <div className="lc-body">
                <div className="row spread" style={{ gap: 8, flexWrap: 'wrap' }}>
                  <strong className="lc-title">{a.title}</strong>
                  <div className="row" style={{ gap: 6 }}>
                    <Badge variant={sevVariant[a.severity]}>{a.category}</Badge>
                    <Badge variant="neutral">{a.district}</Badge>
                    <Badge variant={a.active ? 'success' : 'neutral'}>{a.active ? 'Active' : 'Inactive'}</Badge>
                  </div>
                </div>
                <div className="lc-sub">{a.message}</div>
                <div className="lc-time">Issued {a.date}</div>
              </div>
              <div className="row" style={{ gap: 6, alignSelf: 'center' }}>
                <Button size="sm" variant="ghost" onClick={() => openEdit(a)}>Edit</Button>
                <Button size="sm" variant={a.active ? 'danger' : 'primary'} onClick={() => toggleActive(a)}>{a.active ? 'Deactivate' : 'Activate'}</Button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? 'Edit Alert' : 'New Health Alert'}
        size={560}
        footer={
          <>
            <Button variant="ghost" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button onClick={save} disabled={saving}>{saving ? 'Saving…' : editing ? 'Save changes' : 'Create alert'}</Button>
          </>
        }
      >
        <form onSubmit={save} noValidate>
          {formError && <div className="auth-error" style={{ marginBottom: 12 }}>{formError}</div>}
          <Field label="Title" required>
            <input className="input" value={form.title} onChange={set('title')} />
          </Field>
          <div className="grid grid-2">
            <Field label="Category">
              <select className="select" value={form.category} onChange={set('category')}>
                {alertCategories.map((c) => <option key={c}>{c}</option>)}
              </select>
            </Field>
            <Field label="Severity">
              <select className="select" value={form.severity} onChange={set('severity')}>
                {alertSeverities.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
              </select>
            </Field>
          </div>
          <Field label="District">
            <select className="select" value={form.district} onChange={set('district')}>
              <option>All Districts</option>
              {govMock.districts.map((d) => <option key={d.id}>{d.name}</option>)}
            </select>
          </Field>
          <Field label="Message" required>
            <textarea className="textarea" value={form.message} onChange={set('message')} />
          </Field>
          {editing && (
            <Callout variant="info" title="Frontend only">
              Edits are stored in component state for this demo; no backend is involved.
            </Callout>
          )}
        </form>
      </Modal>
    </div>
  )
}
