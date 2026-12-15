import { useState } from 'react';
import { BRAND_IDENTITY } from '../../data/brand';
import { t } from '../../data/siteTexts';

interface BrandLogoProps {
  variant?: 'header' | 'footer';
  onClick?: () => void;
  className?: string;
}

/**
 * Preserves the original AFROPINAS official emblem and wordmark asset untouched.
 * Feathers the dark background edges cleanly into #050403 without boxy borders.
 */
export function BrandLogo({ variant = 'header', onClick, className = '' }: BrandLogoProps) {
  const [imageError, setImageError] = useState(false);

  const frameClass = variant === 'header' ? 'h-14 w-28 lg:w-36 xl:w-40' : 'h-24 w-56';

  const content = (
    <div className={`relative overflow-hidden bg-[#050403] ${frameClass} ${className}`}>
      {!imageError ? (
        <img
          src={t('image.logo')}
          alt={BRAND_IDENTITY.officialLogoAlt}
          referrerPolicy="no-referrer"
          onError={() => setImageError(true)}
          className="logo-edge-feather h-full w-full scale-[1.22] object-cover object-center"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center px-2 text-center">
          <span className="font-display text-base font-semibold tracking-[0.18em] text-[#E8C97E]">
            {BRAND_IDENTITY.name}
          </span>
        </div>
      )}
    </div>
  );

  if (onClick) {
    return (
      <a
        href="/"
        aria-label="AFROPINAS Home"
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
