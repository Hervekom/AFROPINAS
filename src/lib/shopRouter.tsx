import { useEffect, useState, type AnchorHTMLAttributes, type MouseEvent } from 'react';

/** Opens an address of the site without reloading the page. */
export function navigateTo(url: string, { replace = false, keepScroll = false } = {}): void {
  if (window.location.pathname + window.location.search !== url) {
    window.history[replace ? 'replaceState' : 'pushState']({}, '', url);
  }
  // The app and its pages listen to this event, as for the Back button.
  window.dispatchEvent(new PopStateEvent('popstate'));
  if (!keepScroll) window.scrollTo({ top: 0, behavior: 'instant' });
}

export function useLocationParts(): { path: string; query: URLSearchParams } {
  const read = () => window.location.pathname + window.location.search;
  const [url, setUrl] = useState(read);
  useEffect(() => {
    const update = () => setUrl(read());
    window.addEventListener('popstate', update);
    return () => window.removeEventListener('popstate', update);
  }, []);
  const [path, search = ''] = url.split('?');
  return { path: path.replace(/\/+$/, '') || '/', query: new URLSearchParams(search) };
}

/** A real link, so that it can be opened in a new tab, that does not reload the page. */
export function SiteLink({
  href,
  onClick,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();
    navigateTo(href);
  };
  return <a href={href} onClick={handleClick} {...props} />;
}
