import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  type GalleryCategory,
} from '../config/clubConfig';
import { ResilientImage } from './ResilientImage';

export function GallerySection() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  // Reset lightbox when switching category
  const handleSelectCategory = (category: GalleryCategory) => {
    setActiveCategory(category);
    setLightboxIndex(null);
  };

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, filteredItems.length]);

  const activePhoto =
    lightboxIndex !== null ? filteredItems[lightboxIndex] ?? null : null;

  return (
    <section
      id="gallery"
      className="border-t border-white/10 bg-[#111111] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & Interactive Filters */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-medium tracking-[0.12em] text-[#C6FF00]">
              Inside the Club
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold leading-[1.02] tracking-tight text-[#F5F5F2] sm:text-5xl">
              Ten Frames from the Floor
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter gallery photos"
            className="flex flex-wrap items-center gap-1.5 rounded-sm border border-white/10 bg-[#191919] p-1"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSelectCategory(category)}
                  className={`min-h-[38px] rounded-sm px-3.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                    isActive
                      ? 'bg-[#C6FF00] text-[#111111]'
                      : 'text-[#A3A39E] hover:text-[#F5F5F2]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* 10-Photo Filterable Grid */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4">
          {filteredItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className={`group relative overflow-hidden rounded-sm border border-white/10 bg-[#191919] text-left focus-visible:ring-2 focus-visible:ring-[#C6FF00] ${
                activeCategory === 'All' && item.spanClass ? item.spanClass : ''
              }`}
              aria-label={`Open photo ${item.title} in lightbox`}
            >
              <div
                className={`w-full ${
                  activeCategory === 'All' && item.spanClass
                    ? 'aspect-[16/9] md:aspect-[2/1]'
                    : 'aspect-[4/3]'
                }`}
              >
                <ResilientImage
                  src={item.image}
                  alt={item.imageAlt}
                  className="h-full w-full"
                  imgClassName={`transition-transform duration-300 group-hover:scale-[1.04] ${item.filterClass} ${item.objectPosition}`}
                  fallbackLabel={item.title}
                />
              </div>

              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111111]/90 via-[#111111]/20 to-transparent opacity-85 transition-opacity group-hover:opacity-100"
                aria-hidden="true"
              />

              <div className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-sm border border-white/20 bg-[#111111]/70 text-[#F5F5F2] opacity-0 transition-opacity duration-150 group-hover:opacity-100">
                <Expand className="h-3.5 w-3.5" aria-hidden="true" />
              </div>

              <div className="absolute bottom-3 left-3.5 right-3.5">
                <p className="text-[11px] font-mono text-[#C6FF00] tabular-nums">
                  {item.indexLabel} · {item.category}
                </p>
                <p className="mt-0.5 font-display text-lg font-bold leading-tight text-[#F5F5F2]">
                  {item.title}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activePhoto && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#000000]/92 p-4 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`Lightbox view: ${activePhoto.title}`}
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative flex w-full max-w-5xl flex-col overflow-hidden rounded-sm border border-white/15 bg-[#191919]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 sm:px-6">
              <div className="flex items-center gap-3 text-xs text-[#A3A39E]">
                <span className="font-mono text-[#C6FF00] tabular-nums">
                  {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
                  {String(filteredItems.length).padStart(2, '0')}
                </span>
                <span aria-hidden="true">·</span>
                <span>{activePhoto.category}</span>
              </div>

              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close lightbox"
                className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-white/15 text-[#F5F5F2] transition-colors hover:border-[#C6FF00] hover:text-[#C6FF00]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Image Stage */}
            <div className="relative aspect-[16/10] w-full bg-[#111111]">
              <ResilientImage
                src={activePhoto.image}
                alt={activePhoto.imageAlt}
                className="h-full w-full"
                imgClassName={`object-contain ${activePhoto.filterClass}`}
                fallbackLabel={activePhoto.title}
              />

              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + filteredItems.length) %
                          filteredItems.length
                      )
                    }
                    aria-label="Previous photo"
                    className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-sm border border-white/20 bg-[#111111]/85 text-[#F5F5F2] transition-colors hover:border-[#C6FF00] hover:text-[#C6FF00]"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % filteredItems.length)
                    }
                    aria-label="Next photo"
                    className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-sm border border-white/20 bg-[#111111]/85 text-[#F5F5F2] transition-colors hover:border-[#C6FF00] hover:text-[#C6FF00]"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            {/* Caption Footer */}
            <div className="border-t border-white/10 px-4 py-4 sm:px-6">
              <h3 className="font-display text-2xl font-bold text-[#F5F5F2]">
                {activePhoto.title}
              </h3>
              <p className="mt-1 text-sm text-[#A3A39E]">{activePhoto.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
