/* =========================================================
   UTILITAS CSV & NORMALISASI TANGGAL
   Dipakai oleh useSheetData untuk membaca CSV dari Google Sheets.
   ========================================================= */

const MONTH_NAMES = {
  januari: 1,
  februari: 2,
  maret: 3,
  april: 4,
  mei: 5,
  juni: 6,
  juli: 7,
  agustus: 8,
  september: 9,
  oktober: 10,
  november: 11,
  desember: 12,
}

const pad = (value) => String(value).padStart(2, '0')

const isValidDate = (year, month, day) => {
  const date = new Date(year, month - 1, day)
  return (
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day
  )
}

// Menerima beberapa format umum dari Google Forms:
// 2026-10-01, 01/10/2026, 1-10-2026, 1 Oktober 2026.
export const toIsoDate = (value) => {
  const text = String(value || '').trim()
  if (!text) return ''

  let match = text.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/)
  if (match) {
    const [, year, month, day] = match
    return isValidDate(Number(year), Number(month), Number(day))
      ? `${year}-${pad(month)}-${pad(day)}`
      : ''
  }

  match = text.match(/^(\d{1,2})[/.-](\d{1,2})[/.-](\d{4})$/)
  if (match) {
    const [, day, month, year] = match
    return isValidDate(Number(year), Number(month), Number(day))
      ? `${year}-${pad(month)}-${pad(day)}`
      : ''
  }

  match = text.match(/^(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})$/)
  if (match) {
    const [, day, monthName, year] = match
    const month = MONTH_NAMES[monthName.toLowerCase()]
    return month && isValidDate(Number(year), month, Number(day))
      ? `${year}-${pad(month)}-${pad(day)}`
      : ''
  }

  return ''
}

const normalizeHeader = (value) =>
  String(value || '')
    .replace(/^\uFEFF/, '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ')

// Parser CSV sederhana yang mendukung tanda kutip, koma di dalam teks,
// dan baris baru di dalam sel. Cukup untuk output Google Sheets.
export const parseCsv = (text) => {
  const source = String(text || '').replace(/^\uFEFF/, '')
  const rows = []
  let row = []
  let field = ''
  let inQuotes = false

  for (let index = 0; index < source.length; index += 1) {
    const char = source[index]
    const next = source[index + 1]

    if (char === '"') {
      if (inQuotes && next === '"') {
        field += '"'
        index += 1
      } else {
        inQuotes = !inQuotes
      }
    } else if (char === ',' && !inQuotes) {
      row.push(field)
      field = ''
    } else if ((char === '\n' || char === '\r') && !inQuotes) {
      if (char === '\r' && next === '\n') index += 1
      row.push(field)
      field = ''
      if (row.some((cell) => cell.trim() !== '')) rows.push(row)
      row = []
    } else {
      field += char
    }
  }

  row.push(field)
  if (row.some((cell) => cell.trim() !== '')) rows.push(row)
  if (rows.length < 2) return []

  const headers = rows[0].map(normalizeHeader)
  return rows.slice(1).map((cells) => {
    const entry = {}
    headers.forEach((header, index) => {
      entry[header] = (cells[index] || '').trim()
    })
    return entry
  })
}

// Mengambil nilai dari beberapa kemungkinan nama kolom.
export const pickColumn = (row, candidates) => {
  for (const key of candidates) {
    if (row[key]) return row[key]
  }
  return ''
}
