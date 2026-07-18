// Placeholder service layer.
//
// Every function here mimics the shape of a future FastAPI + JWT backend.
// Components import these services instead of calling axios directly, so
// swapping the mock for a real API later is a one-file change:
//
//   1. Set VITE_API_URL in .env (e.g. http://localhost:8000)
//   2. Flip USE_MOCK to false below.
//
// All endpoints return Promises that resolve to plain objects/arrays shaped
// exactly like the expected backend responses.

import { mockData } from './mockData.js'

const USE_MOCK = true
const API_URL = import.meta.env.VITE_API_URL || '/api'

// ---- token helpers ---------------------------------------------------------

export const token = {
  get() {
    return localStorage.getItem('asmt_token')
  },
  set(value) {
    localStorage.setItem('asmt_token', value)
  },
  clear() {
    localStorage.removeItem('asmt_token')
  },
}

// ---- internal utils --------------------------------------------------------

function delay(ms = 450) {
  return new Promise((r) => setTimeout(r, ms))
}

function ok(payload, ms) {
  return delay(ms).then(() => ({ data: payload }))
}

function fail(message, ms = 400) {
  return delay(ms).then(() => {
    const err = new Error(message)
    err.simulated = true
    throw err
  })
}

function randomToken() {
  return 'mock.' + Math.random().toString(36).slice(2) + '.' + Date.now().toString(36)
}

function findPatientByHealthId(id) {
  return mockData.patients.find((p) => p.healthId.toLowerCase() === String(id).toLowerCase())
}

// ---- auth ------------------------------------------------------------------

export const authService = {
  registerPatient(payload) {
    if (!USE_MOCK) return axios.post(`${API_URL}/auth/register`, payload)
    return ok({ user: payload, token: randomToken() })
  },

  loginPatient({ email, password }) {
    if (!USE_MOCK) return axios.post(`${API_URL}/auth/login`, { email, password })
    const user = mockData.patients.find((p) => p.email === email)
    if (!user) return fail('No account found with that email.')
    return ok({ user, token: randomToken() })
  },

  loginDoctor({ email, password }) {
    if (!USE_MOCK) return axios.post(`${API_URL}/auth/doctor/login`, { email, password })
    const doc = mockData.doctors.find((d) => d.email === email)
    if (!doc) return fail('No doctor account found with that email.')
    return ok({ user: doc, token: randomToken() })
  },
}

// ---- patient records -------------------------------------------------------

export const patientService = {
  getProfile(id) {
    if (!USE_MOCK) return axios.get(`${API_URL}/patients/${id}`)
    return ok(mockData.patients.find((p) => p.id === id) || mockData.patients[0])
  },
  updateProfile(id, payload) {
    if (!USE_MOCK) return axios.put(`${API_URL}/patients/${id}`, payload)
    return ok({ ...payload, id })
  },
}

export const recordsService = {
  list(patientId) {
    if (!USE_MOCK) return axios.get(`${API_URL}/patients/${patientId}/records`)
    return ok(mockData.records.filter((r) => r.patientId === patientId))
  },
  get(patientId, recordId) {
    if (!USE_MOCK) return axios.get(`${API_URL}/patients/${patientId}/records/${recordId}`)
    return ok(mockData.records.find((r) => r.id === recordId))
  },
  add(payload) {
    if (!USE_MOCK) return axios.post(`${API_URL}/records`, payload)
    const rec = { ...payload, id: 'rec-' + Date.now(), createdAt: new Date().toISOString() }
    return ok(rec)
  },
}

export const treatmentService = {
  list(patientId) {
    if (!USE_MOCK) return axios.get(`${API_URL}/patients/${patientId}/treatments`)
    return ok(mockData.treatments.filter((t) => t.patientId === patientId))
  },
}

export const medicationService = {
  list(patientId) {
    if (!USE_MOCK) return axios.get(`${API_URL}/patients/${patientId}/medications`)
    return ok(mockData.medications.filter((m) => m.patientId === patientId))
  },
}

export const reportsService = {
  list(patientId) {
    if (!USE_MOCK) return axios.get(`${API_URL}/patients/${patientId}/reports`)
    return ok(mockData.reports.filter((r) => r.patientId === patientId))
  },
  upload(payload) {
    if (!USE_MOCK) return axios.post(`${API_URL}/reports`, payload)
    return ok({ ...payload, id: 'rep-' + Date.now(), uploadedAt: new Date().toISOString() })
  },
}

export const notificationsService = {
  list(patientId) {
    if (!USE_MOCK) return axios.get(`${API_URL}/patients/${patientId}/notifications`)
    return ok(mockData.notifications.filter((n) => n.patientId === patientId))
  },
}

export const alertsService = {
  list(patientId) {
    if (!USE_MOCK) return axios.get(`${API_URL}/patients/${patientId}/alerts`)
    return ok(mockData.alerts.filter((a) => a.patientId === patientId))
  },
}

export const doctorService = {
  searchPatients({ healthId, name, phone }) {
    if (!USE_MOCK)
      return axios.get(`${API_URL}/doctors/search`, { params: { healthId, name, phone } })
    const q = (healthId || name || phone || '').toLowerCase()
    const found = mockData.patients.filter((p) => {
      return (
        p.healthId.toLowerCase().includes(q) ||
        p.fullName.toLowerCase().includes(q) ||
        p.phone.includes(q)
      )
    })
    return ok(found)
  },
  lookupByHealthId(healthId) {
    if (!USE_MOCK) return axios.get(`${API_URL}/patients/lookup/${healthId}`)
    const p = findPatientByHealthId(healthId)
    if (!p) return fail('No patient found for that Health ID.')
    return ok(p)
  },
  timeline(patientId) {
    if (!USE_MOCK) return axios.get(`${API_URL}/patients/${patientId}/timeline`)
    return ok(mockData.timeline.filter((t) => t.patientId === patientId))
  },
}

export const translatorService = {
  // Placeholder — real backend would call a translation API.
  translate({ text, targetLang }) {
    if (!USE_MOCK) return axios.post(`${API_URL}/translate`, { text, targetLang })
    const dict = {
      es: 'Take one tablet every morning after food for seven days.',
      hi: 'सात दिनों तक हर सुबह भोजन के बाद एक टेबलेट लें।',
      fr: 'Prendre un comprimé chaque matin après les repas pendant sept jours.',
      bn: 'সাত দিন প্রতিদিন সকালে খাবার পরে একটি ট্যাবলেট নিন।',
      ta: 'ஏழு நாட்கள் ஒவ்வொரு காலையிலும் உணவுக்குப் பிறகு ஒரு மாத்திரை எடுத்துக்கொள்ளவும்.',
      mr: 'सात दिवस रोज सकाळी जेवणानंतर एक गोळी घ्या.',
      de: 'Sieben Tage lang jeden Morgen nach dem Essen eine Tablette einnehmen.',
      ar: 'تناول قرصاً واحداً كل صباح بعد الطعام لمدة سبعة أيام.',
    }
    return ok({ original: text, translated: dict[targetLang] || text, targetLang })
  },
}
