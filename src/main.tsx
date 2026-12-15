import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { ClientStoreProvider } from './context/ClientStoreContext.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <ClientStoreProvider>
    <App />
  </ClientStoreProvider>,
);
