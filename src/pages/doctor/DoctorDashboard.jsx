import { useAuth } from '../../context/AuthContext.jsx'
import { useFetch } from '../../hooks/useFetch.js'
import { doctorService } from '../../services/api.js'
import { Link } from 'react-router-dom'
import { Card, SectionTitle, Loader, ErrorState, Button } from '../../components/ui.jsx'
import StatCard from '../../components/StatCard.jsx'
import '../portal.css'

export default function DoctorDashboard() {
  const { user } = useAuth()
  const { data, loading, error } = useFetch(() => doctorService.searchPatients({}), [])

  return (
    <div className="stack">
      <div className="row spread" style={{ flexWrap: 'wrap', gap: 'var(--space-3)' }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 24 }}>Welcome, {user?.name || 'Doctor'}</h1>
          <p className="muted" style={{ margin: '4px 0 0 0' }}>{user?.specialty} · {user?.hospital}</p>
        </div>
        <div className="row" style={{ gap: 8 }}>
          <Link to="/doctor/scan"><Button variant="primary">Scan QR</Button></Link>
          <Link to="/doctor/search"><Button variant="ghost">Search patient</Button></Link>
        </div>
      </div>

      <div className="grid grid-4">
        <StatCard icon="👥" tone="primary" value={data?.length ?? '—'} label="Enrolled patients" />
        <StatCard icon="🩺" tone="teal" value="—" label="Today’s appointments" />
        <StatCard icon="📋" tone="info" value="—" label="Records added (wk)" />
        <StatCard icon="📄" tone="warning" value="—" label="Reports uploaded (wk)" />
      </div>

      <Card>
        <SectionTitle title="Quick actions" />
        <div className="icon-grid">
          <Link to="/doctor/scan" className="quick-link"><div className="ql-icon">📷</div><strong>Scan Patient QR</strong><span>Open scanner</span></Link>
          <Link to="/doctor/search" className="quick-link"><div className="ql-icon">🔍</div><strong>Search Patient</strong><span>By ID, name, phone</span></Link>
          <Link to="/doctor/add-record" className="quick-link"><div className="ql-icon">📋</div><strong>Add Medical Record</strong><span>Append a visit</span></Link>
          <Link to="/doctor/upload-report" className="quick-link"><div className="ql-icon">⬆</div><strong>Upload Report</strong><span>Attach to patient</span></Link>
          <Link to="/doctor/translator" className="quick-link"><div className="ql-icon">🌐</div><strong>Translator</strong><span>Medical instructions</span></Link>
        </div>
      </Card>

      <Card>
        <div className="card-title">Recently looked up patients</div>
        {loading ? <Loader /> : error ? <ErrorState message="Could not load patients." /> : (
          <div className="records-list">
            {(data || []).slice(0, 4).map((p) => (
              <div key={p.id} className="record-card">
                <div className="record-card-head">
                  <div>
                    <h3 style={{ margin: 0, fontSize: 15 }}>{p.fullName}</h3>
                    <div className="text-sm muted">{p.healthId} · {p.bloodGroup} · {p.phone}</div>
                  </div>
                  <Link to="/doctor/patient"><Button size="sm" variant="ghost" onClick={() => sessionStorage.setItem('docPatient', p.id)}>Open</Button></Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  )
}
