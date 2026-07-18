import { useAuth } from '../../context/AuthContext.jsx'
import { useFetch } from '../../hooks/useFetch.js'
import { alertsService } from '../../services/api.js'
import { SectionTitle, Loader, ErrorState, EmptyState, Badge } from '../../components/ui.jsx'
import '../portal.css'

const levelMeta = {
  danger: { tone: 'danger', label: 'Critical' },
  warning: { tone: 'warning', label: 'Warning' },
  info: { tone: 'info', label: 'Info' },
}

function timeAgo(iso) {
  const d = (Date.now() - new Date(iso).getTime()) / 86400000
  if (d < 1) return 'Today'
  if (d < 2) return 'Yesterday'
  return `${Math.floor(d)} days ago`
}

export default function HealthAlerts() {
  const { user } = useAuth()
  const pid = user?.id || 'p-001'
  const { data, error, loading } = useFetch(() => alertsService.list(pid), [pid])

  if (loading) return <Loader label="Loading alerts…" />
  if (error) return <ErrorState message="Could not load health alerts." />
  if (!data || data.length === 0) return <EmptyState icon="⚠" title="No active alerts" message="You’re all caught up." />

  return (
    <div className="stack">
      <SectionTitle title="Health Alerts" subtitle="Important warnings and reminders about your care." />
      <div className="stack" style={{ gap: 'var(--space-3)' }}>
        {data.map((a) => {
          const m = levelMeta[a.level] || levelMeta.info
          return (
            <div key={a.id} className="list-card" style={borderTone(a.level)}>
              <div className="lc-icon" style={iconTone(a.level)}>{a.level === 'danger' ? '⛔' : a.level === 'warning' ? '⚠' : 'ℹ'}</div>
              <div className="lc-body">
                <div className="row spread" style={{ gap: 8 }}>
                  <strong className="lc-title">{a.title}</strong>
                  <Badge variant={m.tone}>{m.label} · {a.category}</Badge>
                </div>
                <div className="lc-sub">{a.message}</div>
                <div className="lc-time">{timeAgo(a.time)}</div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function borderTone(level) {
  const map = {
    danger: { borderLeft: '4px solid var(--danger)' },
    warning: { borderLeft: '4px solid var(--warning)' },
    info: { borderLeft: '4px solid var(--info)' },
  }
  return map[level] || {}
}
function iconTone(level) {
  const map = {
    danger: { background: 'var(--danger-soft)', color: 'var(--danger)' },
    warning: { background: 'var(--warning-soft)', color: 'var(--warning)' },
    info: { background: 'var(--info-soft)', color: 'var(--info)' },
  }
  return map[level] || map.info
}
