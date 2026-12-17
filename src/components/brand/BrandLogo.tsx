import { useState } from 'react';
import { BRAND_IDENTITY } from '../../data/brand';
import { t } from '../../data/siteTexts';
import { tr } from '../../lib/i18n';

interface BrandLogoProps {
  variant?: 'header' | 'footer';
  onClick?: () => void;
  className?: string;
}

/**
 * The gold emblem on a transparent background, with the name set in the site's
 * display font and the slogan in spaced capitals below it, as on the official
 * logo, so that it stays sharp at any size. The emblem (image.emblem) and the
 * slogan (brand.tagline) can be changed in the admin area.
 */
export function BrandLogo({ variant = 'header', onClick, className = '' }: BrandLogoProps) {
  const [imageError, setImageError] = useState(false);
  const header = variant === 'header';
  const tagline = t('brand.tagline');

  const content = (
    <div
      className={`flex ${header ? 'items-center gap-2 sm:gap-2.5' : 'flex-col items-center gap-2'} ${className}`}
    >
      {!imageError ? (
        <img
          src={t('image.emblem')}
          alt=""
          width={header ? 52 : 92}
          height={header ? 40 : 72}
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setImageError(true)}
          className={`${header ? 'h-9 sm:h-10' : 'h-[72px]'} w-auto shrink-0 object-contain`}
        />
      ) : null}
      <span
        className={`inline-flex flex-col items-stretch leading-none ${header ? 'md:max-xl:hidden' : ''}`}
      >
        <span
          className={`text-champagne-gradient font-display font-semibold tracking-[0.08em] whitespace-nowrap ${
            header ? 'text-[22px] sm:text-2xl xl:text-[22px] 2xl:text-2xl' : 'text-[36px]'
          }`}
        >
          {BRAND_IDENTITY.name}
        </span>
        {tagline ? (
          <span
            className={`mt-1 font-sans font-normal whitespace-nowrap text-[#F5F0E8] uppercase [text-align-last:justify] ${
              header
                ? 'hidden text-[5.5px] tracking-[0.06em] min-[400px]:block md:hidden 2xl:block'
                : 'text-[8px] tracking-[0.08em]'
            }`}
          >
            {tagline}
          </span>
        ) : null}
      </span>
    </div>
  );

  if (onClick) {
    return (
      <a
        href="/"
        aria-label={tr('AFROPINAS Home')}
        onClick={(e) => {
          e.preventDefault();
          onClick();
        }}
        className="inline-flex shrink-0 items-center transition-opacity hover:opacity-90"
      >
        {content}
      </a>
    );
  }

  return content;
}

interface BrandWordmarkProps {
  href?: string;
  onClick?: () => void;
  className?: string;
}

export function BrandWordmark({ href = '/', onClick, className = '' }: BrandWordmarkProps) {
  return (
    <a
      href={href}
      onClick={(event) => {
        if (onClick) {
          event.preventDefault();
          onClick();
        }
      }}
      className={`font-display text-xl font-semibold tracking-[0.18em] text-[#E8C97E] transition-colors duration-150 hover:text-[#FFFFFF] whitespace-nowrap shrink-0 ${className}`}
    >
      {BRAND_IDENTITY.name}
    </a>
  );
}
