import { useFetch } from '../../hooks/useFetch.js'
import { govService } from '../../services/govApi.js'
import { SectionTitle, Loader, ErrorState, Table, Badge } from '../../components/ui.jsx'
import StatCard from '../../components/StatCard.jsx'
import { ChartCard, Donut, BarChart, HBarChart, chartColors } from '../../components/charts/Charts.jsx'
import '../portal.css'

export default function PatientAnalytics() {
  const { data, loading, error } = useFetch(() => govService.patientAnalytics(), [])

  if (loading) return <Loader label="Loading patient analytics…" />
  if (error) return <ErrorState message="Could not load patient analytics." />
  if (!data) return null

  return (
    <div className="stack">
      <SectionTitle
        title="Patient Analytics"
        subtitle="Demographic and clinical breakdown of all registered patients."
      />

      <div className="grid grid-4">
        <StatCard icon="👥" tone="primary" value={data.total.toLocaleString()} label="Total Patients" />
        <StatCard icon="✚" tone="success" value={data.newRegistrations.toLocaleString()} label="New (30 days)" />
        <StatCard icon="🩸" tone="danger" value={data.bloodGroups.length} label="Blood Groups" />
        <StatCard icon="🛡️" tone="info" value={`${Math.round((data.insurance[0].value / (data.insurance[0].value + data.insurance[1].value)) * 100)}%`} label="Insurance Coverage" />
      </div>

      <div className="grid grid-3">
        <ChartCard title="Age Distribution" sub="By age band">
          <BarChart data={data.ageGroups} />
        </ChartCard>
        <ChartCard title="Gender Ratio" sub="All patients">
          <Donut data={data.gender} centerValue={data.total.toLocaleString()} centerLabel="Patients" />
        </ChartCard>
        <ChartCard title="Blood Group Statistics" sub="Distribution">
          <HBarChart data={data.bloodGroups} />
        </ChartCard>
      </div>

      <div className="grid grid-2">
        <ChartCard title="Chronic Disease Distribution" sub="Most common conditions">
          <HBarChart data={data.commonDiseases} color={chartColors[3]} />
        </ChartCard>
        <ChartCard title="Insurance Coverage" sub="Insured vs uninsured patients">
          <Donut
            data={data.insurance}
            centerValue={`${Math.round((data.insurance[0].value / (data.insurance[0].value + data.insurance[1].value)) * 100)}%`}
            centerLabel="Insured"
          />
        </ChartCard>
      </div>

      <ChartCard title="Disability Statistics" sub="Reported disabilities across patients">
        <Donut data={data.disability} centerValue={data.disability[0].value.toLocaleString()} centerLabel="None reported" />
      </ChartCard>

      <ChartCard title="Age Group Detail" sub="Tabular breakdown">
        <Table
          columns={[
            { key: 'label', label: 'Age Band' },
            { key: 'value', label: 'Patients', render: (r) => r.value.toLocaleString() },
            { key: 'pct', label: 'Share', render: (r) => <Badge variant="primary">{((r.value / data.total) * 100).toFixed(1)}%</Badge> },
          ]}
          rows={data.ageGroups.map((a) => ({ id: a.label, ...a }))}
        />
      </ChartCard>
    </div>
  )
}
