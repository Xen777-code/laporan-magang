import { Link } from 'react-router-dom'
import SplitText from '../components/SplitText'
import ShinyText from '../components/ShinyText'
import SpotlightCard from '../components/SpotlightCard'
import StarBorder from '../components/StarBorder'
import GlareHover from '../components/GlareHover'
import FadeContent from '../components/FadeContent'
import SectionHeading from '../components/ui/SectionHeading'
import StatCard from '../components/ui/StatCard'
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Calendar,
  GraduationCap,
  Sparkles,
} from '../components/ui/Icons'
import { useTheme } from '../hooks/useTheme'
import { asset } from '../utils/asset'
import { formatDate } from '../utils/date'
import {
  company,
  documentation,
  groupJournals,
  groupStats,
  members,
  site,
} from '../data/data'

const totalEntries = groupJournals.length

const highlightCards = [
  {
    to: '/perusahaan',
    title: 'Biodata Perusahaan',
    text: 'Profil, visi, misi, struktur unit, dan pembimbing industri di Biro OSDM.',
    icon: Briefcase,
    label: '01',
  },
  {
    to: '/aktivitas',
    title: 'Daily Activity',
    text: `${totalEntries} entri jurnal harian kelompok, lengkap dengan tanggal dan uraian pekerjaan.`,
    icon: Calendar,
    label: '02',
  },
  {
    to: '/dokumentasi',
    title: 'Dokumentasi',
    text: 'Dua belas foto kegiatan dan satu video ringkasan selama masa magang.',
    icon: Sparkles,
    label: '03',
  },
  {
    to: '/tentang',
    title: 'Tentang Kami',
    text: 'Kenali anggota kelompok, kompetensi, pengalaman, dan profil masing-masing.',
    icon: GraduationCap,
    label: '04',
  },
]

const galleryPreview = documentation.filter((photo) =>
  ['dok-3', 'dok-5', 'dok-10'].includes(photo.id),
)

export default function HomePage() {
  const { theme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <>
      {/* ================= HERO ================= */}
      <section className="section-shell relative pb-16 pt-10 sm:pb-20 sm:pt-14 lg:pb-28 lg:pt-20">
        <div className="flex items-center justify-between gap-4 border-t border-line pt-5">
          <p className="text-[11px] uppercase tracking-[0.28em] text-dim">
            Laporan Magang Industri · {site.year}
          </p>
          <span className="hidden font-display text-sm text-dim sm:block">
            {site.group} / {site.className}
          </span>
        </div>

        <div className="mt-10 grid items-center gap-12 lg:mt-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
          <div>
            <ShinyText
              text="Belajar, berkarya, bertumbuh."
              color={isDark ? '#8f8f8f' : '#6d6963'}
              shineColor={isDark ? '#ffffff' : '#111111'}
              speed={4}
              className="inline-block rounded-full border border-line px-4 py-2 text-[10px] uppercase tracking-[0.24em]"
            />

            <SplitText
              text="Dari ruang kelas ke ruang kerja nyata."
              tag="h1"
              splitType="words"
              delay={30}
              duration={0.95}
              ease="power3.out"
              effect="rise"
              trigger="load"
              textAlign="left"
              className="glow-text mt-7 max-w-3xl font-display text-[2.7rem] font-semibold leading-[0.98] tracking-[-0.05em] text-ink sm:text-6xl lg:text-[5.2rem]"
            />

            <p className="mt-6 max-w-xl text-sm leading-7 text-muted sm:text-base">
              Website dokumentasi kegiatan magang industri {site.group}{' '}
              {site.className} {site.school} di {company.name}. {members.length} siswa,
              kegiatan magang di Biro OSDM, dan{' '}
              {site.period.label}.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <StarBorder
                as={Link}
                to="/aktivitas"
                theme={theme}
                color={isDark ? '#ffffff' : '#111111'}
                trailColor={isDark ? '#ffffff' : '#111111'}
                radius={999}
                thickness={1}
                glow={0.7}
                className="px-5! py-3! text-sm!"
              >
                <span className="inline-flex items-center gap-2">
                  Jelajahi Daily Activity <ArrowRight size={16} />
                </span>
              </StarBorder>

              <Link
                to="/perusahaan"
                className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-sm text-muted transition-colors hover:border-line-strong hover:text-ink"
              >
                Kenali perusahaan <ArrowUpRight size={15} />
              </Link>
            </div>

            <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-line pt-5">
              <div>
                <dt className="text-[10px] uppercase tracking-[0.18em] text-dim">
                  Periode
                </dt>
                <dd className="mt-1 text-sm text-ink">Okt – Nov 2026</dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[0.18em] text-dim">
                  Anggota
                </dt>
                <dd className="mt-1 text-sm text-ink">{members.length} siswa</dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[0.18em] text-dim">
                  Penempatan
                </dt>
                <dd className="mt-1 text-sm text-ink">{company.shortName}</dd>
              </div>
            </dl>
          </div>

          {/* Kartu visual hero */}
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="h-[430px] sm:h-[520px]">
              <GlareHover
                width="100%"
                height="100%"
                borderRadius={26}
                borderColor={isDark ? 'rgba(255,255,255,0.16)' : 'rgba(0,0,0,0.14)'}
                background={isDark ? '#0a0a0a' : '#e9e5dd'}
                glareColor="#ffffff"
                glareOpacity={0.3}
                className="shadow-[var(--glow-med)]"
              >
                <div className="relative h-full w-full overflow-hidden rounded-[26px]">
                  <img
                    src={asset('assets/kemenkes/gedung-kemenkes.jpg')}
                    alt="Gedung Kementerian Kesehatan Republik Indonesia di Jakarta Selatan"
                    width="1600"
                    height="900"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/10" />

                  <div className="absolute inset-x-5 top-5 flex items-center justify-between gap-3">
                    <span className="rounded-full border border-white/20 bg-black/45 px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] text-white/80 backdrop-blur-sm">
                      Gedung Kemenkes · Jakarta Selatan
                    </span>
                    <span className="grid h-9 w-9 place-items-center rounded-full border border-white/20 bg-black/45 text-white backdrop-blur-sm">
                      <Sparkles size={15} />
                    </span>
                  </div>

                  <div className="absolute inset-x-5 bottom-5">
                    <p className="text-[10px] uppercase tracking-[0.24em] text-white/55">
                      {company.industry}
                    </p>
                    <p className="mt-2 font-display text-3xl font-semibold leading-none tracking-[-0.045em] text-white">
                      {company.name}
                    </p>
                    <p className="mt-3 max-w-xs text-xs leading-5 text-white/65">
                      {company.tagline}
                    </p>
                  </div>
                </div>
              </GlareHover>
            </div>

          </div>
        </div>
      </section>

      {/* ================= STATISTIK ================= */}
      <section className="section-shell pb-16 sm:pb-20">
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {groupStats.map((stat, index) => (
            <StatCard
              key={stat.label}
              value={stat.value}
              label={stat.label}
              suffix={stat.suffix}
              index={`0${index + 1}`}
              note={
                index === 0
                  ? 'Satu tim'
                  : index === 1
                    ? 'Catatan kegiatan kelompok'
                    : index === 2
                      ? 'Dokumentasi kegiatan'
                      : 'Periode magang'
              }
            />
          ))}
        </div>
      </section>

      {/* ================= HIGHLIGHT HALAMAN ================= */}
      <section className="section-shell pb-16 sm:pb-24">
        <SectionHeading
          eyebrow="Isi laporan"
          title="Empat bagian, satu cerita magang."
          description="Setiap halaman menyimpan bagian penting dari proses: perusahaan, jurnal harian, dokumentasi visual, dan profil tim."
        />

        <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {highlightCards.map((card, index) => {
            const Icon = card.icon
            return (
              <FadeContent
                key={card.to}
                blur
                duration={0.7}
                delay={index * 0.06}
                threshold={0.1}
                className="h-full"
              >
                <SpotlightCard
                  theme={theme}
                  spotlightColor={
                    isDark ? 'rgba(255,255,255,0.5)' : 'rgba(0,0,0,0.28)'
                  }
                  spotlightSize={300}
                  className="h-full border border-line p-0! [&>div]:h-full"
                >
                  <Link
                    to={card.to}
                    className="group flex h-full flex-col p-5 sm:p-6"
                  >
                    <div className="flex items-start justify-between">
                      <span className="inline-grid h-10 w-10 place-items-center rounded-xl border border-line bg-[color:var(--bg)]/50 text-ink shadow-[var(--glow-soft)]">
                        <Icon size={18} />
                      </span>
                      <span className="font-display text-[10px] tracking-[0.18em] text-dim">
                        {card.label}
                      </span>
                    </div>
                    <h3 className="mt-8 font-display text-lg font-semibold tracking-tight text-ink">
                      {card.title}
                    </h3>
                    <p className="mt-2 flex-1 text-xs leading-6 text-muted">
                      {card.text}
                    </p>
                    <span className="mt-6 inline-flex items-center gap-1.5 text-[11px] text-dim transition-colors group-hover:text-ink">
                      Buka halaman
                      <ArrowUpRight
                        size={13}
                        className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </span>
                  </Link>
                </SpotlightCard>
              </FadeContent>
            )
          })}
        </div>
      </section>

      {/* ================= JURNAL TERBARU ================= */}
      <section className="section-shell pb-16 sm:pb-24">
        <div className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              eyebrow="Jejak kegiatan"
              title="Kerja nyata, dicatat setiap hari."
              description="Jurnal kelompok disusun kronologis. Nama hari dihitung otomatis dari tanggal."
            />
            <StarBorder
              as={Link}
              to="/aktivitas"
              theme={theme}
              color={isDark ? '#ffffff' : '#111111'}
              trailColor={isDark ? '#ffffff' : '#111111'}
              radius={999}
              thickness={1}
              className="px-4! py-2.5! text-xs!"
            >
              <span className="inline-flex items-center gap-2">
                Lihat semua {totalEntries} entri <ArrowRight size={14} />
              </span>
            </StarBorder>
          </div>

          <div className="space-y-3">
            {groupJournals.length > 0 ? (
              groupJournals
                .slice()
                .sort((a, b) => b.date.localeCompare(a.date))
                .slice(0, 4)
                .map((entry, index) => (
                  <FadeContent
                    key={entry.id}
                    blur
                    duration={0.7}
                    delay={index * 0.05}
                    threshold={0.1}
                  >
                    <Link
                      to="/aktivitas"
                      className="group block rounded-2xl border border-line bg-surface p-4 transition-colors hover:border-line-strong hover:bg-surface-strong"
                    >
                      <p className="text-[10px] uppercase tracking-[0.14em] text-dim">
                        {formatDate(entry.date)}
                      </p>
                      <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted">
                        {entry.uraian}
                      </p>
                    </Link>
                  </FadeContent>
                ))
            ) : (
              <div className="rounded-2xl border border-dashed border-line-strong bg-surface p-6 text-sm text-muted">
                Belum ada entri jurnal. Isi lewat{' '}
                <Link to="/form-jurnal" className="text-ink underline-offset-4 hover:underline">
                  form jurnal
                </Link>
                .
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ================= GALERI SINGKAT ================= */}
      {galleryPreview.length > 0 ? (
        <section className="section-shell pb-16 sm:pb-24">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <SectionHeading
            eyebrow="Dokumentasi"
            title="Potret proses, bukan hanya hasil."
            description="Ruang kerja, diskusi, debugging, sampai foto bersama tim."
          />
          <Link
            to="/dokumentasi"
            className="mb-8 inline-flex items-center gap-2 text-xs text-muted transition-colors hover:text-ink"
          >
            Buka galeri lengkap <ArrowUpRight size={14} />
          </Link>
        </div>

        <div className="grid gap-3 sm:grid-cols-3 sm:gap-4">
          {galleryPreview.map((photo, index) => (
            <FadeContent
              key={photo.id}
              blur
              duration={0.7}
              delay={index * 0.06}
              threshold={0.1}
            >
              <Link
                to="/dokumentasi"
                className="group block overflow-hidden rounded-2xl border border-line"
                aria-label={`Lihat dokumentasi: ${photo.caption}`}
              >
                <GlareHover
                  width="100%"
                  height="260px"
                  borderRadius={16}
                  borderColor="transparent"
                  background={isDark ? '#0a0a0a' : '#e9e5dd'}
                  glareColor="#ffffff"
                  glareOpacity={0.3}
                >
                  <div className="relative h-full w-full">
                    <img
                      src={asset(photo.image)}
                      alt={photo.alt}
                      width={photo.width}
                      height={photo.height}
                      loading="lazy"
                      className="h-full w-full object-cover grayscale transition-all duration-700 group-hover:scale-[1.03] group-hover:grayscale-0"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                    <p className="absolute inset-x-4 bottom-4 text-xs leading-5 text-white">
                      {photo.caption}
                    </p>
                  </div>
                </GlareHover>
              </Link>
            </FadeContent>
          ))}
        </div>
        </section>
      ) : null}

      {/* ================= CTA ================= */}
      <section className="section-shell pb-4 sm:pb-8">
        <FadeContent blur duration={0.8} threshold={0.15}>
          <div className="relative overflow-hidden rounded-3xl border border-line bg-[color:var(--bg-soft)]/70 px-6 py-12 text-center shadow-[var(--glow-soft)] sm:px-10 sm:py-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-70"
              style={{
                background:
                  'radial-gradient(circle at 50% 0%, rgba(255,255,255,0.12), transparent 55%)',
              }}
            />
            <div className="relative">
              <p className="text-[10px] uppercase tracking-[0.26em] text-dim">
                Tim magang
              </p>
              <h2 className="glow-text mx-auto mt-4 max-w-2xl font-display text-2xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl">
                Kenali orang-orang di balik laporan ini.
              </h2>
              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <StarBorder
                  as={Link}
                  to="/tentang"
                  theme={theme}
                  color={isDark ? '#ffffff' : '#111111'}
                  trailColor={isDark ? '#ffffff' : '#111111'}
                  radius={999}
                  thickness={1}
                  className="px-5! py-3! text-sm!"
                >
                  <span className="inline-flex items-center gap-2">
                    Tentang Kami <ArrowRight size={16} />
                  </span>
                </StarBorder>
                <Link
                  to="/dokumentasi"
                  className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-sm text-muted transition-colors hover:border-line-strong hover:text-ink"
                >
                  Lihat dokumentasi <ArrowUpRight size={15} />
                </Link>
              </div>

              <p className="mx-auto mt-8 max-w-md text-[11px] leading-5 text-dim">
                {site.school} · {site.major} · Tahun {site.year}
              </p>
            </div>
          </div>
        </FadeContent>
      </section>
    </>
  )
}
