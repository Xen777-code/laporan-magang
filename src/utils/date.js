/* =========================================================
   HELPER TANGGAL
   Hari dihitung otomatis dari tanggal ISO (YYYY-MM-DD),
   jadi data tidak perlu menyimpan nama hari secara manual.
   ========================================================= */

const MONTHS = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
]

const DAYS = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu']

// new Date('2026-10-01') bisa bergeser karena timezone.
// Karena itu tanggal dipecah manual ke komponen lokal.
export const parseIsoDate = (isoDate) => {
  const [year, month, day] = String(isoDate).split('-').map(Number)
  if (!year || !month || !day) return null
  return new Date(year, month - 1, day)
}

export const getDayName = (isoDate) => {
  const date = parseIsoDate(isoDate)
  return date ? DAYS[date.getDay()] : '-'
}

export const getDayNumber = (isoDate) => {
  const date = parseIsoDate(isoDate)
  return date ? String(date.getDate()).padStart(2, '0') : '--'
}

export const getMonthName = (isoDate, short = false) => {
  const date = parseIsoDate(isoDate)
  if (!date) return '-'
  return short ? MONTHS[date.getMonth()].slice(0, 3) : MONTHS[date.getMonth()]
}

export const formatDate = (isoDate) => {
  const date = parseIsoDate(isoDate)
  if (!date) return '-'
  return `${String(date.getDate()).padStart(2, '0')} ${MONTHS[date.getMonth()]} ${date.getFullYear()}`
}

export const getMonthKey = (isoDate) => String(isoDate).slice(0, 7)

export const monthLabel = (key) => {
  const [year, month] = String(key).split('-').map(Number)
  if (!year || !month) return '-'
  return `${MONTHS[month - 1]} ${year}`
}

export const isWeekend = (isoDate) => {
  const date = parseIsoDate(isoDate)
  if (!date) return false
  const day = date.getDay()
  return day === 0 || day === 6
}
