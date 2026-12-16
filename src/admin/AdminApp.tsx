import {
  CalendarDays,
  ChartColumn,
  ExternalLink,
  History,
  House,
  Images,
  KeyRound,
  LayoutGrid,
  LogOut,
  Mail,
  MapPin,
  Menu,
  MessageSquareHeart,
  Scissors,
  ShoppingBag,
  Sparkles,
  Star,
  Type,
  Users,
  Palette,
  Video,
  type LucideIcon,
} from 'lucide-react';
import { useCallback, useEffect, useState, type FormEvent } from 'react';
import type { CollectionName } from '../data/siteContent';
import { supabase } from '../lib/supabase';
import { CollectionPanel } from './CollectionPanel';
import { COLLECTION_CONFIGS } from './collections';
import { HomePanel, MenuPanel } from './HomePanel';
import { InboxPanel } from './InboxPanel';
import { JournalPanel } from './JournalPanel';
import { ReviewsPanel } from './ReviewsPanel';
import { TextsPanel } from './TextsPanel';
import { countNew, db } from './api';
import { getAdminLang, L, setAdminLang, type AdminLang } from './i18n';
import { Badge, Button, Loading, Notice, PanelHeader, TextField } from './ui';

type Access = 'checking' | 'signed-out' | 'not-admin' | 'not-ready' | 'admin';

interface Tab {
  id: string;
  label: string;
  icon: LucideIcon;
  description: string;
}

const COLLECTION_TABS: Record<CollectionName, Pick<Tab, 'icon' | 'description'>> = {
  products: { icon: ShoppingBag, description: 'Photos, prix, descriptions' },
  services: { icon: Scissors, description: 'Vos prestations' },
  gallery: { icon: Images, description: 'Vos réalisations' },
  testimonials: { icon: Star, description: 'Ceux que vous gérez' },
  branches: { icon: MapPin, description: 'Vos salons' },
  showcase: { icon: LayoutGrid, description: 'Les six cartes' },
  trust: { icon: Sparkles, description: 'La bande dorée' },
  metrics: { icon: ChartColumn, description: 'Clients, années…' },
  team: { icon: Users, description: 'Portraits de l’équipe' },
  videos: { icon: Video, description: 'Vos vidéos du salon' },
  styles: { icon: Palette, description: 'Les styles de vos services, en photos' },
};

const HOME: Tab = { id: 'home', label: 'Accueil', icon: House, description: '' };
const MENU: Tab = { id: 'menu', label: 'Menu', icon: Menu, description: '' };
const RESERVATIONS: Tab = {
  id: 'reservations',
  label: 'Réservations',
  icon: CalendarDays,
  description: 'Les demandes reçues',
};
const MESSAGES: Tab = { id: 'messages', label: 'Messages', icon: Mail, description: 'Les questions reçues' };
const REVIEWS: Tab = {
  id: 'reviews',
  label: 'Avis reçus',
  icon: MessageSquareHeart,
  description: 'À valider avant publication',
};
const JOURNAL: Tab = { id: 'journal', label: 'Journal', icon: History, description: 'Qui a fait quoi, et quand' };
const TEXTS: Tab = {
  id: 'texts',
  label: 'Textes et images',
  icon: Type,
  description: 'Pages, logo, téléphone',
};
const PASSWORD: Tab = { id: 'password', label: 'Mot de passe', icon: KeyRound, description: 'Votre accès' };
const CONTENT: Tab[] = [
  ...COLLECTION_CONFIGS.map((config) => ({
    id: config.name,
    label: config.label,
    ...COLLECTION_TABS[config.name],
  })),
  TEXTS,
];
const SECTIONS: Tab[] = [RESERVATIONS, MESSAGES, REVIEWS, ...CONTENT, JOURNAL, PASSWORD];
const SIDEBAR: Tab[] = [HOME, ...SECTIONS];
const BOTTOM_BAR: Tab[] = [HOME, RESERVATIONS, MESSAGES, CONTENT[0], MENU];
const TAB_IDS = [...SIDEBAR, MENU].map((item) => item.id);

function tabFromAddress(): string {
  const hash = window.location.hash.slice(1);
  return TAB_IDS.includes(hash) ? hash : HOME.id;
}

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
          {L('La base de données n’est pas configurée. L’espace admin ne peut pas fonctionner sans elle.')}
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
      <h1 className="mb-4 font-display text-3xl text-[#2B1D06]">{L('Accès refusé')}</h1>
      <Notice tone="error">
        {access === 'not-admin'
          ? L('Ce compte n’est pas administrateur du site.')
          : L('Vos droits n’ont pas pu être vérifiés. Vérifiez votre connexion et que la base de données est à jour, puis rechargez la page.')}
      </Notice>
      <Button className="mt-5" onClick={() => void db().auth.signOut({ scope: 'local' })}>
        Se connecter avec un autre compte
      </Button>
    </Centered>
  );
}

function Centered({ children }: { children: React.ReactNode }) {
  return (
    <main className="gold-header flex min-h-screen items-center justify-center px-4 py-10 text-[#2B1D06]">
      <div className="w-full max-w-sm rounded-3xl bg-[#FFFFFF] p-6 shadow-[0_12px_40px_rgba(90,58,0,0.35)] sm:p-8">
        <div className="mb-5 flex justify-end">
          <AdminLanguageSwitch />
        </div>
        {children}
      </div>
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
      setError(L('Entrez votre e-mail et votre mot de passe.'));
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
      setError(L('E-mail ou mot de passe incorrect.'));
    } else {
      console.error('Sign-in failed:', signInError.message);
      setError(L('La connexion a échoué. Vérifiez votre connexion internet, puis réessayez.'));
    }
  };

  return (
    <Centered>
      <h1 className="font-display text-4xl font-medium text-[#8A5A00]">AFROPINAS</h1>
      <p className="mt-1 mb-7 text-sm text-[#5E4A22]">{L('Espace d’administration du site')}</p>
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
          {busy ? L('Connexion…') : L('Se connecter')}
        </Button>
      </form>
    </Centered>
  );
}

function Dashboard() {
  // The visit number reopens a list when its tab is chosen again.
  const [view, setView] = useState(() => ({ tab: tabFromAddress(), startWithNew: false, visit: 0 }));
  const [newReservations, setNewReservations] = useState(0);
  const [newMessages, setNewMessages] = useState(0);
  const [newReviews, setNewReviews] = useState(0);
  const [dirty, setDirty] = useState(false);
  const { tab } = view;
  const collection = COLLECTION_CONFIGS.find((config) => config.name === tab);
  const badges: Record<string, number> = {
    reservations: newReservations,
    messages: newMessages,
    reviews: newReviews,
  };

  useEffect(() => {
    void countNew('reservations').then(setNewReservations);
    void countNew('contact_messages').then(setNewMessages);
    void countNew('reviews').then(setNewReviews);
  }, []);

  useEffect(() => {
    if (!dirty) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [dirty]);

  const canLeave = useCallback(
    () => !dirty || window.confirm(L('Quitter sans enregistrer vos modifications ?')),
    [dirty],
  );

  const show = useCallback((id: string, startWithNew = false) => {
    window.scrollTo({ top: 0 });
    setView((prev) => ({ tab: id, startWithNew, visit: prev.visit + 1 }));
  }, []);

  useEffect(() => {
    const handleBack = () => {
      if (canLeave()) show(tabFromAddress());
      else window.history.pushState({}, '', `#${tab}`);
    };
    window.addEventListener('popstate', handleBack);
    return () => window.removeEventListener('popstate', handleBack);
  }, [canLeave, show, tab]);

  const openTab = (id: string, startWithNew = false) => {
    if (!canLeave()) return;
    if (id !== tab) window.history.pushState({}, '', `#${id}`);
    show(id, startWithNew);
  };

  const signOut = () => {
    if (canLeave()) void db().auth.signOut({ scope: 'local' });
  };

  return (
    <div className="min-h-screen bg-[#FFF8E6] text-[#2B1D06] lg:grid lg:grid-cols-[250px_1fr]">
      <header className="gold-header sticky top-0 z-20 flex items-center justify-between gap-3 px-4 py-2 shadow-[0_2px_10px_rgba(138,90,0,0.3)] lg:hidden">
        <p className="font-display text-2xl font-semibold text-[#2B1D06]">AFROPINAS</p>
        <div className="flex items-center gap-2">
          <AdminLanguageSwitch canLeave={canLeave} />
          <SiteLink />
        </div>
      </header>

      <aside className="gold-header hidden lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:overflow-y-auto">
        <div className="px-5 pt-6 pb-4">
          <p className="mb-3 font-display text-3xl font-semibold text-[#2B1D06]">AFROPINAS</p>
          <div className="flex flex-wrap items-center gap-2">
            <SiteLink />
            <AdminLanguageSwitch canLeave={canLeave} />
          </div>
        </div>
        <nav aria-label="Administration" className="flex flex-1 flex-col gap-1 px-3 pb-6">
          {SIDEBAR.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-current={item.id === tab ? 'page' : undefined}
              onClick={() => openTab(item.id)}
              className={`flex min-h-11 cursor-pointer items-center gap-3 rounded-xl px-3 py-2 text-left text-sm font-medium transition-colors ${
                item.id === tab
                  ? 'bg-[#2B1D06] text-[#F7DF9C]'
                  : 'text-[#2B1D06] hover:bg-[#FFFFFF]/40'
              }`}
            >
              <item.icon className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span className="flex-1">{L(item.label)}</span>
              <Badge count={badges[item.id]} />
            </button>
          ))}
          <button
            type="button"
            onClick={signOut}
            className="mt-auto flex min-h-11 cursor-pointer items-center gap-3 rounded-xl px-3 py-2 text-left text-sm font-medium text-[#2B1D06] hover:bg-[#FFFFFF]/40"
          >
            <LogOut className="h-5 w-5" aria-hidden="true" />
            {L('Déconnexion')}
          </button>
        </nav>
      </aside>

      <main className="w-full max-w-4xl min-w-0 px-4 pt-6 pb-24 sm:px-8 lg:py-10">
        {tab === 'home' ? (
          <HomePanel newReservations={newReservations} newMessages={newMessages} onOpen={openTab} />
        ) : tab === 'menu' ? (
          <MenuPanel items={SECTIONS} badges={badges} onOpen={openTab} onSignOut={signOut} />
        ) : tab === 'reservations' ? (
          <InboxPanel key={view.visit} table="reservations" onNewCount={setNewReservations} />
        ) : tab === 'messages' ? (
          <InboxPanel key={view.visit} table="contact_messages" onNewCount={setNewMessages} />
        ) : tab === 'reviews' ? (
          <ReviewsPanel key={view.visit} onNewCount={setNewReviews} />
        ) : tab === 'journal' ? (
          <JournalPanel key={view.visit} />
        ) : tab === 'texts' ? (
          <TextsPanel key={view.visit} onDirtyChange={setDirty} />
        ) : collection ? (
          <CollectionPanel
            key={view.visit}
            config={collection}
            startWithNew={view.startWithNew}
            onDirtyChange={setDirty}
          />
        ) : (
          <PasswordPanel />
        )}
      </main>

      <nav
        aria-label={L('Menu principal')}
        className="fixed inset-x-0 bottom-0 z-20 grid h-17 grid-cols-5 border-t-2 border-[#C9962E] bg-[#FFFFFF] shadow-[0_-3px_12px_rgba(138,90,0,0.18)] lg:hidden"
      >
        {BOTTOM_BAR.map((item) => {
          const active =
            item.id === tab || (item === MENU && !BOTTOM_BAR.some((entry) => entry.id === tab));
          return (
            <button
              key={item.id}
              type="button"
              aria-current={active ? 'page' : undefined}
              onClick={() => openTab(item.id)}
              className={`flex min-w-0 cursor-pointer flex-col items-center justify-center gap-0.5 text-[11px] font-semibold ${
                active ? 'text-[#2B1D06]' : 'text-[#7A6332]'
              }`}
            >
              <span
                className={`relative flex h-8 w-13 items-center justify-center rounded-full ${
                  active ? 'btn-gold-metallic' : ''
                }`}
              >
                <item.icon className="h-5 w-5" aria-hidden="true" />
                <span className="absolute -top-1 -right-1">
                  <Badge count={badges[item.id]} />
                </span>
              </span>
              <span className="max-w-full truncate">{L(item.label)}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}

function SiteLink() {
  return (
    <a
      href="/"
      target="_blank"
      rel="noopener"
      className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#2B1D06] px-4 text-sm font-medium whitespace-nowrap text-[#F7DF9C] hover:bg-[#46300B]"
    >
      <ExternalLink className="h-4 w-4" aria-hidden="true" />
      {L('Voir le site')}
    </a>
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
      setError(L('Choisissez un mot de passe d’au moins 10 caractères.'));
      return;
    }
    if (password !== again) {
      setError(L('Les deux mots de passe sont différents.'));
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
          ? L('Ce mot de passe est déjà le vôtre. Choisissez-en un autre.')
          : L('Le changement a échoué. Déconnectez-vous, reconnectez-vous, puis réessayez.'),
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
        {busy ? L('Enregistrement…') : L('Changer le mot de passe')}
      </Button>
    </form>
  );
}

const ADMIN_LANGS: Array<{ lang: AdminLang; label: string; name: string }> = [
  { lang: 'fr', label: 'FR', name: 'Français' },
  { lang: 'en', label: 'EN', name: 'English' },
];

/** FR | EN buttons. The admin area is drawn again in the chosen language. */
function AdminLanguageSwitch({ canLeave = () => true }: { canLeave?: () => boolean }) {
  const current = getAdminLang();
  return (
    <div
      role="group"
      aria-label={L('Langue de l’administration')}
      className="inline-flex min-h-11 items-center rounded-xl border border-[#2B1D06]/25 bg-[#FFFFFF]/60 p-1"
    >
      {ADMIN_LANGS.map((item) => (
        <button
          key={item.lang}
          type="button"
          lang={item.lang}
          aria-pressed={item.lang === current}
          title={item.name}
          onClick={() => {
            if (item.lang !== current && canLeave()) setAdminLang(item.lang);
          }}
          className={`inline-flex min-h-9 min-w-10 cursor-pointer items-center justify-center rounded-lg px-2 text-xs font-bold tracking-wide ${
            item.lang === current ? 'bg-[#2B1D06] text-[#F7DF9C]' : 'text-[#2B1D06] hover:bg-[#FFFFFF]'
          }`}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
