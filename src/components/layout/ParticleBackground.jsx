import Particles from '../Particles'
import { useTheme } from '../../hooks/useTheme'
import { useMediaQuery, usePrefersReducedMotion } from '../../hooks/useMediaQuery'

/* =========================================================
   Background global memakai React Bits <Particles />.
   - Layar kecil: jumlah partikel dikurangi, interaksi dimatikan.
   - prefers-reduced-motion: canvas diganti gradien statis.
   ========================================================= */
export default function ParticleBackground() {
  const { theme } = useTheme()
  const isLight = theme === 'light'
  const isMobile = useMediaQuery('(max-width: 767px)')
  const reducedMotion = usePrefersReducedMotion()

  if (reducedMotion) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background: isLight
            ? 'radial-gradient(circle at 20% 10%, rgba(0,0,0,0.07), transparent 38%), radial-gradient(circle at 85% 30%, rgba(0,0,0,0.05), transparent 34%), var(--bg)'
            : 'radial-gradient(circle at 20% 10%, rgba(255,255,255,0.10), transparent 38%), radial-gradient(circle at 85% 30%, rgba(255,255,255,0.07), transparent 34%), var(--bg)',
        }}
      />
    )
  }

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <Particles
        key={theme}
        className="absolute inset-0"
        particleCount={isMobile ? 60 : 170}
        particleSpread={12}
        speed={0.055}
        particleColors={[isLight ? '#111111' : '#ffffff']}
        particleBaseSize={isMobile ? 70 : 85}
        sizeRandomness={0.9}
        cameraDistance={22}
        moveParticlesOnHover={!isMobile}
        particleHoverFactor={0.7}
        hoverEffect="parallax"
        hoverRadius={150}
        clickBurst={!isMobile}
        alphaParticles={false}
        glow={isLight ? 0.25 : 0.7}
        twinkle={0.18}
        depthOfField={isMobile ? 0 : 0.8}
        connections={false}
        drift={isMobile ? 'none' : 'up'}
        driftSpeed={0.18}
        disableRotation={isMobile}
        intro
        opacity={isLight ? 0.45 : 0.8}
        lightMode={isLight}
      />

      {/* Vignette tipis supaya teks tetap nyaman dibaca di atas partikel. */}
      <div
        className="absolute inset-0"
        style={{
          background: isLight
            ? 'radial-gradient(ellipse at 50% 0%, transparent 30%, rgba(244,242,237,0.55) 78%)'
            : 'radial-gradient(ellipse at 50% 0%, transparent 25%, rgba(5,5,5,0.75) 80%)',
        }}
      />
    </div>
  )
}
