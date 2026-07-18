import { useFetch } from '../../hooks/useFetch.js'
import { govService } from '../../services/govApi.js'
import { SectionTitle, Loader, ErrorState, Table, Badge } from '../../components/ui.jsx'
import StatCard from '../../components/StatCard.jsx'
import { ChartCard, Donut, LineChart, UtilizationBars, HBarChart, chartColors } from '../../components/charts/Charts.jsx'
import '../portal.css'

export default function HealthStatistics() {
  const { data, loading, error } = useFetch(() => govService.healthStats(), [])

  if (loading) return <Loader label="Loading health statistics…" />
  if (error) return <ErrorState message="Could not load health statistics." />
  if (!data) return null

  return (
    <div className="stack">
      <SectionTitle
        title="Health Statistics"
        subtitle="National / state-level healthcare insights and trends."
      />

      <div className="grid grid-4">
        <StatCard icon="♻" tone="success" value={`${data.recovery.recoveryRate}%`} label="Recovery Rate" />
        <StatCard icon="📅" tone="primary" value={data.recovery.avgVisits} label="Avg Visits / Patient" />
        <StatCard icon="⏱" tone="info" value={`${data.recovery.avgTreatmentDays}d`} label="Avg Treatment Duration" />
        <StatCard icon="⚰" tone="danger" value={`${data.mortalityRate}/1000`} label="Mortality Rate" />
      </div>

      <ChartCard title="Disease Trends" sub="Monthly case counts for tracked diseases">
        <LineChart
          labels={data.diseaseTrends.map((d) => d.label)}
          series={[
            { name: 'Dengue', color: chartColors[3], values: data.diseaseTrends.map((d) => d.dengue) },
            { name: 'Typhoid', color: chartColors[2], values: data.diseaseTrends.map((d) => d.typhoid) },
            { name: 'Flu', color: chartColors[0], values: data.diseaseTrends.map((d) => d.flu) },
          ]}
        />
      </ChartCard>

      <div className="grid grid-2">
        <ChartCard title="Seasonal Disease Patterns" sub="Most common condition by season">
          <Table
            columns={[
              { key: 'season', label: 'Season' },
              { key: 'top', label: 'Top Condition' },
              { key: 'cases', label: 'Cases', render: (r) => r.cases.toLocaleString() },
            ]}
            rows={data.seasonal.map((s) => ({ id: s.season, ...s }))}
          />
        </ChartCard>
        <ChartCard title="Vaccination Statistics" sub="Population coverage">
          <Donut
            data={data.vaccination}
            centerValue={`${Math.round((data.vaccination[0].value / (data.vaccination[0].value + data.vaccination[1].value + data.vaccination[2].value)) * 100)}%`}
            centerLabel="Fully vaccinated"
          />
        </ChartCard>
      </div>

      <div className="grid grid-2">
        <ChartCard title="Hospital Utilization" sub="Bed occupancy by district (%)">
          <UtilizationBars data={data.hospitalUtilization} />
        </ChartCard>
        <ChartCard title="Health Program Coverage" sub="National scheme reach (%)">
          <HBarChart
            data={(data.healthPrograms || data.programs).map((p) => ({ label: p.label, value: p.coverage }))}
            suffix="%"
          />
        </ChartCard>
      </div>

      <ChartCard title="Recovery & Treatment Summary" sub="Aggregate outcomes">
        <div className="kv-grid">
          <div className="kv"><span className="k">Recovery Rate</span><span className="v">{data.recovery.recoveryRate}%</span></div>
          <div className="kv"><span className="k">Avg Recovery (days)</span><span className="v">{data.recovery.avgRecoveryDays}</span></div>
          <div className="kv"><span className="k">Avg Treatment (days)</span><span className="v">{data.recovery.avgTreatmentDays}</span></div>
          <div className="kv"><span className="k">Avg Visits / Patient</span><span className="v">{data.recovery.avgVisits}</span></div>
          <div className="kv"><span className="k">Mortality Rate</span><span className="v">{data.mortalityRate} / 1000 <Badge variant="danger">placeholder</Badge></span></div>
        </div>
      </ChartCard>
    </div>
  )
}
