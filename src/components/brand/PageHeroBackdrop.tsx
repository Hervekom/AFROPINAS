import { t } from '../../data/siteTexts';

/**
 * Renders the arched collage backdrop from the official AFROPINAS logo banner
 * behind inner page hero headers, paired with a measured contrast scrim so
 * white and champagne-gold headings remain sharply legible.
 */
export function PageHeroBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <img
                  loading="lazy"
                  decoding="async"
        src={t('image.logo')}
        alt=""
        referrerPolicy="no-referrer"
        className="h-full w-full object-cover object-center opacity-55"
      />
      <div className="page-hero-logo-scrim absolute inset-0" />
      <div className="hero-ambient-glow absolute inset-0" />
    </div>
  );
}
