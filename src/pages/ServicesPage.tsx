import { ArrowLeft, ArrowRight, Calendar, Check, ChevronDown, Clock, MessageCircle } from 'lucide-react';
import { useEffect, useState, type MouseEvent, type ReactNode } from 'react';
import { DETAILED_SERVICE_CATALOG, getServiceGroup, STYLE_ITEMS, type DetailedServiceItem, type StyleItem } from '../data/brand';
import { CONTACT, t } from '../data/siteTexts';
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
  heading,
  choices,
}: {
  service: (typeof DETAILED_SERVICE_CATALOG)[number];
  onBook: () => void;
  /** Title shown in place of the service title, such as a group name. */
  heading?: string;
  /** Shown under the title, such as the choices of a group. */
  choices?: ReactNode;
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
            <h2 className="mt-0.5 font-display text-[22px] leading-tight text-[#FFFFFF] lg:text-[26px]">{heading ?? service.title}</h2>
            {choices}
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

/** "Hair & Barber" becomes "hair-and-barber", for the address of its page. */
function categorySlug(category: string): string {
  return category
    .toLowerCase()
    .replace(/&/g, ' and ')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function slugFromLocation(): string {
  // "/services/hair-and-barber/african-hairstyles" gives "hair-and-barber/african-hairstyles".
  // "/services/hair-and-barber/african-hairstyles/men" gives the three parts.
  const match = window.location.pathname.match(/^\/services\/([^/]+)(?:\/([^/]+))?(?:\/([^/]+))?/);
  if (!match) return '';
  return match.slice(1).filter(Boolean).map((part) => decodeURIComponent(part)).join('/');
}

interface ServiceCategory {
  name: string;
  slug: string;
  services: DetailedServiceItem[];
  /** Number of services, those of a group included. */
  cardCount: number;
  imageSrc: string;
  isPortrait: boolean;
}

function buildCategories(): ServiceCategory[] {
  const names = [...new Set(DETAILED_SERVICE_CATALOG.map((item) => item.category))];
  return names.map((name) => {
    const services = DETAILED_SERVICE_CATALOG.filter((item) => item.category === name);
    const cover = services.find((item) => item.imageSrc) ?? services[0];
    return {
      name,
      slug: categorySlug(name),
      services,
      cardCount: services.length,
      imageSrc: cover.imageSrc,
      isPortrait: cover.isPortrait,
    };
  });
}

/** One style with its photo. A click opens the booking form on its service. */
function StyleCard({ style, onBook }: { style: StyleItem; onBook: () => void }) {
  return (
    <button
      type="button"
      onClick={onBook}
      className="group relative block aspect-[3/4] w-full cursor-pointer overflow-hidden rounded-[8px] border border-[#D4AA56]/30 bg-[#120E0A] text-left transition-colors hover:border-[#E8C97E]"
    >
      <img
        src={style.imageSrc}
        alt={style.imageAlt || style.name}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <span aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,4,3,0)_45%,rgba(5,4,3,0.94)_100%)]" />
      <span className="absolute inset-x-0 bottom-0 p-3">
        <span className="block font-display text-lg leading-tight text-[#FFFFFF] lg:text-xl">{style.name}</span>
        {style.description ? (
          <span className="mt-0.5 block text-[11px] leading-snug text-[#D0C8BC] line-clamp-2">{style.description}</span>
        ) : null}
        <span className="mt-1.5 block text-xs font-semibold text-[#E8C97E]">
          {tr('Book')} <span aria-hidden="true">→</span>
        </span>
      </span>
    </button>
  );
}

function WhatsAppHelp() {
  return (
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
  );
}

function servicesCount(count: number): string {
  return count === 1 ? tr('1 service') : tr('{0} services').replace('{0}', String(count));
}

export function ServicesPage({ onOpenBooking }: ServicesPageProps) {
  const [slug, setSlug] = useState(slugFromLocation);

  useEffect(() => {
    const onPopState = () => setSlug(slugFromLocation());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const categories = buildCategories();
  const [categoryPart, servicePart = '', audiencePart = ''] = slug.split('/');
  const audience = AUDIENCES.find((item) => item === audiencePart);
  const current = categories.find((category) => category.slug === categoryPart);
  const currentService = servicePart ? current?.services.find((service) => service.id === servicePart) : undefined;

  const openCategory = (nextSlug: string) => (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();
    const target = nextSlug ? `/services/${nextSlug}` : '/services';
    if (window.location.pathname !== target) window.history.pushState({}, '', target);
    setSlug(nextSlug);
    window.scrollTo({ top: 0 });
  };

  const bookService = (service: DetailedServiceItem) => onOpenBooking(service.branchId, service.title);

  return (
    <div className="bg-[#050403] text-[#FAF6EE]">
      {current && currentService ? (
        <StylesPage
          category={current}
          service={currentService}
          audience={audience}
          openCategory={openCategory}
          onBook={bookService}
        />
      ) : current ? (
        <CategoryPage
          category={current}
          categories={categories}
          openCategory={openCategory}
          onBook={bookService}
        />
      ) : (
        <>
          <section className="relative overflow-hidden bg-[#050403]">
            <PageHeroBackdrop />
            <div className="relative mx-auto max-w-6xl px-6 pt-14 pb-12 text-center lg:px-8 lg:pt-20 lg:pb-16">
              <p className="text-[11px] font-medium tracking-[0.26em] text-[#D4AA56] uppercase">{t('services.eyebrow')}</p>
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
              <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-[#E5DDD0]">{t('services.text')}</p>
            </div>
          </section>

          {/* The categories are the main titles. Each one opens its own page. */}
          <section aria-label={tr('Service categories')} className="bg-[#050403] pb-12 lg:pb-16">
            <div className="mx-auto grid max-w-6xl grid-cols-2 gap-3 px-4 sm:gap-4 sm:px-6 lg:grid-cols-4 lg:px-8">
              {categories.map((category) => (
                <a
                  key={category.slug}
                  href={`/services/${category.slug}`}
                  onClick={openCategory(category.slug)}
                  className="group relative block aspect-[3/4] overflow-hidden rounded-[8px] border border-[#D4AA56]/35 bg-[#120E0A] transition-colors hover:border-[#E8C97E]"
                >
                  <img
                    src={category.imageSrc}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className={`absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                      category.isPortrait ? 'object-top' : 'object-center'
                    }`}
                  />
                  <span aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,4,3,0.05)_35%,rgba(5,4,3,0.95)_100%)]" />
                  <span className="absolute inset-x-0 bottom-0 p-3.5 sm:p-5">
                    <span className="block font-display text-[22px] uppercase leading-tight text-[#FFFFFF] sm:text-[28px]">
                      {category.name}
                    </span>
                    <span className="mt-1 flex items-center justify-between gap-2 text-xs font-semibold text-[#E8C97E]">
                      {servicesCount(category.cardCount)}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                  </span>
                </a>
              ))}
            </div>
            <div className="mx-auto mt-6 max-w-md px-4 lg:hidden">
              <WhatsAppHelp />
            </div>
          </section>
        </>
      )}

      <ConversionBannerSection onOpenBooking={() => onOpenBooking()} />
    </div>
  );
}

function CategoryPage({
  category,
  categories,
  openCategory,
  onBook,
}: {
  category: ServiceCategory;
  categories: ServiceCategory[];
  openCategory: (slug: string) => (event: MouseEvent<HTMLAnchorElement>) => void;
  onBook: (service: DetailedServiceItem) => void;
}) {
  const { services } = category;
  // Services of a group, such as African and Filipino & Asian hairstyles, are
  // shown as categories of their own: each one opens a page with its styles.
  const groups: DetailedServiceItem[][] = [];
  for (const service of services) {
    const group = getServiceGroup(service).filter((item) => services.includes(item));
    if (group.length > 1 && group[0] === service) groups.push(group);
  }
  const inGroup = new Set(groups.flat());
  const singles = services.filter((service) => !inGroup.has(service));
  const withStyles = singles
    .map((service) => ({ service, styles: STYLE_ITEMS.filter((style) => style.serviceId === service.id && style.imageSrc) }))
    .filter((entry) => entry.styles.length > 0);

  const chipClass = (active: boolean) =>
    `inline-flex min-h-10 shrink-0 items-center rounded-full border px-4 text-xs font-semibold whitespace-nowrap transition-colors ${
      active
        ? 'border-[#E8C97E] bg-[#E8C97E] text-[#1A1206]'
        : 'border-[#D4AA56]/35 bg-[#0A0806] text-[#D0C8BC] hover:border-[#E8C97E] hover:text-[#FFFFFF]'
    }`;

  return (
    <>
      <section className="relative overflow-hidden border-b border-[#D4AA56]/25">
        <img
          src={category.imageSrc}
          alt=""
          aria-hidden="true"
          className={`absolute inset-0 h-full w-full object-cover opacity-35 ${category.isPortrait ? 'object-top' : 'object-center'}`}
        />
        <span aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,4,3,0.95)_0%,rgba(5,4,3,0.75)_60%,rgba(5,4,3,0.55)_100%)]" />
        <div className="relative mx-auto max-w-6xl px-5 pt-6 pb-8 sm:px-6 lg:px-8 lg:pt-10 lg:pb-12">
          <a
            href="/services"
            onClick={openCategory('')}
            className="inline-flex min-h-10 items-center gap-2 text-xs font-semibold text-[#E8C97E] hover:text-[#FFFFFF]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            {tr('All services')}
          </a>
          <h1 className="mt-3 font-display text-4xl font-medium uppercase tracking-[0.04em] leading-[1.05] text-[#FFFFFF] sm:text-5xl lg:text-[58px]">
            {category.name}
          </h1>
          <p className="mt-2 text-sm text-[#D0C8BC]">{servicesCount(category.cardCount)}</p>
        </div>
      </section>

      {/* Phones: the other categories, one tap away. */}
      <nav aria-label={tr('Service categories')} className="border-b border-[#D4AA56]/20 bg-[#050403] lg:hidden">
        <div className="flex gap-2 overflow-x-auto px-5 py-3 [scrollbar-width:none]">
          {categories.map((item) => (
            <a key={item.slug} href={`/services/${item.slug}`} onClick={openCategory(item.slug)} className={chipClass(item.slug === category.slug)}>
              {item.name}
            </a>
          ))}
        </div>
      </nav>

      <section aria-label={category.name} className="bg-[#050403] py-6 lg:py-12">
        <div className="mx-auto max-w-6xl gap-10 px-4 sm:px-6 lg:grid lg:grid-cols-[240px_minmax(0,1fr)] lg:px-8">
          <aside className="hidden lg:block">
            <div className="sticky top-24 space-y-6">
              <nav aria-label={tr('Service categories')} className="flex flex-col gap-2">
                {categories.map((item) => {
                  const active = item.slug === category.slug;
                  return (
                    <a
                      key={item.slug}
                      href={`/services/${item.slug}`}
                      onClick={openCategory(item.slug)}
                      aria-current={active ? 'page' : undefined}
                      className={`flex min-h-11 items-center justify-between rounded-full border px-4 text-sm transition-colors ${
                        active
                          ? 'border-[#E8C97E] bg-[#E8C97E] font-semibold text-[#1A1206]'
                          : 'border-[#D4AA56]/30 bg-[#0A0806] text-[#D0C8BC] hover:border-[#E8C97E]'
                      }`}
                    >
                      <span>{item.name}</span>
                      <span className="tabular-nums opacity-70">{item.cardCount}</span>
                    </a>
                  );
                })}
              </nav>
              <WhatsAppHelp />
            </div>
          </aside>

          <div>
            {groups.map((group) => (
              <section key={group[0].id} aria-label={group[0].group} className="mb-8 lg:mb-10">
                <h2 className="font-display text-2xl text-[#FFFFFF] lg:text-3xl">{group[0].group}</h2>
                <p className="mt-1 text-sm text-[#D0C8BC]">{tr('Choose a category to see the styles we do.')}</p>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:gap-4">
                  {group.map((service) => (
                    <PhotoTile
                      key={service.id}
                      title={service.title}
                      eyebrow={service.eyebrow}
                      imageSrc={service.imageSrc}
                      imageAlt={service.imageAlt || service.title}
                      isPortrait={service.isPortrait}
                      count={stylesOf(service).length}
                      href={`/services/${category.slug}/${service.id}`}
                      onClick={openCategory(`${category.slug}/${service.id}`)}
                    />
                  ))}
                </div>
              </section>
            ))}

            <div className="grid grid-cols-1 items-start gap-3 lg:grid-cols-2 lg:gap-4">
              {singles.map((service) => (
                <article
                  key={service.id}
                  id={service.id}
                  className="scroll-mt-36 overflow-hidden rounded-[8px] border border-[#D4AA56]/38 bg-[#0A0806]"
                >
                  <CompactServiceCard service={service} onBook={() => onBook(service)} />
                </article>
              ))}
            </div>

            {/* Styles with their photos, under the service they belong to. */}
            {withStyles.map(({ service, styles }) => (
              <section key={service.id} aria-label={service.title} className="mt-10 lg:mt-14">
                <p className="text-[11px] font-medium tracking-[0.22em] text-[#D4AA56] uppercase">{tr('Styles')}</p>
                <h2 className="mt-1 font-display text-2xl text-[#FFFFFF] lg:text-3xl">{service.title}</h2>
                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:gap-4 xl:grid-cols-4">
                  {styles.map((style) => (
                    <StyleCard key={style.id} style={style} onBook={() => onBook(service)} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function stylesOf(service: DetailedServiceItem): StyleItem[] {
  return STYLE_ITEMS.filter((style) => style.serviceId === service.id && style.imageSrc);
}

function stylesCount(count: number): string {
  return count === 1 ? tr('1 style') : tr('{0} styles').replace('{0}', String(count));
}

/** A photo tile that opens a page, such as African Hairstyles or Men. */
function PhotoTile({
  title,
  eyebrow,
  imageSrc,
  imageAlt,
  isPortrait,
  count,
  href,
  onClick,
}: {
  title: string;
  eyebrow?: string;
  imageSrc: string;
  imageAlt: string;
  isPortrait?: boolean;
  count: number;
  href: string;
  onClick: (event: MouseEvent<HTMLAnchorElement>) => void;
}) {
  return (
    <a
      href={href}
      onClick={onClick}
      className="group relative block aspect-[4/3] overflow-hidden rounded-[8px] border border-[#D4AA56]/35 bg-[#120E0A] transition-colors hover:border-[#E8C97E]"
    >
      <img
        src={imageSrc}
        alt={imageAlt}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        className={`absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
          isPortrait ? 'object-top' : 'object-center'
        }`}
      />
      <span aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,4,3,0.05)_30%,rgba(5,4,3,0.95)_100%)]" />
      <span className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
        {eyebrow ? (
          <span className="block text-[11px] font-medium tracking-[0.16em] text-[#D4AA56] uppercase">{eyebrow}</span>
        ) : null}
        <span className="mt-1 block font-display text-[26px] uppercase leading-tight text-[#FFFFFF] sm:text-[30px]">{title}</span>
        <span className="mt-1.5 flex items-center justify-between gap-2 text-xs font-semibold text-[#E8C97E]">
          {count > 0 ? stylesCount(count) : tr('See the styles')}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </span>
      </span>
    </a>
  );
}

const AUDIENCES = ['men', 'women'] as const;
type Audience = (typeof AUDIENCES)[number];

function audienceName(audience: Audience): string {
  return audience === 'men' ? tr('Men') : tr('Women');
}

/** Photo, text and fallback picture of the Men or Women part of a service, all set in the admin area. */
function audienceInfo(service: DetailedServiceItem, audience: Audience) {
  const men = audience === 'men';
  const imageSrc = (men ? service.menImageSrc : service.womenImageSrc)?.trim() || service.imageSrc;
  const intro = (men ? service.menIntro : service.womenIntro)?.trim() ?? '';
  return { imageSrc, intro };
}

/**
 * The page of one service, such as African Hairstyles. When its styles are
 * split between Men and Women, it shows those two first; each one opens the
 * styles for it. Otherwise it shows all the styles of the service.
 */
function StylesPage({
  category,
  service,
  audience,
  openCategory,
  onBook,
}: {
  category: ServiceCategory;
  service: DetailedServiceItem;
  audience?: Audience;
  openCategory: (slug: string) => (event: MouseEvent<HTMLAnchorElement>) => void;
  onBook: (service: DetailedServiceItem) => void;
}) {
  const allStyles = stylesOf(service);
  const split = allStyles.some((style) => AUDIENCES.includes(style.audience as Audience));
  const current = split ? audience : undefined;
  const styles = current ? allStyles.filter((style) => style.audience === current) : allStyles;
  const siblings = getServiceGroup(service).filter((item) => category.services.includes(item));
  const servicePath = `${category.slug}/${service.id}`;
  const info = current ? audienceInfo(service, current) : undefined;
  const heroImage = info?.imageSrc ?? service.imageSrc;

  const pill = (active: boolean) =>
    `inline-flex min-h-10 items-center rounded-full border px-4 text-xs font-semibold transition-colors ${
      active
        ? 'border-[#E8C97E] bg-[#E8C97E] text-[#1A1206]'
        : 'border-[#D4AA56]/45 bg-[#050403]/60 text-[#D0C8BC] hover:border-[#E8C97E] hover:text-[#FFFFFF]'
    }`;

  return (
    <>
      <section className="relative overflow-hidden border-b border-[#D4AA56]/25">
        <img
          src={heroImage}
          alt=""
          aria-hidden="true"
          className={`absolute inset-0 h-full w-full object-cover opacity-40 ${service.isPortrait ? 'object-top' : 'object-center'}`}
        />
        <span aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,4,3,0.96)_0%,rgba(5,4,3,0.8)_60%,rgba(5,4,3,0.55)_100%)]" />
        <div className="relative mx-auto max-w-6xl px-5 pt-6 pb-8 sm:px-6 lg:px-8 lg:pt-10 lg:pb-12">
          <a
            href={current ? `/services/${servicePath}` : `/services/${category.slug}`}
            onClick={openCategory(current ? servicePath : category.slug)}
            className="inline-flex min-h-10 items-center gap-2 text-xs font-semibold text-[#E8C97E] hover:text-[#FFFFFF]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            {current ? service.title : category.name}
          </a>
          {current ? (
            <p className="mt-3 text-[11px] font-medium tracking-[0.22em] text-[#D4AA56] uppercase">{service.title}</p>
          ) : service.eyebrow ? (
            <p className="mt-3 text-[11px] font-medium tracking-[0.22em] text-[#D4AA56] uppercase">{service.eyebrow}</p>
          ) : null}
          <h1 className="mt-2 font-display text-4xl font-medium uppercase tracking-[0.04em] leading-[1.05] text-[#FFFFFF] sm:text-5xl lg:text-[56px]">
            {current ? audienceName(current) : service.title}
          </h1>
          {(info ? info.intro : service.description) ? (
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#E5DDD0]">{info ? info.intro : service.description}</p>
          ) : null}
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onBook(service)}
              className="btn-gold-metallic inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-[6px] px-5 text-xs font-semibold tracking-[0.12em] uppercase"
            >
              <Calendar className="h-4 w-4" aria-hidden="true" />
              {tr('Book')}
            </button>
            <ServicePriceLine priceFrom={service.priceFrom} duration={service.duration} className="text-sm" />
          </div>
          {current ? (
            <nav aria-label={service.title} className="mt-6 flex flex-wrap gap-2">
              {AUDIENCES.map((item) => (
                <a
                  key={item}
                  href={`/services/${servicePath}/${item}`}
                  onClick={openCategory(`${servicePath}/${item}`)}
                  aria-current={item === current ? 'page' : undefined}
                  className={pill(item === current)}
                >
                  {audienceName(item)}
                </a>
              ))}
            </nav>
          ) : siblings.length > 1 ? (
            <nav aria-label={service.group} className="mt-6 flex flex-wrap gap-2">
              {siblings.map((item) => (
                <a
                  key={item.id}
                  href={`/services/${category.slug}/${item.id}`}
                  onClick={openCategory(`${category.slug}/${item.id}`)}
                  aria-current={item.id === service.id ? 'page' : undefined}
                  className={pill(item.id === service.id)}
                >
                  {item.title}
                </a>
              ))}
            </nav>
          ) : null}
        </div>
      </section>

      {split && !current ? (
        <section aria-label={service.title} className="bg-[#050403] py-8 lg:py-14">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl text-[#FFFFFF] lg:text-3xl">{tr('Men or women?')}</h2>
            <p className="mt-1 text-sm text-[#D0C8BC]">{tr('Choose to see the styles and care we offer.')}</p>
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:gap-4">
              {AUDIENCES.map((item) => {
                const { imageSrc, intro } = audienceInfo(service, item);
                return (
                  <PhotoTile
                    key={item}
                    title={audienceName(item)}
                    eyebrow={intro}
                    imageSrc={imageSrc}
                    imageAlt={`${service.title}: ${audienceName(item)}`}
                    isPortrait
                    count={allStyles.filter((style) => style.audience === item).length}
                    href={`/services/${servicePath}/${item}`}
                    onClick={openCategory(`${servicePath}/${item}`)}
                  />
                );
              })}
            </div>
            <div className="mx-auto mt-10 max-w-md">
              <WhatsAppHelp />
            </div>
          </div>
        </section>
      ) : (
        <section aria-label={tr('Styles')} className="bg-[#050403] py-8 lg:py-14">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <p className="text-[11px] font-medium tracking-[0.22em] text-[#D4AA56] uppercase">{tr('Styles')}</p>
            <h2 className="mt-1 font-display text-2xl text-[#FFFFFF] lg:text-3xl">{tr('What we can do for you')}</h2>
            {styles.length > 0 ? (
              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 lg:gap-4">
                {styles.map((style) => (
                  <StyleCard key={style.id} style={style} onBook={() => onBook(service)} />
                ))}
              </div>
            ) : (
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#D0C8BC]">
                {tr('Photos of our styles are coming soon. Message us on WhatsApp to see examples.')}
              </p>
            )}
            <div className="mx-auto mt-10 max-w-md">
              <WhatsAppHelp />
            </div>
          </div>
        </section>
      )}
    </>
  );
}
