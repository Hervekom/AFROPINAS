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

type InboxTable = 'reservations' | 'contact_messages';

const STATUS_LABELS: Record<InboxTable, Record<string, string>> = {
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
    ? new Date(`${row.preferred_date}T00:00`).toLocaleDateString('fr-FR', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    : '';
  return {
    id: row.id,
    createdAt: row.created_at,
    status: row.status,
    name: row.customer_name,
    phone: row.phone,
    branchId: row.branch_id,
    heading: TYPE_LABELS[row.type],
    body: row.summary,
    details: [
      day ? `Date souhaitée : ${day}${row.time_window ? `, ${row.time_window}` : ''}` : '',
      row.notes ? `Note : ${row.notes}` : '',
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

export function InboxPanel({ table }: { table: InboxTable }) {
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
            Actualiser
          </Button>
        }
      />

      <div className="mb-5 flex flex-wrap gap-2">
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
              className={`min-h-10 cursor-pointer rounded-[3px] border px-3 py-1.5 text-sm transition-colors ${
                filter === status
                  ? 'border-[#E8C97E] bg-[#D4AA56]/15 text-[#E8C97E]'
                  : 'border-[#FAF6EE]/15 text-[#D0C8BC] hover:border-[#D4AA56]'
              }`}
            >
              {label} <span className="tabular-nums">({count})</span>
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
        <p className="rounded-[3px] border border-dashed border-[#FAF6EE]/25 px-5 py-10 text-center text-sm text-[#D0C8BC]">
          {isReservations ? 'Aucune réservation ici pour le moment.' : 'Aucun message ici pour le moment.'}
        </p>
      ) : (
        <ul className="space-y-3">
          {shown.map((entry) => (
            <li
              key={entry.id}
              className={`rounded-[3px] border bg-[#0B0907] p-4 sm:p-5 ${
                entry.status === 'new' ? 'border-[#D4AA56]/60' : 'border-[#FAF6EE]/12'
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-base font-medium text-[#FFFFFF]">{entry.name}</p>
                  <p className="text-xs text-[#9A9082]">
                    {entry.heading} · {branches.get(entry.branchId) ?? entry.branchId} · reçu le{' '}
                    {new Date(entry.createdAt).toLocaleString('fr-FR', {
                      dateStyle: 'long',
                      timeStyle: 'short',
                    })}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <select
                    aria-label={`Statut de la demande de ${entry.name}`}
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
                        {label}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    aria-label={`Supprimer la demande de ${entry.name}`}
                    title="Supprimer"
                    disabled={busy}
                    onClick={() => {
                      if (!window.confirm(`Supprimer définitivement la demande de ${entry.name} ?`)) return;
                      void change(
                        () => deleteInboxRow(table, entry.id),
                        (list) => list.filter((item) => item.id !== entry.id),
                      );
                    }}
                    className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-[3px] text-[#D0C8BC] hover:bg-[#FAF6EE]/8 hover:text-[#F0A89B] disabled:opacity-40"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <p className="mt-3 text-sm break-words whitespace-pre-wrap text-[#FAF6EE]">{entry.body}</p>
              {entry.details.map((detail) => (
                <p key={detail} className="mt-1 text-sm break-words text-[#D0C8BC]">
                  {detail}
                </p>
              ))}

              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-[#E8C97E]">
                <a
                  href={`tel:${entry.phone.replace(/[^\d+]/g, '')}`}
                  className="inline-flex min-h-8 items-center gap-1.5 hover:text-[#FFFFFF]"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span className="tabular-nums">{entry.phone}</span>
                </a>
                <a
                  href={`https://wa.me/${whatsappNumber(entry.phone)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-8 items-center gap-1.5 hover:text-[#FFFFFF]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp
                </a>
                {entry.email ? (
                  <a
                    href={`mailto:${encodeURIComponent(entry.email)}`}
                    className="inline-flex min-h-8 items-center gap-1.5 break-all hover:text-[#FFFFFF]"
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
