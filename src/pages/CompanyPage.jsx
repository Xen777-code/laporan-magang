import { Link } from 'react-router-dom'
import PageHeader from '../components/ui/PageHeader'
import SectionHeading from '../components/ui/SectionHeading'
import SpotlightCard from '../components/SpotlightCard'
import StarBorder from '../components/StarBorder'
import FadeContent from '../components/FadeContent'
import LogoMark from '../components/ui/LogoMark'
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Check,
  Clock,
  ExternalLink,
  GraduationCap,
  Mail,
  MapPin,
  Sparkles,
} from '../components/ui/Icons'
import { useTheme } from '../hooks/useTheme'
import { company } from '../data/data'

const facts = [
  { label: 'Kementerian', value: 'Kesehatan Republik Indonesia', icon: Briefcase },
  { label: 'Unit kerja', value: 'Biro OSDM · Sekretariat Jenderal', icon: Sparkles },
  { label: 'Jam kerja', value: company.workHours, icon: Clock },
  { label: 'Lokasi', value: 'Jakarta Selatan', icon: MapPin },
]

export default function CompanyPage() {
  const { theme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <>
      <PageHeader
        eyebrow="Biodata Perusahaan"
        index="01"
        title="Biro OSDM, Kemenkes RI."
        description="Tempat kami belajar bekerja: Biro Organisasi dan Sumber Daya Manusia pada Sekretariat Jenderal Kementerian Kesehatan Republik Indonesia, Jakarta Selatan."
      >
        <div className="flex flex-wrap gap-2">
          <span className="rounded-full border border-line px-3 py-1.5 text-[10px] uppercase tracking-[0.16em] text-muted">
            Kemenkes RI
          </span>
          <span className="rounded-full border border-line px-3 py-1.5 text-[10px] uppercase tracking-[0.16em] text-muted">
            Biro OSDM
          </span>
        </div>
      </PageHeader>

      {/* ================= PROFIL SINGKAT ================= */}
      <section className="section-shell pb-16 sm:pb-20">
        <div className="grid gap-4 lg:grid-cols-[1.35fr_0.9fr]">
          <FadeContent blur duration={0.8} threshold={0.1} className="h-full">
            <SpotlightCard
              theme={theme}
              spotlightColor={
                isDark ? 'rgba(255,255,255,0.45)' : 'rgba(0,0,0,0.25)'
              }
              spotlightSize={380}
              className="h-full border border-line p-0! [&>div]:h-full"
            >
              <div className="flex h-full flex-col p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <span className="grid h-16 w-16 place-items-center rounded-2xl border border-line bg-[color:var(--bg)]/55 shadow-[var(--glow-soft)]">
                      <LogoMark size={38} />
                    </span>
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.22em] text-dim">
                        {company.shortName}
                      </p>
                      <h2 className="mt-1 font-display text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                        {company.name}
                      </h2>
                    </div>
                  </div>
                  <span className="rounded-full border border-line px-3 py-1.5 text-[10px] uppercase tracking-[0.16em] text-dim">
                    Unit kerja
                  </span>
                </div>

                <p className="mt-6 max-w-xl font-display text-lg leading-snug tracking-tight text-ink sm:text-xl">
                  “{company.tagline}”
                </p>
                <p className="mt-4 max-w-2xl text-sm leading-7 text-muted">
                  {company.history}
                </p>

                <div className="mt-auto grid gap-4 border-t border-line pt-6 sm:grid-cols-2">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-dim">
                      Alamat
                    </p>
                    <p className="mt-2 flex gap-2 text-sm leading-6 text-muted">
                      <MapPin size={16} className="mt-0.5 flex-none" />
                      {company.address}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-dim">
                      Kontak
                    </p>
                    <div className="mt-2 space-y-2 text-sm text-muted">
                      <a
                        href={company.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 transition-colors hover:text-ink"
                      >
                        <ExternalLink size={15} className="flex-none" />
                        {company.websiteLabel}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </FadeContent>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {facts.map((fact, index) => {
              const Icon = fact.icon
              return (
                <FadeContent
                  key={fact.label}
                  blur
                  duration={0.7}
                  delay={index * 0.05}
                  threshold={0.1}
                  className="h-full"
                >
                  <div className="flex h-full items-start gap-4 rounded-2xl border border-line bg-surface p-5">
                    <span className="inline-grid h-9 w-9 flex-none place-items-center rounded-lg border border-line bg-[color:var(--bg)]/50 text-ink">
                      <Icon size={16} />
                    </span>
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.18em] text-dim">
                        {fact.label}
                      </p>
                      <p className="mt-1 text-sm leading-6 text-ink">
                        {fact.value}
                      </p>
                    </div>
                  </div>
                </FadeContent>
              )
            })}
          </div>
        </div>
      </section>

      {/* ================= VISI & MISI ================= */}
      <section className="section-shell pb-16 sm:pb-24">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Arah instansi"
              title="Visi yang jadi kompas kerja."
              description="Kemenkes tidak hanya mengejar target angka. Layanan harus sehat, adil, dan berkelanjutan, dengan tata kelola yang dipercaya masyarakat."
            />
            <FadeContent blur duration={0.8} threshold={0.1}>
              <blockquote className="rounded-2xl border border-line-strong bg-[color:var(--bg-soft)]/65 p-6 shadow-[var(--glow-soft)] sm:p-8">
                <Sparkles size={20} className="text-dim" />
                <p className="mt-5 font-display text-xl leading-snug tracking-tight text-ink sm:text-2xl">
                  “{company.vision}”
                </p>
                <footer className="mt-5 text-[10px] uppercase tracking-[0.2em] text-dim">
                  Visi {company.shortName}
                </footer>
              </blockquote>
            </FadeContent>
          </div>

          <div>
            <SectionHeading
              eyebrow="Misi"
              title="Enam arah menuju masyarakat sehat."
            />
            <ol className="space-y-3">
              {company.missions.map((mission, index) => (
                <FadeContent
                  key={mission}
                  blur
                  duration={0.7}
                  delay={index * 0.05}
                  threshold={0.1}
                >
                  <li className="flex gap-4 rounded-2xl border border-line bg-surface p-4 sm:p-5">
                    <span className="inline-grid h-8 w-8 flex-none place-items-center rounded-full border border-line-strong text-ink shadow-[var(--glow-soft)]">
                      <Check size={14} />
                    </span>
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.18em] text-dim">
                        Misi {String(index + 1).padStart(2, '0')}
                      </p>
                      <p className="mt-1 text-sm leading-6 text-muted">
                        {mission}
                      </p>
                    </div>
                  </li>
                </FadeContent>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ================= NILAI ================= */}
      <section className="section-shell pb-16 sm:pb-24">
        <SectionHeading
          eyebrow="Budaya kerja"
          title="Nilai yang terasa di ruang kerja."
          description="Bukan poster di dinding, tetapi kebiasaan yang muncul saat diskusi, review, dan pengambilan keputusan."
        />
        <div className="grid gap-3 sm:grid-cols-3 sm:gap-4">
          {company.values.map((value, index) => (
            <FadeContent
              key={value.title}
              blur
              duration={0.7}
              delay={index * 0.06}
              threshold={0.1}
              className="h-full"
            >
              <SpotlightCard
                theme={theme}
                spotlightColor={
                  isDark ? 'rgba(255,255,255,0.48)' : 'rgba(0,0,0,0.24)'
                }
                spotlightSize={300}
                className="h-full border border-line p-0! [&>div]:h-full"
              >
                <div className="flex h-full flex-col p-5 sm:p-6">
                  <span className="font-display text-xs tracking-[0.18em] text-dim">
                    0{index + 1}
                  </span>
                  <h3 className="glow-text mt-8 font-display text-xl font-semibold tracking-tight text-ink">
                    {value.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-6 text-muted">
                    {value.text}
                  </p>
                  <span
                    aria-hidden="true"
                    className="mt-6 h-px w-full bg-gradient-to-r from-line-strong to-transparent"
                  />
                </div>
              </SpotlightCard>
            </FadeContent>
          ))}
        </div>
      </section>

      {/* ================= MENTOR ================= */}
      <section className="section-shell pb-16 sm:pb-24">
        <div className="relative overflow-hidden rounded-3xl border border-line bg-[color:var(--bg-soft)]/65 p-6 shadow-[var(--glow-soft)] sm:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 100% 0%, rgba(255,255,255,0.1), transparent 48%)',
            }}
          />
          <div className="relative grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:items-center">
            <div>
              <p className="text-[10px] uppercase tracking-[0.24em] text-dim">
                Pembimbing industri
              </p>
              <div className="mt-5 flex items-center gap-4">
                <span className="grid h-14 w-14 place-items-center rounded-2xl border border-line-strong bg-[color:var(--bg)]/60 font-display text-lg font-semibold text-ink shadow-[var(--glow-soft)]">
                  {company.mentor.initials}
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-ink">
                    {company.mentor.name}
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-muted">
                    {company.mentor.position}
                  </p>
                </div>
              </div>
              {(company.mentor.email || company.mentor.phone) && (
                <div className="mt-5 space-y-2 text-xs text-muted">
                </div>
              )}
            </div>

            <blockquote className="border-l border-line-strong pl-5 sm:pl-8">
              <p className="font-display text-lg leading-relaxed tracking-tight text-ink sm:text-2xl">
                “{company.mentor.quote}”
              </p>
              <footer className="mt-4 text-[10px] uppercase tracking-[0.2em] text-dim">
                Wawancara tim · November 2026
              </footer>
            </blockquote>
          </div>
        </div>
      </section>

      {/* ================= STRUKTUR ================= */}
      <section className="section-shell pb-16 sm:pb-24">
        <SectionHeading
          eyebrow="Struktur tim"
          title="Unit dan peran yang jadi tempat bertanya."
          description="Selama magang, setiap anggota kelompok didampingi pembimbing dan berinteraksi dengan beberapa bagian di Biro OSDM."
        />

        <div className="space-y-3">
          {company.structure.map((person, index) => {
            const isLead = person.level === 'lead'
            return (
              <FadeContent
                key={person.name}
                blur
                duration={0.7}
                delay={index * 0.04}
                threshold={0.1}
              >
                <div
                  className={`flex items-center gap-4 rounded-2xl border p-4 sm:p-5 ${
                    isLead
                      ? 'border-line-strong bg-[color:var(--bg-soft)]/75 shadow-[var(--glow-soft)]'
                      : 'border-line bg-surface'
                  }`}
                >
                  <span className="grid h-10 w-10 flex-none place-items-center rounded-xl border border-line bg-[color:var(--bg)]/50 font-display text-xs text-muted">
                    {person.name
                      .split(' ')
                      .slice(0, 2)
                      .map((part) => part[0])
                      .join('')}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-display text-sm font-medium text-ink">
                      {person.name}
                    </p>
                    <p className="mt-0.5 text-[11px] text-muted">
                      {person.role}
                    </p>
                  </div>
                  <span className="rounded-full border border-line px-2.5 py-1 text-[9px] uppercase tracking-[0.16em] text-dim">
                    {isLead ? 'Pimpinan' : 'Divisi'}
                  </span>
                </div>
              </FadeContent>
            )
          })}
        </div>
      </section>

      {/* ================= LOKASI & KONTAK ================= */}
      <section className="section-shell pb-16 sm:pb-24">
        <div className="grid gap-4 lg:grid-cols-2">
          <FadeContent blur duration={0.8} threshold={0.1} className="h-full">
            <div className="flex h-full flex-col rounded-3xl border border-line bg-surface p-6 sm:p-8">
              <span className="inline-grid h-11 w-11 place-items-center rounded-xl border border-line bg-[color:var(--bg)]/55 text-ink">
                <MapPin size={19} />
              </span>
              <h2 className="mt-6 font-display text-xl font-semibold text-ink sm:text-2xl">
                Lokasi magang
              </h2>
              <p className="mt-3 max-w-md text-sm leading-7 text-muted">
                {company.address}
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <StarBorder
                  as="a"
                  href={company.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  theme={theme}
                  color={isDark ? '#ffffff' : '#111111'}
                  trailColor={isDark ? '#ffffff' : '#111111'}
                  radius={999}
                  thickness={1}
                  className="px-4! py-2.5! text-xs!"
                >
                  <span className="inline-flex items-center gap-1.5">
                    Buka Google Maps <ExternalLink size={13} />
                  </span>
                </StarBorder>
                <span className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2.5 text-xs text-muted">
                  <Clock size={14} /> {company.workHours}
                </span>
              </div>
            </div>
          </FadeContent>

          <FadeContent blur duration={0.8} delay={0.06} threshold={0.1} className="h-full">
            <div className="flex h-full flex-col rounded-3xl border border-line bg-surface p-6 sm:p-8">
              <span className="inline-grid h-11 w-11 place-items-center rounded-xl border border-line bg-[color:var(--bg)]/55 text-ink">
                <Mail size={19} />
              </span>
              <h2 className="mt-6 font-display text-xl font-semibold text-ink sm:text-2xl">
                Kontak & media sosial
              </h2>
              <p className="mt-3 text-sm leading-7 text-muted">
                Informasi resmi instansi dan media sosial dapat diakses melalui tautan berikut.
              </p>

              <div className="mt-5 grid gap-2 sm:grid-cols-2">
                {company.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-xl border border-line px-4 py-3 text-sm text-muted transition-colors hover:border-line-strong hover:text-ink"
                  >
                    {social.label}
                    <ArrowUpRight
                      size={14}
                      className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </a>
                ))}
                <a
                  href={company.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-xl border border-line px-4 py-3 text-sm text-muted transition-colors hover:border-line-strong hover:text-ink"
                >
                  Situs resmi
                  <ArrowUpRight
                    size={14}
                    className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              </div>

            </div>
          </FadeContent>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="section-shell pb-4 sm:pb-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-line bg-[color:var(--bg-soft)]/65 p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-dim">
              Lanjutkan
            </p>
            <h2 className="mt-2 font-display text-xl font-semibold tracking-tight text-ink sm:text-2xl">
              Lihat apa yang dikerjakan tim di sini.
            </h2>
            <p className="mt-2 max-w-lg text-sm leading-6 text-muted">
              Jurnal harian, dokumentasi visual, dan profil anggota
              kelompok.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              to="/aktivitas"
              className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-[color:var(--text)] px-4 py-2.5 text-xs font-medium text-[color:var(--bg)] shadow-[var(--glow-soft)] transition-opacity hover:opacity-85"
            >
              Daily Activity <ArrowRight size={14} />
            </Link>
            <Link
              to="/tentang"
              className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2.5 text-xs text-muted transition-colors hover:border-line-strong hover:text-ink"
            >
              Tentang Kami <GraduationCap size={14} />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
