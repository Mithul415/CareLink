import './ui.css'

export function Button({ variant = 'primary', size, block, className = '', ...props }) {
  const cls = ['btn', `btn-${variant}`, size === 'sm' ? 'btn-sm' : '', block ? 'btn-block' : '', className]
    .filter(Boolean)
    .join(' ')
  return <button className={cls} {...props} />
}

export function Card({ children, className = '', pad = true, hover = false, ...props }) {
  return (
    <div className={['card', pad ? 'card-pad' : '', hover ? 'card-hover' : '', className].filter(Boolean).join(' ')} {...props}>
      {children}
    </div>
  )
}

export function Field({ label, required, error, hint, children, className = '' }) {
  return (
    <label className={['field', className].filter(Boolean).join(' ')}>
      {label && <span className={['field-label', required ? 'field-required' : ''].filter(Boolean).join(' ')}>{label}</span>}
      {children}
      {error && <span className="field-error">{error}</span>}
      {hint && !error && <span className="field-hint">{hint}</span>}
    </label>
  )
}

export function Badge({ variant = 'neutral', children }) {
  return <span className={`badge badge-${variant}`}>{children}</span>
}

export function Spinner({ className = '' }) {
  return <span className={['spinner', className].filter(Boolean).join(' ')} aria-label="Loading" />
}

export function Loader({ label = 'Loading…' }) {
  return (
    <div className="state-wrap">
      <Spinner />
      <p>{label}</p>
    </div>
  )
}

export function EmptyState({ icon = '∅', title = 'Nothing here yet', message }) {
  return (
    <div className="state-wrap">
      <div className="state-icon">{icon}</div>
      <div className="state-title">{title}</div>
      {message && <p>{message}</p>}
    </div>
  )
}

export function ErrorState({ message = 'Something went wrong.', onRetry }) {
  return (
    <div className="state-wrap">
      <div className="state-icon" style={{ color: 'var(--danger)' }}>⚠</div>
      <div className="state-title">{message}</div>
      {onRetry && (
        <Button variant="ghost" size="sm" onClick={onRetry}>
          Try again
        </Button>
      )}
    </div>
  )
}

export function Modal({ open, title, onClose, children, footer, size }) {
  if (!open) return null
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" style={size ? { maxWidth: size } : undefined} onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>{title}</h3>
          <button className="modal-close" onClick={onClose} aria-label="Close">×</button>
        </div>
        <div className="modal-body">{children}</div>
        {footer && <div className="modal-footer">{footer}</div>}
      </div>
    </div>
  )
}

export function Table({ columns, rows, empty }) {
  if (!rows || rows.length === 0) {
    return empty || <EmptyState icon="∅" title="No records" />
  }
  return (
    <div className="table-wrap">
      <table className="table">
        <thead>
          <tr>
            {columns.map((c) => (
              <th key={c.key} style={c.width ? { width: c.width } : undefined}>{c.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={row.id || i}>
              {columns.map((c) => (
                <td key={c.key}>{c.render ? c.render(row) : row[c.key]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function SectionTitle({ title, subtitle, action }) {
  return (
    <div className="row spread" style={{ marginBottom: 'var(--space-5)', flexWrap: 'wrap', gap: 'var(--space-3)' }}>
      <div>
        <h2 style={{ margin: 0, fontSize: 22 }}>{title}</h2>
        {subtitle && <p className="muted" style={{ margin: '4px 0 0 0' }}>{subtitle}</p>}
      </div>
      {action}
    </div>
  )
}

// Static SVG status bar (not a real banner) — purely visual feedback.
export function Callout({ variant = 'info', title, children }) {
  return (
    <div
      className={`badge badge-${variant}`}
      style={{ display: 'flex', padding: '12px 16px', borderRadius: 'var(--radius)', alignItems: 'flex-start', whiteSpace: 'normal', textAlign: 'left' }}
    >
      <div>
        {title && <div style={{ fontWeight: 600, marginBottom: 4 }}>{title}</div>}
        <div style={{ opacity: 0.9 }}>{children}</div>
      </div>
    </div>
  )
}
