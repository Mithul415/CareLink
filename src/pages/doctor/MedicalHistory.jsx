import { useNavigate } from 'react-router-dom'
import { PatientGate, useSelectedPatient } from './useSelectedPatient.jsx'
import { useFetch } from '../../hooks/useFetch.js'
import { recordsService, reportsService } from '../../services/api.js'
import { Card, SectionTitle, Loader, ErrorState, EmptyState, Table, Badge, Button } from '../../components/ui.jsx'
import '../portal.css'

export default function MedicalHistory() {
  const navigate = useNavigate()
  const { patient } = useSelectedPatient()

  return (
    <PatientGate>
      {(p) => <HistoryView patient={p} />}
    </PatientGate>
  )
}

function HistoryView({ patient }) {
  const pid = patient.id
  const navigate = useNavigate()
  const { data: records, error: rErr, loading: rLoad } = useFetch(() => recordsService.list(pid), [pid])
  const { data: reports } = useFetch(() => reportsService.list(pid), [pid])

  return (
    <div className="stack">
      <SectionTitle
        title="Medical History"
        subtitle={`${patient.fullName} · ${patient.healthId}`}
        action={<Button size="sm" variant="primary" onClick={() => navigate('/doctor/add-record')}>Add record</Button>}
      />

      <Card>
        <div className="card-title">Consultations</div>
        {rLoad ? <Loader /> : rErr ? <ErrorState message="Could not load records." /> : !records?.length ? <EmptyState icon="📋" title="No records" /> : (
          <Table
            columns={[
              { key: 'visitDate', label: 'Visit Date' },
              { key: 'hospital', label: 'Hospital' },
              { key: 'doctor', label: 'Doctor' },
              { key: 'department', label: 'Dept', render: (r) => <Badge variant="primary">{r.department}</Badge> },
              { key: 'diagnosis', label: 'Diagnosis' },
              { key: 'treatmentProvided', label: 'Treatment' },
            ]}
            rows={records}
          />
        )}
      </Card>

      <Card>
        <div className="card-title">Reports</div>
        {!reports ? <Loader /> : reports.length === 0 ? <EmptyState icon="📄" title="No reports" /> : (
          <Table
            columns={[
              { key: 'date', label: 'Date' },
              { key: 'title', label: 'Report' },
              { key: 'type', label: 'Type', render: (r) => <Badge variant="info">{r.type}</Badge> },
              { key: 'hospital', label: 'Hospital' },
              { key: 'doctor', label: 'Doctor' },
            ]}
            rows={reports}
          />
        )}
      </Card>
    </div>
  )
}
