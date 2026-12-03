import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { journals as initialJournals } from '../data/journals'
import { isSupabaseConfigured, supabase } from '../lib/supabase'
import { formatDate, getDayName } from '../utils/date'
import { ArrowLeft, Check, Code, Sparkles } from '../components/ui/Icons'

const STORAGE_KEY = 'laporan-magang-journals-draft-v2'
const clone = (value) => JSON.parse(JSON.stringify(value))
const makeKey = () =>
  typeof crypto !== 'undefined' && crypto.randomUUID
    ? crypto.randomUUID()
    : `k-${Math.random().toString(36).slice(2)}`

const normalizeEntry = (entry) => ({
  date: entry.date ?? '',
  uraian: entry.uraian ?? [entry.description, entry.result].filter(Boolean).join(' '),
  _key: entry._key || makeKey(),
  _id: entry.id ?? entry._id ?? null,
})

const withKeys = (entries) => entries.map(normalizeEntry)

const escapeString = (value = '') =>
  String(value)
    .replace(/\\/g, '\\\\')
    .replace(/'/g, "\\'")
    .replace(/\r/g, '\\r')
    .replace(/\n/g, '\\n')
const str = (value) => `'${escapeString(value)}'`

function buildFile(entries) {
  const header = `/* =========================================================
   JURNAL HARIAN KELOMPOK
   ---------------------------------------------------------
   File ini dihasilkan oleh halaman #/form-jurnal.
   Timpa src/data/journals.js dengan file ini, lalu build ulang.
   ========================================================= */

export const journals = [`
  const body = entries
    .map(
      (entry) => `  {
    date: ${str(entry.date)},
    uraian: ${str(entry.uraian)},
  },`,
    )
    .join('\n')
  return `${header}\n${body}\n]\n`
}

function loadDraft() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const saved = JSON.parse(raw)
      if (Array.isArray(saved)) return withKeys(saved)
    }
  } catch {
    // abaikan draf rusak
  }
  return withKeys(clone(initialJournals))
}

const inputClass =
  'mt-1.5 h-11 w-full rounded-xl border border-line bg-[color:var(--bg)]/60 px-3 text-sm text-ink outline-none transition-colors placeholder:text-dim focus:border-line-strong'
const areaClass =
  'mt-1.5 min-w-0 w-full rounded-xl border border-line bg-[color:var(--bg)]/60 px-3 py-2.5 text-sm leading-6 text-ink outline-none transition-colors placeholder:text-dim focus:border-line-strong'
const isValidDate = (value) => /^\d{4}-\d{2}-\d{2}$/.test(value)

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="text-[10px] uppercase tracking-[0.18em] text-dim">{label}</span>
      {children}
    </label>
  )
}

export default function JournalEditorPage() {
  const [draft, setDraft] = useState(loadDraft)
  const [justAdded, setJustAdded] = useState('')
  const [notice, setNotice] = useState('')
  const [saving, setSaving] = useState(false)
  const [loadingRemote, setLoadingRemote] = useState(isSupabaseConfigured)

  const fileContent = useMemo(() => buildFile(draft), [draft])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(draft))
    } catch {
      // storage penuh/tidak tersedia
    }
  }, [draft])

  useEffect(() => {
    if (!isSupabaseConfigured) return
    let cancelled = false
    ;(async () => {
      setLoadingRemote(true)
      const { data, error } = await supabase
        .from('journals')
        .select('id,date,uraian')
        .order('date', { ascending: true })
      if (cancelled) return
      if (error) {
        setNotice(`Gagal memuat Supabase: ${error.message}`)
      } else if (Array.isArray(data)) {
        setDraft(withKeys(data))
        setNotice('Data jurnal dimuat dari Supabase.')
      }
      setLoadingRemote(false)
    })()
    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    if (!justAdded) return
    const element = document.querySelector(`[data-entry="${justAdded}"]`)
    if (!element) return
    element.scrollIntoView({ block: 'center', behavior: 'smooth' })
    element.querySelector('input[type="date"]')?.focus()
  }, [justAdded])

  const showNotice = (message) => {
    setNotice(message)
    window.setTimeout(() => setNotice(''), 3200)
  }

  const updateEntry = (key, field, value) => {
    setDraft((current) =>
      current.map((entry) => (entry._key === key ? { ...entry, [field]: value } : entry)),
    )
  }

  const addEntry = () => {
    const entry = { date: '', uraian: '', _key: makeKey(), _id: null }
    setDraft((current) => [entry, ...current])
    setJustAdded(entry._key)
    showNotice('Entri baru ditambahkan. Isi tanggal dan uraian pekerjaan.')
  }

  const removeEntry = (key) => {
    const entry = draft.find((item) => item._key === key)
    const snippet = entry?.uraian?.slice(0, 60)
    const label = snippet ? `"${snippet}${entry.uraian.length > 60 ? '…' : ''}"` : 'entri ini'
    if (!window.confirm(`Hapus ${label}?`)) return
    setDraft((current) => current.filter((item) => item._key !== key))
    showNotice('Entri dihapus dari draf.')
  }

  const sortEntries = () => {
    setDraft((current) =>
      [...current].sort((a, b) => {
        if (!a.date) return 1
        if (!b.date) return -1
        return a.date.localeCompare(b.date)
      }),
    )
    showNotice('Entri diurutkan berdasarkan tanggal.')
  }

  const reset = () => {
    if (!window.confirm('Kembalikan jurnal ke data awal lokal?')) return
    setDraft(withKeys(clone(initialJournals)))
    setJustAdded('')
    showNotice('Jurnal dikembalikan ke data awal lokal.')
  }

  const download = () => {
    const blob = new Blob([fileContent], { type: 'text/javascript;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'journals.js'
    document.body.appendChild(link)
    link.click()
    link.remove()
    showNotice('journals.js diunduh. Timpa file di src/data/journals.js.')
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(fileContent)
      showNotice('Kode journals.js disalin ke clipboard.')
    } catch {
      showNotice('Clipboard tidak tersedia. Gunakan tombol Unduh.')
    }
  }

  const saveToSupabase = async () => {
    if (!isSupabaseConfigured) {
      showNotice('Supabase belum dikonfigurasi. Isi .env dulu.')
      return
    }

    const invalid = draft.find((entry) => !isValidDate(entry.date) || !String(entry.uraian).trim())
    if (invalid) {
      showNotice('Ada entri yang tanggal/uraiannya belum valid. Lengkapi dulu.')
      return
    }

    setSaving(true)
    try {
      const { error: deleteError } = await supabase
        .from('journals')
        .delete()
        .not('id', 'is', null)
      if (deleteError) throw deleteError

      if (draft.length > 0) {
        const payload = draft.map((entry) => ({
          date: entry.date,
          uraian: String(entry.uraian).trim(),
        }))
        const { error: insertError } = await supabase.from('journals').insert(payload)
        if (insertError) throw insertError
      }

      showNotice('Jurnal berhasil disimpan ke Supabase.')
    } catch (error) {
      console.warn('Gagal simpan Supabase:', error)
      showNotice(`Gagal simpan ke Supabase: ${error.message || 'cek tabel/policy RLS'}`)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="section-shell pb-16 pt-10 sm:pt-14">
      <div className="flex items-center justify-between gap-4 border-t border-line pt-5">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-muted transition-colors hover:text-ink"
        >
          <ArrowLeft size={13} /> Beranda
        </Link>
        <span className="text-[11px] uppercase tracking-[0.2em] text-dim">
          Alat bantu · jurnal kelompok
        </span>
      </div>

      <div className="mt-8 max-w-3xl">
        <h1 className="glow-text font-display text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl">
          Form Jurnal Harian
        </h1>
        <p className="mt-4 text-sm leading-7 text-muted sm:text-base">
          Isi kegiatan harian <span className="text-ink">per kelompok</span>. Kalau Supabase sudah
          dikonfigurasi, klik <span className="text-ink">Simpan ke Supabase</span> agar data langsung
          masuk ke website. Draf juga tersimpan di browser ini.
        </p>
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-2 rounded-2xl border border-line bg-[color:var(--bg-soft)]/55 p-4 backdrop-blur-sm">
        <button
          type="button"
          onClick={addEntry}
          className="inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-surface-strong px-4 py-2.5 text-xs text-ink shadow-[var(--glow-soft)] transition-colors hover:border-ink/40"
        >
          <Sparkles size={14} /> Tambah entri
        </button>
        <button
          type="button"
          onClick={sortEntries}
          className="inline-flex items-center gap-1.5 rounded-full border border-line px-4 py-2.5 text-xs text-muted transition-colors hover:border-line-strong hover:text-ink"
        >
          Urutkan tanggal
        </button>
        {isSupabaseConfigured ? (
          <button
            type="button"
            onClick={saveToSupabase}
            disabled={saving || loadingRemote}
            className="inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-ink px-4 py-2.5 text-xs text-[color:var(--bg)] transition-opacity disabled:opacity-50"
          >
            <Check size={14} /> {saving ? 'Menyimpan…' : 'Simpan ke Supabase'}
          </button>
        ) : null}
        <button
          type="button"
          onClick={download}
          className="inline-flex items-center gap-1.5 rounded-full border border-line px-4 py-2.5 text-xs text-muted transition-colors hover:border-line-strong hover:text-ink"
        >
          <Code size={14} /> Unduh journals.js
        </button>
        <button
          type="button"
          onClick={copy}
          className="inline-flex items-center gap-1.5 rounded-full border border-line px-4 py-2.5 text-xs text-muted transition-colors hover:border-line-strong hover:text-ink"
        >
          Salin kode
        </button>
        <button
          type="button"
          onClick={reset}
          className="ml-auto text-xs text-dim underline-offset-4 transition-colors hover:text-ink hover:underline"
        >
          Reset data lokal
        </button>
        {notice ? (
          <p role="status" className="w-full text-xs text-ink">
            {notice}
          </p>
        ) : null}
      </div>

      <div className="mt-5 space-y-3">
        {loadingRemote ? (
          <div className="rounded-2xl border border-line bg-surface p-6 text-sm text-muted">
            Memuat data dari Supabase…
          </div>
        ) : null}

        {!loadingRemote && draft.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-line-strong bg-surface p-8 text-center text-sm text-muted">
            Belum ada entri. Klik “Tambah entri”.
          </div>
        ) : null}

        {draft.map((entry, index) => {
          const dateValid = isValidDate(entry.date)
          return (
            <div
              key={entry._key}
              data-entry={entry._key}
              className="rounded-2xl border border-line bg-[color:var(--bg-soft)]/55 p-4 backdrop-blur-sm transition-colors focus-within:border-line-strong sm:p-5"
            >
              <div className="mb-4 flex items-center gap-3">
                <span className="grid h-10 w-10 flex-none place-items-center rounded-xl border border-line font-display text-xs text-ink">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div className="min-w-0 flex-1">
                  <p className={`text-[10px] uppercase tracking-[0.16em] ${dateValid ? 'text-dim' : 'text-ink'}`}>
                    {dateValid
                      ? `${getDayName(entry.date)}, ${formatDate(entry.date)}`
                      : 'Tanggal belum diisi / format salah'}
                  </p>
                  <p className="mt-0.5 text-[11px] leading-5 text-muted">
                    Uraian kegiatan kelompok hari ini.
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <Field label="Tanggal (YYYY-MM-DD)">
                  <input
                    type="date"
                    className={inputClass}
                    value={entry.date}
                    onChange={(event) => updateEntry(entry._key, 'date', event.target.value)}
                  />
                  {!dateValid ? (
                    <span className="mt-1 block text-[11px] text-ink">
                      Tanggal wajib diisi dengan format yang benar.
                    </span>
                  ) : null}
                </Field>
                <Field label="Uraian pekerjaan">
                  <textarea
                    className={areaClass}
                    rows={4}
                    value={entry.uraian}
                    onChange={(event) => updateEntry(entry._key, 'uraian', event.target.value)}
                    placeholder="Jelaskan pekerjaan yang dilakukan kelompok hari itu."
                  />
                </Field>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[11px] text-dim">
                    {isSupabaseConfigured ? 'Klik “Simpan ke Supabase” untuk publish.' : 'Tanpa Supabase, unduh journals.js lalu deploy ulang.'}
                  </span>
                  <button
                    type="button"
                    onClick={() => removeEntry(entry._key)}
                    className="text-xs text-dim underline-offset-4 transition-colors hover:text-ink hover:underline"
                  >
                    Hapus entri
                  </button>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
