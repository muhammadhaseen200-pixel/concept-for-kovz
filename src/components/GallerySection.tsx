import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_ITEMS, GalleryItem } from '../data/cafeData';
import { MediaImage } from './MediaImage';

export function GallerySection() {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const activeItem: GalleryItem | null =
    lightboxIdx !== null ? GALLERY_ITEMS[lightboxIdx] : null;

  useEffect(() => {
    if (lightboxIdx === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIdx(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIdx]);

  return (
    <section
      id="gallery"
      className="relative bg-[#11100F] text-[#F4F0E8] py-24 md:py-32 lg:py-36"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#F4F0E8]/15">
          <div>
            <div className="flex items-center gap-4 text-xs uppercase tracking-[0.28em] text-[#C5A77D] mb-4">
              <span>06</span>
              <span className="w-10 h-[1px] bg-[#C5A77D]" aria-hidden="true" />
              <span>Visual Monograph</span>
            </div>
            <h2
              className="font-serif font-normal leading-[1.04] tracking-[-0.02em] text-balance"
              style={{ fontSize: 'clamp(2.4rem, 4.5vw, 4.25rem)' }}
            >
              Studies In Light &amp; Craft.
            </h2>
          </div>

          <p className="text-xs uppercase tracking-[0.2em] text-[#D9D0C3]/70">
            Select any frame to inspect full monograph
          </p>
        </div>

        {/* Asymmetrical Editorial Masonry Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-6 pt-12">
          {/* Row 1: Wide feature + Tall portrait */}
          <figure
            onClick={() => setLightboxIdx(0)}
            data-cursor="view"
            className="lg:col-span-7 group cursor-pointer"
          >
            <div className="aspect-[16/10] w-full overflow-hidden">
              <div className="w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]">
                <MediaImage
                  src={GALLERY_ITEMS[0].image}
                  alt={GALLERY_ITEMS[0].title}
                  className="w-full h-full"
                />
              </div>
            </div>
            <figcaption className="mt-3 flex items-baseline justify-between gap-4 text-xs">
              <span className="font-serif text-lg text-[#F4F0E8]">
                {GALLERY_ITEMS[0].title}
              </span>
              <span className="uppercase tracking-[0.18em] text-[#C5A77D]">
                {GALLERY_ITEMS[0].category}
              </span>
            </figcaption>
          </figure>

          <figure
            onClick={() => setLightboxIdx(1)}
            data-cursor="view"
            className="lg:col-span-5 group cursor-pointer"
          >
            <div className="aspect-[4/5] lg:aspect-[16/14.4] w-full overflow-hidden">
              <div className="w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]">
                <MediaImage
                  src={GALLERY_ITEMS[1].image}
                  alt={GALLERY_ITEMS[1].title}
                  className="w-full h-full"
                />
              </div>
            </div>
            <figcaption className="mt-3 flex items-baseline justify-between gap-4 text-xs">
              <span className="font-serif text-lg text-[#F4F0E8]">
                {GALLERY_ITEMS[1].title}
              </span>
              <span className="uppercase tracking-[0.18em] text-[#C5A77D]">
                {GALLERY_ITEMS[1].category}
              </span>
            </figcaption>
          </figure>

          {/* Row 2: Three varied frames */}
          {[2, 3, 5].map((idx) => {
            const item = GALLERY_ITEMS[idx];
            return (
              <figure
                key={item.id}
                onClick={() => setLightboxIdx(idx)}
                data-cursor="view"
                className="lg:col-span-4 group cursor-pointer pt-2"
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <div className="w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]">
                    <MediaImage
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full"
                    />
                  </div>
                </div>
                <figcaption className="mt-3 flex items-baseline justify-between gap-4 text-xs">
                  <span className="font-serif text-lg text-[#F4F0E8]">
                    {item.title}
                  </span>
                  <span className="uppercase tracking-[0.18em] text-[#C5A77D]">
                    {item.category}
                  </span>
                </figcaption>
              </figure>
            );
          })}

          {/* Row 3: Vertical architectural detail + Wide salon + Tea */}
          <figure
            onClick={() => setLightboxIdx(4)}
            data-cursor="view"
            className="lg:col-span-4 group cursor-pointer pt-2"
          >
            <div className="aspect-[3/4] w-full overflow-hidden">
              <div className="w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]">
                <MediaImage
                  src={GALLERY_ITEMS[4].image}
                  alt={GALLERY_ITEMS[4].title}
                  className="w-full h-full"
                />
              </div>
            </div>
            <figcaption className="mt-3 flex items-baseline justify-between gap-4 text-xs">
              <span className="font-serif text-lg text-[#F4F0E8]">
                {GALLERY_ITEMS[4].title}
              </span>
              <span className="uppercase tracking-[0.18em] text-[#C5A77D]">
                {GALLERY_ITEMS[4].category}
              </span>
            </figcaption>
          </figure>

          <figure
            onClick={() => setLightboxIdx(6)}
            data-cursor="view"
            className="lg:col-span-8 group cursor-pointer pt-2 flex flex-col justify-between"
          >
            <div className="aspect-[16/10] w-full overflow-hidden flex-1">
              <div className="w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]">
                <MediaImage
                  src={GALLERY_ITEMS[6].image}
                  alt={GALLERY_ITEMS[6].title}
                  className="w-full h-full"
                />
              </div>
            </div>
            <figcaption className="mt-3 flex items-baseline justify-between gap-4 text-xs">
              <span className="font-serif text-lg text-[#F4F0E8]">
                {GALLERY_ITEMS[6].title}
              </span>
              <span className="uppercase tracking-[0.18em] text-[#C5A77D]">
                {GALLERY_ITEMS[6].category}
              </span>
            </figcaption>
          </figure>
        </div>
      </div>

      {/* Fullscreen Editorial Lightbox */}
      {activeItem && lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Gallery inspection: ${activeItem.title}`}
          className="fixed inset-0 z-50 bg-[#11100F]/95 backdrop-blur-md flex flex-col justify-between p-6 md:p-10"
          onClick={() => setLightboxIdx(null)}
        >
          {/* Top Bar */}
          <div
            className="flex items-center justify-between text-xs uppercase tracking-[0.22em] text-[#D9D0C3]"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="tabular-nums text-[#C5A77D]">
              0{lightboxIdx + 1} / 0{GALLERY_ITEMS.length}
            </span>
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Close lightbox"
              className="w-11 h-11 inline-flex items-center justify-center border border-[#F4F0E8]/25 text-[#F4F0E8] hover:border-[#C5A77D] hover:text-[#C5A77D] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Center Image */}
          <div
            className="flex-1 flex items-center justify-center my-4 min-h-0"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative max-w-5xl w-full h-full max-h-[70vh] flex items-center justify-center">
              <img
                src={activeItem.image}
                alt={activeItem.title}
                referrerPolicy="no-referrer"
                className="max-w-full max-h-full object-contain"
              />
            </div>
          </div>

          {/* Bottom Caption & Navigation */}
          <div
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-t border-[#F4F0E8]/15 pt-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <span className="block text-[11px] uppercase tracking-[0.22em] text-[#C5A77D] mb-1">
                {activeItem.category} · {activeItem.specs}
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#F4F0E8]">
                {activeItem.title}
              </h3>
              <p className="text-sm text-[#D9D0C3]/80 mt-1">{activeItem.caption}</p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                aria-label="Previous photograph"
                onClick={() =>
                  setLightboxIdx(
                    (lightboxIdx - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
                  )
                }
                className="w-11 h-11 inline-flex items-center justify-center border border-[#F4F0E8]/25 text-[#F4F0E8] hover:border-[#C5A77D] hover:text-[#C5A77D] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                aria-label="Next photograph"
                onClick={() =>
                  setLightboxIdx((lightboxIdx + 1) % GALLERY_ITEMS.length)
                }
                className="w-11 h-11 inline-flex items-center justify-center border border-[#F4F0E8]/25 text-[#F4F0E8] hover:border-[#C5A77D] hover:text-[#C5A77D] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
