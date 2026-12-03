import SplitText from '../SplitText'
import ShinyText from '../ShinyText'
import { useTheme } from '../../hooks/useTheme'

/* Header halaman yang dipakai berulang.
   Judul memakai React Bits <SplitText /> agar muncul dengan animasi. */
export default function PageHeader({
  eyebrow,
  title,
  description,
  index = '01',
  children,
}) {
  const { theme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <section className="section-shell relative pb-10 pt-12 sm:pb-14 sm:pt-16 lg:pt-20">
      <div className="flex items-center justify-between gap-4 border-t border-line pt-5">
        <p className="text-[11px] uppercase tracking-[0.28em] text-dim">
          {eyebrow}
        </p>
        <span className="font-display text-sm text-dim">{index} / 04</span>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_0.62fr] lg:items-end">
        <div>
          <SplitText
            text={title}
            tag="h1"
            splitType="words"
            delay={28}
            duration={0.9}
            ease="power3.out"
            effect="rise"
            trigger="load"
            textAlign="left"
            className="glow-text max-w-4xl font-display text-[2.4rem] font-semibold leading-[1.02] tracking-[-0.045em] text-ink sm:text-5xl lg:text-[4.2rem]"
          />

          <p className="mt-5 max-w-2xl text-sm leading-7 text-muted sm:text-base">
            {description}
          </p>
        </div>

        <div className="lg:justify-self-end">
          <ShinyText
            text={eyebrow}
            color={isDark ? '#8d8d8d' : '#6d6963'}
            shineColor={isDark ? '#ffffff' : '#111111'}
            speed={4}
            className="inline-block rounded-full border border-line px-4 py-2 text-[10px] uppercase tracking-[0.24em]"
          />
          {children ? <div className="mt-5">{children}</div> : null}
        </div>
      </div>
    </section>
  )
}
