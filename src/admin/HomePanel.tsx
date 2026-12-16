import { CalendarDays, ChevronRight, ImagePlus, LogOut, Mail, Plus, Type, type LucideIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
import { errorText, listInbox, type ReservationRow } from './api';
import { Badge, Loading, Notice } from './ui';
import { adminLocale, L } from './i18n';

type OpenTab = (id: string, startWithNew?: boolean) => void;

const CARD =
  'cursor-pointer rounded-2xl border border-[#C9962E]/45 bg-[#FFFFFF] text-left shadow-[0_2px_8px_rgba(138,90,0,0.08)] transition-colors hover:border-[#B07C16] hover:bg-[#FFFCF2]';

function IconDisc({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <span className="btn-gold-metallic flex h-11 w-11 shrink-0 items-center justify-center rounded-full">
      <Icon className="h-5 w-5" aria-hidden="true" />
    </span>
  );
}

const SHORTCUTS: Array<{ label: string; icon: LucideIcon; tab: string; startWithNew: boolean }> = [
  { label: 'Ajouter un produit', icon: Plus, tab: 'products', startWithNew: true },
  { label: 'Ajouter une photo à la galerie', icon: ImagePlus, tab: 'gallery', startWithNew: true },
  { label: 'Changer un texte, une image ou le téléphone', icon: Type, tab: 'texts', startWithNew: false },
];

export function HomePanel({
  newReservations,
  newMessages,
  onOpen,
}: {
  newReservations: number;
  newMessages: number;
  onOpen: OpenTab;
}) {
  const [latest, setLatest] = useState<ReservationRow[] | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;
    listInbox<ReservationRow>('reservations', 3)
      .then((rows) => !cancelled && setLatest(rows))
      .catch((loadError: unknown) => !cancelled && setError(errorText(loadError)));
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="space-y-8">
      <section>
        <h1 className="mb-4 font-display text-3xl font-semibold text-[#2B1D06]">{L('Bonjour !')}</h1>
        <div className="grid grid-cols-2 gap-3">
          {[
            { id: 'reservations', icon: CalendarDays, count: newReservations, label: 'à traiter', title: 'Réservations' },
            { id: 'messages', icon: Mail, count: newMessages, label: 'à lire', title: 'Messages' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onOpen(item.id)}
              className="gold-header cursor-pointer rounded-2xl p-4 text-left text-[#2B1D06] shadow-[0_4px_14px_rgba(138,90,0,0.28)] sm:p-5"
            >
              <item.icon className="h-6 w-6" aria-hidden="true" />
              <span className="mt-3 block text-4xl leading-none font-semibold tabular-nums">{item.count}</span>
              <span className="mt-1.5 block text-sm font-semibold">{L(item.title)}</span>
              <span className="block text-sm">{L(item.label)}</span>
            </button>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-lg font-semibold text-[#2B1D06]">{L('Que voulez-vous faire ?')}</h2>
        <div className="space-y-3">
          {SHORTCUTS.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => onOpen(item.tab, item.startWithNew)}
              className={`${CARD} flex w-full items-center gap-4 p-3.5`}
            >
              <IconDisc icon={item.icon} />
              <span className="flex-1 text-base font-medium text-[#2B1D06]">{L(item.label)}</span>
              <ChevronRight className="h-5 w-5 shrink-0 text-[#A06C0A]" aria-hidden="true" />
            </button>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-lg font-semibold text-[#2B1D06]">{L('Dernières réservations')}</h2>
        {error ? (
          <Notice tone="error">{error}</Notice>
        ) : !latest ? (
          <Loading />
        ) : latest.length === 0 ? (
          <p className="text-sm text-[#5E4A22]">
            {L('Aucune réservation pour le moment. Elles apparaîtront ici dès la première demande.')}
          </p>
        ) : (
          <ul className="space-y-3">
            {latest.map((row) => (
              <li key={row.id}>
                <button
                  type="button"
                  onClick={() => onOpen('reservations')}
                  className={`${CARD} flex w-full items-center gap-3 p-4`}
                >
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold text-[#2B1D06]">{row.customer_name}</span>
                    <span className="mt-0.5 block truncate text-sm text-[#7A6332]">{row.summary}</span>
                  </span>
                  {row.status === 'new' ? (
                    <span className="rounded-full bg-[#F7DF9C] px-3 py-1 text-xs font-semibold text-[#5C3B00]">
                      {L('Nouvelle')}
                    </span>
                  ) : null}
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

/** Every section as a large tile, for phones. */
export function MenuPanel({
  items,
  badges,
  onOpen,
  onSignOut,
}: {
  items: Array<{ id: string; label: string; description: string; icon: LucideIcon }>;
  badges: Record<string, number>;
  onOpen: OpenTab;
  onSignOut: () => void;
}) {
  return (
    <section>
      <h1 className="mb-4 font-display text-3xl font-semibold text-[#2B1D06]">{L('Menu')}</h1>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {items.map((item) => (
          <button key={item.id} type="button" onClick={() => onOpen(item.id)} className={`${CARD} flex flex-col p-4`}>
            <span className="flex items-start justify-between self-stretch">
              <IconDisc icon={item.icon} />
              <Badge count={badges[item.id]} />
            </span>
            <span className="mt-3 block text-base leading-tight font-semibold text-[#2B1D06]">{L(item.label)}</span>
            <span className="mt-1 block text-sm leading-snug text-[#7A6332]">{L(item.description)}</span>
          </button>
        ))}
      </div>
      <button
        type="button"
        onClick={onSignOut}
        className="mt-6 flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#C9962E]/70 bg-[#FFFFFF] text-sm font-medium text-[#2B1D06]"
      >
        <LogOut className="h-5 w-5" aria-hidden="true" />
        {L('Déconnexion')}
      </button>
    </section>
  );
}
