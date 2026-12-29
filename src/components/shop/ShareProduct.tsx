import { Check, Link2, Mail, Share2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { tr } from '../../lib/i18n';
import { NETWORK_ICONS } from './networkIcons';

/** What can be shared: a product of the shop, or a style of the salon. */
export interface Shareable {
  name: string;
  price?: string;
  imageSrc: string;
  /** Address on the site, without the domain. */
  url: string;
}

interface Network {
  id: keyof typeof NETWORK_ICONS;
  label: string;
  href: string;
  /** Opens an app that only phones have. */
  phoneOnly?: boolean;
}

function networksFor(product: Shareable, url: string): Network[] {
  const text = [product.name, product.price].filter(Boolean).join(' · ');
  const u = encodeURIComponent(url);
  const message = encodeURIComponent(`${text}\n${url}`);
  const picture = encodeURIComponent(new URL(product.imageSrc, url).href);
  return [
    { id: 'facebook', label: 'Facebook', href: `https://www.facebook.com/sharer/sharer.php?u=${u}` },
    { id: 'messenger', label: 'Messenger', href: `fb-messenger://share/?link=${u}`, phoneOnly: true },
    { id: 'whatsapp', label: 'WhatsApp', href: `https://wa.me/?text=${message}` },
    { id: 'viber', label: 'Viber', href: `viber://forward?text=${message}`, phoneOnly: true },
    { id: 'telegram', label: 'Telegram', href: `https://t.me/share/url?url=${u}&text=${encodeURIComponent(text)}` },
    { id: 'x', label: 'X', href: `https://twitter.com/intent/tweet?url=${u}&text=${encodeURIComponent(text)}` },
    { id: 'pinterest', label: 'Pinterest', href: `https://www.pinterest.com/pin/create/button/?url=${u}&media=${picture}&description=${encodeURIComponent(text)}` },
  ];
}

const buttonClass =
  'inline-flex h-11 min-w-11 cursor-pointer items-center justify-center gap-2 rounded-full border border-[#D4AA56]/45 bg-[#0A0806] px-3 text-xs font-medium text-[#E8C97E] transition-colors hover:border-[#E8C97E] hover:bg-[#D4AA56]/10 hover:text-[#FFFFFF]';

/** Buttons that share the address of a product or a style. */
export function ShareButtons({ product }: { product: Shareable }) {
  const [copied, setCopied] = useState(false);
  const [failed, setFailed] = useState(false);
  const url = `${window.location.origin}${product.url}`;
  const onPhone = window.matchMedia('(pointer: coarse)').matches;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setFailed(true);
    }
  };

  return (
    <div>
      <div className="flex flex-wrap gap-2.5">
        {networksFor(product, url)
          .filter((network) => onPhone || !network.phoneOnly)
          .map((network) => (
            <a
              key={network.id}
              href={network.href}
              {...(network.phoneOnly ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
              aria-label={tr('Share on {0}', network.label)}
              title={network.label}
              className={buttonClass}
            >
              <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="currentColor" aria-hidden="true">
                <path d={NETWORK_ICONS[network.id]} />
              </svg>
            </a>
          ))}
        <a
          href={`mailto:?subject=${encodeURIComponent(product.name)}&body=${encodeURIComponent(url)}`}
          aria-label={tr('Share on {0}', 'Email')}
          title="Email"
          className={buttonClass}
        >
          <Mail className="h-4.5 w-4.5" aria-hidden="true" />
        </a>
        <button type="button" onClick={() => void copy()} className={buttonClass}>
          {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Link2 className="h-4 w-4" aria-hidden="true" />}
          <span aria-live="polite">{copied ? tr('Link copied') : tr('Copy link')}</span>
        </button>
        {typeof navigator.share === 'function' ? (
          <button
            type="button"
            // Closing the phone's own share sheet is not an error.
            onClick={() => void navigator.share({ title: product.name, url }).catch(() => undefined)}
            className={buttonClass}
          >
            <Share2 className="h-4 w-4" aria-hidden="true" />
            {tr('More apps')}
          </button>
        ) : null}
      </div>
      {failed ? (
        <input
          readOnly
          value={url}
          aria-label={tr('Copy link')}
          onFocus={(event) => event.target.select()}
          className="mt-3 w-full rounded-[4px] border border-[#D4AA56]/45 bg-[#14100B] px-3 py-2 text-base text-[#FFFFFF]"
        />
      ) : null}
    </div>
  );
}

export function ShareDialog({
  product,
  title = tr('Share this product'),
  onClose,
}: {
  product: Shareable;
  title?: string;
  onClose: () => void;
}) {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="share-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[70] flex items-end justify-center bg-black/80 p-3 backdrop-blur-sm sm:items-center"
    >
      <div className="w-full max-w-md rounded-[8px] border border-[#D4AA56]/45 bg-[#0A0806] p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h2 id="share-title" className="font-display text-2xl">
              {title}
            </h2>
            <p className="mt-1 line-clamp-2 text-xs text-[#D0C8BC]">{product.name}</p>
          </div>
          <button
            type="button"
            autoFocus
            onClick={onClose}
            aria-label={tr('Close')}
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#D4AA56]/45 text-[#E8C97E] hover:text-[#FFFFFF]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
        <div className="mt-5">
          <ShareButtons product={product} />
        </div>
      </div>
    </div>
  );
}
