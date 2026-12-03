import { Link, useLocation } from 'react-router-dom'
import PillNav from '../PillNav'
import LogoMark from '../ui/LogoMark'
import ThemeToggle from './ThemeToggle'
import { useTheme } from '../../hooks/useTheme'
import { navigation, site } from '../../data/data'

// PillNav memakai prop href. Adapter ini mengubahnya menjadi prop "to"
// milik React Router supaya navigasi tetap terjadi di dalam HashRouter.
function PillLink({ href, ...props }) {
  const to = href?.startsWith('#') ? href.slice(1) : href
  return <Link to={to || '/'} {...props} />
}

export default function Header() {
  const { theme } = useTheme()
  const location = useLocation()
  const isDark = theme === 'dark'

  return (
    <header className="sticky top-0 z-50 border-b border-line/60 bg-[color:var(--bg)]/70 backdrop-blur-xl">
      <div className="section-shell flex items-center gap-2 py-3 sm:gap-3 sm:py-4">
        <div className="flex min-w-0 flex-1 justify-center sm:justify-start">
          <PillNav
            logo={<LogoMark size={22} />}
            logoAlt="Kembali ke beranda"
            logoHref="#/"
            linkComponent={PillLink}
            items={navigation}
            activeHref={`#${location.pathname}`}
            ariaLabel="Navigasi utama"
            theme={theme}
            size="md"
            layout="joined"
            itemStyle="plain"
            hoverEffect="fill"
            indicator="pill"
            surface="glass"
            barColor={isDark ? 'rgba(8, 8, 9, 0.72)' : 'rgba(255, 255, 255, 0.82)'}
            textColor={isDark ? '#f5f5f5' : '#111111'}
            highlightColor={isDark ? '#ffffff' : '#111111'}
            highlightTextColor={isDark ? '#050505' : '#ffffff'}
            bounce={0.25}
            stretch={0.45}
            intro
          />
        </div>

        <div className="flex flex-none items-center gap-2">
          <span className="hidden rounded-full border border-line px-3 py-2 font-display text-[11px] uppercase tracking-[0.18em] text-muted xl:inline-block">
            Magang {site.year}
          </span>
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
