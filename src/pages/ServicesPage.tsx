import { ArrowLeft, ArrowRight, Calendar, Check, Clock, MessageCircle, Share2 } from 'lucide-react';
import { useCallback, useEffect, useState, type MouseEvent } from 'react';
import { DETAILED_SERVICE_CATALOG, getServiceGroup, STYLE_ITEMS, type DetailedServiceItem, type StyleItem } from '../data/brand';
import { CONTACT, t } from '../data/siteTexts';
import { englishField } from '../data/siteContent';
import { PageHeroBackdrop } from '../components/brand/PageHeroBackdrop';
import { ConversionBannerSection } from '../components/sections/ConversionBannerSection';
import { ShareButtons, ShareDialog, type Shareable } from '../components/shop/ShareProduct';
import { tr } from '../lib/i18n';
import { applyPageSeo, applySeo } from '../lib/seo';
import { slugify } from '../lib/slug';
import { getServiceOptions, isOptionLine, ServiceOptionButtons } from '../components/brand/ServiceOptions';

interface ServicesPageProps {
  onOpenBooking: (branchId?: string, serviceTitle?: string, serviceOption?: string) => void;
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

/** A service with a large photo, its details always shown and a Book button. */
function FeatureServiceCard({
  service,
  wide,
  onBook,
}: {
  service: DetailedServiceItem;
  /** Photo beside the text on a computer, for a category with one service. */
  wide?: boolean;
  onBook: (option: string) => void;
}) {
  const points = service.craftFocus.filter((point) => point.trim() && !isOptionLine(point));
  const options = getServiceOptions(service);
  const [option, setOption] = useState('');
  // Pictures cut from the salon's charts are small and nearly square: show them whole.
  const chartPicture = service.imageSrc.startsWith('/styles/');
  return (
    <article
      id={service.id}
      className={`group scroll-mt-36 overflow-hidden rounded-[10px] border border-[#D4AA56]/30 bg-[#0A0806] transition-colors duration-300 hover:border-[#E8C97E]/70 md:col-span-1 ${
        wide ? 'md:col-span-2 md:grid md:grid-cols-[1.15fr_1fr]' : 'flex flex-col'
      }`}
    >
      <div className={`relative overflow-hidden ${wide ? 'aspect-[4/3] md:aspect-auto md:min-h-[360px]' : chartPicture ? 'aspect-[4/3]' : 'aspect-[16/10]'}`}>
        {chartPicture ? (
          <img
            src={service.imageSrc}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full scale-110 object-cover opacity-60 blur-xl"
          />
        ) : null}
        <img
          src={service.imageSrc}
          alt={service.imageAlt || service.title}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          className={`absolute inset-0 h-full w-full transition-transform duration-700 group-hover:scale-105 ${
            chartPicture ? 'object-contain' : `object-cover ${service.isPortrait ? 'object-top' : 'object-center'}`
          }`}
        />
        <span aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,4,3,0)_40%,rgba(5,4,3,0.92)_100%)]" />
        {service.branchNote ? (
          <span className="absolute top-3 left-3 rounded-full border border-[#D4AA56]/40 bg-[#050403]/75 px-3 py-1 text-[10px] font-semibold tracking-[0.08em] text-[#F5DFAC] uppercase backdrop-blur-sm">
            {service.branchNote}
          </span>
        ) : null}
        <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
          {service.eyebrow ? (
            <p className="text-[10px] font-medium tracking-[0.2em] text-[#E8C97E] uppercase sm:text-[11px]">{service.eyebrow}</p>
          ) : null}
          <h3 className="mt-1 font-display text-[26px] leading-tight text-[#FFFFFF] sm:text-[30px]">{service.title}</h3>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        {service.description ? <p className="text-sm leading-relaxed text-[#E5DDD0]">{service.description}</p> : null}
        {points.length > 0 ? (
          <ul className="mt-3 space-y-1.5">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-2.5 text-[13px] text-[#FAF6EE]">
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D4AA56]" aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        ) : null}
        {options.length > 0 ? (
          <div className="mt-4">
            <p className="mb-2 text-[11px] font-medium tracking-[0.14em] text-[#D4AA56] uppercase">{tr('Choose your option')}</p>
            <ServiceOptionButtons options={options} value={option} onChange={setOption} label={service.title} />
          </div>
        ) : null}
        <div className="mt-auto flex items-center justify-between gap-3 pt-4">
          {options.length > 0 ? null : (
            <ServicePriceLine priceFrom={service.priceFrom} duration={service.duration} className="text-[13px]" />
          )}
          <button
            type="button"
            onClick={() => onBook(option)}
            className="btn-gold-metallic ml-auto inline-flex min-h-11 shrink-0 cursor-pointer items-center gap-2 rounded-[6px] px-4 text-xs font-semibold tracking-[0.1em] uppercase"
          >
            <Calendar className="h-4 w-4" aria-hidden="true" />
            {tr('Book')}
          </button>
        </div>
      </div>
    </article>
  );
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
    // The address uses the English name, so a link works in both languages.
    const englishName = englishField('services', services[0].id, 'category');
    return {
      name,
      slug: slugify(typeof englishName === 'string' && englishName.trim() ? englishName : name),
      services,
      cardCount: services.length,
      imageSrc: cover.imageSrc,
      isPortrait: cover.isPortrait,
    };
  });
}

/**
 * Where a service is shown on the services page. A service of a group, such
 * as African Hairstyles, has its own page: "/services/hair-and-barber/african-hairstyles".
 * Another service is a card on its category page, so the address leads to
 * its heading there: "/services/beauty-and-nails#section-nails".
 * "/services" when the service is not in the catalog.
 */
export function servicePagePath(serviceId: string): string {
  const service = DETAILED_SERVICE_CATALOG.find((item) => item.id === serviceId);
  if (!service) return '/services';
  const category = buildCategories().find((item) => item.services.includes(service));
  if (!category) return '/services';
  if (getServiceGroup(service).length > 1) return `/services/${category.slug}/${service.id}`;
  const section = service.section?.trim();
  return section ? `/services/${category.slug}#section-${slugify(section)}` : `/services/${category.slug}`;
}

const STYLE_PAGES = 'style';

/**
 * Address of the page of one style: "/services/style/african-men-afro/afro".
 * It has neither the category nor the service, so that a shared link still
 * works after they are renamed in the admin area.
 */
function stylePagePath(style: StyleItem): string {
  const englishName = englishField('styles', style.id, 'name');
  const name = slugify(typeof englishName === 'string' && englishName.trim() ? englishName : style.name);
  return `/services/${STYLE_PAGES}/${encodeURIComponent(style.id)}${name ? `/${name}` : ''}`;
}

function shareableStyle(style: StyleItem): Shareable {
  const service = DETAILED_SERVICE_CATALOG.find((item) => item.id === style.serviceId);
  return {
    name: [style.name, service?.title].filter(Boolean).join(' · '),
    imageSrc: style.imageSrc,
    url: stylePagePath(style),
  };
}

/** One style with its photo. A click opens the booking form on its service. */
function StyleCard({ style, onBook }: { style: StyleItem; onBook: () => void }) {
  const [sharing, setSharing] = useState(false);
  const closeShare = useCallback(() => setSharing(false), []);
  return (
    <div className="relative">
      <button
        type="button"
        onClick={onBook}
        className="group flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-[8px] border border-[#D4AA56]/30 bg-[#120E0A] text-left transition-colors hover:border-[#E8C97E]"
      >
        <span className="relative block aspect-[4/5] w-full overflow-hidden bg-[#0A0806]">
          <img
            src={style.imageSrc}
            alt={style.imageAlt || style.name}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </span>
        <span className="block border-t border-[#D4AA56]/25 px-3 py-2.5">
          <span className="block font-display text-base leading-tight text-[#FFFFFF] lg:text-lg">{style.name}</span>
          {style.description ? (
            <span className="mt-0.5 block text-[11px] leading-snug text-[#D0C8BC] line-clamp-2">{style.description}</span>
          ) : null}
          <span className="mt-1 block text-xs font-semibold text-[#E8C97E]">
            {tr('Book')} <span aria-hidden="true">→</span>
          </span>
        </span>
      </button>
      <button
        type="button"
        onClick={() => setSharing(true)}
        aria-label={tr('Share: {0}', style.name)}
        title={tr('Share this style')}
        className="absolute top-2 right-2 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#D4AA56]/45 bg-[#050403]/75 text-[#E8C97E] backdrop-blur-sm transition-colors hover:border-[#E8C97E] hover:text-[#FFFFFF]"
      >
        <Share2 className="h-4 w-4" aria-hidden="true" />
      </button>
      {sharing ? <ShareDialog product={shareableStyle(style)} title={tr('Share this style')} onClose={closeShare} /> : null}
    </div>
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

  const currentStyle =
    categoryPart === STYLE_PAGES ? STYLE_ITEMS.find((style) => style.id === servicePart && style.imageSrc) : undefined;
  const styleCategory = categories.find((category) =>
    category.services.some((service) => service.id === currentStyle?.serviceId),
  );
  const styleService = styleCategory?.services.find((service) => service.id === currentStyle?.serviceId);

  const seoStyle = styleService ? currentStyle : undefined;
  const seoTitle = seoStyle ? `${seoStyle.name} · ${styleService?.title} | AFROPINAS` : '';
  const seoDescription = seoStyle ? seoStyle.description || seoStyle.imageAlt || styleService?.description || '' : '';
  const seoPath = seoStyle ? stylePagePath(seoStyle) : '';
  const seoImage = seoStyle && !seoStyle.imageSrc.endsWith('.svg') ? seoStyle.imageSrc : undefined;
  useEffect(() => {
    if (seoPath) applySeo({ title: seoTitle, description: seoDescription, path: seoPath, image: seoImage });
    else applyPageSeo('services');
  }, [seoTitle, seoDescription, seoPath, seoImage]);

  const openCategory = (nextSlug: string) => (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();
    const target = nextSlug ? `/services/${nextSlug}` : '/services';
    if (window.location.pathname !== target) window.history.pushState({}, '', target);
    setSlug(nextSlug);
    window.scrollTo({ top: 0 });
  };

  const bookService = (service: DetailedServiceItem, option?: string) => onOpenBooking(service.branchId, service.title, option);

  return (
    <div className="bg-[#050403] text-[#FAF6EE]">
      {currentStyle && styleCategory && styleService ? (
        <StylePage
          key={currentStyle.id}
          style={currentStyle}
          category={styleCategory}
          service={styleService}
          openCategory={openCategory}
          onBook={bookService}
        />
      ) : current && currentService ? (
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
                    <span className="block font-display text-[16px] uppercase leading-tight [overflow-wrap:anywhere] text-[#FFFFFF] min-[380px]:text-[19px] sm:text-[24px] lg:text-[21px] xl:text-[26px]">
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
  onBook: (service: DetailedServiceItem, option?: string) => void;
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

  // Services listed under their section, such as Massages, in catalog order.
  const sections: Array<{ id: string; name: string; services: DetailedServiceItem[] }> = [];
  for (const service of singles) {
    const name = service.section?.trim() ?? '';
    let section = sections.find((item) => item.name === name);
    if (!section) {
      section = { id: `section-${slugify(name || category.name)}`, name, services: [] };
      sections.push(section);
    }
    section.services.push(service);
  }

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

            {sections.length > 1 ? (
              <nav aria-label={category.name} className="mb-6 flex flex-wrap gap-2">
                {sections.map((section) => (
                  <a key={section.id} href={`#${section.id}`} className={chipClass(false)}>
                    {section.name}
                    <span className="ml-2 tabular-nums text-[#D4AA56]">{section.services.length}</span>
                  </a>
                ))}
              </nav>
            ) : null}

            {sections.map((section) => (
              <section key={section.id} id={section.id} aria-label={section.name || category.name} className="mb-10 scroll-mt-28 last:mb-0 lg:mb-14">
                {section.name ? (
                  <div className="mb-4 flex items-end justify-between gap-3 border-b border-[#D4AA56]/25 pb-3">
                    <h2 className="font-display text-2xl text-[#FFFFFF] lg:text-3xl">{section.name}</h2>
                    <span className="text-xs font-semibold text-[#D4AA56]">{servicesCount(section.services.length)}</span>
                  </div>
                ) : null}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-5">
                  {section.services.map((service) => (
                    <FeatureServiceCard
                      key={service.id}
                      service={service}
                      wide={singles.length === 1}
                      onBook={(option) => onBook(service, option)}
                    />
                  ))}
                </div>
              </section>
            ))}

            {/* Styles with their photos, under the service they belong to. */}
            {withStyles.map(({ service, styles }) => (
              <section key={service.id} aria-label={service.title} className="mt-10 lg:mt-14">
                <p className="text-[11px] font-medium tracking-[0.22em] text-[#D4AA56] uppercase">{service.title}</p>
                <h2 className="mt-1 font-display text-2xl text-[#FFFFFF] lg:text-3xl">{tr('What we can do for you')}</h2>
                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 lg:gap-4 xl:grid-cols-6">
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

/** The page of one style, where a shared link leads. */
function StylePage({
  style,
  category,
  service,
  openCategory,
  onBook,
}: {
  style: StyleItem;
  category: ServiceCategory;
  service: DetailedServiceItem;
  openCategory: (slug: string) => (event: MouseEvent<HTMLAnchorElement>) => void;
  onBook: (service: DetailedServiceItem) => void;
}) {
  const audience = AUDIENCES.find((item) => item === style.audience);
  const listSlug = [category.slug, service.id, audience].filter(Boolean).join('/');
  const family = stylesOf(service).filter((item) => item.audience === style.audience);
  // The styles that follow this one in the list, then those from its start.
  const position = family.indexOf(style);
  const others = [...family.slice(position + 1), ...family.slice(0, position)].slice(0, 6);

  return (
    <section aria-label={style.name} className="bg-[#050403] pt-6 pb-10 lg:pt-10 lg:pb-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <a
          href={`/services/${listSlug}`}
          onClick={openCategory(listSlug)}
          className="inline-flex min-h-10 items-center gap-2 text-xs font-semibold text-[#E8C97E] hover:text-[#FFFFFF]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {[service.title, audience ? audienceName(audience) : ''].filter(Boolean).join(' · ')}
        </a>
        <div className="mt-4 grid gap-6 md:grid-cols-[minmax(0,380px)_minmax(0,1fr)] md:gap-10">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[10px] border border-[#D4AA56]/35 bg-[#0A0806]">
            <img
              src={style.imageSrc}
              alt={style.imageAlt || style.name}
              decoding="async"
              referrerPolicy="no-referrer"
              className="absolute inset-0 h-full w-full object-cover object-top"
            />
          </div>
          <div className="md:self-center">
            <p className="text-[11px] font-medium tracking-[0.22em] text-[#D4AA56] uppercase">{service.title}</p>
            <h1 className="mt-2 font-display text-4xl leading-[1.05] text-[#FFFFFF] sm:text-5xl">{style.name}</h1>
            {style.description ? <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#E5DDD0]">{style.description}</p> : null}
            <ServicePriceLine priceFrom={service.priceFrom} duration={service.duration} className="mt-4" />
            <button
              type="button"
              onClick={() => onBook(service)}
              className="btn-gold-metallic mt-5 inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-[6px] px-5 text-xs font-semibold tracking-[0.12em] uppercase"
            >
              <Calendar className="h-4 w-4" aria-hidden="true" />
              {tr('Book this style')}
            </button>
            <div className="mt-7 border-t border-[#D4AA56]/25 pt-5">
              <h2 className="mb-3 font-sans text-sm font-semibold">{tr('Share this style')}</h2>
              <ShareButtons product={shareableStyle(style)} />
            </div>
          </div>
        </div>
        {others.length > 0 ? (
          <div className="mt-12">
            <h2 className="font-display text-2xl text-[#FFFFFF] lg:text-3xl">{tr('More styles')}</h2>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 lg:gap-4">
              {others.map((item) => (
                <StyleCard key={item.id} style={item} onBook={() => onBook(service)} />
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </section>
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
              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 lg:gap-4 xl:grid-cols-6">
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
