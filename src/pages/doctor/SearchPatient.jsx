import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { doctorService } from '../../services/api.js'
import { SectionTitle, Button, Field, Loader, ErrorState, EmptyState, Badge } from '../../components/ui.jsx'
import { useDoctorPatient } from '../../context/DoctorPatientContext.jsx'
import '../portal.css'

export default function SearchPatient() {
  const navigate = useNavigate()
  const { selectPatient } = useDoctorPatient()
  const [q, setQ] = useState('')
  const [by, setBy] = useState('healthId')
  const [results, setResults] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  function search(e) {
    e?.preventDefault?.()
    if (!q.trim()) {
      setError('Enter a search term.')
      setResults([])
      return
    }
    setError('')
    setLoading(true)
    const params = by === 'healthId' ? { healthId: q } : by === 'name' ? { name: q } : { phone: q }
    doctorService
      .searchPatients(params)
      .then(({ data }) => setResults(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }

  function open(p) {
    selectPatient(p)
    sessionStorage.setItem('docPatient', p.id)
    navigate('/doctor/patient')
  }

  return (
    <div className="stack">
      <SectionTitle title="Search Patient" subtitle="Find a patient by Health ID, name, or phone number." />

      <div className="card card-pad">
        <form className="search-bar" onSubmit={search}>
          <select className="select" style={{ flex: '0 0 160px' }} value={by} onChange={(e) => setBy(e.target.value)}>
            <option value="healthId">Health ID</option>
            <option value="name">Name</option>
            <option value="phone">Phone</option>
          </select>
          <input className="input" placeholder={by === 'healthId' ? 'AROG-IN-…' : by === 'name' ? 'Patient name' : 'Phone number'} value={q} onChange={(e) => setQ(e.target.value)} />
          <Button type="submit" disabled={loading}>{loading ? <Loader /> : 'Search'}</Button>
        </form>
        {error && <div className="auth-error">{error}</div>}
      </div>

      {results && (
        <div className="stack">
          <div className="text-sm muted">{results.length} result(s)</div>
          {results.length === 0 ? (
            <EmptyState icon="🔍" title="No matches" message="Try a different Health ID, name or phone." />
          ) : (
            <div className="records-list">
              {results.map((p) => (
                <div key={p.id} className="record-card">
                  <div className="record-card-head">
                    <div>
                      <h3 style={{ margin: 0, fontSize: 15 }}>{p.fullName}</h3>
                      <div className="text-sm muted">
                        <span className="mono">{p.healthId}</span> · {p.gender}, {p.age}y · {p.bloodGroup} · {p.phone}
                      </div>
                    </div>
                    <div className="row" style={{ gap: 6 }}>
                      {p.allergies?.length ? <Badge variant="danger">Allergies</Badge> : null}
                      {p.chronicDiseases?.length ? <Badge variant="warning">Chronic</Badge> : null}
                      <Button size="sm" variant="primary" onClick={() => open(p)}>Open record</Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
