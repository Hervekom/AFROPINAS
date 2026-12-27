import { Mail, MessageCircle, Phone, RefreshCw, Trash2 } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import {
  deleteInboxRow,
  errorText,
  listInbox,
  listItems,
  setInboxStatus,
  type MessageRow,
  type ReservationRow,
} from './api';
import { Button, INPUT_CLASS, Loading, Notice, PanelHeader } from './ui';
import { adminLocale, L } from './i18n';
import { DELIVERY_TAG, HOME_SERVICE_TAG } from '../lib/booking';

type InboxTable = 'reservations' | 'contact_messages';

export const STATUS_LABELS: Record<InboxTable, Record<string, string>> = {
  reservations: {
    new: 'Nouvelle',
    confirmed: 'Confirmée',
    completed: 'Terminée',
    cancelled: 'Annulée',
  },
  contact_messages: { new: 'Nouveau', answered: 'Répondu', archived: 'Archivé' },
};

const TYPE_LABELS: Record<ReservationRow['type'], string> = {
  appointment: 'Rendez-vous',
  product: 'Produit',
  bag: 'Panier de produits',
};

interface Entry {
  id: string;
  createdAt: string;
  status: string;
  name: string;
  phone: string;
  email?: string;
  branchId: string;
  heading: string;
  body: string;
  details: string[];
}

function fromReservation(row: ReservationRow): Entry {
  const day = row.preferred_date
    ? new Date(`${row.preferred_date}T00:00`).toLocaleDateString(adminLocale(), {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    : '';
  const notes = row.notes ?? '';
  const atHome = notes.startsWith(HOME_SERVICE_TAG);
  const delivery = notes.startsWith(DELIVERY_TAG);
  const tag = atHome ? HOME_SERVICE_TAG : delivery ? DELIVERY_TAG : '';
  const [address = '', ...rest] = tag ? notes.slice(tag.length).split('\n') : [];
  const note = tag ? rest.join('\n').trim() : notes;
  // Reservations made before the choice of a date have none.
  const products = row.type !== 'appointment' && day !== '';
  const dayLabel = !products ? 'Date souhaitée : {0}' : delivery ? 'Date de livraison : {0}' : 'Date de retrait : {0}';
  return {
    id: row.id,
    createdAt: row.created_at,
    status: row.status,
    name: row.customer_name,
    phone: row.phone,
    branchId: row.branch_id,
    heading: atHome
      ? L('Rendez-vous à domicile')
      : `${L(TYPE_LABELS[row.type])}${products ? ` (${L(delivery ? 'à livrer' : 'à retirer')})` : ''}`,
    body: row.type === 'bag' && row.items?.length ? row.summary.split(' · ')[0] : row.summary,
    details: [
      // The summary of a large bag is cut: the complete list is here.
      ...(row.type === 'bag' && Array.isArray(row.items)
        ? row.items.map((item) => `${item.quantity} × ${item.name}${item.price ? ` · ${item.price}` : ''}`)
        : []),
      day ? L(dayLabel, `${day}${row.time_window ? `, ${row.time_window}` : ''}`) : '',
      tag ? L('Adresse : {0}', address.trim()) : '',
      note ? L('Note : {0}', note) : '',
    ].filter(Boolean),
  };
}

function fromMessage(row: MessageRow): Entry {
  return {
    id: row.id,
    createdAt: row.created_at,
    status: row.status,
    name: row.full_name,
    phone: row.phone,
    email: row.email,
    branchId: row.branch_id,
    heading: row.topic,
    body: row.message,
    details: [],
  };
}

/** Digits for a WhatsApp link. Local Philippine numbers start with a 0. */
function whatsappNumber(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  return digits.startsWith('0') ? `63${digits.slice(1)}` : digits;
}

export function InboxPanel({
  table,
  onNewCount,
}: {
  table: InboxTable;
  onNewCount: (count: number) => void;
}) {
  const [entries, setEntries] = useState<Entry[] | null>(null);
  const [branches, setBranches] = useState<Map<string, string>>(new Map());
  const [filter, setFilter] = useState('all');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const labels = STATUS_LABELS[table];
  const isReservations = table === 'reservations';

  const load = useCallback(async () => {
    setBusy(true);
    setError('');
    try {
      const [rows, branchRows] = await Promise.all([
        table === 'reservations'
          ? listInbox<ReservationRow>(table).then((list) => list.map(fromReservation))
          : listInbox<MessageRow>(table).then((list) => list.map(fromMessage)),
        listItems('branches'),
      ]);
      setEntries(rows);
      setBranches(new Map(branchRows.map((row) => [row.id, String(row.data.city ?? row.id)])));
    } catch (loadError) {
      setError(errorText(loadError));
    } finally {
      setBusy(false);
    }
  }, [table]);

  useEffect(() => {
    void load();
  }, [load]);

  useEffect(() => {
    if (entries) onNewCount(entries.filter((entry) => entry.status === 'new').length);
  }, [entries, onNewCount]);

  const change = async (action: () => Promise<void>, apply: (list: Entry[]) => Entry[]) => {
    setBusy(true);
    setError('');
    try {
      await action();
      setEntries((prev) => (prev ? apply(prev) : prev));
    } catch (actionError) {
      setError(errorText(actionError));
    } finally {
      setBusy(false);
    }
  };

  if (!entries) return error ? <Notice tone="error">{error}</Notice> : <Loading />;

  const shown = filter === 'all' ? entries : entries.filter((entry) => entry.status === filter);

  return (
    <section>
      <PanelHeader
        title={isReservations ? 'Réservations' : 'Messages'}
        intro={
          isReservations
            ? 'Les demandes de rendez-vous et de produits envoyées depuis le site, les plus récentes en premier.'
            : 'Les messages envoyés depuis la page Contact Us, les plus récents en premier.'
        }
        action={
          <Button onClick={() => void load()} disabled={busy}>
            <RefreshCw className={`h-4 w-4 ${busy ? 'animate-spin' : ''}`} aria-hidden="true" />
            {L('Actualiser')}
          </Button>
        }
      />

      <div className="-mx-4 mb-5 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
        {[['all', 'Tout'], ...Object.entries(labels)].map(([status, label]) => {
          const count =
            status === 'all'
              ? entries.length
              : entries.filter((entry) => entry.status === status).length;
          return (
            <button
              key={status}
              type="button"
              aria-pressed={filter === status}
              onClick={() => setFilter(status)}
              className={`min-h-11 shrink-0 cursor-pointer rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
                filter === status
                  ? 'border-[#B07C16] bg-[#F7DF9C] text-[#5C3B00]'
                  : 'border-[#C9962E]/45 bg-[#FFFFFF] text-[#5E4A22] hover:border-[#B07C16]'
              }`}
            >
              {L(label)} <span className="tabular-nums">({count})</span>
            </button>
          );
        })}
      </div>

      {error ? (
        <div className="mb-4">
          <Notice tone="error">{error}</Notice>
        </div>
      ) : null}

      {shown.length === 0 ? (
        <p className="rounded-xl border border-dashed border-[#C9962E]/60 px-5 py-10 text-center text-sm text-[#5E4A22]">
          {isReservations ? L('Aucune réservation ici pour le moment.') : L('Aucun message ici pour le moment.')}
        </p>
      ) : (
        <ul className="space-y-3">
          {shown.map((entry) => (
            <li
              key={entry.id}
              className={`rounded-2xl border bg-[#FFFFFF] p-4 shadow-[0_2px_8px_rgba(138,90,0,0.08)] sm:p-5 ${
                entry.status === 'new' ? 'border-2 border-[#C9962E]' : 'border-[#C9962E]/35'
              }`}
            >
              <div className="items-start justify-between gap-3 sm:flex">
                <div>
                  <p className="text-lg font-semibold text-[#2B1D06]">{entry.name}</p>
                  <p className="text-xs text-[#7A6332]">
                    {entry.heading} · {branches.get(entry.branchId) ?? entry.branchId} · {L('reçu le')}{' '}
                    {new Date(entry.createdAt).toLocaleString(adminLocale(), {
                      dateStyle: 'long',
                      timeStyle: 'short',
                    })}
                  </p>
                </div>
                <div className="mt-3 flex items-center gap-2 sm:mt-0">
                  <select
                    aria-label={L('Statut de la demande de {0}', entry.name)}
                    value={entry.status}
                    disabled={busy}
                    onChange={(event) => {
                      const status = event.target.value;
                      void change(
                        () => setInboxStatus(table, entry.id, status),
                        (list) => list.map((item) => (item.id === entry.id ? { ...item, status } : item)),
                      );
                    }}
                    className={INPUT_CLASS}
                  >
                    {Object.entries(labels).map(([status, label]) => (
                      <option key={status} value={status}>
                        {L(label)}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    aria-label={L('Supprimer la demande de {0}', entry.name)}
                    title={L('Supprimer')}
                    disabled={busy}
                    onClick={() => {
                      if (!window.confirm(L('Supprimer définitivement la demande de {0} ?', entry.name))) return;
                      void change(
                        () => deleteInboxRow(table, entry.id),
                        (list) => list.filter((item) => item.id !== entry.id),
                      );
                    }}
                    className="inline-flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-xl text-[#5E4A22] hover:bg-[#FBEFCF] hover:text-[#B3261E] disabled:opacity-40"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <p className="mt-3 text-sm break-words whitespace-pre-wrap text-[#2B1D06]">{entry.body}</p>
              {entry.details.map((detail) => (
                <p key={detail} className="mt-1 text-sm break-words text-[#5E4A22]">
                  {detail}
                </p>
              ))}

              <div className="mt-4 flex flex-wrap gap-2 text-sm font-medium">
                <a
                  href={`tel:${entry.phone.replace(/[^\d+]/g, '')}`}
                  className="inline-flex min-h-12 grow items-center justify-center gap-2 rounded-xl sm:grow-0 border border-[#C9962E]/70 px-3 text-[#6B4500] hover:bg-[#FBEFCF]"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span className="whitespace-nowrap tabular-nums">{entry.phone}</span>
                </a>
                <a
                  href={`https://wa.me/${whatsappNumber(entry.phone)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 grow items-center justify-center gap-2 rounded-xl sm:grow-0 bg-[#1B7A43] px-3 text-[#FFFFFF] hover:bg-[#145F34]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp
                </a>
                {entry.email ? (
                  <a
                    href={`mailto:${encodeURIComponent(entry.email)}`}
                    className="inline-flex min-h-12 grow items-center justify-center gap-2 rounded-xl sm:grow-0 border border-[#C9962E]/70 px-3 text-[#6B4500] hover:bg-[#FBEFCF] break-all"
                  >
                    <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                    {entry.email}
                  </a>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
