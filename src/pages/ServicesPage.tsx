import { Calendar, Check, ChevronDown, Clock, MapPin } from 'lucide-react';
import { useState } from 'react';
import { DETAILED_SERVICE_CATALOG, getServiceNumber } from '../data/brand';
import { t } from '../data/siteTexts';
import { LuxuryButton } from '../components/brand/LuxuryButton';
import { PageHeroBackdrop } from '../components/brand/PageHeroBackdrop';
import { ConversionBannerSection } from '../components/sections/ConversionBannerSection';

interface ServicesPageProps {
  onOpenBooking: (branchId?: string, serviceTitle?: string) => void;
}

function ServiceMediaFrame({
  src,
  alt,
  title,
  isPortrait,
  reverseDesktop,
}: {
  src: string;
  alt: string;
  title: string;
  isPortrait: boolean;
  reverseDesktop: boolean;
}) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative min-h-[260px] bg-[#120E0A] sm:min-h-[320px] lg:col-span-5 ${
        reverseDesktop ? 'lg:order-2' : 'lg:order-1'
      }`}
    >
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={`h-full w-full object-cover lg:absolute lg:inset-0 ${
            isPortrait ? 'object-top' : 'object-center'
          }`}
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-[#120E0A] p-8 text-center lg:absolute lg:inset-0">
          <span className="font-display text-2xl text-[#E8C97E]">{title}</span>
        </div>
      )}
      {/* Minimal inner-edge seam transition only, leaving photography bright and sharp */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 hidden w-12 lg:block ${
          reverseDesktop
            ? 'left-0 bg-gradient-to-r from-[#0A0806] to-transparent'
            : 'right-0 bg-gradient-to-l from-[#0A0806] to-transparent'
        }`}
      />
    </div>
  );
}

/** "From ₱350 · 45 min", from what is typed in the admin area. Nothing when both are empty. */
export function ServicePriceLine({
  priceFrom,
  duration,
  className = '',
}: {
  priceFrom?: string;
  duration?: string;
  className?: string;
}) {
  const price = priceFrom?.trim();
  const time = duration?.trim();
  if (!price && !time) return null;
  return (
    <p className={`flex flex-wrap items-center gap-x-2 gap-y-1 text-sm ${className}`}>
      {price ? (
        <span className="font-semibold text-[#E8C97E]">
          <span className="font-normal text-[#9A9082]">From </span>
          {price}
        </span>
      ) : null}
      {price && time ? <span aria-hidden="true" className="text-[#5A4A30]">·</span> : null}
      {time ? (
        <span className="inline-flex items-center gap-1 text-[#D0C8BC]">
          <Clock className="h-3.5 w-3.5 text-[#D4AA56]" aria-hidden="true" />
          {time}
        </span>
      ) : null}
    </p>
  );
}

function CompactServiceCard({
  service,
  onBook,
}: {
  service: (typeof DETAILED_SERVICE_CATALOG)[number];
  onBook: () => void;
}) {
  return (
    <div className="lg:hidden">
      <div className="grid grid-cols-[96px_minmax(0,1fr)] gap-3.5 p-3">
        <img
          src={service.imageSrc}
          alt={service.imageAlt}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          className={`h-24 w-24 rounded-[6px] object-cover ${service.isPortrait ? 'object-top' : 'object-center'}`}
        />
        <div className="flex min-w-0 flex-col justify-between">
          <div>
            <p className="text-[11px] font-medium text-[#D4AA56]">
              {service.category}
              {service.branchNote ? <span className="text-[#9A9082]"> · {service.branchNote}</span> : null}
            </p>
            <h2 className="mt-0.5 font-display text-[22px] leading-tight text-[#FFFFFF]">{service.title}</h2>
          </div>
          <div className="mt-2 flex items-center justify-between gap-2">
            <ServicePriceLine priceFrom={service.priceFrom} duration={service.duration} className="text-[13px]" />
            <button
              type="button"
              onClick={onBook}
              className="btn-gold-metallic ml-auto inline-flex min-h-10 shrink-0 cursor-pointer items-center gap-1.5 rounded-[6px] px-3 text-xs font-semibold"
            >
              <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
              Book
            </button>
          </div>
        </div>
      </div>
      <details className="group border-t border-[#D4AA56]/20">
        <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between px-4 text-xs font-medium text-[#D0C8BC] [&::-webkit-details-marker]:hidden">
          Details
          <ChevronDown className="h-4 w-4 text-[#D4AA56] transition-transform group-open:rotate-180" aria-hidden="true" />
        </summary>
        <div className="px-4 pb-4">
          <p className="text-sm leading-relaxed text-[#E5DDD0]">{service.description}</p>
          <ul className="mt-3 space-y-2">
            {service.craftFocus.map((point) => (
              <li key={point} className="flex items-start gap-2.5 text-xs text-[#FAF6EE]">
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D4AA56]" aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </details>
    </div>
  );
}

export function ServicesPage({ onOpenBooking }: ServicesPageProps) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const categories = ['All', ...new Set(DETAILED_SERVICE_CATALOG.map((item) => item.category))];

  const visibleServices =
    selectedCategory === 'All'
      ? DETAILED_SERVICE_CATALOG
      : DETAILED_SERVICE_CATALOG.filter((item) => item.category === selectedCategory);

  return (
    <div className="bg-[#050403] text-[#FAF6EE]">
      {/* 1. Elegant Page Hero */}
      <section className="relative overflow-hidden bg-[#050403]">
        <PageHeroBackdrop />

        <div className="relative mx-auto max-w-6xl px-6 pt-14 pb-12 text-center lg:px-8 lg:pt-20 lg:pb-16">
          <p className="text-[11px] font-medium tracking-[0.26em] text-[#D4AA56] uppercase">
            {t('services.eyebrow')}
          </p>

          <h1 className="mt-3 font-display text-4xl font-medium uppercase tracking-[0.06em] leading-[1.06] sm:text-5xl lg:text-[58px]">
            <span className="text-champagne-gradient">{t('services.title')}</span>
          </h1>

          <div className="mx-auto mt-5 flex max-w-md items-center gap-2.5 sm:gap-3">
            <span aria-hidden="true" className="h-px flex-1 bg-[#D4AA56]/45" />
            <span className="text-[10px] font-medium tracking-[0.12em] text-[#D4AA56] uppercase whitespace-nowrap sm:text-[11px] sm:tracking-[0.2em]">
              {t('services.subtitle')}
            </span>
            <span aria-hidden="true" className="h-px flex-1 bg-[#D4AA56]/45" />
          </div>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-[#E5DDD0]">
            {t('services.text')}
          </p>
        </div>

        {/* Category Filter & Quick Navigation Strip */}
      </section>

      <div className="luxury-veined-band sticky top-18 z-20 border-y border-[#D4AA56]/30 bg-[#050403]/95 backdrop-blur-md">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 py-3 sm:px-6 lg:px-8 lg:py-4">
            <div
              role="tablist"
              aria-label="Filter service categories"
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
                    onClick={() => setSelectedCategory(category)}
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

            <span className="hidden text-[11px] tracking-[0.14em] text-[#9A9082] uppercase tabular-nums sm:inline">
              {visibleServices.length} of {DETAILED_SERVICE_CATALOG.length} Disciplines
            </span>
          </div>
      </div>

      {/* 3. Eight Premium Visual Service Sections */}
      <section aria-label="AFROPINAS service catalog" className="bg-[#050403] py-6 lg:py-20">
        <div className="mx-auto max-w-6xl space-y-3 px-4 sm:px-6 lg:space-y-8 lg:px-8">
          {visibleServices.map((service, index) => {
            const reverseDesktop = index % 2 === 1;

            return (
              <article
                key={service.id}
                id={service.id}
                className="scroll-mt-36 overflow-hidden rounded-[8px] border border-[#D4AA56]/38 bg-[#0A0806] lg:rounded-[2px]"
              >
                <CompactServiceCard
                  service={service}
                  onBook={() => onOpenBooking(service.branchId, service.title)}
                />
                <div className="hidden items-stretch lg:grid lg:grid-cols-12">
                  <ServiceMediaFrame
                    src={service.imageSrc}
                    alt={service.imageAlt}
                    title={service.title}
                    isPortrait={service.isPortrait}
                    reverseDesktop={reverseDesktop}
                  />

                  <div
                    className={`flex flex-col justify-between p-7 sm:p-9 lg:col-span-7 ${
                      reverseDesktop ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[#D4AA56]/20 pb-4">
                        <div className="flex items-baseline gap-3">
                          <span className="font-display text-2xl font-medium text-[#D4AA56] tabular-nums">
                            {getServiceNumber(service.id)}.
                          </span>
                          <span className="text-[11px] font-medium tracking-[0.2em] text-[#D4AA56] uppercase">
                            {service.eyebrow}
                          </span>
                        </div>
                        <span className="text-[11px] tracking-[0.14em] text-[#9A9082] uppercase">
                          {service.category}
                        </span>
                      </div>

                      <h2 className="mt-5 font-display text-3xl font-medium tracking-tight text-[#FFFFFF] sm:text-[34px]">
                        {service.title}
                      </h2>

                      <ServicePriceLine
                        priceFrom={service.priceFrom}
                        duration={service.duration}
                        className="mt-2"
                      />

                      <p className="mt-3 text-sm leading-relaxed text-[#E5DDD0]">
                        {service.description}
                      </p>

                      <ul className="mt-5 space-y-2.5">
                        {service.craftFocus.map((point) => (
                          <li key={point} className="flex items-start gap-2.5 text-xs text-[#FAF6EE]">
                            <Check
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D4AA56]"
                              aria-hidden="true"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#FAF6EE]/10 pt-5">
                      <p className="flex items-center gap-2 text-xs text-[#D0C8BC]">
                        <MapPin className="h-3.5 w-3.5 shrink-0 text-[#D4AA56]" aria-hidden="true" />
                        <span>{service.branchNote}</span>
                      </p>

                      <LuxuryButton
                        variant="primary"
                        size="md"
                        onClick={() => onOpenBooking(service.branchId, service.title)}
                      >
                        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                        Book {service.title}
                      </LuxuryButton>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <ConversionBannerSection onOpenBooking={() => onOpenBooking()} />
    </div>
  );
}
