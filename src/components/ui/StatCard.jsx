import CountUp from '../CountUp'
import SpotlightCard from '../SpotlightCard'
import { useTheme } from '../../hooks/useTheme'

/* Kartu angka statistik.
   CountUp hanya berjalan saat kartu terlihat di layar. */
export default function StatCard({ value, label, suffix = '', note, index = '01' }) {
  const { theme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <SpotlightCard
      theme={theme}
      spotlightColor={isDark ? 'rgba(255,255,255,0.45)' : 'rgba(0,0,0,0.25)'}
      spotlightSize={260}
      className="h-full border border-line p-0! [&>div]:h-full"
    >
      <div className="flex h-full flex-col justify-between gap-6 p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <span className="font-display text-[10px] uppercase tracking-[0.22em] text-dim">
            {index}
          </span>
          <span aria-hidden="true" className="mt-1 h-px w-8 bg-line-strong" />
        </div>

        <div>
          <p className="glow-text font-display text-4xl font-semibold leading-none tracking-[-0.05em] text-ink sm:text-5xl">
            <CountUp
              to={value}
              from={0}
              duration={1.8}
              delay={0.1}
              easing="easeOut"
              suffix={suffix}
            />
          </p>
          <p className="mt-2 text-sm font-medium text-ink">{label}</p>
          {note ? <p className="mt-1 text-xs leading-5 text-dim">{note}</p> : null}
        </div>
      </div>
    </SpotlightCard>
  )
}
