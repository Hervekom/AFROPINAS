import { Calendar, ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { LuxuryButton } from '../components/brand/LuxuryButton';
import { PageHeroBackdrop } from '../components/brand/PageHeroBackdrop';
import { ConversionBannerSection } from '../components/sections/ConversionBannerSection';
import { GALLERY_ITEMS, type GalleryItem } from '../data/brand';

interface GalleryPageProps {
  onOpenBooking: (branchId?: string, serviceTitle?: string) => void;
}

type GalleryFilter = 'All' | GalleryItem['category'];

const GALLERY_CATEGORIES: GalleryFilter[] = [
  'All',
  'Hair & Braids',
  'Barber & Fades',
  'Nails & Makeup',
  'Wellness & Studio',
];

function GalleryMedia({ item }: { item: GalleryItem }) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-[#120E0A] p-6 text-center">
        <span className="font-display text-xl text-[#E8C97E]">{item.title}</span>
      </div>
    );
  }

  return (
    <img
      src={item.imageSrc}
      alt={item.imageAlt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-105 ${
        item.isPortrait ? 'object-top' : 'object-center'
      }`}
    />
  );
}

export function GalleryPage({ onOpenBooking }: GalleryPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<GalleryFilter>('All');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const visibleItems =
    selectedCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  const activeItem = activeIndex !== null ? visibleItems[activeIndex] ?? null : null;

  const handleCategoryChange = (category: GalleryFilter) => {
    setSelectedCategory(category);
    setActiveIndex(null);
  };

  const showPrev = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null || visibleItems.length === 0) return null;
      return (prev - 1 + visibleItems.length) % visibleItems.length;
    });
  }, [visibleItems.length]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null || visibleItems.length === 0) return null;
      return (prev + 1) % visibleItems.length;
    });
  }, [visibleItems.length]);

  const closeLightbox = useCallback(() => {
    setActiveIndex(null);
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeLightbox();
      if (event.key === 'ArrowLeft') showPrev();
      if (event.key === 'ArrowRight') showNext();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, closeLightbox, showPrev, showNext]);

  return (
    <div className="bg-[#050403] text-[#FAF6EE]">
      {/* Page Hero */}
      <section className="relative overflow-hidden bg-[#050403]">
        <PageHeroBackdrop />

        <div className="relative mx-auto max-w-6xl px-6 pt-14 pb-12 text-center lg:px-8 lg:pt-20 lg:pb-16">
          <p className="text-[11px] font-medium tracking-[0.26em] text-[#D4AA56] uppercase">
            AFROPINAS Lookbook
          </p>

          <h1 className="mt-3 font-display text-4xl font-medium uppercase tracking-[0.06em] leading-[1.06] sm:text-5xl lg:text-[58px]">
            <span className="text-champagne-gradient">Our Gallery</span>
          </h1>

          <div className="mx-auto mt-5 flex max-w-md items-center gap-2.5 sm:gap-3">
            <span aria-hidden="true" className="h-px flex-1 bg-[#D4AA56]/45" />
            <span className="text-[10px] font-medium tracking-[0.12em] text-[#D4AA56] uppercase whitespace-nowrap sm:text-[11px] sm:tracking-[0.2em]">
              Hair · Barber · Beauty · Studio
            </span>
            <span aria-hidden="true" className="h-px flex-1 bg-[#D4AA56]/45" />
          </div>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-[#E5DDD0]">
            Explore signature braiding, tailored fades, editorial makeup, sculpted nails, and
            candlelit spa sessions crafted across our Pasig and Taguig studios.
          </p>
        </div>

        {/* Category Filter Bar */}
        <div className="luxury-veined-band border-y border-[#D4AA56]/30">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-4 sm:flex-row sm:px-6 lg:px-8">
            <div
              role="tablist"
              aria-label="Filter gallery categories"
              className="flex flex-wrap items-center justify-center gap-2"
            >
              {GALLERY_CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleCategoryChange(category)}
                    className={`rounded-[2px] border px-3.5 py-2.5 text-[11px] font-medium tracking-[0.12em] uppercase transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer sm:px-4 sm:tracking-[0.14em] ${
                      active
                        ? 'btn-gold-metallic font-semibold'
                        : 'border-[#D4AA56]/35 bg-[#0A0806] text-[#D0C8BC] hover:border-[#E8C97E] hover:text-[#FFFFFF]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <span className="text-[11px] tracking-[0.14em] text-[#9A9082] uppercase tabular-nums">
              {visibleItems.length} Editorial Frames
            </span>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section aria-label="AFROPINAS photo gallery" className="bg-[#050403] py-14 lg:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleItems.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className="group flex flex-col overflow-hidden rounded-[2px] border border-[#D4AA56]/38 bg-[#0A0806] text-left transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#E8C97E] cursor-pointer"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#120E0A]">
                  <GalleryMedia item={item} />
                  <span
                    aria-hidden="true"
                    className="absolute top-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-[2px] border border-[#D4AA56]/45 bg-[#050403]/80 text-[#E8C97E] opacity-85 transition-opacity group-hover:opacity-100"
                  >
                    <Expand className="h-3.5 w-3.5" />
                  </span>
                </div>

                <div className="p-5">
                  <p className="text-[11px] font-medium tracking-[0.18em] text-[#D4AA56] uppercase">
                    {item.category}
                  </p>
                  <h2 className="mt-1.5 font-display text-2xl font-medium text-[#FFFFFF]">
                    {item.title}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#D0C8BC]">{item.caption}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <ConversionBannerSection onOpenBooking={() => onOpenBooking('pasig')} />

      {/* Interactive Image Lightbox */}
      {activeItem ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              closeLightbox();
            }
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 px-4 py-6 backdrop-blur-sm"
        >
          <div className="relative w-full max-w-4xl overflow-hidden rounded-[2px] border border-[#D4AA56]/45 bg-[#0A0806]">
            <div className="flex items-center justify-between border-b border-[#FAF6EE]/10 px-5 py-3.5">
              <div>
                <p className="text-[11px] font-medium tracking-[0.18em] text-[#D4AA56] uppercase">
                  {activeItem.category}
                </p>
                <h3 className="font-display text-xl text-[#FFFFFF]">{activeItem.title}</h3>
              </div>

              <button
                type="button"
                aria-label="Close lightbox"
                onClick={closeLightbox}
                className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-[#FAF6EE]/15 text-[#D0C8BC] transition-colors hover:border-[#E8C97E] hover:text-[#E8C97E] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative flex max-h-[65vh] items-center justify-center bg-[#050403] p-4">
              <img
                src={activeItem.imageSrc}
                alt={activeItem.imageAlt}
                referrerPolicy="no-referrer"
                className="max-h-[58vh] w-auto max-w-full rounded-[2px] object-contain"
              />

              {visibleItems.length > 1 ? (
                <>
                  <button
                    type="button"
                    aria-label="Previous image"
                    onClick={showPrev}
                    className="absolute left-2 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#D4AA56]/45 bg-[#050403]/90 text-[#FAF6EE] transition-colors hover:border-[#E8C97E] hover:text-[#E8C97E] sm:left-3 sm:h-11 sm:w-11 cursor-pointer"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next image"
                    onClick={showNext}
                    className="absolute right-2 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#D4AA56]/45 bg-[#050403]/90 text-[#FAF6EE] transition-colors hover:border-[#E8C97E] hover:text-[#E8C97E] sm:right-3 sm:h-11 sm:w-11 cursor-pointer"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              ) : null}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#FAF6EE]/10 px-6 py-4">
              <p className="max-w-xl text-xs leading-relaxed text-[#D0C8BC]">
                {activeItem.caption}
              </p>

              <LuxuryButton
                variant="primary"
                size="md"
                onClick={() => {
                  const { branchId, serviceTitle } = activeItem;
                  closeLightbox();
                  onOpenBooking(branchId, serviceTitle);
                }}
              >
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                Book This Look
              </LuxuryButton>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
