import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { ArrowLeft, ArrowRight, X } from './Icons'

/* =========================================================
   Lightbox galeri
   Fitur:
   - tombol close, previous, next
   - keyboard Escape / panah kiri / panah kanan
   - fokus awal ke tombol close dan fokus kembali setelah ditutup
   - body scroll dikunci selama lightbox terbuka
   ========================================================= */
export default function Lightbox({ photos, index, onClose, onNavigate }) {
  const open = Number.isInteger(index) && index >= 0 && index < photos.length
  const dialogRef = useRef(null)
  const closeRef = useRef(null)
  const restoreFocusRef = useRef(null)

  // Efek ini hanya berjalan saat buka/tutup, bukan tiap pindah foto.
  useEffect(() => {
    if (!open) return undefined

    restoreFocusRef.current = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus({ preventScroll: true })

    return () => {
      document.body.style.overflow = previousOverflow
      if (restoreFocusRef.current instanceof HTMLElement) {
        restoreFocusRef.current.focus({ preventScroll: true })
      }
    }
  }, [open])

  // Navigasi keyboard. Didaftarkan ulang ketika indeks berubah.
  useEffect(() => {
    if (!open) return undefined

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
      } else if (event.key === 'ArrowRight') {
        event.preventDefault()
        onNavigate((index + 1) % photos.length)
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault()
        onNavigate((index - 1 + photos.length) % photos.length)
      } else if (event.key === 'Tab') {
        const focusable = dialogRef.current?.querySelectorAll('button')
        if (!focusable?.length) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, index, photos.length, onClose, onNavigate])

  if (!open) return null

  const photo = photos[index]

  return createPortal(
    <div
      ref={dialogRef}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 backdrop-blur-md sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={`Lightbox foto: ${photo.caption}`}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        aria-label="Tutup lightbox"
        className="absolute right-4 top-4 z-20 inline-grid h-11 w-11 place-items-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:bg-white hover:text-black sm:right-6 sm:top-6"
      >
        <X size={20} />
      </button>

      <button
        type="button"
        onClick={() => onNavigate((index - 1 + photos.length) % photos.length)}
        aria-label="Foto sebelumnya"
        className="absolute left-2 top-1/2 z-20 inline-grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/25 bg-black/50 text-white transition-colors hover:bg-white hover:text-black sm:left-6 sm:h-12 sm:w-12"
      >
        <ArrowLeft size={20} />
      </button>

      <button
        type="button"
        onClick={() => onNavigate((index + 1) % photos.length)}
        aria-label="Foto berikutnya"
        className="absolute right-2 top-1/2 z-20 inline-grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/25 bg-black/50 text-white transition-colors hover:bg-white hover:text-black sm:right-6 sm:h-12 sm:w-12"
      >
        <ArrowRight size={20} />
      </button>

      <figure className="flex max-h-full w-full max-w-5xl flex-col items-center">
        <img
          src={photo.src}
          alt={photo.alt}
          className="max-h-[72vh] w-auto max-w-full rounded-xl object-contain shadow-[0_0_80px_rgba(255,255,255,0.12)]"
        />
        <figcaption className="mt-4 flex w-full flex-col items-center gap-1 text-center">
          <span className="text-[10px] uppercase tracking-[0.22em] text-white/50">
            {photo.categoryLabel} · {index + 1} / {photos.length}
          </span>
          <span className="text-sm text-white sm:text-base">{photo.caption}</span>
        </figcaption>
      </figure>

      <p className="sr-only">
        Gunakan tombol panah kiri dan kanan untuk berpindah foto, atau tombol
        Escape untuk menutup.
      </p>
    </div>,
    document.body,
  )
}
