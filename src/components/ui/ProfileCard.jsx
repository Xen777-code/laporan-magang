import SpotlightCard from '../SpotlightCard'
import { useTheme } from '../../hooks/useTheme'
import { ArrowUpRight, Github, Instagram, Linkedin, Sparkles } from './Icons'

const socialIcons = {
  GitHub: Github,
  LinkedIn: Linkedin,
  Instagram: Instagram,
}

export default function ProfileCard({ member }) {
  const { theme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <SpotlightCard
      theme={theme}
      spotlightColor={isDark ? 'rgba(255,255,255,0.55)' : 'rgba(0,0,0,0.32)'}
      className="group h-full border border-line p-0! [&>div]:h-full"
      spotlightSize={340}
    >
      <div className="flex h-full flex-col p-5 sm:p-6">
        <div>
          <p className="text-[10px] uppercase tracking-[0.2em] text-dim">
            {member.nickname || 'Anggota'} · {member.nis || '-'}
          </p>
          <h3 className="mt-1 font-display text-xl font-semibold tracking-tight text-ink">
            {member.name || 'Nama anggota'}
          </h3>
        </div>

        <p className="mt-4 text-sm leading-6 text-muted">{member.bio || 'Bio belum diisi.'}</p>

        <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 border-y border-line py-4 text-xs">
          <div>
            <dt className="text-[10px] uppercase tracking-[0.16em] text-dim">NIS</dt>
            <dd className="mt-1 text-ink">{member.nis || '-'}</dd>
          </div>
          <div>
            <dt className="text-[10px] uppercase tracking-[0.16em] text-dim">Kelas</dt>
            <dd className="mt-1 text-ink">{member.className || '-'}</dd>
          </div>
          <div>
            <dt className="text-[10px] uppercase tracking-[0.16em] text-dim">Jurusan</dt>
            <dd className="mt-1 text-ink">{member.major || '-'}</dd>
          </div>
          <div>
            <dt className="text-[10px] uppercase tracking-[0.16em] text-dim">Sekolah</dt>
            <dd className="mt-1 text-ink">{member.school || '-'}</dd>
          </div>
          <div className="col-span-2">
            <dt className="text-[10px] uppercase tracking-[0.16em] text-dim">Tempat Magang</dt>
            <dd className="mt-1 text-ink">{member.workplace || '-'}</dd>
          </div>
        </dl>

        {member.competencies?.length ? (
          <div className="mt-5">
            <h4 className="text-[10px] uppercase tracking-[0.2em] text-dim">Kompetensi</h4>
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {member.competencies.map((item) => (
                <li key={item} className="rounded-md border border-line px-2 py-1 text-[11px] text-muted">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {member.tools?.length ? (
          <div className="mt-5">
            <h4 className="text-[10px] uppercase tracking-[0.2em] text-dim">Tools</h4>
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {member.tools.map((tool) => (
                <li
                  key={tool}
                  className="inline-flex items-center gap-1 rounded-full border border-line-strong bg-[color:var(--bg)]/60 px-2.5 py-1 text-[11px] text-ink shadow-[var(--glow-soft)]"
                >
                  <Sparkles size={11} className="text-dim" />
                  {tool}
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {member.experience?.length ? (
          <div className="mt-5">
            <h4 className="text-[10px] uppercase tracking-[0.2em] text-dim">Pengalaman</h4>
            <ul className="mt-2 space-y-2">
              {member.experience.map((item) => (
                <li key={item} className="flex gap-2 text-xs leading-5 text-muted">
                  <span aria-hidden="true" className="mt-2 h-1 w-1 flex-none rounded-full bg-ink/60" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {member.quote ? (
          <blockquote className="mt-5 border-l border-line-strong pl-3 text-xs italic leading-5 text-dim">
            “{member.quote}”
          </blockquote>
        ) : null}

        {member.socials?.length ? (
          <div className="mt-auto flex items-center gap-1.5 pt-6">
            {member.socials.map((social) => {
              const Icon = socialIcons[social.label] || ArrowUpRight
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${social.label} ${member.name}`}
                  title={`${social.label} ${member.name}`}
                  className="inline-grid h-9 w-9 place-items-center rounded-full border border-line text-muted transition-all hover:border-line-strong hover:text-ink hover:shadow-[var(--glow-soft)]"
                >
                  <Icon size={15} />
                </a>
              )
            })}
          </div>
        ) : null}
      </div>
    </SpotlightCard>
  )
}
