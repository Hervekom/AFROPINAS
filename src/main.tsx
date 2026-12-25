import { lazy, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { ClientStoreProvider } from './context/ClientStoreContext.tsx';
import { loadSiteContent, localizeContent, refreshSiteContent } from './data/siteContent.ts';
import { t } from './data/siteTexts.ts';
import { getLang, onLangChange } from './lib/i18n.ts';
import { watchKeyboard } from './lib/keyboard.ts';
import './index.css';

const AdminApp = lazy(() => import('./admin/AdminApp.tsx'));
const root = createRoot(document.getElementById('root')!);

if (/^\/admin(\/|$)/.test(window.location.pathname)) {
  document.title = 'AFROPINAS · Administration';
  // The admin area is light, unlike the website.
  document.documentElement.classList.remove('dark');
  document.documentElement.style.colorScheme = 'light';
  document.body.style.backgroundColor = '#FFF8E6';
  // The admin area has its own language, chosen with its FR | EN buttons.
  let adminVersion = 0;
  const renderAdmin = () =>
    root.render(
      <Suspense fallback={null}>
        <AdminApp key={adminVersion} />
      </Suspense>,
    );
  renderAdmin();
  void import('./admin/i18n.ts').then(({ getAdminLang, onAdminLangChange }) => {
    document.documentElement.lang = getAdminLang();
    onAdminLangChange(() => {
      adminVersion += 1;
      renderAdmin();
    });
  });
} else {
  let version = 0;
  document.documentElement.lang = getLang();
  const render = () => {
    document.title = t('seo.title');
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', t('seo.description'));
    root.render(
      <ClientStoreProvider>
        <App key={version} />
      </ClientStoreProvider>,
    );
  };

  // A visitor who comes back to an open page sees what changed in the meantime,
  // unless that would close a dialog or erase what they are writing.
  const isUnused = () =>
    !document.querySelector('[role="dialog"]') &&
    [...document.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('input, textarea')].every(
      (field) => field.value === '',
    );
  // Pages read the saved content directly, so it is loaded before rendering. On
  // a slow connection it comes later: the page is then drawn again, without
  // closing a dialog or erasing what the visitor is writing.
  void loadSiteContent(() => {
    if (isUnused()) version += 1;
    render();
  }).then(render);
  const refresh = async () => {
    if (document.visibilityState !== 'visible' || !isUnused()) return;
    if (await refreshSiteContent(isUnused)) {
      version += 1;
      render();
    }
  };
  document.addEventListener('visibilitychange', () => void refresh());
  // The whole page is drawn again in the chosen language, at the same place.
  onLangChange(() => {
    const scroll = window.scrollY;
    localizeContent();
    version += 1;
    render();
    window.requestAnimationFrame(() => window.scrollTo({ top: scroll }));
  });
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) void refresh();
  });
}

watchKeyboard();
