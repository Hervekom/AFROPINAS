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
 * display font, so that it stays sharp at any size. Both can be changed in the
 * admin area (image.emblem).
 */
export function BrandLogo({ variant = 'header', onClick, className = '' }: BrandLogoProps) {
  const [imageError, setImageError] = useState(false);
  const header = variant === 'header';

  const content = (
    <div className={`flex items-center ${header ? 'gap-2 sm:gap-2.5' : 'gap-3'} ${className}`}>
      {!imageError ? (
        <img
          src={t('image.emblem')}
          alt=""
          width={header ? 52 : 72}
          height={header ? 40 : 56}
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setImageError(true)}
          className={`${header ? 'h-9 sm:h-10' : 'h-14'} w-auto shrink-0 object-contain`}
        />
      ) : null}
      <span className={`flex flex-col leading-none ${header ? 'md:max-xl:hidden' : ''}`}>
        <span
          className={`font-display font-semibold tracking-[0.14em] text-[#E8C97E] ${
            header ? 'text-lg sm:text-xl xl:text-lg 2xl:text-xl' : 'text-2xl'
          }`}
        >
          {BRAND_IDENTITY.name}
        </span>
        <span
          className={`mt-1 whitespace-nowrap tracking-[0.12em] text-[#A8916A] uppercase ${
            header ? 'hidden text-[8px] min-[400px]:block md:hidden 2xl:block' : 'text-[9px]'
          }`}
        >
          {tr('Barbershop · Wellness · Studio')}
        </span>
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
