// Government Portal — placeholder data for analytics, charts, districts,
// alerts and broadcasts. All figures are illustrative mock data; no backend.
//
// NOTE: This portal uses "Patient" (never "Worker") consistently.

export const govMock = {
  officials: [
    {
      id: 'g-001',
      name: 'Rajesh Kumar',
      role: 'State Health Officer',
      department: 'Ministry of Health & Family Welfare',
      email: 'rajesh.kumar@gov.in',
      phone: '+91 90000 11111',
      jurisdiction: 'Karnataka',
    },
  ],

  overview: {
    totalPatients: 18420,
    totalDoctors: 1284,
    totalHospitals: 312,
    patientsToday: 246,
    totalRecords: 58912,
    activeAlerts: 7,
    reportsToday: 89,
    districtsCovered: 31,
  },

  // 12-month patient registration trend
  registrationsOverTime: [
    { label: 'Jul', value: 1180 }, { label: 'Aug', value: 1420 }, { label: 'Sep', value: 1610 },
    { label: 'Oct', value: 1530 }, { label: 'Nov', value: 1780 }, { label: 'Dec', value: 2040 },
    { label: 'Jan', value: 2210 }, { label: 'Feb', value: 1980 }, { label: 'Mar', value: 2390 },
    { label: 'Apr', value: 2150 }, { label: 'May', value: 2470 }, { label: 'Jun', value: 2660 },
  ],

  monthlyVisits: [
    { label: 'Jul', value: 4200 }, { label: 'Aug', value: 4580 }, { label: 'Sep', value: 5110 },
    { label: 'Oct', value: 4960 }, { label: 'Nov', value: 5420 }, { label: 'Dec', value: 6210 },
    { label: 'Jan', value: 6440 }, { label: 'Feb', value: 5980 }, { label: 'Mar', value: 6890 },
    { label: 'Apr', value: 6520 }, { label: 'May', value: 7120 }, { label: 'Jun', value: 7610 },
  ],

  ageGroups: [
    { label: '0–14', value: 3820 },
    { label: '15–29', value: 5640 },
    { label: '30–44', value: 4910 },
    { label: '45–59', value: 2780 },
    { label: '60+', value: 1270 },
  ],

  gender: [
    { label: 'Male', value: 9840 },
    { label: 'Female', value: 8320 },
    { label: 'Other', value: 260 },
  ],

  bloodGroups: [
    { label: 'O+', value: 6420 }, { label: 'B+', value: 5180 }, { label: 'A+', value: 3940 },
    { label: 'AB+', value: 1480 }, { label: 'O-', value: 620 }, { label: 'B-', value: 410 },
    { label: 'A-', value: 290 }, { label: 'AB-', value: 80 },
  ],

  commonDiseases: [
    { label: 'Hypertension', value: 2480 },
    { label: 'Diabetes', value: 1920 },
    { label: 'Asthma', value: 1340 },
    { label: 'Migraine', value: 980 },
    { label: 'Dengue', value: 640 },
    { label: 'Typhoid', value: 410 },
  ],

  commonAllergies: [
    { label: 'Penicillin', value: 1240 },
    { label: 'Pollen', value: 880 },
    { label: 'Peanuts', value: 620 },
    { label: 'Sulfa drugs', value: 410 },
    { label: 'Dust mites', value: 360 },
  ],

  commonMedications: [
    { label: 'Paracetamol', value: 5210 },
    { label: 'Amlodipine', value: 2480 },
    { label: 'Metformin', value: 1920 },
    { label: 'Salbutamol', value: 1340 },
    { label: 'Naproxen', value: 980 },
  ],

  hospitalWise: [
    { label: 'City Care Hospital', value: 6420 },
    { label: 'Heartbeat Institute', value: 4810 },
    { label: 'Lakeside Clinic', value: 3920 },
    { label: 'Sunrise General', value: 3180 },
    { label: 'St. Mary’s Hospital', value: 2640 },
    { label: 'Govt. District Hosp.', value: 5820 },
  ],

  districts: [
    { id: 'bengaluru', name: 'Bengaluru Urban', patients: 6420, hospitals: 84, doctors: 612, records: 18420, alerts: 3, commonDiseases: ['Hypertension', 'Diabetes', 'Asthma'], vaccination: 78, emergency: 142 },
    { id: 'mysuru', name: 'Mysuru', patients: 2980, hospitals: 38, doctors: 188, records: 8420, alerts: 1, commonDiseases: ['Dengue', 'Diabetes', 'Hypertension'], vaccination: 71, emergency: 64 },
    { id: 'belagavi', name: 'Belagavi', patients: 2120, hospitals: 29, doctors: 132, records: 5910, alerts: 0, commonDiseases: ['Typhoid', 'Asthma', 'Migraine'], vaccination: 66, emergency: 48 },
    { id: 'kalaburagi', name: 'Kalaburagi', patients: 1640, hospitals: 22, doctors: 94, records: 4280, alerts: 2, commonDiseases: ['Hypertension', 'Dengue', 'Typhoid'], vaccination: 58, emergency: 82 },
    { id: 'dakshina', name: 'Dakshina Kannada', patients: 2380, hospitals: 31, doctors: 156, records: 6720, alerts: 1, commonDiseases: ['Migraine', 'Asthma', 'Diabetes'], vaccination: 74, emergency: 56 },
  ],

  insurance: [
    { label: 'Insured', value: 9840 },
    { label: 'Uninsured', value: 8580 },
  ],

  disability: [
    { label: 'None', value: 17620 },
    { label: 'Mobility', value: 480 },
    { label: 'Visual', value: 210 },
    { label: 'Hearing', value: 110 },
  ],

  // Health statistics
  diseaseTrends: [
    { label: 'Jan', dengue: 120, typhoid: 90, flu: 540 },
    { label: 'Feb', dengue: 95, typhoid: 110, flu: 480 },
    { label: 'Mar', dengue: 210, typhoid: 140, flu: 410 },
    { label: 'Apr', dengue: 380, typhoid: 160, flu: 320 },
    { label: 'May', dengue: 540, typhoid: 180, flu: 280 },
    { label: 'Jun', dengue: 720, typhoid: 150, flu: 360 },
  ],

  seasonal: [
    { season: 'Winter', top: 'Flu & Respiratory', cases: 5420 },
    { season: 'Spring', top: 'Allergies & Asthma', cases: 3910 },
    { season: 'Summer', top: 'Heatstroke & Dehydration', cases: 2640 },
    { season: 'Monsoon', top: 'Dengue & Typhoid', cases: 6820 },
  ],

  vaccination: [
    { label: 'Fully vaccinated', value: 12840 },
    { label: 'Partially', value: 3920 },
    { label: 'Unvaccinated', value: 1660 },
  ],

  hospitalUtilization: [
    { label: 'Bengaluru Urban', value: 82 },
    { label: 'Mysuru', value: 64 },
    { label: 'Belagavi', value: 58 },
    { label: 'Kalaburagi', value: 71 },
    { label: 'Dakshina Kannada', value: 68 },
  ],

  recoveryStats: { avgRecoveryDays: 6.4, recoveryRate: 94.2, avgTreatmentDays: 4.8, avgVisits: 3.2 },
  mortalityRate: 1.8, // per 1000 (placeholder)
  healthPrograms: [
    { label: 'National TB Program', coverage: 88 },
    { label: 'Polio Immunization', coverage: 95 },
    { label: 'Maternal Care', coverage: 79 },
    { label: 'Diabetes Screening', coverage: 62 },
  ],

  alerts: [
    { id: 'ga-1', title: 'Dengue outbreak warning', category: 'Disease', severity: 'danger', district: 'Bengaluru Urban', active: true, date: '2025-07-15', message: 'Rising dengue cases reported in 4 wards. Citizens advised to eliminate stagnant water.' },
    { id: 'ga-2', title: 'Heavy rainfall advisory', category: 'Weather', severity: 'warning', district: 'Dakshina Kannada', active: true, date: '2025-07-16', message: 'Heavy rainfall expected over 48 hours. Outdoor camps postponed.' },
    { id: 'ga-3', title: 'COVID booster drive', category: 'Vaccination', severity: 'info', district: 'All Districts', active: true, date: '2025-07-10', message: 'Free booster doses available at all primary health centres from 20 Jul.' },
    { id: 'ga-4', title: 'Heatwave alert', category: 'Weather', severity: 'warning', district: 'Kalaburagi', active: false, date: '2025-06-28', message: 'Temperatures expected to exceed 42°C. Hydration advisory issued.' },
    { id: 'ga-5', title: 'Measles containment', category: 'Disease', severity: 'danger', district: 'Mysuru', active: true, date: '2025-07-12', message: 'Cluster identified; isolation and contact tracing underway.' },
  ],

  broadcasts: [
    { id: 'bn-1', title: 'Monsoon hygiene campaign', recipients: 'All Patients', priority: 'High', category: 'Awareness', scheduled: '2025-07-19 09:00', status: 'Scheduled' },
    { id: 'bn-2', title: 'Doctor refresher on dengue protocol', recipients: 'All Doctors', priority: 'Medium', category: 'Advisory', scheduled: '2025-07-17 18:00', status: 'Sent' },
    { id: 'bn-3', title: 'Vaccination camp — Bengaluru', recipients: 'Bengaluru Urban', priority: 'High', category: 'Vaccination', scheduled: '2025-07-22 08:00', status: 'Scheduled' },
  ],
}

// Distinct alert categories for the management form.
export const alertCategories = ['Disease', 'Weather', 'Emergency', 'Vaccination', 'Awareness', 'Advisory']
export const alertSeverities = [
  { value: 'info', label: 'Info' },
  { value: 'warning', label: 'Warning' },
  { value: 'danger', label: 'Critical' },
]
export const broadcastPriorities = ['Low', 'Medium', 'High', 'Critical']
export const broadcastCategories = ['Awareness', 'Advisory', 'Vaccination', 'Emergency', 'General']
export const broadcastRecipients = ['All Patients', 'All Doctors', 'Selected Districts', 'Selected Hospitals']
