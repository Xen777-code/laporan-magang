import { useRef } from 'react'
import { asset } from '../../utils/asset'

/* Tab anggota untuk halaman Daily Activity.
   Mendukung klik, roving tabindex, dan navigasi panah kiri/kanan. */
export default function MemberTabs({ members, activeId, onChange }) {
  const buttonRefs = useRef([])

  const moveFocus = (nextIndex) => {
    const nextMember = members[nextIndex]
    if (!nextMember) return
    onChange(nextMember.id)
    buttonRefs.current[nextIndex]?.focus()
  }

  const handleKeyDown = (event, index) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
    event.preventDefault()
    const direction = event.key === 'ArrowRight' ? 1 : -1
    moveFocus((index + direction + members.length) % members.length)
  }

  return (
    <div
      role="tablist"
      aria-label="Pilih anggota kelompok"
      className="-mx-1 flex snap-x gap-2 overflow-x-auto px-1 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      {members.map((member, index) => {
        const selected = member.id === activeId

        return (
          <button
            key={member.id}
            ref={(node) => {
              buttonRefs.current[index] = node
            }}
            type="button"
            role="tab"
            id={`tab-${member.id}`}
            aria-selected={selected}
            aria-controls={`panel-${member.id}`}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(member.id)}
            onKeyDown={(event) => handleKeyDown(event, index)}
            className={`group flex min-w-[220px] snap-start items-center gap-3 rounded-2xl border p-2.5 text-left transition-all duration-300 ${
              selected
                ? 'border-transparent bg-[color:var(--text)] text-[color:var(--bg)] shadow-[var(--glow-med)]'
                : 'border-line bg-surface text-ink hover:border-line-strong hover:bg-surface-strong'
            }`}
          >
            <img
              src={asset(member.photo)}
              alt={`Foto ${member.name}`}
              width="48"
              height="48"
              className={`h-12 w-12 flex-none rounded-xl object-cover grayscale ${
                selected ? 'ring-2 ring-[color:var(--bg)]/30' : 'ring-1 ring-line'
              }`}
            />
            <span className="min-w-0">
              <span className="block truncate font-display text-sm font-semibold tracking-tight">
                {member.nickname}
              </span>
              <span
                className={`mt-0.5 block truncate text-[11px] ${
                  selected ? 'text-[color:var(--bg)]/65' : 'text-muted'
                }`}
              >
                {member.role}
              </span>
              <span
                className={`mt-1 block text-[10px] uppercase tracking-[0.14em] ${
                  selected ? 'text-[color:var(--bg)]/55' : 'text-dim'
                }`}
              >
                {member.journal.length} entri
              </span>
            </span>
          </button>
        )
      })}
    </div>
  )
}
