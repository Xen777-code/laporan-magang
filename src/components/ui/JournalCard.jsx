import {
  formatDate,
  getDayName,
  getDayNumber,
  getMonthName,
} from '../../utils/date'

/* Kartu jurnal tanpa buka/tutup.
   Tanggal, hari (otomatis), dan uraian pekerjaan langsung
   ditampilkan. */
export default function JournalCard({ entry }) {
  const day = getDayName(entry.date)
  const isWeekendEntry = day === 'Sabtu' || day === 'Minggu'

  return (
    <article className="relative pl-8 sm:pl-12">
      {/* Titik timeline */}
      <span
        aria-hidden="true"
        className="absolute left-[9px] top-7 h-2.5 w-2.5 -translate-x-1/2 rounded-full border border-line-strong bg-[color:var(--bg)] shadow-[0_0_12px_rgba(255,255,255,0.35)] sm:left-[17px]"
      />

      <div className="rounded-2xl border border-line bg-surface p-4 backdrop-blur-sm transition-colors duration-300 hover:border-line-strong sm:p-5">
        <div className="flex items-start gap-3 sm:gap-4">
          <span className="flex w-14 flex-none flex-col items-center rounded-xl border border-line bg-[color:var(--bg)]/50 px-2 py-2">
            <span className="font-display text-xl font-semibold leading-none text-ink">
              {getDayNumber(entry.date)}
            </span>
            <span className="mt-1 text-[9px] uppercase tracking-[0.16em] text-dim">
              {getMonthName(entry.date, true)}
            </span>
          </span>

          <div className="min-w-0 flex-1">
            <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[10px] uppercase tracking-[0.14em] text-dim">
              <span className={isWeekendEntry ? 'text-muted' : ''}>{day}</span>
              <span aria-hidden="true">·</span>
              <span>{formatDate(entry.date)}</span>
            </p>
            <p className="mt-2 text-sm leading-6 text-muted">{entry.uraian}</p>
          </div>
        </div>
      </div>
    </article>
  )
}
