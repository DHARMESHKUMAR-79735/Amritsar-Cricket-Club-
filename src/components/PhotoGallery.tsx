import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_PHOTOS } from '../data/catalog';
import { nextSlideIndex, prevSlideIndex } from '../utils/store';
import { SafeImage } from './SafeImage';

export const PhotoGallery: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : nextSlideIndex(prev, GALLERY_PHOTOS.length)
        );
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : prevSlideIndex(prev, GALLERY_PHOTOS.length)
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex]);

  const activePhoto = activeIndex !== null ? GALLERY_PHOTOS[activeIndex] : null;

  return (
    <section id="gallery" aria-labelledby="gallery-heading" className="scroll-mt-20">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-2 border-b border-[var(--acc-border)] pb-4">
        <div>
          <h2
            id="gallery-heading"
            className="font-display text-2xl font-bold text-[var(--acc-text)] sm:text-3xl"
          >
            Pro Shop Gallery
          </h2>
          <p className="mt-1 text-sm text-[var(--acc-muted)]">
            Tap any photo to inspect gear up close
          </p>
        </div>
        <span className="text-xs font-medium tabular-nums text-[var(--acc-accent)]">
          {GALLERY_PHOTOS.length} studio shots
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {GALLERY_PHOTOS.map((photo, index) => (
          <button
            key={photo.id}
            type="button"
            onClick={() => setActiveIndex(index)}
            className="group relative aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-xl border border-[var(--acc-border)] bg-[var(--acc-card-alt)] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc-primary)]"
          >
            <SafeImage
              src={photo.src}
              alt={photo.title}
              className="transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/55 to-transparent p-4 pt-10">
              <p className="text-[11px] font-medium text-[#f5b942]">{photo.category}</p>
              <p className="mt-0.5 font-display text-base font-bold text-white">
                {photo.title}
              </p>
            </div>
          </button>
        ))}
      </div>

      {activePhoto && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-2xl border border-[var(--acc-border-hover)] bg-[var(--acc-card)] text-[var(--acc-text)]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close gallery viewer"
              className="absolute top-3 right-3 z-20 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-white/20 bg-black/75 text-white hover:border-[var(--acc-primary)]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="relative aspect-[4/3] w-full bg-black">
              <SafeImage src={activePhoto.src} alt={activePhoto.title} />
              <button
                type="button"
                onClick={() =>
                  setActiveIndex(prevSlideIndex(activeIndex, GALLERY_PHOTOS.length))
                }
                aria-label="Previous photo"
                className="absolute top-1/2 left-3 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg bg-black/75 text-white hover:bg-black/90"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveIndex(nextSlideIndex(activeIndex, GALLERY_PHOTOS.length))
                }
                aria-label="Next photo"
                className="absolute top-1/2 right-3 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg bg-black/75 text-white hover:bg-black/90"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 p-5">
              <div>
                <p className="text-xs font-medium text-[var(--acc-accent)]">{activePhoto.category}</p>
                <h3 className="mt-0.5 font-display text-lg font-bold text-[var(--acc-text)]">
                  {activePhoto.title}
                </h3>
                <p className="mt-1 text-sm text-[var(--acc-muted)]">{activePhoto.caption}</p>
              </div>
              <span className="text-xs tabular-nums text-[var(--acc-subtle)]">
                {activeIndex + 1} / {GALLERY_PHOTOS.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
