/* Ikon SVG kecil agar tidak menambah dependency library ikon.
   Semua ikon mewarisi warna teks (currentColor). */

const baseProps = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': 'true',
  focusable: 'false',
}

export function ArrowUpRight({ size = 18, className = '', ...props }) {
  return (
    <svg {...baseProps} width={size} height={size} className={className} {...props}>
      <path d="M7 17 17 7M7 7h10v10" />
    </svg>
  )
}

export function ArrowRight({ size = 18, className = '', ...props }) {
  return (
    <svg {...baseProps} width={size} height={size} className={className} {...props}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

export function ArrowLeft({ size = 18, className = '', ...props }) {
  return (
    <svg {...baseProps} width={size} height={size} className={className} {...props}>
      <path d="M19 12H5M11 6l-6 6 6 6" />
    </svg>
  )
}

export function ArrowUp({ size = 18, className = '', ...props }) {
  return (
    <svg {...baseProps} width={size} height={size} className={className} {...props}>
      <path d="M12 19V5M5 12l7-7 7 7" />
    </svg>
  )
}

export function ChevronDown({ size = 18, className = '', ...props }) {
  return (
    <svg {...baseProps} width={size} height={size} className={className} {...props}>
      <path d="m6 9 6 6 6-6" />
    </svg>
  )
}

export function Search({ size = 18, className = '', ...props }) {
  return (
    <svg {...baseProps} width={size} height={size} className={className} {...props}>
      <circle cx="11" cy="11" r="7" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  )
}

export function X({ size = 18, className = '', ...props }) {
  return (
    <svg {...baseProps} width={size} height={size} className={className} {...props}>
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  )
}

export function Sun({ size = 18, className = '', ...props }) {
  return (
    <svg {...baseProps} width={size} height={size} className={className} {...props}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </svg>
  )
}

export function Moon({ size = 18, className = '', ...props }) {
  return (
    <svg {...baseProps} width={size} height={size} className={className} {...props}>
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
    </svg>
  )
}

export function Calendar({ size = 18, className = '', ...props }) {
  return (
    <svg {...baseProps} width={size} height={size} className={className} {...props}>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M3 11h18" />
    </svg>
  )
}

export function MapPin({ size = 18, className = '', ...props }) {
  return (
    <svg {...baseProps} width={size} height={size} className={className} {...props}>
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  )
}

export function Mail({ size = 18, className = '', ...props }) {
  return (
    <svg {...baseProps} width={size} height={size} className={className} {...props}>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-10 6L2 7" />
    </svg>
  )
}

export function Phone({ size = 18, className = '', ...props }) {
  return (
    <svg {...baseProps} width={size} height={size} className={className} {...props}>
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" />
    </svg>
  )
}

export function Instagram({ size = 18, className = '', ...props }) {
  return (
    <svg {...baseProps} width={size} height={size} className={className} {...props}>
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function Linkedin({ size = 18, className = '', ...props }) {
  return (
    <svg {...baseProps} width={size} height={size} className={className} {...props}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6Z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}

export function Github({ size = 18, className = '', ...props }) {
  return (
    <svg {...baseProps} width={size} height={size} className={className} {...props}>
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3.3-.4 6.8-1.6 6.8-7.1A5.6 5.6 0 0 0 19.3 3 5.2 5.2 0 0 0 19.2 1S18 0.6 15 2.5a13.4 13.4 0 0 0-7 0C5 0.6 3.8 1 3.8 1a5.2 5.2 0 0 0-.2 2A5.6 5.6 0 0 0 2 7.4c0 5.4 3.5 6.7 6.8 7.1a4.8 4.8 0 0 0-1 3.5v4" />
      <path d="M9 19c-3 .9-3-1.5-4.2-2M15 22v-3.9" />
    </svg>
  )
}

export function Play({ size = 18, className = '', ...props }) {
  return (
    <svg {...baseProps} width={size} height={size} className={className} {...props}>
      <path d="M7 4.5 19 12 7 19.5V4.5Z" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function Youtube({ size = 18, className = '', ...props }) {
  return (
    <svg {...baseProps} width={size} height={size} className={className} {...props}>
      <rect x="2" y="5" width="20" height="14" rx="4" />
      <path d="m10 9 5 3-5 3V9Z" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function Sparkles({ size = 18, className = '', ...props }) {
  return (
    <svg {...baseProps} width={size} height={size} className={className} {...props}>
      <path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z" />
      <path d="M19 16.5 19.7 18.3 21.5 19 19.7 19.7 19 21.5 18.3 19.7 16.5 19 18.3 18.3 19 16.5Z" />
    </svg>
  )
}

export function Check({ size = 18, className = '', ...props }) {
  return (
    <svg {...baseProps} width={size} height={size} className={className} {...props}>
      <path d="M20 6 9 17l-5-5" />
    </svg>
  )
}

export function Code({ size = 18, className = '', ...props }) {
  return (
    <svg {...baseProps} width={size} height={size} className={className} {...props}>
      <path d="m16 18 6-6-6-6M8 6l-6 6 6 6" />
    </svg>
  )
}

export function Briefcase({ size = 18, className = '', ...props }) {
  return (
    <svg {...baseProps} width={size} height={size} className={className} {...props}>
      <rect x="2" y="7" width="20" height="14" rx="2" />
      <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2M2 12h20" />
    </svg>
  )
}

export function GraduationCap({ size = 18, className = '', ...props }) {
  return (
    <svg {...baseProps} width={size} height={size} className={className} {...props}>
      <path d="M22 10 12 5 2 10l10 5 10-5Z" />
      <path d="M6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5" />
    </svg>
  )
}

export function ExternalLink({ size = 18, className = '', ...props }) {
  return (
    <svg {...baseProps} width={size} height={size} className={className} {...props}>
      <path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    </svg>
  )
}

export function AlertCircle({ size = 18, className = '', ...props }) {
  return (
    <svg {...baseProps} width={size} height={size} className={className} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 8v5M12 16.5v.01" />
    </svg>
  )
}

export function Clock({ size = 18, className = '', ...props }) {
  return (
    <svg {...baseProps} width={size} height={size} className={className} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  )
}
