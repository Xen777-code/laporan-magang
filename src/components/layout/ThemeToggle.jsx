import { useTheme } from '../../hooks/useTheme'
import { Moon, Sun } from '../ui/Icons'

// Tombol mode gelap/terang. Ikon dan label berubah sesuai tema aktif.
export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const nextLabel = theme === 'dark' ? 'mode terang' : 'mode gelap'

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Aktifkan ${nextLabel}`}
      title={`Aktifkan ${nextLabel}`}
      className="group inline-grid h-11 w-11 flex-none place-items-center rounded-full border border-line bg-surface text-ink transition-all duration-300 hover:border-line-strong hover:bg-surface-strong hover:shadow-[var(--glow-soft)]"
    >
      <span className="transition-transform duration-500 group-hover:rotate-12">
        {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
      </span>
    </button>
  )
}
