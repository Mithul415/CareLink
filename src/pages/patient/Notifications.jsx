import { useState } from 'react'
import { useAuth } from '../../context/AuthContext.jsx'
import { useFetch } from '../../hooks/useFetch.js'
import { notificationsService } from '../../services/api.js'
import { SectionTitle, Loader, ErrorState, EmptyState, Badge, Button } from '../../components/ui.jsx'
import '../portal.css'

const typeMeta = {
  record: { icon: '📋', tone: 'primary' },
  report: { icon: '📄', tone: 'info' },
  appointment: { icon: '📅', tone: 'warning' },
  prescription: { icon: '💊', tone: 'teal' },
  reminder: { icon: '🔔', tone: 'neutral' },
}

function timeAgo(iso) {
  const d = (Date.now() - new Date(iso).getTime()) / 86400000
  if (d < 1) return 'Today'
  if (d < 2) return 'Yesterday'
  return `${Math.floor(d)} days ago`
}

export default function Notifications() {
  const { user } = useAuth()
  const pid = user?.id || 'p-001'
  const { data, error, loading } = useFetch(() => notificationsService.list(pid), [pid])
  const [items, setItems] = useState(null)

  const list = items ?? data
  if (loading) return <Loader label="Loading notifications…" />
  if (error) return <ErrorState message="Could not load notifications." />
  if (!list || list.length === 0) return <EmptyState icon="🔔" title="No notifications" />

  const unread = list.filter((n) => !n.read).length

  function markAll() {
    setItems(list.map((n) => ({ ...n, read: true })))
  }

  return (
    <div className="stack">
      <SectionTitle
        title="Notifications"
        subtitle={`${unread} unread · system activity about your records.`}
        action={unread > 0 ? <Button size="sm" variant="ghost" onClick={markAll}>Mark all read</Button> : null}
      />
      <div className="stack" style={{ gap: 'var(--space-3)' }}>
        {list.map((n) => {
          const m = typeMeta[n.type] || typeMeta.reminder
          return (
            <div key={n.id} className="list-card" style={{ opacity: n.read ? 0.7 : 1 }}>
              <div className={`lc-icon`} style={iconTone(m.tone)}>{m.icon}</div>
              <div className="lc-body">
                <div className="row spread" style={{ gap: 8 }}>
                  <strong className="lc-title">{n.title}</strong>
                  {!n.read && <Badge variant="primary">New</Badge>}
                </div>
                <div className="lc-sub">{n.message}</div>
                <div className="lc-time">{timeAgo(n.time)}</div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function iconTone(tone) {
  const map = {
    primary: { background: 'var(--primary-soft)', color: 'var(--primary)' },
    info: { background: 'var(--info-soft)', color: 'var(--info)' },
    warning: { background: 'var(--warning-soft)', color: 'var(--warning)' },
    teal: { background: 'var(--teal-soft)', color: 'var(--teal)' },
    neutral: { background: 'var(--surface-alt)', color: 'var(--text-muted)' },
  }
  return map[tone] || map.neutral
}
