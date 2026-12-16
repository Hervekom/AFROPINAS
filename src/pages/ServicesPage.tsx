import { Calendar, Check, ChevronDown, Clock, MessageCircle } from 'lucide-react';
import { useState } from 'react';
import { DETAILED_SERVICE_CATALOG, getServiceGroup, type DetailedServiceItem } from '../data/brand';
import { CONTACT, t } from '../data/siteTexts';
import { LuxuryButton } from '../components/brand/LuxuryButton';
import { PageHeroBackdrop } from '../components/brand/PageHeroBackdrop';
import { ConversionBannerSection } from '../components/sections/ConversionBannerSection';
import { tr } from '../lib/i18n';

interface ServicesPageProps {
  onOpenBooking: (branchId?: string, serviceTitle?: string) => void;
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
          <span className="font-normal text-[#9A9082]">{tr('From ')}</span>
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
    <div className="flex h-full flex-col">
      <div className="grid grid-cols-[96px_minmax(0,1fr)] gap-3.5 p-3 lg:grid-cols-[136px_minmax(0,1fr)] lg:gap-4">
        <img
          src={service.imageSrc}
          alt={service.imageAlt}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          className={`h-24 w-24 rounded-[6px] object-cover lg:h-34 lg:w-34 ${service.isPortrait ? 'object-top' : 'object-center'}`}
        />
        <div className="flex min-w-0 flex-col justify-between">
          <div>
            <p className="text-[11px] font-medium text-[#D4AA56]">
              {service.category}
              {service.branchNote ? <span className="text-[#9A9082]"> · {service.branchNote}</span> : null}
            </p>
            <h2 className="mt-0.5 font-display text-[22px] leading-tight text-[#FFFFFF] lg:text-[26px]">{service.title}</h2>
          </div>
          <div className="mt-2 flex items-center justify-between gap-2">
            <ServicePriceLine priceFrom={service.priceFrom} duration={service.duration} className="text-[13px]" />
            <button
              type="button"
              onClick={onBook}
              className="btn-gold-metallic ml-auto inline-flex min-h-10 shrink-0 cursor-pointer items-center gap-1.5 rounded-[6px] px-3 text-xs font-semibold"
            >
              <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
              {tr('Book')}
            </button>
          </div>
        </div>
      </div>
      <details className="group border-t border-[#D4AA56]/20">
        <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between px-4 text-xs font-medium text-[#D0C8BC] [&::-webkit-details-marker]:hidden">
          {tr('Details')}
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

/** One card for a group of services: the client picks one, such as African or Filipino & Asian. */
function GroupServiceCard({
  services,
  onBook,
}: {
  services: DetailedServiceItem[];
  onBook: (service: DetailedServiceItem) => void;
}) {
  const [selectedId, setSelectedId] = useState(services[0].id);
  const selected = services.find((item) => item.id === selectedId) ?? services[0];
  return (
    <div className="flex h-full flex-col">
      <div className="border-b border-[#D4AA56]/20 px-4 pt-3.5 pb-3">
        <p className="text-[11px] font-medium text-[#D4AA56]">{selected.category}</p>
        <h2 className="mt-0.5 font-display text-[24px] leading-tight text-[#FFFFFF] lg:text-[28px]">{selected.group}</h2>
        <div role="tablist" aria-label={selected.group} className="mt-2.5 flex flex-wrap gap-2">
          {services.map((item) => {
            const active = item.id === selected.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedId(item.id)}
                className={`min-h-10 cursor-pointer rounded-full border px-4 text-xs font-semibold transition-colors ${
                  active
                    ? 'border-[#E8C97E] bg-[#E8C97E] text-[#1A1206]'
                    : 'border-[#D4AA56]/40 bg-[#0A0806] text-[#D0C8BC] hover:border-[#E8C97E] hover:text-[#FFFFFF]'
                }`}
              >
                {item.variantLabel || item.title}
              </button>
            );
          })}
        </div>
      </div>
      <CompactServiceCard key={selected.id} service={selected} onBook={() => onBook(selected)} />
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

      <div className="luxury-veined-band sticky top-18 z-20 lg:hidden border-y border-[#D4AA56]/30 bg-[#050403]/95 backdrop-blur-md">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 py-3 sm:px-6 lg:px-8 lg:py-4">
            <div
              role="tablist"
              aria-label={tr('Filter service categories')}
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
                    {category === 'All' ? tr('All') : category}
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
      <section aria-label={tr('AFROPINAS service catalog')} className="bg-[#050403] py-6 lg:py-14">
        <div className="mx-auto max-w-6xl gap-10 px-4 sm:px-6 lg:grid lg:grid-cols-[240px_minmax(0,1fr)] lg:px-8">
          {/* Large screens: filters and help stay beside the list. */}
          <aside className="hidden lg:block">
            <div className="sticky top-24 space-y-6">
              <div role="tablist" aria-label={tr('Filter service categories')} className="flex flex-col gap-2">
                {categories.map((category) => {
                  const active = selectedCategory === category;
                  const count =
                    category === 'All'
                      ? DETAILED_SERVICE_CATALOG.length
                      : DETAILED_SERVICE_CATALOG.filter((item) => item.category === category).length;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedCategory(category)}
                      className={`flex min-h-11 cursor-pointer items-center justify-between rounded-full border px-4 text-sm transition-colors ${
                        active
                          ? 'border-[#E8C97E] bg-[#E8C97E] font-semibold text-[#1A1206]'
                          : 'border-[#D4AA56]/30 bg-[#0A0806] text-[#D0C8BC] hover:border-[#E8C97E]'
                      }`}
                    >
                      <span>{category === 'All' ? tr('All') : category}</span>
                      <span className="tabular-nums opacity-70">{count}</span>
                    </button>
                  );
                })}
              </div>
              <div className="rounded-[8px] border border-[#D4AA56]/30 bg-[#0A0806] p-4">
                <p className="text-sm font-semibold text-[#FFFFFF]">{tr('Need advice?')}</p>
                <p className="mt-1 text-xs leading-relaxed text-[#D0C8BC]">{tr('Message our team on WhatsApp before booking.')}</p>
                <a
                  href={CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 flex min-h-10 items-center justify-center gap-2 rounded-[6px] border border-[#D4AA56]/60 text-xs font-semibold text-[#F5DFAC] hover:bg-[#D4AA56]/10"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp
                </a>
              </div>
            </div>
          </aside>
          <div className="grid grid-cols-1 items-start gap-3 lg:grid-cols-2 lg:gap-4">
          {visibleServices.map((service) => {
            // Services of a group share the card of the first one shown.
            const group = getServiceGroup(service).filter((item) => visibleServices.includes(item));
            if (group[0] !== service) return null;

            return (
              <article
                key={service.id}
                id={service.id}
                className="scroll-mt-36 overflow-hidden rounded-[8px] border border-[#D4AA56]/38 bg-[#0A0806]"
              >
                {group.length > 1 ? (
                  <GroupServiceCard
                    services={group}
                    onBook={(item) => onOpenBooking(item.branchId, item.title)}
                  />
                ) : (
                  <CompactServiceCard
                    service={service}
                    onBook={() => onOpenBooking(service.branchId, service.title)}
                  />
                )}
              </article>
            );
          })}
          </div>
        </div>
      </section>

      <ConversionBannerSection onOpenBooking={() => onOpenBooking()} />
    </div>
  );
}
