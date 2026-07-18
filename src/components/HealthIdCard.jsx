import { QRCodeSVG } from 'qrcode.react'
import './HealthIdCard.css'

// The visual digital health card shown on dashboard / Health ID page / modals.
// The QR encodes the patient's Health ID so a doctor scanner can later look
// the patient up against the FastAPI backend.
export default function HealthIdCard({ patient, compact = false }) {
  const qrValue = patient?.healthId || 'AROG-IN-0000-0000'
  return (
    <div className="health-card">
      <div className="health-card-inner">
        <div className="health-card-top">
          <div>
            <div className="health-card-brand">ArogyaSetu Mobility+</div>
            {!compact && <h3 className="health-card-name">{patient?.fullName || 'Patient Name'}</h3>}
          </div>
          <span className="health-card-id">{qrValue}</span>
        </div>
        <div className="health-card-body">
          <div className="health-card-qr">
            <QRCodeSVG value={qrValue} size={compact ? 88 : 120} includeMargin={false} />
          </div>
          <div className="health-card-fields">
            <div className="health-card-field">
              <span>Blood Group</span>
              <strong>{patient?.bloodGroup || '—'}</strong>
            </div>
            <div className="health-card-field">
              <span>Date of Birth</span>
              <strong>{patient?.dob || '—'}</strong>
            </div>
            <div className="health-card-field">
              <span>Emergency Contact</span>
              <strong>{patient?.emergencyContact?.phone || '—'}</strong>
            </div>
            <div className="health-card-field">
              <span>Allergies</span>
              <strong>{(patient?.allergies || []).join(', ') || 'None reported'}</strong>
            </div>
          </div>
        </div>
        <div className="health-card-foot">
          Show this QR to any enrolled doctor to instantly share your verified health summary.
        </div>
      </div>
    </div>
  )
}
