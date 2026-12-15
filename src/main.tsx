import { lazy, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { ClientStoreProvider } from './context/ClientStoreContext.tsx';
import { loadSiteContent, refreshSiteContent } from './data/siteContent.ts';
import { t } from './data/siteTexts.ts';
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
  root.render(
    <Suspense fallback={null}>
      <AdminApp />
    </Suspense>,
  );
} else {
  let version = 0;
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

  // Pages read the saved content directly, so it must be there before rendering.
  loadSiteContent().then(render);

  // A visitor who comes back to an open page sees what changed in the meantime,
  // unless that would close a dialog or erase what they are writing.
  const isUnused = () =>
    !document.querySelector('[role="dialog"]') &&
    [...document.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('input, textarea')].every(
      (field) => field.value === '',
    );
  const refresh = async () => {
    if (document.visibilityState !== 'visible' || !isUnused()) return;
    if (await refreshSiteContent(isUnused)) {
      version += 1;
      render();
    }
  };
  document.addEventListener('visibilitychange', () => void refresh());
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) void refresh();
  });
}

watchKeyboard();
