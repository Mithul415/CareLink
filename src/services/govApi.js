// Government Portal — placeholder service layer.
// Mirrors the shape of a future FastAPI + JWT backend (gov scope). Swap to
// real endpoints by flipping USE_MOCK in services/api.js and routing these
// through axios the same way the patient/doctor services do.

import { govMock } from './govMockData.js'
import { mockData } from './mockData.js'

const USE_MOCK = true
const API_URL = import.meta.env.VITE_API_URL || '/api'

function delay(ms = 450) { return new Promise((r) => setTimeout(r, ms)) }
function ok(payload, ms) { return delay(ms).then(() => ({ data: payload })) }
function fail(message, ms = 400) {
  return delay(ms).then(() => { const e = new Error(message); e.simulated = true; throw e })
}
function randomToken() { return 'mock.' + Math.random().toString(36).slice(2) + '.' + Date.now().toString(36) }

// ---- auth ------------------------------------------------------------------

export const govAuthService = {
  login({ email, password }) {
    if (!USE_MOCK) return axios.post(`${API_URL}/auth/gov/login`, { email, password })
    const off = govMock.officials.find((o) => o.email === email)
    if (!off) return fail('No government official found with that email.')
    return ok({ user: off, token: randomToken() })
  },
}

// ---- analytics -------------------------------------------------------------

export const govService = {
  overview() {
    if (!USE_MOCK) return axios.get(`${API_URL}/gov/overview`)
    return ok(govMock.overview)
  },
  patientAnalytics() {
    if (!USE_MOCK) return axios.get(`${API_URL}/gov/analytics/patients`)
    return ok({
      total: govMock.overview.totalPatients,
      newRegistrations: 1240,
      ageGroups: govMock.ageGroups,
      gender: govMock.gender,
      bloodGroups: govMock.bloodGroups,
      commonDiseases: govMock.commonDiseases,
      insurance: govMock.insurance,
      disability: govMock.disability,
    })
  },
  districts() {
    if (!USE_MOCK) return axios.get(`${API_URL}/gov/districts`)
    return ok(govMock.districts)
  },
  districtDetail(id) {
    if (!USE_MOCK) return axios.get(`${API_URL}/gov/districts/${id}`)
    const d = govMock.districts.find((x) => x.id === id) || govMock.districts[0]
    return ok(d)
  },
  healthStats() {
    if (!USE_MOCK) return axios.get(`${API_URL}/gov/health-stats`)
    return ok({
      diseaseTrends: govMock.diseaseTrends,
      seasonal: govMock.seasonal,
      vaccination: govMock.vaccination,
      hospitalUtilization: govMock.hospitalUtilization,
      recovery: govMock.recoveryStats,
      mortalityRate: govMock.mortalityRate,
      programs: govMock.healthPrograms,
    })
  },
  // Reuses the same patient pool as patient/doctor portals for search.
  searchPatients({ healthId, name, phone }) {
    if (!USE_MOCK) return axios.get(`${API_URL}/gov/patients/search`, { params: { healthId, name, phone } })
    const q = (healthId || name || phone || '').toLowerCase()
    if (!q) return ok([])
    const found = mockData.patients.filter((p) =>
      p.healthId.toLowerCase().includes(q) ||
      p.fullName.toLowerCase().includes(q) ||
      p.phone.includes(q),
    )
    return ok(found)
  },
  patientRecords(patientId) {
    if (!USE_MOCK) return axios.get(`${API_URL}/gov/patients/${patientId}/records`)
    return ok(mockData.records.filter((r) => r.patientId === patientId))
  },
  alerts() {
    if (!USE_MOCK) return axios.get(`${API_URL}/gov/alerts`)
    return ok(govMock.alerts)
  },
  createAlert(payload) {
    if (!USE_MOCK) return axios.post(`${API_URL}/gov/alerts`, payload)
    return ok({ ...payload, id: 'ga-' + Date.now(), date: new Date().toISOString().slice(0, 10) })
  },
  updateAlert(id, payload) {
    if (!USE_MOCK) return axios.put(`${API_URL}/gov/alerts/${id}`, payload)
    return ok({ ...payload, id })
  },
  broadcasts() {
    if (!USE_MOCK) return axios.get(`${API_URL}/gov/broadcasts`)
    return ok(govMock.broadcasts)
  },
  sendBroadcast(payload) {
    if (!USE_MOCK) return axios.post(`${API_URL}/gov/broadcasts`, payload)
    return ok({ ...payload, id: 'bn-' + Date.now(), status: 'Scheduled' })
  },
}
