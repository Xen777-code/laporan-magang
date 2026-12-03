import { Link } from 'react-router-dom'
import ShinyText from '../components/ShinyText'
import StarBorder from '../components/StarBorder'
import { ArrowRight } from '../components/ui/Icons'
import { useTheme } from '../hooks/useTheme'

export default function NotFoundPage() {
  const { theme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <section className="section-shell flex min-h-[70vh] flex-col items-center justify-center py-20 text-center">
      <ShinyText
        text="404"
        color={isDark ? '#8f8f8f' : '#6d6963'}
        shineColor={isDark ? '#ffffff' : '#111111'}
        speed={4}
        className="font-display text-6xl font-semibold tracking-[-0.05em] sm:text-8xl"
      />
      <h1 className="glow-text mt-4 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
        Halaman tidak ditemukan.
      </h1>
      <p className="mt-3 max-w-md text-sm leading-7 text-muted">
        Tautan yang dibuka mungkin sudah berubah. Kembali ke beranda untuk
        melanjutkan membaca laporan.
      </p>
      <StarBorder
        as={Link}
        to="/"
        theme={theme}
        color={isDark ? '#ffffff' : '#111111'}
        trailColor={isDark ? '#ffffff' : '#111111'}
        radius={999}
        thickness={1}
        className="mt-7 px-5! py-3! text-sm!"
      >
        <span className="inline-flex items-center gap-2">
          Kembali ke beranda <ArrowRight size={15} />
        </span>
      </StarBorder>
    </section>
  )
}
