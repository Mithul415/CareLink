import './StatCard.css'

export default function StatCard({ icon, tone = 'primary', value, label }) {
  return (
    <div className="stat-card">
      <div className={`stat-icon t-${tone}`}>{icon}</div>
      <div className="stat-value">{value}</div>
      <div className="stat-label">{label}</div>
    </div>
  )
}
