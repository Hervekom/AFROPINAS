import { Calendar, Crown, MessageCircle, Star } from 'lucide-react';
import { useState } from 'react';
import { BRANCH_LOCATIONS, BRAND_IDENTITY, TRUST_PILLARS } from '../../data/brand';
import { CONTACT, t } from '../../data/siteTexts';
import { OpenNowBadge } from '../brand/BranchHours';
import { LuxuryButton } from '../brand/LuxuryButton';
import { SiteIcon } from '../brand/SiteIcon';

interface HeroSectionProps {
  onOpenBooking: () => void;
  onExploreServices?: () => void;
}

const TRUST_AVATARS = [
  { key: 'image.client1', alt: 'AFROPINAS hairstyling client' },
  { key: 'image.client2', alt: 'AFROPINAS African braids client' },
  { key: 'image.client3', alt: 'AFROPINAS makeup client' },
  { key: 'image.client4', alt: 'AFROPINAS barbershop client' },
] as const;

// Columns of the trust bar on large screens, by number of entries.
const TRUST_COLUMNS = ['', 'lg:grid-cols-1', 'lg:grid-cols-2', 'lg:grid-cols-3', 'lg:grid-cols-4'];

export function HeroSection({ onOpenBooking, onExploreServices }: HeroSectionProps) {
  const [heroImgError, setHeroImgError] = useState(false);

  return (
    <section className="relative overflow-hidden bg-[#050403]">
      <div className="hero-ambient-glow pointer-events-none absolute inset-0" aria-hidden="true" />

      {/* Phones and tablets: the photo fills the first screen, under the text. */}
      {!heroImgError ? (
        <div aria-hidden="true" className="absolute inset-0 lg:hidden">
          <img
            src={t('image.hero')}
            alt=""
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover object-[60%_18%]"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,4,3,0.05)_20%,rgba(5,4,3,0.82)_56%,#050403_80%)]" />
        </div>
      ) : null}

      {/* Main Hero Area */}
      <div className="relative mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center lg:grid-cols-12">
          {/* Left Column: Centered Typography, Hairline Subtitle, Dual CTAs & Client Proof */}
          <div className="relative z-20 flex min-h-[calc(100svh-4.5rem)] flex-col items-start justify-end pt-10 pb-10 text-left sm:min-h-[640px] lg:min-h-0 lg:col-span-6 lg:items-center lg:justify-center lg:py-16 lg:text-center">
            {BRANCH_LOCATIONS.some((branch) => branch.hours?.length) ? (
              <span className="mb-4 inline-flex rounded-full border border-[#D4AA56]/30 bg-[#050403]/70 px-3 py-1.5 lg:hidden">
                <OpenNowBadge hours={BRANCH_LOCATIONS.find((branch) => branch.hours?.length)?.hours} />
              </span>
            ) : null}
            <h1 className="font-display font-medium leading-[1.02] lg:uppercase lg:tracking-[0.04em]">
              <span className="block text-[40px] text-[#FFFFFF] sm:text-5xl lg:text-[38px]">
                {t('hero.title1')}
              </span>
              <span className="text-champagne-gradient mt-1 block text-[40px] sm:text-5xl lg:text-[62px]">
                {t('hero.title2')}
              </span>
            </h1>

            <Star
              className="mt-3 hidden h-3 w-3 fill-[#D4AA56] text-[#D4AA56] lg:block"
              aria-hidden="true"
            />
            <div className="mt-2 hidden w-full max-w-md items-center gap-2.5 sm:gap-3 lg:flex">
              <span aria-hidden="true" className="h-px flex-1 bg-[#D4AA56]/45" />
              <span className="text-[10px] font-medium tracking-[0.14em] text-[#D4AA56] uppercase whitespace-nowrap sm:text-[11px] sm:tracking-[0.2em]">
                {t('hero.subtitle')}
              </span>
              <span aria-hidden="true" className="h-px flex-1 bg-[#D4AA56]/45" />
            </div>

            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[#E5DDD0] lg:text-sm">
              {t('hero.text')}
            </p>

            <div className="mt-7 grid w-full grid-cols-2 gap-3 lg:flex lg:w-auto lg:flex-wrap lg:items-center lg:justify-center lg:gap-3.5">
              <LuxuryButton variant="primary" size="lg" onClick={onOpenBooking} className="max-lg:min-h-12 max-lg:px-3!">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="lg:hidden">{t('mobileBar.book')}</span>
                <span className="hidden lg:inline">{t('button.book')}</span>
              </LuxuryButton>
              <LuxuryButton
                variant="secondary"
                size="lg"
                href={CONTACT.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="max-lg:min-h-12 max-lg:bg-[#050403]/60 max-lg:px-3! lg:hidden"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                WhatsApp
              </LuxuryButton>
              {onExploreServices ? (
                <LuxuryButton variant="secondary" size="lg" onClick={onExploreServices} className="max-lg:hidden">
                  {t('button.services')}
                </LuxuryButton>
              ) : (
                <LuxuryButton variant="secondary" size="lg" href="#services" className="max-lg:hidden">
                  {t('button.services')}
                </LuxuryButton>
              )}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-start gap-3.5 lg:mt-7 lg:justify-center">
              <div className="flex -space-x-2.5">
                {TRUST_AVATARS.map((avatar, index) => {
                  const zClasses = ['z-40', 'z-30', 'z-20', 'z-10'];
                  return (
                    <img
                  loading="lazy"
                  decoding="async"
                      key={avatar.alt}
                      src={t(avatar.key)}
                      alt={avatar.alt}
                      referrerPolicy="no-referrer"
                      className={`h-10 w-10 rounded-full border border-[#D4AA56]/80 object-cover object-top bg-[#120E0A] ${zClasses[index] ?? 'z-0'}`}
                    />
                  );
                })}
              </div>
              <div className="text-left">
                <p className="text-xs font-medium text-[#FFFFFF]">
                  {t('hero.trust.before')}{' '}
                  <span className="tabular-nums text-[#E8C97E]">{t('hero.trust.number')}</span>{' '}
                  {t('hero.trust.after')}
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
          <div className="relative hidden lg:col-span-6 lg:block lg:h-[520px]">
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
                      href={t('image.hero')}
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
                  {t('hero.crest.number')}
                </span>
                <span className="mt-1 text-[9px] font-semibold tracking-[0.2em] text-[#FFFFFF] uppercase">
                  {t('hero.crest.label')}
                </span>
              </div>
              <p className="-mt-1 text-[10px] font-medium tracking-[0.22em] text-[#E8C97E] uppercase">
                {t('hero.crest.places')}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Veined Trust Bar */}
      {TRUST_PILLARS.length > 0 ? (
      <div className="luxury-veined-band border-y border-[#D4AA56]/30">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div
            className={`grid grid-cols-2 gap-y-1 py-2 sm:grid-cols-3 lg:divide-x lg:divide-[#D4AA56]/20 lg:py-0 ${
              TRUST_COLUMNS[TRUST_PILLARS.length] ?? 'lg:grid-cols-5'
            }`}
          >
            {TRUST_PILLARS.map((item, idx) => (
              <div
                key={item.id}
                className={`flex items-center justify-center gap-2.5 px-2 py-3 sm:gap-3 sm:px-4 sm:py-4 ${
                  idx === TRUST_PILLARS.length - 1 && idx % 2 === 0 ? 'col-span-2 sm:col-span-1' : ''
                }`}
              >
                <SiteIcon
                  iconKey={item.iconKey}
                  className="h-6 w-6 shrink-0 text-[#D4AA56] stroke-[1.35]"
                />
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
      ) : null}
    </section>
  );
}
