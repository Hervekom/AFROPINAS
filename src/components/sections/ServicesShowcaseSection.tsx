import { getServiceTitle, SERVICE_SHOWCASE_CARDS } from '../../data/brand';
import { t } from '../../data/siteTexts';
import { LuxuryButton } from '../brand/LuxuryButton';
import { SectionHeading } from '../brand/SectionHeading';
import { SiteIcon } from '../brand/SiteIcon';

interface ServicesShowcaseSectionProps {
  onSelectServiceForBooking: (serviceTitle: string) => void;
  onViewAllServices?: () => void;
}

export function ServicesShowcaseSection({
  onSelectServiceForBooking,
  onViewAllServices,
}: ServicesShowcaseSectionProps) {
  return (
    <section id="services" className="bg-[#050403] py-14 sm:py-18">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t('home.services.eyebrow')}
          title={t('home.services.title')}
          align="center"
        />

        {/* Photo tiles: the picture fills the card, the title sits on a dark fade. */}
        <div className="mt-8 flex flex-wrap justify-center gap-3 sm:mt-10 sm:gap-3.5">
          {SERVICE_SHOWCASE_CARDS.map((card) => (
            <button
              key={card.id}
              type="button"
              onClick={() => onSelectServiceForBooking(getServiceTitle(card.serviceId))}
              className="group relative aspect-[3/4] basis-[calc((100%-0.75rem)/2)] cursor-pointer sm:basis-[calc((100%-0.875rem)/2)] lg:basis-[calc((100%-1.75rem)/3)] xl:basis-[calc((100%-2.625rem)/4)] overflow-hidden rounded-[8px] border border-[#D4AA56]/30 bg-[#120E0A] text-left transition-colors duration-200 hover:border-[#E8C97E]"
            >
              <img
                loading="lazy"
                decoding="async"
                src={card.imageSrc}
                alt={card.imageAlt}
                referrerPolicy="no-referrer"
                className={`absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                  card.isPortrait ? 'object-top' : 'object-center'
                }`}
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,4,3,0)_40%,rgba(5,4,3,0.94)_100%)]"
              />
              <span className="absolute inset-x-0 bottom-0 p-3 sm:p-4">
                <SiteIcon iconKey={card.iconKey} className="mb-2 h-5 w-5 text-[#D4AA56] stroke-[1.4]" />
                <span className="block font-display text-xl leading-tight text-[#FFFFFF] sm:text-2xl">
                  {card.shortTitleTop} {card.shortTitleBottom}
                </span>
                <span className="mt-1.5 block text-xs font-semibold text-[#E8C97E]">
                  {t('mobileBar.book')} <span aria-hidden="true">→</span>
                </span>
              </span>
            </button>
          ))}
        </div>

        <div className="mt-9 flex justify-center">
          {onViewAllServices ? (
            <LuxuryButton variant="primary" size="lg" onClick={onViewAllServices}>
              {t('button.allServices')}
            </LuxuryButton>
          ) : (
            <LuxuryButton variant="primary" size="lg" href="/services">
              {t('button.allServices')}
            </LuxuryButton>
          )}
        </div>
      </div>
    </section>
  );
}
