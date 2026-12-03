import { Suspense, useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import ClickSpark from '../ClickSpark'
import { useTheme } from '../../hooks/useTheme'
import ParticleBackground from './ParticleBackground'
import Header from './Header'
import Footer from './Footer'
import BackToTop from './BackToTop'

// Kembalikan posisi scroll ke atas setiap pindah halaman.
// Search query tidak memicu scroll supaya tab anggota terasa mulus.
function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [pathname])

  return null
}

export default function AppLayout() {
  const { theme } = useTheme()

  return (
    <ClickSpark
      sparkColor={theme === 'dark' ? '#ffffff' : '#111111'}
      sparkSize={11}
      sparkRadius={26}
      sparkCount={7}
      sparkWidth={1.6}
      duration={420}
      easing="ease-out"
      glow={0.5}
    >
      <div className="relative min-h-screen">
        <a
          href="#konten"
          className="fixed left-4 top-4 z-[60] -translate-y-24 rounded-full bg-white px-4 py-2 text-sm font-medium text-black transition-transform focus:translate-y-0"
        >
          Lewati ke konten
        </a>

        <ParticleBackground />
        <ScrollToTop />
        <Header />

        <main id="konten" className="relative z-10">
          <Suspense
            fallback={
              <div
                role="status"
                aria-live="polite"
                className="section-shell flex min-h-[60vh] flex-col justify-center py-20"
              >
                <span className="text-[10px] uppercase tracking-[0.24em] text-dim">
                  Memuat halaman
                </span>
                <span className="mt-4 h-2 w-40 animate-pulse rounded-full bg-line-strong" />
                <span className="mt-3 h-2 w-64 animate-pulse rounded-full bg-line" />
              </div>
            }
          >
            <Outlet />
          </Suspense>
        </main>

        <Footer />
        <BackToTop />
      </div>
    </ClickSpark>
  )
}
