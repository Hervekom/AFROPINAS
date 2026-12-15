import { ExternalLink, LogOut } from 'lucide-react';
import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { supabase } from '../lib/supabase';
import { CollectionPanel } from './CollectionPanel';
import { COLLECTION_CONFIGS } from './collections';
import { InboxPanel } from './InboxPanel';
import { TextsPanel } from './TextsPanel';
import { db } from './api';
import { Button, Loading, Notice, PanelHeader, TextField } from './ui';

type Access = 'checking' | 'signed-out' | 'not-admin' | 'not-ready' | 'admin';

const TABS = [
  { id: 'reservations', label: 'Réservations' },
  { id: 'messages', label: 'Messages' },
  ...COLLECTION_CONFIGS.map((config) => ({ id: config.name, label: config.label })),
  { id: 'texts', label: 'Textes et images' },
  { id: 'password', label: 'Mot de passe' },
];

export default function AdminApp() {
  const [userId, setUserId] = useState<string | null | undefined>(undefined);
  const [access, setAccess] = useState<Access>('checking');

  useEffect(() => {
    if (!supabase) return;
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setUserId(session?.user.id ?? null);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!supabase || userId === undefined) return;
    if (userId === null) {
      setAccess('signed-out');
      return;
    }
    let cancelled = false;
    setAccess('checking');
    // The database enforces the same rule on every read and change.
    supabase.rpc('is_admin').then(({ data, error }) => {
      if (cancelled) return;
      if (error) console.error('Could not check the admin role:', error.message);
      setAccess(error ? 'not-ready' : data === true ? 'admin' : 'not-admin');
    });
    return () => {
      cancelled = true;
    };
  }, [userId]);

  if (!supabase) {
    return (
      <Centered>
        <Notice tone="error">
          La base de données n’est pas configurée. L’espace admin ne peut pas fonctionner sans elle.
        </Notice>
      </Centered>
    );
  }
  if (access === 'admin') return <Dashboard />;
  if (access === 'checking') {
    return (
      <Centered>
        <Loading />
      </Centered>
    );
  }
  if (access === 'signed-out') return <SignInForm />;
  return (
    <Centered>
      <h1 className="mb-4 font-display text-3xl text-[#FFFFFF]">Accès refusé</h1>
      <Notice tone="error">
        {access === 'not-admin'
          ? 'Ce compte n’est pas administrateur du site.'
          : 'Vos droits n’ont pas pu être vérifiés. Vérifiez votre connexion et que la base de données est à jour, puis rechargez la page.'}
      </Notice>
      <Button className="mt-5" onClick={() => void db().auth.signOut({ scope: 'local' })}>
        Se connecter avec un autre compte
      </Button>
    </Centered>
  );
}

function Centered({ children }: { children: React.ReactNode }) {
  return (
    <main className="flex min-h-screen items-center justify-center px-5 py-10">
      <div className="w-full max-w-sm">{children}</div>
    </main>
  );
}

function SignInForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!email.trim() || !password) {
      setError('Entrez votre e-mail et votre mot de passe.');
      return;
    }
    setBusy(true);
    setError('');
    const { error: signInError } = await db().auth.signInWithPassword({
      email: email.trim().toLowerCase(),
      password,
    });
    if (!signInError) return;
    setBusy(false);
    if (signInError.code === 'invalid_credentials') {
      setError('E-mail ou mot de passe incorrect.');
    } else {
      console.error('Sign-in failed:', signInError.message);
      setError('La connexion a échoué. Vérifiez votre connexion internet, puis réessayez.');
    }
  };

  return (
    <Centered>
      <h1 className="font-display text-4xl font-medium text-[#E8C97E]">AFROPINAS</h1>
      <p className="mt-1 mb-7 text-sm text-[#D0C8BC]">Espace d’administration du site</p>
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <TextField label="E-mail" type="email" autoComplete="username" value={email} onChange={setEmail} />
        <TextField
          label="Mot de passe"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={setPassword}
        />
        {error ? <Notice tone="error">{error}</Notice> : null}
        <Button type="submit" tone="primary" className="w-full" disabled={busy}>
          {busy ? 'Connexion…' : 'Se connecter'}
        </Button>
      </form>
    </Centered>
  );
}

function Dashboard() {
  const [tab, setTab] = useState(() => {
    const hash = window.location.hash.slice(1);
    return TABS.some((item) => item.id === hash) ? hash : TABS[0].id;
  });
  const [dirty, setDirty] = useState(false);
  const handleDirtyChange = useCallback((value: boolean) => setDirty(value), []);
  const collection = COLLECTION_CONFIGS.find((config) => config.name === tab);

  useEffect(() => {
    if (!dirty) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [dirty]);

  const canLeave = () =>
    !dirty || window.confirm('Quitter sans enregistrer vos modifications ?');

  const openTab = (id: string) => {
    if (id === tab || !canLeave()) return;
    window.history.replaceState({}, '', `#${id}`);
    window.scrollTo({ top: 0 });
    setTab(id);
  };

  return (
    <div className="min-h-screen bg-[#050403] text-[#FAF6EE] lg:grid lg:grid-cols-[230px_1fr]">
      <aside className="border-b border-[#D4AA56]/25 bg-[#0B0907] lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:overflow-y-auto lg:border-r lg:border-b-0">
        <div className="flex items-center justify-between gap-3 px-4 py-3 lg:block lg:px-5 lg:py-6">
          <p className="font-display text-xl font-medium text-[#E8C97E] sm:text-2xl">AFROPINAS</p>
          <div className="flex items-center gap-3 text-sm text-[#D0C8BC] lg:mt-3 lg:flex-col lg:items-start lg:gap-1">
            <a
              href="/"
              target="_blank"
              rel="noopener"
              className="inline-flex min-h-9 items-center gap-1.5 whitespace-nowrap hover:text-[#E8C97E]"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              Voir le site
            </a>
            <button
              type="button"
              onClick={() => {
                if (canLeave()) void db().auth.signOut({ scope: 'local' });
              }}
              className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 hover:text-[#E8C97E]"
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              Déconnexion
            </button>
          </div>
        </div>
        <nav
          aria-label="Administration"
          className="flex gap-1 overflow-x-auto px-3 pb-3 lg:flex-col lg:overflow-visible lg:pb-6"
        >
          {TABS.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-current={item.id === tab ? 'page' : undefined}
              onClick={() => openTab(item.id)}
              className={`min-h-10 shrink-0 cursor-pointer rounded-[3px] px-3 py-2 text-left text-sm whitespace-nowrap transition-colors ${
                item.id === tab
                  ? 'bg-[#D4AA56]/18 font-medium text-[#E8C97E]'
                  : 'text-[#D0C8BC] hover:bg-[#FAF6EE]/6 hover:text-[#FFFFFF]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </aside>

      <main className="w-full max-w-4xl min-w-0 px-4 py-7 sm:px-8 lg:py-10">
        {tab === 'reservations' ? (
          <InboxPanel key={tab} table="reservations" />
        ) : tab === 'messages' ? (
          <InboxPanel key={tab} table="contact_messages" />
        ) : tab === 'texts' ? (
          <TextsPanel onDirtyChange={handleDirtyChange} />
        ) : collection ? (
          <CollectionPanel key={tab} config={collection} onDirtyChange={handleDirtyChange} />
        ) : (
          <PasswordPanel />
        )}
      </main>
    </div>
  );
}

function PasswordPanel() {
  const [password, setPassword] = useState('');
  const [again, setAgain] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setSuccess(false);
    if (password.length < 10) {
      setError('Choisissez un mot de passe d’au moins 10 caractères.');
      return;
    }
    if (password !== again) {
      setError('Les deux mots de passe sont différents.');
      return;
    }
    setBusy(true);
    setError('');
    const { error: updateError } = await db().auth.updateUser({ password });
    setBusy(false);
    if (updateError) {
      console.error('Could not change the password:', updateError.message);
      setError(
        updateError.code === 'same_password'
          ? 'Ce mot de passe est déjà le vôtre. Choisissez-en un autre.'
          : 'Le changement a échoué. Déconnectez-vous, reconnectez-vous, puis réessayez.',
      );
      return;
    }
    setPassword('');
    setAgain('');
    setSuccess(true);
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-sm space-y-4" noValidate>
      <PanelHeader title="Mot de passe" intro="Le mot de passe de votre compte administrateur." />
      <TextField
        label="Nouveau mot de passe"
        type="password"
        autoComplete="new-password"
        hint="Au moins 10 caractères."
        value={password}
        onChange={setPassword}
      />
      <TextField
        label="Répéter le mot de passe"
        type="password"
        autoComplete="new-password"
        value={again}
        onChange={setAgain}
      />
      {error ? <Notice tone="error">{error}</Notice> : null}
      {success ? <Notice tone="success">Votre mot de passe est changé.</Notice> : null}
      <Button type="submit" tone="primary" disabled={busy}>
        {busy ? 'Enregistrement…' : 'Changer le mot de passe'}
      </Button>
    </form>
  );
}
