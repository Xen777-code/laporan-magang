import FadeContent from '../FadeContent'

// Judul bagian di dalam halaman. Dibungkus FadeContent agar muncul saat scroll.
export default function SectionHeading({ eyebrow, title, description, align = 'left' }) {
  return (
    <FadeContent blur duration={0.8} threshold={0.15} className="mb-8 sm:mb-10">
      <div className={align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-3xl'}>
        {eyebrow ? (
          <p className="mb-3 flex items-center gap-2 text-[10px] uppercase tracking-[0.26em] text-dim">
            <span className="h-1 w-1 rounded-full bg-ink shadow-[var(--glow-soft)]" aria-hidden="true" />
            {eyebrow}
          </p>
        ) : null}
        <h2 className="glow-text font-display text-2xl font-semibold tracking-[-0.035em] text-ink sm:text-3xl lg:text-4xl">
          {title}
        </h2>
        {description ? (
          <p className="mt-4 text-sm leading-7 text-muted sm:text-base">{description}</p>
        ) : null}
      </div>
    </FadeContent>
  )
}
