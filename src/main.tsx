import { lazy, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { ClientStoreProvider } from './context/ClientStoreContext.tsx';
import { loadSiteContent } from './data/siteContent.ts';
import { t } from './data/siteTexts.ts';
import './index.css';

const AdminApp = lazy(() => import('./admin/AdminApp.tsx'));
const root = createRoot(document.getElementById('root')!);

if (/^\/admin(\/|$)/.test(window.location.pathname)) {
  document.title = 'AFROPINAS · Administration';
  // The admin area is light, unlike the website.
  document.documentElement.style.colorScheme = 'light';
  document.body.style.backgroundColor = '#FFF8E6';
  root.render(
    <Suspense fallback={null}>
      <AdminApp />
    </Suspense>,
  );
} else {
  // Pages read the saved content directly, so it must be there before rendering.
  loadSiteContent().then(() => {
    document.title = t('seo.title');
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', t('seo.description'));
    root.render(
      <ClientStoreProvider>
        <App />
      </ClientStoreProvider>,
    );
  });
}
