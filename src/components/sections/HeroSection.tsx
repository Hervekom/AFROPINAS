import { Calendar, Crown, Gem, Heart, Scissors, ShieldCheck, Sparkles, Star } from 'lucide-react';
import { useState } from 'react';
import { BRAND_IDENTITY, BRAND_IMAGES, TRUST_PILLARS } from '../../data/brand';
import { LuxuryButton } from '../brand/LuxuryButton';

interface HeroSectionProps {
  onOpenBooking: () => void;
  onExploreServices?: () => void;
}

const TRUST_AVATARS = [
  { src: BRAND_IMAGES.heroPortrait, alt: 'AFROPINAS hairstyling client' },
  { src: BRAND_IMAGES.braids, alt: 'AFROPINAS African braids client' },
  { src: BRAND_IMAGES.makeup, alt: 'AFROPINAS makeup client' },
  { src: BRAND_IMAGES.barber, alt: 'AFROPINAS barbershop client' },
];

function TrustIcon({ iconKey }: { iconKey: (typeof TRUST_PILLARS)[number]['iconKey'] }) {
  const iconClass = 'h-6 w-6 shrink-0 text-[#D4AA56] stroke-[1.35]';
  switch (iconKey) {
    case 'gem':
      return <Gem className={iconClass} aria-hidden="true" />;
    case 'scissors':
      return <Scissors className={iconClass} aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className={iconClass} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={iconClass} aria-hidden="true" />;
    case 'heart':
      return <Heart className={iconClass} aria-hidden="true" />;
  }
}

export function HeroSection({ onOpenBooking, onExploreServices }: HeroSectionProps) {
  const [heroImgError, setHeroImgError] = useState(false);

  return (
    <section className="relative overflow-hidden bg-[#050403]">
      <div className="hero-ambient-glow pointer-events-none absolute inset-0" aria-hidden="true" />

      {/* Main Hero Area */}
      <div className="relative mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center lg:grid-cols-12">
          {/* Left Column: Centered Typography, Hairline Subtitle, Dual CTAs & Client Proof */}
          <div className="relative z-20 flex flex-col items-center pt-10 pb-8 text-center sm:py-12 lg:col-span-6 lg:py-16">
            <h1 className="font-display font-medium uppercase tracking-[0.04em] leading-[1.02]">
              <span className="block text-2xl text-[#FFFFFF] sm:text-3xl lg:text-[38px]">
                Beauty. Luxury.
              </span>
              <span className="text-champagne-gradient mt-1 block text-4xl sm:text-5xl lg:text-[62px]">
                Confidence.
              </span>
            </h1>

            <Star
              className="mt-3 h-3 w-3 fill-[#D4AA56] text-[#D4AA56]"
              aria-hidden="true"
            />
            <div className="mt-2 flex w-full max-w-md items-center gap-2.5 sm:gap-3">
              <span aria-hidden="true" className="h-px flex-1 bg-[#D4AA56]/45" />
              <span className="text-[10px] font-medium tracking-[0.14em] text-[#D4AA56] uppercase whitespace-nowrap sm:text-[11px] sm:tracking-[0.2em]">
                AFROPINAS Salon &amp; Studio
              </span>
              <span aria-hidden="true" className="h-px flex-1 bg-[#D4AA56]/45" />
            </div>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#E5DDD0]">
              Experience world-class African hairstyles, barbering, beauty, wellness &amp; studio
              photography in Pasig and Taguig.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
              <LuxuryButton variant="primary" size="lg" onClick={onOpenBooking}>
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                Book Appointment
              </LuxuryButton>
              {onExploreServices ? (
                <LuxuryButton variant="secondary" size="lg" onClick={onExploreServices}>
                  Explore Services
                </LuxuryButton>
              ) : (
                <LuxuryButton variant="secondary" size="lg" href="#services">
                  Explore Services
                </LuxuryButton>
              )}
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
              <div className="flex -space-x-2.5">
                {TRUST_AVATARS.map((avatar, index) => {
                  const zClasses = ['z-40', 'z-30', 'z-20', 'z-10'];
                  return (
                    <img
                      key={avatar.alt}
                      src={avatar.src}
                      alt={avatar.alt}
                      referrerPolicy="no-referrer"
                      className={`h-10 w-10 rounded-full border border-[#D4AA56]/80 object-cover object-top bg-[#120E0A] ${zClasses[index] ?? 'z-0'}`}
                    />
                  );
                })}
              </div>
              <div className="text-left">
                <p className="text-xs font-medium text-[#FFFFFF]">
                  Trusted by <span className="tabular-nums text-[#E8C97E]">1000+</span> Happy Clients
                </p>
                <div className="mt-1 flex items-center gap-1" aria-label="5 out of 5 stars">
                  {[0, 1, 2, 3, 4].map((star) => (
                    <Star
                      key={star}
                      className="h-3 w-3 fill-[#D4AA56] text-[#D4AA56]"
                      aria-hidden="true"
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Curved-Arc Masked Luminous Portrait + Floating Laurel Crest */}
          <div className="relative h-[340px] sm:h-[460px] lg:col-span-6 lg:h-[520px]">
            {/* Curved Gold Clip-Path Definition + Bright Luminous Portrait */}
            <div className="relative h-full w-full overflow-hidden">
              {!heroImgError ? (
                <svg
                  viewBox="0 0 600 520"
                  preserveAspectRatio="xMidYMid slice"
                  className="h-full w-full"
                  role="img"
                  aria-label="AFROPINAS editorial beauty portrait"
                >
                  <defs>
                    <clipPath id="heroCurvedPortraitClip">
                      <path d="M110 0 C 20 155, 8 345, 42 520 L 600 520 L 600 0 Z" />
                    </clipPath>
                    <linearGradient id="heroCurveStroke" x1="0" y1="0" x2="0" y2="520" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#D4AA56" stopOpacity="0.2" />
                      <stop offset="45%" stopColor="#F0D48C" stopOpacity="0.95" />
                      <stop offset="100%" stopColor="#D4AA56" stopOpacity="0.25" />
                    </linearGradient>
                    <linearGradient id="heroRightEdgeFade" x1="0.72" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#050403" stopOpacity="0" />
                      <stop offset="100%" stopColor="#050403" stopOpacity="0.96" />
                    </linearGradient>
                    <linearGradient id="heroBottomEdgeFade" x1="0" y1="0.78" x2="0" y2="1">
                      <stop offset="0%" stopColor="#050403" stopOpacity="0" />
                      <stop offset="100%" stopColor="#050403" stopOpacity="0.98" />
                    </linearGradient>
                  </defs>

                  <g clipPath="url(#heroCurvedPortraitClip)">
                    <image
                      href={BRAND_IMAGES.heroPortrait}
                      x="0"
                      y="0"
                      width="600"
                      height="520"
                      preserveAspectRatio="xMidYMin slice"
                      onError={() => setHeroImgError(true)}
                    />
                    <rect x="0" y="0" width="600" height="520" fill="url(#heroRightEdgeFade)" />
                    <rect x="0" y="0" width="600" height="520" fill="url(#heroBottomEdgeFade)" />
                  </g>

                  <path
                    d="M110 0 C 20 155, 8 345, 42 520"
                    fill="none"
                    stroke="url(#heroCurveStroke)"
                    strokeWidth="2"
                  />
                </svg>
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-[#0B0907]">
                  <span className="font-display text-3xl text-[#E8C97E]">{BRAND_IDENTITY.name}</span>
                </div>
              )}
            </div>

            {/* Floating Gold Laurel Crest */}
            <div className="pointer-events-none absolute right-1 top-1/2 z-20 -translate-y-1/2 scale-90 text-center sm:right-4 sm:scale-100">
              <div className="relative flex h-32 w-32 flex-col items-center justify-center">
                <Crown className="mb-0.5 h-4 w-4 text-[#E8C97E]" aria-hidden="true" />
                <svg
                  aria-hidden="true"
                  viewBox="0 0 120 110"
                  fill="none"
                  className="absolute inset-0 h-full w-full text-[#D4AA56]"
                >
                  <path
                    d="M32 92 C 14 72, 14 38, 36 22 M88 92 C 106 72, 106 38, 84 22"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                  <path
                    d="M23 72 L16 66 M20 58 L13 54 M21 44 L15 41 M26 32 L21 29 M97 72 L104 66 M100 58 L107 54 M99 44 L105 41 M94 32 L99 29"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
                <span className="font-display text-3xl font-semibold leading-none text-[#E8C97E] tabular-nums">
                  2
                </span>
                <span className="mt-1 text-[9px] font-semibold tracking-[0.2em] text-[#FFFFFF] uppercase">
                  Studios
                </span>
              </div>
              <p className="-mt-1 text-[10px] font-medium tracking-[0.22em] text-[#E8C97E] uppercase">
                Pasig · Taguig
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 5-Column Veined Trust Bar */}
      <div className="luxury-veined-band border-y border-[#D4AA56]/30">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-y-1 py-2 sm:grid-cols-3 lg:grid-cols-5 lg:divide-x lg:divide-[#D4AA56]/20 lg:py-0">
            {TRUST_PILLARS.map((item, idx) => (
              <div
                key={item.id}
                className={`flex items-center justify-center gap-2.5 px-2 py-3 sm:gap-3 sm:px-4 sm:py-4 ${
                  idx === TRUST_PILLARS.length - 1 ? 'col-span-2 sm:col-span-1' : ''
                }`}
              >
                <TrustIcon iconKey={item.iconKey} />
                <div className="text-left leading-tight">
                  <p className="text-[10px] font-semibold tracking-[0.12em] text-[#E8C97E] uppercase sm:text-[11px] sm:tracking-[0.14em]">
                    {item.topLabel}
                  </p>
                  <p className="mt-0.5 text-[9px] tracking-[0.1em] text-[#E5DDD0] uppercase sm:text-[10px] sm:tracking-[0.12em]">
                    {item.bottomLabel}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
