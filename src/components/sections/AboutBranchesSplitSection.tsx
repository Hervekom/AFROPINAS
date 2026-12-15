import { Check } from 'lucide-react';
import { BRAND_IMAGES } from '../../data/brand';
import { LuxuryButton } from '../brand/LuxuryButton';

interface AboutBranchesSplitSectionProps {
  onOpenBooking: (branchId?: string) => void;
  onExploreServices?: () => void;
  onExploreAbout?: () => void;
}

const STUDIO_HIGHLIGHTS = [
  'ACM Building, Ground Floor, De Castro Pasig',
  'AFROPINAS Barbershop, Lakeview Building, Taguig',
  'Haircuts, African Hairstyles, Nails & Makeup',
  'Body Scrub, Massage, Facials & Photo Studio',
] as const;

export function AboutBranchesSplitSection({
  onOpenBooking,
  onExploreServices,
  onExploreAbout,
}: AboutBranchesSplitSectionProps) {
  return (
    <section id="about" className="bg-[#050403] pb-14 sm:pb-18">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-2">
          {/* Left Card: About Us with Vivid Right Salon Interior Photo */}
          <article className="relative flex min-h-[320px] flex-col justify-between overflow-hidden rounded-[2px] border border-[#D4AA56]/40 bg-[#080605] p-6 sm:min-h-[340px] sm:p-9">
            <img
              src={BRAND_IMAGES.interior}
              alt="AFROPINAS luxury black-and-gold salon interior"
              referrerPolicy="no-referrer"
              className="pointer-events-none absolute inset-y-0 right-0 h-full w-3/4 object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#080605] from-50% via-[#080605]/92 via-72% to-[#080605]/45 sm:from-38% sm:via-[#080605]/85 sm:via-52% sm:to-transparent sm:to-72%"
            />

            <div className="relative z-10 max-w-xs">
              <span className="text-[11px] font-medium tracking-[0.22em] text-[#D4AA56] uppercase">
                About Us
              </span>
              <h2 className="mt-2 font-display text-3xl font-medium leading-tight text-[#FFFFFF]">
                Where Beauty
                <span className="block">Meets Excellence</span>
              </h2>
              <p className="mt-4 text-xs leading-relaxed text-[#E5DDD0]">
                AFROPINAS is a luxury beauty salon, barbershop, wellness sanctuary, and photography
                studio in the Philippines—uniting African beauty heritage and modern Filipino
                craftsmanship.
              </p>
            </div>

            <div className="relative z-10 mt-6">
              <p className="font-display text-3xl italic text-[#E8C97E]">Afropinas</p>
              <div className="mt-4">
                <LuxuryButton
                  variant="secondary"
                  size="md"
                  onClick={onExploreAbout ?? (() => onOpenBooking('pasig'))}
                >
                  Know More About Us
                </LuxuryButton>
              </div>
            </div>
          </article>

          {/* Right Card: Pasig & Taguig Studios with Vivid Right Barber Studio Photo */}
          <article className="relative flex min-h-[320px] flex-col justify-between overflow-hidden rounded-[2px] border border-[#D4AA56]/40 bg-[#080605] p-6 sm:min-h-[340px] sm:p-9">
            <img
              src={BRAND_IMAGES.barber}
              alt="AFROPINAS Barbershop tailored fade and grooming craft"
              referrerPolicy="no-referrer"
              className="pointer-events-none absolute inset-y-0 right-0 h-full w-3/4 object-cover object-top"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#080605] from-52% via-[#080605]/92 via-74% to-[#080605]/45 sm:from-40% sm:via-[#080605]/88 sm:via-54% sm:to-transparent sm:to-74%"
            />

            <div className="relative z-10 max-w-sm">
              <span className="text-[11px] font-medium tracking-[0.22em] text-[#D4AA56] uppercase">
                AFROPINAS Studios
              </span>
              <h2 className="mt-2 font-display text-3xl font-medium leading-tight text-[#FFFFFF]">
                Two Destinations,
                <span className="block">One Standard</span>
              </h2>
              <p className="mt-3 text-xs leading-relaxed text-[#E5DDD0]">
                Visit our Pasig flagship beauty lounge or our Taguig barbershop for precision
                styling, restorative wellness, and portrait photography.
              </p>

              <ul className="mt-4 space-y-2">
                {STUDIO_HIGHLIGHTS.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs text-[#FAF6EE]">
                    <Check
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D4AA56]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative z-10 mt-6">
              {onExploreServices ? (
                <LuxuryButton variant="primary" size="md" onClick={onExploreServices}>
                  Explore Services
                </LuxuryButton>
              ) : (
                <LuxuryButton variant="primary" size="md" href="/services">
                  Explore Services
                </LuxuryButton>
              )}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
