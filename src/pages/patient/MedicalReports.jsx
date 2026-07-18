import { useState } from 'react'
import { useAuth } from '../../context/AuthContext.jsx'
import { useFetch } from '../../hooks/useFetch.js'
import { reportsService } from '../../services/api.js'
import { SectionTitle, Loader, ErrorState, EmptyState, Badge, Button, Modal } from '../../components/ui.jsx'
import '../portal.css'

export default function MedicalReports() {
  const { user } = useAuth()
  const pid = user?.id || 'p-001'
  const { data, error, loading } = useFetch(() => reportsService.list(pid), [pid])
  const [preview, setPreview] = useState(null)

  if (loading) return <Loader label="Loading reports…" />
  if (error) return <ErrorState message="Could not load medical reports." />
  if (!data || data.length === 0) return <EmptyState icon="📄" title="No reports yet" message="Uploaded reports will appear here." />

  function download(r) {
    // Placeholder — a real backend would stream the file via a signed URL.
    const blob = new Blob([`Report: ${r.title}\nDate: ${r.date}\nHospital: ${r.hospital}\nDoctor: ${r.doctor}\n\n${r.preview}`], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = r.fileName
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="stack">
      <SectionTitle title="Medical Reports" subtitle="View, preview and download your reports." />
      <div className="records-list">
        {data.map((r) => (
          <div key={r.id} className="record-card">
            <div className="record-card-head">
              <div>
                <h3>{r.title}</h3>
                <div className="text-sm muted">{r.date} · {r.hospital} · {r.doctor}</div>
              </div>
              <Badge variant="info">{r.type}</Badge>
            </div>
            <div style={{ padding: 'var(--space-5)' }}>
              <div style={k}>Summary</div>
              <div style={{ marginBottom: 14 }}>{r.preview}</div>
              <div className="row" style={{ gap: 8 }}>
                <Button size="sm" variant="ghost" onClick={() => setPreview(r)}>Preview</Button>
                <Button size="sm" variant="primary" onClick={() => download(r)}>Download</Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Modal open={!!preview} onClose={() => setPreview(null)} title={preview?.title} size={600}>
        {preview && (
          <div className="stack" style={{ gap: 'var(--space-3)' }}>
            <div className="row" style={{ gap: 8 }}>
              <Badge variant="info">{preview.type}</Badge>
              <Badge variant="neutral">{preview.date}</Badge>
            </div>
            <div><div style={k}>Hospital</div><div>{preview.hospital}</div></div>
            <div><div style={k}>Doctor</div><div>{preview.doctor}</div></div>
            <div><div style={k}>File</div><div className="mono">{preview.fileName}</div></div>
            <div><div style={k}>Summary</div><div>{preview.preview}</div></div>
            <Button variant="primary" onClick={() => download(preview)}>Download report</Button>
          </div>
        )}
      </Modal>
    </div>
  )
}

const k = { display: 'block', fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-subtle)', fontWeight: 600, marginBottom: 4 }
