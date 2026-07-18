import './Charts.css'

// ---- Color palette for charts ----------------------------------------------

export const chartColors = [
  '#0d6efd', '#0d9488', '#f59e0b', '#dc2626', '#0ea5e9',
  '#16a34a', '#8b5cf6', '#ec4899', '#14b8a6', '#f97316',
]

// ---- Donut / Pie -----------------------------------------------------------

export function Donut({ data, size = 180, thickness = 26, centerLabel, centerValue }) {
  const total = data.reduce((s, d) => s + d.value, 0) || 1
  const radius = (size - thickness) / 2
  const circ = 2 * Math.PI * radius
  let offset = 0

  return (
    <div className="donut-wrap">
      <svg className="donut-svg" width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <g transform={`rotate(-90 ${size / 2} ${size / 2})`}>
          <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="var(--surface-alt)" strokeWidth={thickness} />
          {data.map((d, i) => {
            const frac = d.value / total
            const len = frac * circ
            const seg = (
              <circle
                key={d.label}
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="none"
                stroke={chartColors[i % chartColors.length]}
                strokeWidth={thickness}
                strokeDasharray={`${len} ${circ - len}`}
                strokeDashoffset={-offset}
                strokeLinecap="butt"
              />
            )
            offset += len
            return seg
          })}
        </g>
        {(centerValue || centerLabel) && (
          <text x="50%" y="50%" textAnchor="middle" dominantBaseline="middle">
            <tspan x="50%" dy="-0.2em" className="donut-center" fill="var(--text)">{centerValue}</tspan>
            <tspan x="50%" dy="1.4em" className="donut-center-label">{centerLabel}</tspan>
          </text>
        )}
      </svg>
      <div className="donut-legend">
        {data.map((d, i) => (
          <div className="legend-item" key={d.label}>
            <span className="legend-dot" style={{ background: chartColors[i % chartColors.length] }} />
            <span className="legend-label">{d.label}</span>
            <span className="legend-value">{d.value.toLocaleString()}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

// ---- Vertical Bar Chart ----------------------------------------------------

export function BarChart({ data, color = 'var(--primary)', height = 200, formatVal }) {
  const max = Math.max(...data.map((d) => d.value), 1)
  return (
    <div className="bar-chart" style={{ height }}>
      {data.map((d) => {
        const h = (d.value / max) * (height - 36)
        return (
          <div className="bar-col" key={d.label} title={`${d.label}: ${d.value}`}>
            <div className="bar-fill" style={{ height: Math.max(h, 2), background: color }}>
              <span className="bar-value">{formatVal ? formatVal(d.value) : d.value}</span>
            </div>
            <span className="bar-label">{d.label}</span>
          </div>
        )
      })}
    </div>
  )
}

// ---- Horizontal Bar Chart --------------------------------------------------

export function HBarChart({ data, color = 'var(--primary)', suffix }) {
  const max = Math.max(...data.map((d) => d.value), 1)
  return (
    <div>
      {data.map((d) => (
        <div className="hbar-row" key={d.label}>
          <span className="hbar-label" title={d.label}>{d.label}</span>
          <div className="hbar-track">
            <div className="hbar-fill" style={{ width: `${(d.value / max) * 100}%`, background: color }} />
          </div>
          <span className="hbar-value">{d.value.toLocaleString()}{suffix}</span>
        </div>
      ))}
    </div>
  )
}

// ---- Utilization (percentage horizontal bars) ------------------------------

export function UtilizationBars({ data }) {
  return (
    <div>
      {data.map((d) => (
        <div className="util-row" key={d.label}>
          <span className="hbar-label" title={d.label}>{d.label}</span>
          <div className="hbar-track">
            <div
              className="hbar-fill"
              style={{
                width: `${d.value}%`,
                background:
                  d.value >= 80 ? 'var(--danger)' : d.value >= 65 ? 'var(--warning)' : 'var(--success)',
              }}
            />
          </div>
          <span className="hbar-value">{d.value}</span>
        </div>
      ))}
    </div>
  )
}

// ---- Line Chart (single or multi-series) -----------------------------------

export function LineChart({ series, height = 220, labels }) {
  // series: [{ name, color, values: number[] }]
  // labels: string[] aligned with values
  const allVals = series.flatMap((s) => s.values)
  const max = Math.max(...allVals, 1)
  const min = 0
  const w = 640
  const h = height
  const pad = { l: 36, r: 16, t: 16, b: 28 }
  const iw = w - pad.l - pad.r
  const ih = h - pad.t - pad.b
  const n = (labels || series[0]?.values || []).length
  const x = (i) => pad.l + (n <= 1 ? iw / 2 : (i / (n - 1)) * iw)
  const y = (v) => pad.t + ih - ((v - min) / (max - min)) * ih

  const gridLines = [0, 0.25, 0.5, 0.75, 1].map((g) => Math.round(min + g * (max - min)))

  return (
    <div>
      <svg className="line-svg" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="xMidYMid meet" style={{ maxHeight: h }}>
        {gridLines.map((g, i) => (
          <g key={i}>
            <line x1={pad.l} x2={w - pad.r} y1={y(g)} y2={y(g)} stroke="var(--border)" strokeWidth="1" />
            <text x={pad.l - 6} y={y(g) + 3} textAnchor="end" fontSize="10" fill="var(--text-subtle)">{g}</text>
          </g>
        ))}
        {labels.map((lb, i) => (
          <text key={i} x={x(i)} y={h - 8} textAnchor="middle" fontSize="10" fill="var(--text-muted)">{lb}</text>
        ))}
        {series.map((s) => {
          const pts = s.values.map((v, i) => `${x(i)},${y(v)}`).join(' ')
          return (
            <g key={s.name}>
              <polyline points={pts} fill="none" stroke={s.color} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
              {s.values.map((v, i) => (
                <circle key={i} cx={x(i)} cy={y(v)} r="3" fill={s.color} />
              ))}
            </g>
          )
        })}
      </svg>
      <div className="line-legend">
        {series.map((s) => (
          <div className="legend-item" key={s.name}>
            <span className="legend-dot" style={{ background: s.color }} />
            <span className="legend-label">{s.name}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

// ---- ChartCard wrapper -----------------------------------------------------

export function ChartCard({ title, sub, children, action }) {
  return (
    <div className="chart-card">
      {(title || action) && (
        <div className="row spread" style={{ marginBottom: sub ? 4 : 12, gap: 8, flexWrap: 'wrap' }}>
          <div>
            {title && <h3 className="chart-title" style={{ margin: 0 }}>{title}</h3>}
            {sub && <p className="chart-sub" style={{ margin: 0 }}>{sub}</p>}
          </div>
          {action}
        </div>
      )}
      {children}
    </div>
  )
}
