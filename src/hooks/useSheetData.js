import { useCallback, useEffect, useState } from 'react'
import { SHEET_CSV_URL } from '../data/config'
import { groupJournals as localJournals } from '../data/data'
import { isSupabaseConfigured, supabase } from '../lib/supabase'
import { parseCsv, pickColumn, toIsoDate } from '../utils/csv'

/* =========================================================
   useJournalData
   ---------------------------------------------------------
   Prioritas sumber data jurnal kelompok:
   1. Supabase (jika VITE_SUPABASE_URL & ANON_KEY diisi)
   2. Google Sheets CSV (jika SHEET_CSV_URL diisi)
   3. Data lokal dari src/data/journals.js
   ========================================================= */

const friendlySheetError =
  'Data Google Sheets belum bisa dimuat. Untuk sementara data lokal ditampilkan.'
const friendlySupabaseError =
  'Data Supabase belum bisa dimuat. Cek .env, tabel, dan policy RLS. Untuk sementara data lokal ditampilkan.'

const normalizeRows = (rows) =>
  rows
    .map((row, index) => {
      const date = toIsoDate(row.date)
      const uraian = String(row.uraian || '').trim()
      if (!date || !uraian) return null
      return {
        id: row.id ? `jurnal-${row.id}` : `jurnal-${index + 1}`,
        date,
        uraian,
      }
    })
    .filter(Boolean)
    .sort((a, b) => a.date.localeCompare(b.date))

export function useJournalData() {
  const hasRemote = isSupabaseConfigured || Boolean(SHEET_CSV_URL)
  const [state, setState] = useState({
    data: localJournals,
    loading: hasRemote,
    error: '',
    source: 'local',
  })
  const [attempt, setAttempt] = useState(0)

  const retry = useCallback(() => setAttempt((value) => value + 1), [])

  useEffect(() => {
    const controller = new AbortController()

    const loadFromSupabase = async () => {
      const { data, error } = await supabase
        .from('journals')
        .select('id,date,uraian')
        .order('date', { ascending: true })

      if (error) throw error
      return normalizeRows(data || [])
    }

    const loadFromSheet = async () => {
      const response = await fetch(SHEET_CSV_URL, {
        signal: controller.signal,
        cache: 'no-store',
      })
      if (!response.ok) throw new Error(`HTTP ${response.status}`)

      const text = await response.text()
      const rows = parseCsv(text)
      const mapped = rows.map((row) => ({
        date: pickColumn(row, ['tanggal', 'tanggal kegiatan', 'date']),
        uraian: pickColumn(row, [
          'uraian pekerjaan',
          'uraian',
          'deskripsi',
          'description',
          'hasil',
          'output',
          'result',
        ]),
      }))

      const normalized = normalizeRows(mapped)
      if (normalized.length === 0) {
        throw new Error('Tidak ada baris jurnal yang valid.')
      }
      return normalized
    }

    const load = async () => {
      if (!hasRemote) {
        setState({ data: localJournals, loading: false, error: '', source: 'local' })
        return
      }

      setState((current) => ({ ...current, loading: true, error: '' }))

      try {
        if (isSupabaseConfigured) {
          const data = await loadFromSupabase()
          if (controller.signal.aborted) return
          setState({ data, loading: false, error: '', source: 'supabase' })
          return
        }

        const data = await loadFromSheet()
        if (controller.signal.aborted) return
        setState({ data, loading: false, error: '', source: 'sheet' })
      } catch (error) {
        if (error?.name === 'AbortError' || controller.signal.aborted) return
        console.warn('Gagal memuat data jurnal:', error)
        setState({
          data: localJournals,
          loading: false,
          error: isSupabaseConfigured ? friendlySupabaseError : friendlySheetError,
          source: 'local',
        })
      }
    }

    load()
    return () => controller.abort()
  }, [attempt, hasRemote])

  return { ...state, retry }
}

// Backward-compatible alias
export const useSheetData = useJournalData
