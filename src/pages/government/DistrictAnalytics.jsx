import { useEffect, useState } from 'react'
import { govService } from '../../services/govApi.js'
import { SectionTitle, Loader, ErrorState, Badge } from '../../components/ui.jsx'
import StatCard from '../../components/StatCard.jsx'
import { ChartCard, HBarChart } from '../../components/charts/Charts.jsx'
import { govMock } from '../../services/govMockData.js'
import '../portal.css'

export default function DistrictAnalytics() {
  const [districtId, setDistrictId] = useState(govMock.districts[0].id)
  const [district, setDistrict] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let active = true
    setLoading(true)
    setError(null)
    govService
      .districtDetail(districtId)
      .then(({ data }) => { if (active) setDistrict(data) })
      .catch((err) => { if (active) setError(err) })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [districtId])

  return (
    <div className="stack">
      <SectionTitle
        title="District Analytics"
        subtitle="Healthcare analytics grouped by district. Select a district to update the dashboard."
        action={
          <select className="select" style={{ width: 220 }} value={districtId} onChange={(e) => setDistrictId(e.target.value)}>
            {govMock.districts.map((d) => (
              <option key={d.id} value={d.id}>{d.name}</option>
            ))}
          </select>
        }
      />

      {loading ? <Loader label="Loading district…" /> : error ? <ErrorState message="Could not load district." /> : district && (
        <>
          <div className="grid grid-4">
            <StatCard icon="👥" tone="primary" value={district.patients.toLocaleString()} label="Patients" />
            <StatCard icon="🏥" tone="info" value={district.hospitals} label="Hospitals" />
            <StatCard icon="🩺" tone="teal" value={district.doctors} label="Doctors" />
            <StatCard icon="📋" tone="primary" value={district.records.toLocaleString()} label="Medical Records" />
            <StatCard icon="⚠" tone="danger" value={district.alerts} label="Health Alerts Issued" />
            <StatCard icon="💉" tone="success" value={`${district.vaccination}%`} label="Vaccination Coverage" />
            <StatCard icon="🚑" tone="warning" value={district.emergency} label="Emergency Cases" />
            <StatCard icon="🦠" tone="info" value={district.commonDiseases.length} label="Top Diseases" />
          </div>

          <div className="grid grid-2">
            <ChartCard title="Most Common Diseases" sub={`${district.name} · reported cases`}>
              <HBarChart
                data={govMock.commonDiseases.slice(0, 3).map((d, i) => ({ label: district.commonDiseases[i] || d.label, value: d.value }))}
              />
            </ChartCard>
            <ChartCard title="Vaccination & Emergency" sub="Placeholder coverage indicators">
              <HBarChart
                data={[
                  { label: 'Vaccination coverage', value: district.vaccination },
                  { label: 'Emergency cases', value: district.emergency },
                ]}
              />
            </ChartCard>
          </div>

          <ChartCard title="District Highlights" sub="Key indicators">
            <div className="kv-grid">
              <div className="kv"><span className="k">District</span><span className="v">{district.name}</span></div>
              <div className="kv"><span className="k">Patients</span><span className="v">{district.patients.toLocaleString()}</span></div>
              <div className="kv"><span className="k">Hospitals</span><span className="v">{district.hospitals}</span></div>
              <div className="kv"><span className="k">Doctors</span><span className="v">{district.doctors}</span></div>
              <div className="kv"><span className="k">Records</span><span className="v">{district.records.toLocaleString()}</span></div>
              <div className="kv"><span className="k">Alerts</span><span className="v">{district.alerts}</span></div>
              <div className="kv"><span className="k">Vaccination</span><span className="v">{district.vaccination}%</span></div>
              <div className="kv"><span className="k">Emergency</span><span className="v">{district.emergency}</span></div>
            </div>
          </ChartCard>

          <ChartCard title="Top Diseases" sub="Categorised">
            <div className="tag-row">
              {district.commonDiseases.map((d) => <Badge key={d} variant="warning">{d}</Badge>)}
            </div>
          </ChartCard>
        </>
      )}
    </div>
  )
}
