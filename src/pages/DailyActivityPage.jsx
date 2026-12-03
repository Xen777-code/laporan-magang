import { useMemo, useState } from 'react'
import PageHeader from '../components/ui/PageHeader'
import JournalCard from '../components/ui/JournalCard'
import {
  AlertCircle,
  ArrowRight,
  Calendar,
  Search,
  Sparkles,
  X,
} from '../components/ui/Icons'
import { useJournalData } from '../hooks/useSheetData'
import { formatDate, getDayName, monthLabel } from '../utils/date'

export default function DailyActivityPage() {
  const { data: journals, loading, error, source, retry } = useJournalData()
  const [query, setQuery] = useState('')
  const [month, setMonth] = useState('all')

  const normalizedQuery = query.trim().toLowerCase()

  const monthFilters = useMemo(() => {
    const keys = [...new Set(journals.map((entry) => entry.date.slice(0, 7)))].sort()
    return [
      { value: 'all', label: 'Semua' },
      ...keys.map((key) => ({ value: key, label: monthLabel(key) })),
    ]
  }, [journals])

  const effectiveMonth = monthFilters.some((item) => item.value === month)
    ? month
    : 'all'

  const monthCounts = useMemo(
    () =>
      journals.reduce(
        (counts, entry) => {
          const key = entry.date.slice(0, 7)
          counts[key] = (counts[key] ?? 0) + 1
          counts.all += 1
          return counts
        },
        { all: 0 },
      ),
    [journals],
  )

  const filtered = useMemo(
    () =>
      journals
        .filter((entry) => {
          const matchesMonth =
            effectiveMonth === 'all' || entry.date.startsWith(effectiveMonth)
          if (!matchesMonth) return false
          if (!normalizedQuery) return true
          const haystack = [entry.uraian, formatDate(entry.date), getDayName(entry.date)]
            .join(' ')
            .toLowerCase()
          return haystack.includes(normalizedQuery)
        })
        .slice()
        .sort((a, b) => a.date.localeCompare(b.date)),
    [journals, effectiveMonth, normalizedQuery],
  )

  const grouped = useMemo(() => {
    const map = new Map()
    filtered.forEach((entry) => {
      const key = entry.date.slice(0, 7)
      if (!map.has(key)) map.set(key, [])
      map.get(key).push(entry)
    })
    return Array.from(map, ([key, entries]) => ({ key, entries }))
  }, [filtered])

  const resetFilters = () => {
    setQuery('')
    setMonth('all')
  }

  const filtersActive = Boolean(normalizedQuery) || effectiveMonth !== 'all'

  return (
    <>
      <PageHeader
        eyebrow="Daily Activity"
        index="02"
        title="Jurnal harian kelompok."
        description="Catatan kegiatan kelompok selama magang. Cari kata kunci, filter bulan, lalu baca uraian pekerjaannya langsung di daftar."
      >
        <div className="flex flex-wrap gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-[10px] uppercase tracking-[0.16em] text-muted">
            <Calendar size={12} /> Jurnal kelompok
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-[10px] uppercase tracking-[0.16em] text-muted">
            <Sparkles size={12} /> {journals.length} entri
          </span>
        </div>
      </PageHeader>

      <section className="section-shell pb-16 sm:pb-24">
        <div className="rounded-2xl border border-line bg-[color:var(--bg-soft)]/55 p-4 backdrop-blur-sm sm:p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="w-full lg:max-w-md">
              <label
                htmlFor="cari-jurnal"
                className="text-[10px] uppercase tracking-[0.2em] text-dim"
              >
                Cari kegiatan
              </label>
              <div className="relative mt-2">
                <Search
                  size={17}
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-dim"
                />
                <input
                  id="cari-jurnal"
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Misal: meeting, input data, dokumentasi…"
                  autoComplete="off"
                  className="h-11 w-full rounded-xl border border-line bg-[color:var(--bg)]/60 pl-10 pr-10 text-sm text-ink outline-none transition-colors placeholder:text-dim focus:border-line-strong"
                />
                {query ? (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Hapus kata kunci pencarian"
                    className="absolute right-2 top-1/2 inline-grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full text-dim transition-colors hover:bg-surface-strong hover:text-ink"
                  >
                    <X size={15} />
                  </button>
                ) : null}
              </div>
            </div>

            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-dim">Filter bulan</p>
              <div
                role="group"
                aria-label="Filter bulan jurnal"
                className="mt-2 flex flex-wrap gap-1.5"
              >
                {monthFilters.map((filter) => {
                  const active = effectiveMonth === filter.value
                  return (
                    <button
                      key={filter.value}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setMonth(filter.value)}
                      className={`rounded-full border px-4 py-2 text-xs transition-colors ${
                        active
                          ? 'border-transparent bg-[color:var(--text)] text-[color:var(--bg)]'
                          : 'border-line text-muted hover:border-line-strong hover:text-ink'
                      }`}
                    >
                      {filter.label} ({monthCounts[filter.value] ?? 0})
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
            <div className="flex items-center gap-2 text-[11px] text-dim">
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  loading
                    ? 'animate-pulse bg-muted'
                    : error
                      ? 'bg-muted'
                      : 'bg-ink shadow-[var(--glow-soft)]'
                }`}
                aria-hidden="true"
              />
              {loading
                ? 'Memuat data jurnal…'
                : source === 'supabase'
                  ? 'Sumber: Supabase'
                  : source === 'sheet'
                    ? 'Sumber: Google Sheets'
                    : 'Sumber: data lokal'}
              <span aria-live="polite" className="text-muted">
                · {filtered.length} entri ditampilkan
              </span>
            </div>

            {filtersActive ? (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-[11px] text-muted transition-colors hover:border-line-strong hover:text-ink"
              >
                <X size={12} /> Reset filter
              </button>
            ) : null}
          </div>
        </div>

        {loading ? (
          <div className="mt-6 space-y-3" aria-hidden="true">
            {[0, 1, 2].map((item) => (
              <div key={item} className="h-24 animate-pulse rounded-2xl border border-line bg-surface" />
            ))}
          </div>
        ) : null}

        {error ? (
          <div
            role="alert"
            className="mt-6 flex flex-col gap-4 rounded-2xl border border-line-strong bg-surface p-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex gap-3">
              <AlertCircle size={19} className="mt-0.5 flex-none text-muted" />
              <div>
                <p className="text-sm font-medium text-ink">Data jurnal belum bisa dimuat</p>
                <p className="mt-1 text-xs leading-5 text-muted">{error}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={retry}
              className="inline-flex w-fit items-center gap-1.5 rounded-full border border-line-strong px-4 py-2 text-xs text-ink transition-colors hover:bg-surface-strong"
            >
              Coba lagi <ArrowRight size={13} />
            </button>
          </div>
        ) : null}

        {!loading && filtered.length > 0 ? (
          <div className="relative mt-8">
            <span
              aria-hidden="true"
              className="absolute bottom-1 left-[9px] top-2 w-px bg-gradient-to-b from-line-strong via-line to-transparent sm:left-[17px]"
            />
            <div className="space-y-8">
              {grouped.map((group) => (
                <section key={group.key} aria-label={monthLabel(group.key)}>
                  <div className="relative pl-8 sm:pl-12">
                    <h3 className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-ink">
                      {monthLabel(group.key)}
                    </h3>
                    <p className="mt-1 text-[11px] text-dim">{group.entries.length} entri ditampilkan</p>
                  </div>
                  <div className="mt-4 space-y-3">
                    {group.entries.map((entry) => (
                      <JournalCard key={entry.id} entry={entry} />
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </div>
        ) : null}

        {!loading && filtered.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-line-strong bg-surface p-8 text-center sm:p-12">
            <span className="mx-auto grid h-12 w-12 place-items-center rounded-full border border-line text-dim">
              <Search size={20} />
            </span>
            <h3 className="mt-4 font-display text-lg font-semibold text-ink">Belum ada entri jurnal</h3>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted">
              {filtersActive
                ? 'Coba kata kunci lain atau tampilkan semua bulan.'
                : 'Isi jurnal lewat halaman form atau hubungkan Supabase agar data tersimpan.'}
            </p>
            {filtersActive ? (
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-line-strong px-4 py-2 text-xs text-ink transition-colors hover:bg-surface-strong"
              >
                Tampilkan semua <ArrowRight size={13} />
              </button>
            ) : null}
          </div>
        ) : null}

      </section>
    </>
  )
}
