import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'
import { useFetch } from '../../hooks/useFetch.js'
import { recordsService, treatmentService, medicationService, reportsService, alertsService, notificationsService } from '../../services/api.js'
import { Card, SectionTitle, Loader, ErrorState, Badge, Button } from '../../components/ui.jsx'
import StatCard from '../../components/StatCard.jsx'
import HealthIdCard from '../../components/HealthIdCard.jsx'
import { Modal } from '../../components/ui.jsx'
import { useState } from 'react'

export default function PatientDashboard() {
  const { user } = useAuth()
  const pid = user?.id || 'p-001'
  const { data: records, error: recErr } = useFetch(() => recordsService.list(pid), [pid])
  const { data: meds, error: medErr } = useFetch(() => medicationService.list(pid), [pid])
  const { data: reports } = useFetch(() => reportsService.list(pid), [pid])
  const { data: alerts } = useFetch(() => alertsService.list(pid), [pid])
  const { data: notifs } = useFetch(() => notificationsService.list(pid), [pid])
  const [qrOpen, setQrOpen] = useState(false)

  const activeMeds = (meds || []).filter((m) => m.status === 'Active').length
  const unread = (notifs || []).filter((n) => !n.read).length

  return (
    <div className="stack">
      <div className="row spread" style={{ flexWrap: 'wrap', gap: 'var(--space-3)' }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 24 }}>Welcome, {user?.fullName?.split(' ')[0] || 'Patient'}</h1>
          <p className="muted" style={{ margin: '4px 0 0 0' }}>Here’s a quick overview of your health.</p>
        </div>
        <Button variant="primary" onClick={() => setQrOpen(true)}> Show my QR Health ID</Button>
      </div>

      <div className="grid grid-4">
        <StatCard icon="📋" tone="primary" value={records?.length ?? '—'} label="Medical Records" />
        <StatCard icon="💊" tone="teal" value={activeMeds || '—'} label="Active Medications" />
        <StatCard icon="📄" tone="info" value={reports?.length ?? '—'} label="Reports on file" />
        <StatCard icon="🔔" tone="warning" value={unread || 0} label="Unread notifications" />
      </div>

      <HealthIdCard patient={user} compact />

      <div className="grid grid-3">
        <Card>
          <div className="card-title">Recent Alerts</div>
          {alerts ? (
            alerts.slice(0, 3).map((a) => (
              <div key={a.id} style={{ marginBottom: 12 }}>
                <div className="row" style={{ gap: 8, marginBottom: 2 }}>
                  <Badge variant={a.level === 'danger' ? 'danger' : a.level === 'warning' ? 'warning' : 'info'}>{a.category}</Badge>
                  <strong style={{ fontSize: 13 }}>{a.title}</strong>
                </div>
                <div className="text-sm muted">{a.message}</div>
              </div>
            ))
          ) : <Loader />}
          <Link to="/portal/alerts" className="text-sm" style={{ marginTop: 8, display: 'inline-block' }}>View all alerts →</Link>
        </Card>

        <Card>
          <div className="card-title">Active Medications</div>
          {meds ? (
            meds.filter((m) => m.status === 'Active').map((m) => (
              <div key={m.id} style={{ marginBottom: 10 }}>
                <strong style={{ fontSize: 14 }}>{m.name}</strong> <span className="muted text-sm">{m.dosage}</span>
                <div className="text-sm muted">{m.frequency} · since {m.startDate}</div>
              </div>
            ))
          ) : medErr ? (
            <ErrorState message="Could not load medications." />
          ) : (
            <Loader />
          )}
          <Link to="/portal/medications" className="text-sm" style={{ marginTop: 8, display: 'inline-block' }}>View all →</Link>
        </Card>

        <Card>
          <div className="card-title">Recent Notifications</div>
          {notifs ? (
            notifs.slice(0, 3).map((n) => (
              <div key={n.id} style={{ marginBottom: 10 }}>
                <strong style={{ fontSize: 13 }}>{n.title}</strong>
                <div className="text-sm muted">{n.message}</div>
              </div>
            ))
          ) : <Loader />}
          <Link to="/portal/notifications" className="text-sm" style={{ marginTop: 8, display: 'inline-block' }}>View all →</Link>
        </Card>
      </div>

      <Card>
        <div className="card-title">Latest Medical Records</div>
        {records ? (
          records.length ? (
            <div className="records-list">
              {records.slice(0, 2).map((r) => (
                <div key={r.id} className="record-card">
                  <div className="record-card-head">
                    <div>
                      <h3>{r.diagnosis}</h3>
                      <div className="text-sm muted">{r.visitDate} · {r.hospital} · {r.doctor}</div>
                    </div>
                    <Badge variant="primary">{r.department}</Badge>
                  </div>
                  <div className="record-card-grid">
                    <div><span className="k" style={kvK}>Symptoms</span><div>{r.symptoms.join(', ')}</div></div>
                    <div><span className="k" style={kvK}>Treatment</span><div>{r.treatmentProvided}</div></div>
                  </div>
                </div>
              ))}
            </div>
          ) : <ErrorState message="No records yet." />
        ) : recErr ? <ErrorState message="Could not load records." /> : <Loader />}
        <Link to="/portal/records" className="text-sm" style={{ marginTop: 12, display: 'inline-block' }}>View all records →</Link>
      </Card>

      <Modal open={qrOpen} onClose={() => setQrOpen(false)} title="Your QR Health ID" size={460}>
        <HealthIdCard patient={user} />
      </Modal>
    </div>
  )
}

const kvK = { display: 'block', fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-subtle)', fontWeight: 600, marginBottom: 3 }
