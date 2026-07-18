import { useAuth } from '../../context/AuthContext.jsx'
import { useFetch } from '../../hooks/useFetch.js'
import { medicationService } from '../../services/api.js'
import { SectionTitle, Loader, ErrorState, EmptyState, Badge } from '../../components/ui.jsx'
import '../portal.css'

export default function MedicationHistory() {
  const { user } = useAuth()
  const pid = user?.id || 'p-001'
  const { data, error, loading } = useFetch(() => medicationService.list(pid), [pid])

  if (loading) return <Loader label="Loading medications…" />
  if (error) return <ErrorState message="Could not load medication history." />
  if (!data || data.length === 0) return <EmptyState icon="💊" title="No medications on file" />

  const active = data.filter((m) => m.status === 'Active')
  const past = data.filter((m) => m.status !== 'Active')

  return (
    <div className="stack">
      <SectionTitle title="Medication History" subtitle="All prescribed medicines, active and past." />

      {active.length > 0 && (
        <div className="stack">
          <h3 style={{ fontSize: 16, margin: 0 }}>Active <Badge variant="success">{active.length}</Badge></h3>
          <div className="grid grid-2">
            {active.map((m) => <MedCard key={m.id} m={m} />)}
          </div>
        </div>
      )}

      {past.length > 0 && (
        <div className="stack">
          <h3 style={{ fontSize: 16, margin: 0 }}>Past</h3>
          <div className="grid grid-2">
            {past.map((m) => <MedCard key={m.id} m={m} />)}
          </div>
        </div>
      )}
    </div>
  )
}

function MedCard({ m }) {
  return (
    <div className="card card-pad">
      <div className="row spread" style={{ marginBottom: 10 }}>
        <strong style={{ fontSize: 16 }}>{m.name}</strong>
        <Badge variant={m.status === 'Active' ? 'success' : 'neutral'}>{m.status}</Badge>
      </div>
      <div className="kv-grid">
        <div className="kv"><span className="k">Dosage</span><span className="v">{m.dosage}</span></div>
        <div className="kv"><span className="k">Frequency</span><span className="v">{m.frequency}</span></div>
        <div className="kv"><span className="k">Duration</span><span className="v">{m.duration}</span></div>
        <div className="kv"><span className="k">Doctor</span><span className="v">{m.doctor}</span></div>
        <div className="kv"><span className="k">Start</span><span className="v">{m.startDate}</span></div>
        <div className="kv"><span className="k">End</span><span className="v">{m.endDate || '—'}</span></div>
      </div>
    </div>
  )
}
