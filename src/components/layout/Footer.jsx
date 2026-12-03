import { Link } from 'react-router-dom'
import LogoMark from '../ui/LogoMark'
import { company, navigation, site } from '../../data/data'

export default function Footer() {
  return (
    <footer className="relative z-10 mt-20 border-t border-line bg-[color:var(--bg)]/55 backdrop-blur-sm sm:mt-28">
      <div className="section-shell grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Link
            to="/"
            className="inline-flex items-center gap-3 rounded-2xl text-ink outline-none transition-opacity hover:opacity-80"
            aria-label="Kembali ke beranda"
          >
            <span className="grid h-11 w-11 place-items-center rounded-xl border border-line bg-surface shadow-[var(--glow-soft)]">
              <LogoMark size={26} />
            </span>
            <span>
              <span className="block font-display text-sm font-semibold tracking-tight">
                {site.shortName}
              </span>
              <span className="block text-xs text-muted">{site.group} · {site.className}</span>
            </span>
          </Link>

          <p className="mt-5 max-w-sm text-sm leading-6 text-muted">
            Dokumentasi kegiatan magang industri {site.school} di {company.name},
            periode {site.period.label}.
          </p>
        </div>

        <nav aria-label="Navigasi footer">
          <h2 className="font-display text-xs uppercase tracking-[0.2em] text-dim">Halaman</h2>
          <ul className="mt-4 space-y-3">
            <li>
              <Link className="text-sm text-muted transition-colors hover:text-ink" to="/">
                Beranda
              </Link>
            </li>
            {navigation.map((item) => (
              <li key={item.href}>
                <Link
                  className="text-sm text-muted transition-colors hover:text-ink"
                  to={item.href.replace(/^#/, '')}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-display text-xs uppercase tracking-[0.2em] text-dim">Identitas</h2>
          <ul className="mt-4 space-y-3 text-sm text-muted">
            <li>{site.school}</li>
            <li>{site.major}</li>
            <li>{site.group} · {site.className}</li>
            <li>Tahun {site.year}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line/70">
        <div className="section-shell flex flex-col gap-2 py-5 text-xs text-dim sm:flex-row sm:items-center sm:justify-between">
          <p>© {site.year} {site.group} {site.className} — {site.school}</p>
          <p>Dibuat dengan React, Vite, Tailwind CSS, dan React Bits.</p>
        </div>
      </div>
    </footer>
  )
}
