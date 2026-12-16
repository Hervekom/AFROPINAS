import { Calendar, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { LuxuryButton } from '../components/brand/LuxuryButton';
import { PageHeroBackdrop } from '../components/brand/PageHeroBackdrop';
import { ConversionBannerSection } from '../components/sections/ConversionBannerSection';
import { GALLERY_ITEMS, getServiceTitle, type GalleryItem } from '../data/brand';
import { t } from '../data/siteTexts';
import { tr } from '../lib/i18n';

interface GalleryPageProps {
  onOpenBooking: (branchId?: string, serviceTitle?: string) => void;
}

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
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-105 ${
        item.isPortrait ? 'object-top' : 'object-center'
      }`}
    />
  );
}

export function GalleryPage({ onOpenBooking }: GalleryPageProps) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const categories = ['All', ...new Set(GALLERY_ITEMS.map((item) => item.category))];
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const visibleItems =
    selectedCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  const activeItem = activeIndex !== null ? visibleItems[activeIndex] ?? null : null;

  const handleCategoryChange = (category: string) => {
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
            {t('gallery.eyebrow')}
          </p>

          <h1 className="mt-3 font-display text-4xl font-medium uppercase tracking-[0.06em] leading-[1.06] sm:text-5xl lg:text-[58px]">
            <span className="text-champagne-gradient">{t('gallery.title')}</span>
          </h1>

          <div className="mx-auto mt-5 flex max-w-md items-center gap-2.5 sm:gap-3">
            <span aria-hidden="true" className="h-px flex-1 bg-[#D4AA56]/45" />
            <span className="text-[10px] font-medium tracking-[0.12em] text-[#D4AA56] uppercase whitespace-nowrap sm:text-[11px] sm:tracking-[0.2em]">
              {t('gallery.subtitle')}
            </span>
            <span aria-hidden="true" className="h-px flex-1 bg-[#D4AA56]/45" />
          </div>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-[#E5DDD0]">
            {t('gallery.text')}
          </p>
        </div>

      </section>

      {/* Category Filter Bar */}
      <div className="luxury-veined-band sticky top-18 z-20 border-y border-[#D4AA56]/30 bg-[#050403]/95 backdrop-blur-md">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 py-3 sm:px-6 lg:px-8 lg:py-4">
            <div
              role="tablist"
              aria-label={tr('Filter gallery categories')}
              className="flex items-center gap-2 overflow-x-auto px-5 [scrollbar-width:none] sm:px-0 lg:flex-wrap"
            >
              {categories.map((category) => {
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
                    {category === 'All' ? tr('All') : category}
                  </button>
                );
              })}
            </div>

            <span className="hidden text-[11px] tracking-[0.14em] text-[#9A9082] uppercase tabular-nums sm:inline">
              {visibleItems.length} Editorial Frames
            </span>
          </div>
      </div>

      {/* Gallery Grid */}
      <section aria-label={tr('AFROPINAS photo gallery')} className="bg-[#050403] py-4 sm:py-10 lg:py-16">
        <div className="mx-auto max-w-6xl px-3 sm:px-6 lg:px-8">
          {/* Mosaic: two columns on phones, more on wider screens. Titles are in the lightbox. */}
          <div className="columns-2 gap-2 sm:columns-3 sm:gap-3 lg:columns-4 lg:gap-4">
            {visibleItems.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className="group relative mb-2 block w-full cursor-pointer break-inside-avoid overflow-hidden rounded-[8px] border border-[#D4AA56]/25 bg-[#0A0806] text-left transition-colors hover:border-[#E8C97E] sm:mb-3 lg:mb-4"
              >
                <div
                  className={`relative w-full overflow-hidden bg-[#120E0A] ${
                    item.isPortrait || idx % 3 === 0 ? 'aspect-[3/4]' : 'aspect-square'
                  }`}
                >
                  <GalleryMedia item={item} />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 hidden bg-gradient-to-t from-[#050403]/90 to-transparent px-3 pt-8 pb-2.5 opacity-0 transition-opacity group-hover:opacity-100 lg:block"
                  >
                    <span className="block text-[10px] font-medium tracking-[0.16em] text-[#D4AA56] uppercase">
                      {item.category}
                    </span>
                    <span className="block font-display text-lg text-[#FFFFFF]">{item.title}</span>
                  </span>
                </div>
                <h2 className="sr-only">
                  {item.title}, {item.category}
                </h2>
              </button>
            ))}
          </div>
        </div>
      </section>

      <ConversionBannerSection onOpenBooking={() => onOpenBooking()} />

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
                aria-label={tr('Close lightbox')}
                onClick={closeLightbox}
                className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-[#FAF6EE]/15 text-[#D0C8BC] transition-colors hover:border-[#E8C97E] hover:text-[#E8C97E] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative flex max-h-[65vh] items-center justify-center bg-[#050403] p-4">
              <img
                  loading="lazy"
                  decoding="async"
                src={activeItem.imageSrc}
                alt={activeItem.imageAlt}
                referrerPolicy="no-referrer"
                className="max-h-[58vh] w-auto max-w-full rounded-[2px] object-contain"
              />

              {visibleItems.length > 1 ? (
                <>
                  <button
                    type="button"
                    aria-label={tr('Previous image')}
                    onClick={showPrev}
                    className="absolute left-2 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#D4AA56]/45 bg-[#050403]/90 text-[#FAF6EE] transition-colors hover:border-[#E8C97E] hover:text-[#E8C97E] sm:left-3 sm:h-11 sm:w-11 cursor-pointer"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    aria-label={tr('Next image')}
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
                  const { branchId, serviceId } = activeItem;
                  closeLightbox();
                  onOpenBooking(branchId, getServiceTitle(serviceId));
                }}
              >
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                {t('button.look')}
              </LuxuryButton>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
