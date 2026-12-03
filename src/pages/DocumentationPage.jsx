import { useMemo, useState } from 'react'
import PageHeader from '../components/ui/PageHeader'
import Masonry from '../components/Masonry'
import Lightbox from '../components/ui/Lightbox'
import { Sparkles } from '../components/ui/Icons'
import { usePrefersReducedMotion } from '../hooks/useMediaQuery'
import { asset } from '../utils/asset'
import { documentation } from '../data/data'

export default function DocumentationPage() {
  const reducedMotion = usePrefersReducedMotion()
  const [lightboxIndex, setLightboxIndex] = useState(-1)

  const masonryItems = useMemo(
    () =>
      documentation.map((photo) => ({
        id: photo.id,
        img: asset(photo.image),
        alt: photo.alt,
        title: photo.caption,
        description: '',
        width: photo.width,
        height: photo.height,
      })),
    [],
  )

  const lightboxPhotos = useMemo(
    () =>
      documentation.map((photo) => ({
        src: asset(photo.image),
        alt: photo.alt,
        caption: photo.caption,
        categoryLabel: 'Dokumentasi',
      })),
    [],
  )

  const openPhoto = (item) => {
    const index = documentation.findIndex((photo) => photo.id === item.id)
    setLightboxIndex(index)
  }

  return (
    <>
      <PageHeader
        eyebrow="Dokumentasi"
        index="03"
        title="Rekam jejak kegiatan."
        description="Dokumentasi foto kegiatan selama magang. Klik foto untuk membuka tampilan penuh."
      >
        <div className="flex flex-wrap gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-[10px] uppercase tracking-[0.16em] text-muted">
            <Sparkles size={12} /> {documentation.length} foto
          </span>

        </div>
      </PageHeader>

      <section className="section-shell pb-16 sm:pb-24">
        <div className="mt-6">
          {documentation.length > 0 ? (
            <Masonry
              key="galeri-dokumentasi"
              items={masonryItems}
              columns="auto"
              columnWidth={290}
              gap={14}
              radius={16}
              animateFrom="bottom"
              stagger={reducedMotion ? 0 : 0.045}
              duration={0.6}
              bounce={0.12}
              blurToFocus={!reducedMotion}
              revealOnScroll={!reducedMotion}
              hoverEffect="zoom"
              captions="hover"
              parallax={reducedMotion ? 0 : 0.12}
              lightbox={false}
              draggable={false}
              onItemClick={openPhoto}
            />
          ) : (
            <div className="rounded-2xl border border-dashed border-line-strong bg-surface p-8 text-center text-sm text-muted">
              Belum ada foto dokumentasi.
            </div>
          )}
        </div>
      </section>



      <Lightbox
        photos={lightboxPhotos}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(-1)}
        onNavigate={setLightboxIndex}
      />
    </>
  )
}
