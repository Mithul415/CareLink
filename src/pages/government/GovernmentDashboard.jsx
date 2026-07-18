import { useFetch } from '../../hooks/useFetch.js'
import { govService } from '../../services/govApi.js'
import { SectionTitle, Loader, ErrorState } from '../../components/ui.jsx'
import StatCard from '../../components/StatCard.jsx'
import { ChartCard, Donut, BarChart, HBarChart, LineChart, chartColors } from '../../components/charts/Charts.jsx'
import { govMock } from '../../services/govMockData.js'
import '../portal.css'

const statCards = [
  { key: 'totalPatients', icon: '👥', tone: 'primary', label: 'Registered Patients' },
  { key: 'totalDoctors', icon: '🩺', tone: 'teal', label: 'Registered Doctors' },
  { key: 'totalHospitals', icon: '🏥', tone: 'info', label: 'Hospitals' },
  { key: 'patientsToday', icon: '✚', tone: 'success', label: 'Patients Today' },
  { key: 'totalRecords', icon: '📋', tone: 'primary', label: 'Medical Records' },
  { key: 'activeAlerts', icon: '⚠', tone: 'danger', label: 'Active Alerts' },
  { key: 'reportsToday', icon: '📄', tone: 'warning', label: 'Reports Today' },
  { key: 'districtsCovered', icon: '📍', tone: 'info', label: 'Districts Covered' },
]

export default function GovernmentDashboard() {
  const { data, loading, error } = useFetch(() => govService.overview(), [])

  if (loading) return <Loader label="Loading dashboard…" />
  if (error) return <ErrorState message="Could not load government dashboard." />

  return (
    <div className="stack">
      <SectionTitle
        title="Government Dashboard"
        subtitle="Population-level public health insights and administrative analytics."
      />

      <div className="grid grid-4">
        {statCards.map((s) => (
          <StatCard key={s.key} icon={s.icon} tone={s.tone} value={(data?.[s.key] ?? 0).toLocaleString()} label={s.label} />
        ))}
      </div>

      <ChartCard title="Patient Registrations Over Time" sub="New patient registrations, last 12 months">
        <LineChart
          labels={govMock.registrationsOverTime.map((d) => d.label)}
          series={[{ name: 'Registrations', color: chartColors[0], values: govMock.registrationsOverTime.map((d) => d.value) }]}
        />
      </ChartCard>

      <div className="grid grid-3">
        <ChartCard title="Age Group Distribution" sub="Registered patients by age band">
          <BarChart data={govMock.ageGroups} />
        </ChartCard>
        <ChartCard title="Gender Distribution" sub="Across all patients">
          <Donut data={govMock.gender} centerValue={govMock.overview.totalPatients.toLocaleString()} centerLabel="Patients" />
        </ChartCard>
        <ChartCard title="Blood Group Distribution" sub="Donor compatibility snapshot">
          <HBarChart data={govMock.bloodGroups} />
        </ChartCard>
      </div>

      <div className="grid grid-2">
        <ChartCard title="Most Common Diseases" sub="Top chronic/acute conditions on record">
          <HBarChart data={govMock.commonDiseases} color={chartColors[3]} />
        </ChartCard>
        <ChartCard title="Most Common Allergies" sub="Reported allergens">
          <HBarChart data={govMock.commonAllergies} color={chartColors[2]} />
        </ChartCard>
      </div>

      <div className="grid grid-2">
        <ChartCard title="Most Prescribed Medications" sub="Across all records">
          <BarChart data={govMock.commonMedications} color={chartColors[1]} />
        </ChartCard>
        <ChartCard title="Monthly Patient Visits" sub="Outpatient & consultation volume">
          <LineChart
            labels={govMock.monthlyVisits.map((d) => d.label)}
            series={[{ name: 'Visits', color: chartColors[1], values: govMock.monthlyVisits.map((d) => d.value) }]}
          />
        </ChartCard>
      </div>

      <ChartCard title="Hospital-wise Patient Count" sub="Top hospitals by registered patient volume">
        <HBarChart data={govMock.hospitalWise} color={chartColors[4]} />
      </ChartCard>

      <ChartCard title="District-wise Patient Distribution" sub="Patients per district">
        <BarChart data={govMock.districts.map((d) => ({ label: d.name.split(' ')[0], value: d.patients }))} color={chartColors[5]} />
      </ChartCard>
    </div>
  )
}
