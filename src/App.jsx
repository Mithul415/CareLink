import { Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext.jsx'
import { DoctorPatientProvider } from './context/DoctorPatientContext.jsx'
import RequireRole from './components/RequireRole.jsx'
import PortalLayout from './components/PortalLayout.jsx'

import Landing from './pages/Landing.jsx'
import PatientLogin from './pages/auth/PatientLogin.jsx'
import PatientRegister from './pages/auth/PatientRegister.jsx'
import DoctorLogin from './pages/auth/DoctorLogin.jsx'
import GovernmentLogin from './pages/auth/GovernmentLogin.jsx'

import PatientDashboard from './pages/patient/PatientDashboard.jsx'
import PatientProfile from './pages/patient/PatientProfile.jsx'
import PatientHealthId from './pages/patient/PatientHealthId.jsx'
import MedicalRecords from './pages/patient/MedicalRecords.jsx'
import MedicationHistory from './pages/patient/MedicationHistory.jsx'
import MedicalReports from './pages/patient/MedicalReports.jsx'
import Notifications from './pages/patient/Notifications.jsx'
import HealthAlerts from './pages/patient/HealthAlerts.jsx'
import Translator from './pages/Translator.jsx'

import DoctorDashboard from './pages/doctor/DoctorDashboard.jsx'
import ScanQR from './pages/doctor/ScanQR.jsx'
import SearchPatient from './pages/doctor/SearchPatient.jsx'
import DoctorPatientProfile from './pages/doctor/DoctorPatientProfile.jsx'
import MedicalHistory from './pages/doctor/MedicalHistory.jsx'
import DoctorMedicationHistory from './pages/doctor/DoctorMedicationHistory.jsx'
import AddMedicalRecord from './pages/doctor/AddMedicalRecord.jsx'
import UploadReport from './pages/doctor/UploadReport.jsx'

import GovernmentDashboard from './pages/government/GovernmentDashboard.jsx'
import PatientAnalytics from './pages/government/PatientAnalytics.jsx'
import DistrictAnalytics from './pages/government/DistrictAnalytics.jsx'
import HealthStatistics from './pages/government/HealthStatistics.jsx'
import GovPatientSearch from './pages/government/GovPatientSearch.jsx'
import HealthAlertManagement from './pages/government/HealthAlertManagement.jsx'
import BroadcastNotifications from './pages/government/BroadcastNotifications.jsx'

const patientNav = [
  { to: '/portal', label: 'Dashboard', icon: '◐', end: true },
  { to: '/portal/profile', label: 'Profile', icon: '👤' },
  { to: '/portal/health-id', label: 'Health ID', icon: '🪪' },
  { to: '/portal/records', label: 'Medical Records', icon: '📋' },
  { to: '/portal/medications', label: 'Medication History', icon: '💊' },
  { to: '/portal/reports', label: 'Reports', icon: '📄' },
  { to: '/portal/notifications', label: 'Notifications', icon: '🔔' },
  { to: '/portal/alerts', label: 'Health Alerts', icon: '⚠' },
  { to: '/portal/translator', label: 'Translator', icon: '🌐' },
]

const doctorNav = [
  { to: '/doctor', label: 'Dashboard', icon: '◐', end: true },
  { to: '/doctor/scan', label: 'Scan QR', icon: '📷' },
  { to: '/doctor/search', label: 'Search Patient', icon: '🔍' },
  { to: '/doctor/patient', label: 'Patient Profile', icon: '👤' },
  { to: '/doctor/history', label: 'Medical History', icon: '📋' },
  { to: '/doctor/medications', label: 'Medication History', icon: '💊' },
  { to: '/doctor/add-record', label: 'Add Record', icon: '✚' },
  { to: '/doctor/upload-report', label: 'Upload Report', icon: '⬆' },
  { to: '/doctor/translator', label: 'Translator', icon: '🌐' },
]

const governmentNav = [
  { to: '/government', label: 'Dashboard', icon: '◐', end: true },
  { to: '/government/patient-analytics', label: 'Patient Analytics', icon: '👥' },
  { to: '/government/district-analytics', label: 'District Analytics', icon: '📍' },
  { to: '/government/health-statistics', label: 'Health Statistics', icon: '📈' },
  { to: '/government/patient-search', label: 'Patient Search', icon: '🔍' },
  { to: '/government/alerts', label: 'Health Alert Mgmt', icon: '⚠' },
  { to: '/government/broadcasts', label: 'Broadcasts', icon: '📨' },
]

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<PatientLogin />} />
        <Route path="/register" element={<PatientRegister />} />
        <Route path="/doctor/login" element={<DoctorLogin />} />
        <Route path="/government/login" element={<GovernmentLogin />} />

        <Route
          path="/portal"
          element={
            <RequireRole role="patient">
              <PortalLayout role="patient" navItems={patientNav} />
            </RequireRole>
          }
        >
          <Route index element={<PatientDashboard />} />
          <Route path="profile" element={<PatientProfile />} />
          <Route path="health-id" element={<PatientHealthId />} />
          <Route path="records" element={<MedicalRecords />} />
          <Route path="medications" element={<MedicationHistory />} />
          <Route path="reports" element={<MedicalReports />} />
          <Route path="notifications" element={<Notifications />} />
          <Route path="alerts" element={<HealthAlerts />} />
          <Route path="translator" element={<Translator />} />
        </Route>

        <Route
          path="/doctor"
          element={
            <RequireRole role="doctor">
              <DoctorPatientProvider>
                <PortalLayout role="doctor" navItems={doctorNav} />
              </DoctorPatientProvider>
            </RequireRole>
          }
        >
          <Route index element={<DoctorDashboard />} />
          <Route path="scan" element={<ScanQR />} />
          <Route path="search" element={<SearchPatient />} />
          <Route path="patient" element={<DoctorPatientProfile />} />
          <Route path="history" element={<MedicalHistory />} />
          <Route path="medications" element={<DoctorMedicationHistory />} />
          <Route path="add-record" element={<AddMedicalRecord />} />
          <Route path="upload-report" element={<UploadReport />} />
          <Route path="translator" element={<Translator />} />
        </Route>

        <Route
          path="/government"
          element={
            <RequireRole role="government">
              <PortalLayout role="government" navItems={governmentNav} />
            </RequireRole>
          }
        >
          <Route index element={<GovernmentDashboard />} />
          <Route path="patient-analytics" element={<PatientAnalytics />} />
          <Route path="district-analytics" element={<DistrictAnalytics />} />
          <Route path="health-statistics" element={<HealthStatistics />} />
          <Route path="patient-search" element={<GovPatientSearch />} />
          <Route path="alerts" element={<HealthAlertManagement />} />
          <Route path="broadcasts" element={<BroadcastNotifications />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AuthProvider>
  )
}
