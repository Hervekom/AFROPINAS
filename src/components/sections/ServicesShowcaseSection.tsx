import { Camera, Crown, Flower2, Hand, Scissors, Sparkles } from 'lucide-react';
import { SERVICE_SHOWCASE_CARDS, type ServiceShowcaseCard } from '../../data/brand';
import { LuxuryButton } from '../brand/LuxuryButton';
import { SectionHeading } from '../brand/SectionHeading';

interface ServicesShowcaseSectionProps {
  onSelectServiceForBooking: (serviceTitle: string) => void;
  onViewAllServices?: () => void;
}

function ServiceCardIcon({ iconKey }: { iconKey: ServiceShowcaseCard['iconKey'] }) {
  const cls = 'h-8 w-8 text-[#D4AA56] stroke-[1.2]';
  switch (iconKey) {
    case 'hair':
      return <Sparkles className={cls} aria-hidden="true" />;
    case 'braids':
      return <Crown className={cls} aria-hidden="true" />;
    case 'barber':
      return <Scissors className={cls} aria-hidden="true" />;
    case 'nails':
      return <Hand className={cls} aria-hidden="true" />;
    case 'spa':
      return <Flower2 className={cls} aria-hidden="true" />;
    case 'studio':
      return <Camera className={cls} aria-hidden="true" />;
  }
}

export function ServicesShowcaseSection({
  onSelectServiceForBooking,
  onViewAllServices,
}: ServicesShowcaseSectionProps) {
  return (
    <section id="services" className="bg-[#050403] py-14 sm:py-18">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Services"
          title="Luxury Beauty & Grooming Services"
          align="center"
        />

        {/* 6-Column Vertical Showcase Grid with Crisp Bright Bottom Photography */}
        <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-3.5 lg:grid-cols-3 xl:grid-cols-6">
          {SERVICE_SHOWCASE_CARDS.map((card) => {
            const isPortrait =
              card.id === 'makeup-beauty' ||
              card.id === 'african-braids' ||
              card.id === 'hair-styling' ||
              card.id === 'barber-studio';

            return (
              <button
                key={card.id}
                type="button"
                onClick={() => onSelectServiceForBooking(card.serviceTitle)}
                className="group flex flex-col justify-between overflow-hidden rounded-[2px] border border-[#D4AA56]/40 bg-[#0A0806] text-center transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E8C97E] cursor-pointer"
              >
                <div className="flex flex-col items-center justify-center px-2.5 pt-5 pb-4 sm:px-3 sm:pt-7 sm:pb-6">
                  <div className="transition-transform duration-200 group-hover:scale-105">
                    <ServiceCardIcon iconKey={card.iconKey} />
                  </div>
                  <p className="mt-3 text-[10px] font-semibold leading-snug tracking-[0.1em] text-[#FFFFFF] uppercase sm:mt-4 sm:text-[11px] sm:tracking-[0.13em]">
                    <span className="block">{card.shortTitleTop}</span>
                    <span className="block text-[#E5DDD0]">{card.shortTitleBottom}</span>
                  </p>
                </div>

                {/* Crisp, Vivid Flush Bottom Photography Frame */}
                <div className="relative h-28 w-full overflow-hidden bg-[#120E0A] sm:h-38">
                  <img
                    src={card.imageSrc}
                    alt={card.imageAlt}
                    referrerPolicy="no-referrer"
                    className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-105 ${
                      isPortrait ? 'object-top' : 'object-center'
                    }`}
                  />
                  {/* Subtle thin top-seam transition only; leaves photograph vivid */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-5 bg-gradient-to-b from-[#0A0806] to-transparent"
                  />
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-9 flex justify-center">
          {onViewAllServices ? (
            <LuxuryButton variant="primary" size="lg" onClick={onViewAllServices}>
              View All Services
            </LuxuryButton>
          ) : (
            <LuxuryButton variant="primary" size="lg" href="/services">
              View All Services
            </LuxuryButton>
          )}
        </div>
      </div>
    </section>
  );
}
