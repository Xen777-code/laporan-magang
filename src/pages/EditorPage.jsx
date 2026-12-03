import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { profiles as initialProfiles } from '../data/profiles'
import { ArrowLeft, ArrowRight, Check, Code, Sparkles } from '../components/ui/Icons'

/* =========================================================
   EDITOR DATA ANGGOTA
   ---------------------------------------------------------
   Halaman bantuan (tidak ada di navigasi utama) untuk mengisi
   profil anggota seperti formulir, lalu mengunduh file
   src/data/profiles.js yang sudah siap dipakai.

   Buka lewat alamat: #/form-anggota
   ========================================================= */

const STORAGE_KEY = 'laporan-magang-profiles-draft-v1'
const MEMBER_IDS = Object.keys(initialProfiles)

const clone = (value) => JSON.parse(JSON.stringify(value))

const escapeString = (value = '') =>
  String(value)
    .replace(/\\/g, '\\\\')
    .replace(/'/g, "\\'")
    .replace(/\r/g, '\\r')
    .replace(/\n/g, '\\n')

const str = (value) => `'${escapeString(value)}'`

const arrayBlock = (items) => {
  if (!items.length) return '[]'
  return `[\n${items.map((item) => `      ${str(item)},`).join('\n')}\n    ]`
}

const socialsBlock = (socials) => {
  if (!socials.length) return '[]'
  return `[\n${socials
    .map(
      (social) =>
        `      { label: ${str(social.label)}, href: ${str(social.href)} },`,
    )
    .join('\n')}\n    ]`
}

function buildFile(profiles) {
  const header = `/* =========================================================
   PROFIL PESERTA DIDIK
   ---------------------------------------------------------
   File ini dihasilkan oleh halaman #/form-anggota.
   Timpa src/data/profiles.js dengan file ini, lalu build ulang.
   ========================================================= */

export const profiles = {`

  const body = Object.entries(profiles)
    .map(
      ([id, profile]) => `  ${id}: {
    name: ${str(profile.name)},
    nickname: ${str(profile.nickname)},
    nis: ${str(profile.nis)},
    className: ${str(profile.className)},
    major: ${str(profile.major)},
    school: ${str(profile.school)},
    workplace: ${str(profile.workplace)},
    role: ${str(profile.role)},
    photo: ${str(profile.photo)},
    quote: ${str(profile.quote)},
    bio: ${str(profile.bio)},
    competencies: ${arrayBlock(profile.competencies)},
    tools: ${arrayBlock(profile.tools)},
    experience: ${arrayBlock(profile.experience)},
    socials: ${socialsBlock(profile.socials)},
  },`,
    )
    .join('\n')

  return `${header}\n${body}\n}\n`
}

function loadDraft() {
  const base = clone(initialProfiles)
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return base
    const saved = JSON.parse(raw)
    Object.keys(base).forEach((id) => {
      if (saved[id] && typeof saved[id] === 'object') {
        base[id] = { ...base[id], ...saved[id] }
      }
    })
  } catch {
    // Draf rusak diabaikan; data awal tetap dipakai.
  }
  return base
}

const toText = (profile) => ({
  competencies: profile.competencies.join(', '),
  tools: profile.tools.join(', '),
  experience: profile.experience.join('\n'),
})

const buildTexts = (profiles) =>
  Object.fromEntries(
    Object.keys(profiles).map((id) => [id, toText(profiles[id])]),
  )

const inputClass =
  'mt-1.5 h-11 w-full rounded-xl border border-line bg-[color:var(--bg)]/60 px-3 text-sm text-ink outline-none transition-colors placeholder:text-dim focus:border-line-strong'

const areaClass =
  'mt-1.5 min-h-24 w-full rounded-xl border border-line bg-[color:var(--bg)]/60 px-3 py-2.5 text-sm leading-6 text-ink outline-none transition-colors placeholder:text-dim focus:border-line-strong'

function Field({ label, hint, children }) {
  return (
    <label className="block">
      <span className="text-[10px] uppercase tracking-[0.18em] text-dim">
        {label}
      </span>
      {children}
      {hint ? <span className="mt-1 block text-[11px] text-dim">{hint}</span> : null}
    </label>
  )
}

export default function EditorPage() {
  const [draft, setDraft] = useState(loadDraft)
  const [texts, setTexts] = useState(() => buildTexts(draft))
  const [activeId, setActiveId] = useState(MEMBER_IDS[0])
  const [notice, setNotice] = useState('')

  const profile = draft[activeId]
  const fileContent = useMemo(() => buildFile(draft), [draft])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(draft))
    } catch {
      // Penyimpanan browser penuh/tidak tersedia; form tetap bisa dipakai.
    }
  }, [draft])

  const showNotice = (message) => {
    setNotice(message)
    window.setTimeout(() => setNotice(''), 2600)
  }

  const update = (field, value) => {
    setDraft((current) => ({
      ...current,
      [activeId]: { ...current[activeId], [field]: value },
    }))
  }

  const updateList = (field, text) => {
    setTexts((current) => ({
      ...current,
      [activeId]: { ...current[activeId], [field]: text },
    }))
    const separator = field === 'experience' ? '\n' : ','
    update(
      field,
      text
        .split(separator)
        .map((item) => item.trim())
        .filter(Boolean),
    )
  }

  const updateSocial = (index, key, value) => {
    const next = profile.socials.map((social, socialIndex) =>
      socialIndex === index ? { ...social, [key]: value } : social,
    )
    update('socials', next)
  }

  const reset = () => {
    if (!window.confirm('Kembalikan semua isian ke data awal di profiles.js?')) {
      return
    }
    const base = clone(initialProfiles)
    setDraft(base)
    setTexts(buildTexts(base))
    showNotice('Isian dikembalikan ke data awal.')
  }

  const download = () => {
    const blob = new Blob([fileContent], {
      type: 'text/javascript;charset=utf-8',
    })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'profiles.js'
    document.body.appendChild(link)
    link.click()
    link.remove()
    // URL blob sengaja tidak di-revoke langsung. Browser butuh waktu
    // menyelesaikan unduhan; URL akan dibersihkan saat halaman ditutup.
    showNotice('profiles.js diunduh. Timpa file di src/data/profiles.js.')
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(fileContent)
      showNotice('Kode profiles.js disalin ke clipboard.')
    } catch {
      showNotice('Clipboard tidak tersedia. Gunakan tombol Unduh.')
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
          Alat bantu · tidak tampil di navigasi
        </span>
      </div>

      <div className="mt-8 max-w-3xl">
        <h1 className="glow-text font-display text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl">
          Form Data Anggota
        </h1>
        <p className="mt-4 text-sm leading-7 text-muted sm:text-base">
          Isi data di bawah seperti mengisi Google Form. Hasilnya berupa file{' '}
          <code className="rounded border border-line px-1.5 py-0.5 text-[12px] text-ink">
            profiles.js
          </code>{' '}
          yang tinggal menimpa satu file di proyek. Draf tersimpan otomatis di
          browser ini, jadi isian tidak hilang saat halaman dimuat ulang.
        </p>
        <Link
          to="/form-jurnal"
          className="mt-3 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-muted transition-colors hover:text-ink"
        >
          Butuh mengubah jurnal? Buka Form Jurnal Harian <ArrowRight size={13} />
        </Link>
      </div>

      <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          'Isi data tiap anggota lewat tab di bawah.',
          'Klik “Unduh profiles.js”.',
          'Timpa file src/data/profiles.js dengan hasil unduhan.',
          'Jalankan npm run build lalu deploy ulang.',
        ].map((step, index) => (
          <li
            key={step}
            className="rounded-2xl border border-line bg-surface p-4 text-xs leading-6 text-muted"
          >
            <span className="mb-2 grid h-7 w-7 place-items-center rounded-full border border-line-strong font-display text-[11px] text-ink">
              {index + 1}
            </span>
            {step}
          </li>
        ))}
      </ol>

      <div className="mt-8 flex flex-wrap gap-2">
        {MEMBER_IDS.map((id) => {
          const item = draft[id]
          const isActive = id === activeId
          return (
            <button
              key={id}
              type="button"
              onClick={() => setActiveId(id)}
              aria-pressed={isActive}
              className={`rounded-full border px-4 py-2 text-xs transition-colors ${
                isActive
                  ? 'border-line-strong bg-surface-strong text-ink shadow-[var(--glow-soft)]'
                  : 'border-line text-muted hover:border-line-strong hover:text-ink'
              }`}
            >
              {item.nickname || item.name || id}
            </button>
          )
        })}
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_320px]">
        <div className="rounded-2xl border border-line bg-[color:var(--bg-soft)]/55 p-5 backdrop-blur-sm sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-dim">
                Mengedit
              </p>
              <p className="mt-1 font-display text-lg font-semibold text-ink">
                {profile.nickname || profile.name}
              </p>
            </div>
            <span className="rounded-full border border-line px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-dim">
              id: {activeId} · tetap
            </span>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <Field label="Nama lengkap">
              <input
                className={inputClass}
                value={profile.name}
                onChange={(event) => update('name', event.target.value)}
                placeholder="Nama lengkap peserta"
              />
            </Field>
            <Field label="Nama panggilan">
              <input
                className={inputClass}
                value={profile.nickname}
                onChange={(event) => update('nickname', event.target.value)}
                placeholder="Nama di kartu profil"
              />
            </Field>
            <Field label="NIS">
              <input
                className={inputClass}
                value={profile.nis}
                onChange={(event) => update('nis', event.target.value)}
                placeholder="Nomor induk siswa"
              />
            </Field>
            <Field label="Kelas">
              <input
                className={inputClass}
                value={profile.className}
                onChange={(event) => update('className', event.target.value)}
              />
            </Field>
            <Field label="Jurusan">
              <input
                className={inputClass}
                value={profile.major}
                onChange={(event) => update('major', event.target.value)}
              />
            </Field>
            <Field label="Sekolah">
              <input
                className={inputClass}
                value={profile.school}
                onChange={(event) => update('school', event.target.value)}
              />
            </Field>
            <Field label="Tempat magang">
              <input
                className={inputClass}
                value={profile.workplace}
                onChange={(event) => update('workplace', event.target.value)}
              />
            </Field>
            <Field label="Peran di kelompok">
              <input
                className={inputClass}
                value={profile.role}
                onChange={(event) => update('role', event.target.value)}
                placeholder="Contoh: Frontend Developer"
              />
            </Field>

          </div>

          <div className="mt-5 grid gap-4">
            <Field label="Bio singkat">
              <textarea
                className={areaClass}
                value={profile.bio}
                onChange={(event) => update('bio', event.target.value)}
                rows={3}
              />
            </Field>
            <Field label="Kutipan / moto">
              <textarea
                className={areaClass}
                value={profile.quote}
                onChange={(event) => update('quote', event.target.value)}
                rows={2}
              />
            </Field>
            <Field
              label="Kompetensi"
              hint="Pisahkan dengan koma. Contoh: React, Tailwind CSS, Git."
            >
              <textarea
                className={areaClass}
                value={texts[activeId].competencies}
                onChange={(event) =>
                  updateList('competencies', event.target.value)
                }
                rows={2}
              />
            </Field>
            <Field
              label="Tools"
              hint="Pisahkan dengan koma. Contoh: VS Code, Figma, Postman."
            >
              <textarea
                className={areaClass}
                value={texts[activeId].tools}
                onChange={(event) => updateList('tools', event.target.value)}
                rows={2}
              />
            </Field>
            <Field
              label="Pengalaman"
              hint="Satu pengalaman per baris."
            >
              <textarea
                className={areaClass}
                value={texts[activeId].experience}
                onChange={(event) =>
                  updateList('experience', event.target.value)
                }
                rows={4}
              />
            </Field>
          </div>

          <div className="mt-5">
            <p className="text-[10px] uppercase tracking-[0.18em] text-dim">
              Media sosial
            </p>
            <div className="mt-2 space-y-2">
              {profile.socials.map((social, index) => (
                <div key={index} className="flex flex-col gap-2 sm:flex-row">
                  <input
                    aria-label={`Label media sosial ${index + 1}`}
                    className={`${inputClass} sm:w-32`}
                    value={social.label}
                    onChange={(event) =>
                      updateSocial(index, 'label', event.target.value)
                    }
                    placeholder="GitHub"
                  />
                  <input
                    aria-label={`URL media sosial ${index + 1}`}
                    className={`${inputClass} flex-1`}
                    value={social.href}
                    onChange={(event) =>
                      updateSocial(index, 'href', event.target.value)
                    }
                    placeholder="https://..."
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-line pt-5">
            <button
              type="button"
              onClick={download}
              className="inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-surface-strong px-4 py-2.5 text-xs text-ink shadow-[var(--glow-soft)] transition-colors hover:border-ink/40"
            >
              <Code size={14} /> Unduh profiles.js
            </button>
            <button
              type="button"
              onClick={copy}
              className="inline-flex items-center gap-1.5 rounded-full border border-line px-4 py-2.5 text-xs text-muted transition-colors hover:border-line-strong hover:text-ink"
            >
              <Check size={14} /> Salin kode
            </button>
            <button
              type="button"
              onClick={reset}
              className="ml-auto text-xs text-dim underline-offset-4 transition-colors hover:text-ink hover:underline"
            >
              Reset ke data awal
            </button>
            {notice ? (
              <p role="status" className="w-full text-xs text-ink">
                {notice}
              </p>
            ) : null}
          </div>
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="overflow-hidden rounded-2xl border border-line bg-surface">
            <div className="border-b border-line p-5">
              <p className="text-[10px] uppercase tracking-[0.18em] text-dim">
                {profile.nickname || 'Anggota'} · {profile.nis || '-'}
              </p>
              <p className="mt-1 font-display text-lg font-semibold text-ink">
                {profile.name || 'Nama peserta'}
              </p>
              <span className="mt-3 inline-flex rounded-full border border-line px-3 py-1 text-[10px] uppercase tracking-[0.14em] text-muted">
                {profile.role || 'Peran'}
              </span>
            </div>
            <div className="space-y-3 p-5 text-xs leading-6 text-muted">
              <p>{profile.bio || 'Bio singkat akan muncul di sini.'}</p>
              <dl className="grid grid-cols-2 gap-3 border-t border-line pt-3">
                <div>
                  <dt className="text-[10px] uppercase tracking-[0.16em] text-dim">
                    Kelas
                  </dt>
                  <dd className="mt-0.5 text-ink">{profile.className}</dd>
                </div>
                <div>
                  <dt className="text-[10px] uppercase tracking-[0.16em] text-dim">
                    Jurusan
                  </dt>
                  <dd className="mt-0.5 text-ink">{profile.major}</dd>
                </div>
                <div className="col-span-2">
                  <dt className="text-[10px] uppercase tracking-[0.16em] text-dim">
                    Tempat magang
                  </dt>
                  <dd className="mt-0.5 text-ink">{profile.workplace}</dd>
                </div>
              </dl>
              <p className="flex items-center gap-1.5 border-t border-line pt-3 text-[11px] text-dim">
                <Sparkles size={12} /> Pratinjau kartu profil
              </p>
            </div>
          </div>

          <p className="mt-4 rounded-2xl border border-dashed border-line p-4 text-[11px] leading-5 text-dim">
            Halaman ini hanya alat bantu. Data yang tampil di laporan tetap
            diambil dari <code>src/data/profiles.js</code> setelah file itu
            diganti dan proyek di-build ulang.
          </p>
        </aside>
      </div>
    </div>
  )
}
