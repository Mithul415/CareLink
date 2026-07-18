import { PatientGate } from './useSelectedPatient.jsx'
import { useFetch } from '../../hooks/useFetch.js'
import { medicationService } from '../../services/api.js'
import { SectionTitle, Loader, ErrorState, EmptyState, Badge } from '../../components/ui.jsx'
import '../portal.css'

export default function DoctorMedicationHistory() {
  return (
    <PatientGate>
      {(p) => <View patient={p} />}
    </PatientGate>
  )
}

function View({ patient }) {
  const pid = patient.id
  const { data, error, loading } = useFetch(() => medicationService.list(pid), [pid])

  return (
    <div className="stack">
      <SectionTitle title="Medication History" subtitle={`${patient.fullName} · ${patient.healthId}`} />
      {loading ? <Loader /> : error ? <ErrorState message="Could not load medications." /> : !data?.length ? <EmptyState icon="💊" title="No medications" /> : (
        <div className="grid grid-2">
          {data.map((m) => (
            <div key={m.id} className="card card-pad">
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
          ))}
        </div>
      )}
    </div>
  )
}
