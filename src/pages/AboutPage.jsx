import { Link } from 'react-router-dom'
import PageHeader from '../components/ui/PageHeader'
import SectionHeading from '../components/ui/SectionHeading'
import ProfileCard from '../components/ui/ProfileCard'
import StarBorder from '../components/StarBorder'
import CountUp from '../components/CountUp'
import FadeContent from '../components/FadeContent'
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  GraduationCap,
  MapPin,
  Sparkles,
} from '../components/ui/Icons'
import { useTheme } from '../hooks/useTheme'
import { company, groupStats, members, site } from '../data/data'

const workflow = [
  {
    title: 'Brief & bagi peran',
    text: 'Kebutuhan proyek dibaca bersama, lalu tugas dibagi sesuai peran frontend, backend, desain, dan QA.',
  },
  {
    title: 'Kerja paralel',
    text: 'Setiap anggota mengerjakan bagiannya, dengan check-in singkat agar keputusan tetap selaras.',
  },
  {
    title: 'Review & uji',
    text: 'Hasil kerja direview bersama mentor, lalu diuji dengan skenario nyata sebelum masuk staging.',
  },
  {
    title: 'Dokumentasi & presentasi',
    text: 'Catatan, foto, dan temuan dirapikan agar proses bisa dipresentasikan dan dilanjutkan.',
  },
]

export default function AboutPage() {
  const { theme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <>
      <PageHeader
        eyebrow="Tentang Kami"
        index="04"
        title="Satu tim, belajar bersama."
        description={`Kami adalah ${site.group} ${site.className} ${site.school}. Selama ${site.period.label}, kami ditempatkan di ${company.name} — Biro OSDM untuk mengerjakan proyek dashboard inventaris aset.`}
      >
        <div className="flex flex-wrap gap-2">
          <span className="rounded-full border border-line px-3 py-1.5 text-[10px] uppercase tracking-[0.16em] text-muted">
            {site.className}
          </span>
          <span className="rounded-full border border-line px-3 py-1.5 text-[10px] uppercase tracking-[0.16em] text-muted">
            {site.major}
          </span>
        </div>
      </PageHeader>

      {/* ================= PENGANTAR KELOMPOK ================= */}
      <section className="section-shell pb-16 sm:pb-24">
        <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
          <FadeContent blur duration={0.8} threshold={0.1} className="h-full">
            <div className="flex h-full flex-col rounded-3xl border border-line bg-[color:var(--bg-soft)]/60 p-6 sm:p-8">
              <span className="inline-flex w-fit items-center gap-2 rounded-full border border-line px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] text-dim">
                <Sparkles size={12} /> Profil kelompok
              </span>
              <h2 className="glow-text mt-6 max-w-xl font-display text-2xl font-semibold leading-tight tracking-[-0.04em] text-ink sm:text-3xl">
                Kami belajar dengan mengerjakan bagian yang nyata, bukan hanya
                menonton.
              </h2>
              <div className="mt-5 grid gap-4 text-sm leading-7 text-muted sm:grid-cols-2">
                <p>
                  Selama dua bulan, kelompok kami terlibat dalam pengembangan
                  dashboard inventaris aset Biro OSDM: merancang alur,
                  membangun antarmuka, menyiapkan API, menguji fitur, dan
                  menyusun dokumentasi.
                </p>
                <p>
                  Setiap anggota punya peran utama, tetapi pekerjaan tetap
                  bertemu di satu alur. Review mingguan dan demo internal
                  menjadi tempat kami belajar menerima masukan.
                </p>
              </div>

              <dl className="mt-auto grid grid-cols-2 gap-4 border-t border-line pt-6 sm:grid-cols-4">
                <div>
                  <dt className="text-[9px] uppercase tracking-[0.16em] text-dim">
                    Anggota
                  </dt>
                  <dd className="mt-1 font-display text-2xl text-ink">
                    <CountUp to={groupStats[0].value} duration={1.4} />
                  </dd>
                </div>
                <div>
                  <dt className="text-[9px] uppercase tracking-[0.16em] text-dim">
                    Entri jurnal
                  </dt>
                  <dd className="mt-1 font-display text-2xl text-ink">
                    <CountUp to={groupStats[1].value} duration={1.6} />
                  </dd>
                </div>
                <div>
                  <dt className="text-[9px] uppercase tracking-[0.16em] text-dim">
                    Foto
                  </dt>
                  <dd className="mt-1 font-display text-2xl text-ink">
                    <CountUp to={groupStats[2].value} duration={1.4} />
                  </dd>
                </div>
                <div>
                  <dt className="text-[9px] uppercase tracking-[0.16em] text-dim">
                    Hari magang
                  </dt>
                  <dd className="mt-1 font-display text-2xl text-ink">
                    <CountUp to={groupStats[3].value} duration={1.6} />
                  </dd>
                </div>
              </dl>
            </div>
          </FadeContent>

          <div className="grid gap-3">
            <FadeContent blur duration={0.8} delay={0.05} threshold={0.1}>
              <div className="rounded-2xl border border-line bg-surface p-5">
                <div className="flex items-start gap-3">
                  <span className="inline-grid h-9 w-9 flex-none place-items-center rounded-lg border border-line bg-[color:var(--bg)]/50 text-ink">
                    <GraduationCap size={16} />
                  </span>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.18em] text-dim">
                      Sekolah
                    </p>
                    <p className="mt-1 text-sm text-ink">{site.school}</p>
                    <p className="mt-1 text-xs leading-5 text-muted">
                      {site.major} · {site.className}
                    </p>
                  </div>
                </div>
              </div>
            </FadeContent>

            <FadeContent blur duration={0.8} delay={0.1} threshold={0.1}>
              <div className="rounded-2xl border border-line bg-surface p-5">
                <div className="flex items-start gap-3">
                  <span className="inline-grid h-9 w-9 flex-none place-items-center rounded-lg border border-line bg-[color:var(--bg)]/50 text-ink">
                    <Briefcase size={16} />
                  </span>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.18em] text-dim">
                      Tempat magang
                    </p>
                    <p className="mt-1 text-sm text-ink">{company.name}</p>
                    <p className="mt-1 text-xs leading-5 text-muted">
                      {company.industry}
                    </p>
                  </div>
                </div>
              </div>
            </FadeContent>

            <FadeContent blur duration={0.8} delay={0.15} threshold={0.1}>
              <div className="rounded-2xl border border-line bg-surface p-5">
                <div className="flex items-start gap-3">
                  <span className="inline-grid h-9 w-9 flex-none place-items-center rounded-lg border border-line bg-[color:var(--bg)]/50 text-ink">
                    <MapPin size={16} />
                  </span>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.18em] text-dim">
                      Periode
                    </p>
                    <p className="mt-1 text-sm text-ink">{site.period.label}</p>
                    <p className="mt-1 text-xs leading-5 text-muted">
                      {company.address}
                    </p>
                  </div>
                </div>
              </div>
            </FadeContent>
          </div>
        </div>
      </section>

      {/* ================= KARTU PROFIL ================= */}
      <section className="section-shell pb-16 sm:pb-24">
        <SectionHeading
          eyebrow="Anggota kelompok"
          title="Peran berbeda, tujuan yang sama."
          description="Foto, identitas, kompetensi, tools, pengalaman, dan tautan profesional setiap anggota."
        />

        <div className="grid gap-4 lg:grid-cols-2">
          {members.map((member, index) => (
            <FadeContent
              key={member.id}
              blur
              duration={0.8}
              delay={index * 0.05}
              threshold={0.05}
              className="h-full"
            >
              <ProfileCard member={member} />
            </FadeContent>
          ))}
        </div>
      </section>

      {/* ================= CARA KERJA ================= */}
      <section className="section-shell pb-16 sm:pb-24">
        <SectionHeading
          eyebrow="Cara kami bekerja"
          title="Empat langkah yang berulang."
          description="Sederhana, tetapi cukup untuk menjaga pekerjaan tetap terlihat dan bisa dievaluasi."
        />

        <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {workflow.map((step, index) => (
            <FadeContent
              key={step.title}
              blur
              duration={0.7}
              delay={index * 0.06}
              threshold={0.1}
              className="h-full"
            >
              <li className="flex h-full flex-col rounded-2xl border border-line bg-surface p-5">
                <span className="font-display text-xs tracking-[0.2em] text-dim">
                  0{index + 1}
                </span>
                <h3 className="mt-7 font-display text-base font-semibold text-ink">
                  {step.title}
                </h3>
                <p className="mt-2 flex-1 text-xs leading-6 text-muted">
                  {step.text}
                </p>
                <span
                  aria-hidden="true"
                  className="mt-5 h-px w-10 bg-line-strong"
                />
              </li>
            </FadeContent>
          ))}
        </ol>
      </section>

      {/* ================= KONTAK ================= */}
      <section className="section-shell pb-4 sm:pb-8">
        <FadeContent blur duration={0.8} threshold={0.15}>
          <div className="relative overflow-hidden rounded-3xl border border-line bg-[color:var(--bg-soft)]/65 p-6 shadow-[var(--glow-soft)] sm:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 15% 0%, rgba(255,255,255,0.1), transparent 45%)',
              }}
            />
            <div className="relative grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
              <div>
                <p className="text-[10px] uppercase tracking-[0.24em] text-dim">
                  Terima kasih
                </p>
                <h2 className="glow-text mt-3 max-w-xl font-display text-2xl font-semibold tracking-[-0.04em] text-ink sm:text-3xl">
                  Terima kasih sudah membaca perjalanan magang kami.
                </h2>
                <p className="mt-3 max-w-lg text-sm leading-7 text-muted">
                  Untuk pertanyaan tentang laporan, silakan hubungi sekolah atau
                  kunjungi halaman dokumentasi dan jurnal harian.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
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
                      Baca jurnal <ArrowRight size={14} />
                    </span>
                  </StarBorder>
                  <Link
                    to="/dokumentasi"
                    className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2.5 text-xs text-muted transition-colors hover:border-line-strong hover:text-ink"
                  >
                    Lihat dokumentasi <ArrowUpRight size={13} />
                  </Link>
                </div>
              </div>

              <div className="rounded-2xl border border-line bg-[color:var(--bg)]/35 p-5">
                <p className="text-[10px] uppercase tracking-[0.2em] text-dim">
                  Sekolah
                </p>
                <p className="mt-3 text-xs leading-6 text-muted">
                  {site.school}
                  <br />
                  {site.major}
                  <br />
                  {site.group} · {site.className} · {site.year}
                </p>
              </div>
            </div>
          </div>
        </FadeContent>
      </section>
    </>
  )
}
