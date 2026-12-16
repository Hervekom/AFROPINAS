import { useEffect, useState } from 'react';
import { FR_PREFIX, SITE_TEXT_GROUPS, type SiteTextField } from '../data/siteTexts';
import { COLLECTION_CONFIGS } from './collections';
import { STATUS_LABELS } from './InboxPanel';
import { REVIEW_STATUS } from './ReviewsPanel';
import { errorText, JOURNAL_PAGE, listJournal, listJournalActors, type JournalActor, type JournalRow } from './api';
import { Button, Loading, Notice, PanelHeader, SelectField } from './ui';
import { adminLocale, L } from './i18n';

const ACTIONS: Record<JournalRow['action'], string> = {
  INSERT: 'a ajouté',
  UPDATE: 'a modifié',
  DELETE: 'a supprimé',
};

const SECTIONS: Record<string, string> = {
  ...Object.fromEntries(COLLECTION_CONFIGS.map((config) => [config.name, config.label])),
  site_texts: 'Textes et images',
  reservations: 'Réservations',
  contact_messages: 'Messages',
  reviews: 'Avis reçus',
  admins: 'Administrateurs',
};

const COMMON_FIELDS: Record<string, string> = {
  visible: 'Visible sur le site',
  position: 'Ordre',
  status: 'Statut',
  value: 'Contenu',
  summary: 'Demande',
  topic: 'Sujet',
  customer_name: 'Nom',
  full_name: 'Nom',
  author: 'Nom',
  quote: 'Avis',
  rating: 'Note',
  service: 'Service',
  preferred_date: 'Date souhaitée',
  time_window: 'Moment souhaité',
  fr: 'Version française',
};

// Technical values that mean nothing to the reader.
const HIDDEN_FIELDS = ['id', 'key', 'collection', 'created_at', 'type', 'branch_id'];

const STATUSES: Record<string, Record<string, string>> = { ...STATUS_LABELS, reviews: REVIEW_STATUS };

const TEXT_FIELDS = new Map<string, { group: string; field: SiteTextField }>(
  SITE_TEXT_GROUPS.flatMap((group) =>
    group.fields.map((field) => [field.key, { group: group.label, field: field as SiteTextField }] as const),
  ),
);

function actorLabel(actor: JournalActor): string {
  if (!actor.actor_id) return L('Tableau de bord Supabase');
  if (actor.actor_name && actor.actor_email) return `${actor.actor_name} (${actor.actor_email})`;
  return actor.actor_email ?? actor.actor_name ?? L('Compte supprimé');
}

/** A site text, or its French version stored under "fr:" + its key. */
function textField(key: string): { group: string; field: SiteTextField; french: boolean } | undefined {
  const french = key.startsWith(FR_PREFIX);
  const text = TEXT_FIELDS.get(french ? key.slice(FR_PREFIX.length) : key);
  return text ? { ...text, french } : undefined;
}

function fieldLabel(row: JournalRow, name: string): string {
  const config = COLLECTION_CONFIGS.find((item) => item.name === row.section);
  return L(config?.fields.find((field) => field.name === name)?.label ?? COMMON_FIELDS[name] ?? name);
}

function isImage(row: JournalRow, name: string): boolean {
  if (row.section === 'site_texts') {
    return name === 'value' && textField(row.item_id)?.field.kind === 'image';
  }
  const config = COLLECTION_CONFIGS.find((item) => item.name === row.section);
  return config?.fields.find((field) => field.name === name)?.kind === 'image';
}

function isEmpty(value: unknown): boolean {
  return value === undefined || value === null || value === '' || (Array.isArray(value) && value.length === 0);
}

function Value({ row, name, value }: { row: JournalRow; name: string; value: unknown }) {
  if (isEmpty(value)) return <em className="text-[#7A6332]">{L('vide')}</em>;
  if (typeof value === 'boolean') return value ? L('Oui') : L('Non');
  if (isImage(row, name)) {
    return (
      <img src={String(value)} alt="" loading="lazy" className="h-16 w-20 rounded-lg border border-[#C9962E]/45 object-cover" />
    );
  }
  if (name === 'status') return L(STATUSES[row.section]?.[String(value)] ?? String(value));
  if (Array.isArray(value)) return value.join('\n');
  // The French version of an entry: one line per translated field.
  if (typeof value === 'object') {
    return Object.entries(value as Record<string, unknown>)
      .filter(([, part]) => !isEmpty(part))
      .map(([field, part]) => `${fieldLabel(row, field)} : ${Array.isArray(part) ? part.join(', ') : String(part)}`)
      .join('\n');
  }
  return String(value);
}

function Entry({ row: saved }: { row: JournalRow }) {
  const text = saved.section === 'site_texts' ? textField(saved.item_id) : undefined;
  // The database only stores changed texts: without one, the website shows the original,
  // or for a French text, the built-in translation.
  const original: JournalRow['new_values'] = text && !text.french ? { value: text.field.value } : null;
  const row = {
    ...saved,
    old_values: saved.old_values ?? original,
    new_values: saved.new_values ?? original,
  };
  const label = text
    ? `${L(text.group)} : ${L(text.field.label)}${text.french ? ` (${L('français')})` : ''}`
    : row.item_label || row.item_id;
  const names = [
    ...new Set([...Object.keys(row.old_values ?? {}), ...Object.keys(row.new_values ?? {})]),
  ].filter(
    (name) =>
      !HIDDEN_FIELDS.includes(name) &&
      !(isEmpty(row.old_values?.[name]) && isEmpty(row.new_values?.[name])),
  );
  // Saving a text for the first time replaces the original one, it adds nothing.
  const action = L(
    !text || row.action === 'UPDATE'
      ? ACTIONS[row.action]
      : row.action === 'INSERT'
        ? ACTIONS.UPDATE
        : text.french
          ? 'a effacé la traduction de'
          : 'a remis la version d’origine de',
  );

  return (
    <li className="rounded-2xl border border-[#C9962E]/35 bg-[#FFFFFF] p-4 shadow-[0_2px_8px_rgba(138,90,0,0.08)]">
      <p className="text-xs text-[#7A6332]">
        <time dateTime={row.created_at}>
          {new Date(row.created_at).toLocaleString(adminLocale(), { dateStyle: 'full', timeStyle: 'medium' })}
        </time>
      </p>
      <p className="mt-1 text-sm break-words text-[#2B1D06]">
        <strong className="font-semibold">{actorLabel(row)}</strong> {action}{' '}
        <strong className="font-semibold">« {label} »</strong>
      </p>
      <p className="mt-0.5 text-xs font-medium text-[#8A5A00]">{L(SECTIONS[row.section] ?? row.section)}</p>
      {names.length > 0 ? (
        <details className="mt-2">
          <summary className="flex min-h-11 w-fit cursor-pointer items-center text-sm font-medium text-[#6B4500] underline">
            {L('Voir le détail')}
          </summary>
          <dl className="space-y-3 border-t border-[#C9962E]/30 pt-3 text-sm">
            {names.map((name) => (
              <div key={name}>
                <dt className="font-medium text-[#2B1D06]">{fieldLabel(row, name)}</dt>
                <dd className="mt-1 grid gap-2 break-words whitespace-pre-wrap text-[#2B1D06] sm:grid-cols-2">
                  {row.old_values ? (
                    <div className="min-w-0 rounded-lg bg-[#FDECE8] p-2.5">
                      <span className="block text-xs text-[#8C1D13]">{L('Avant')}</span>
                      <Value row={row} name={name} value={row.old_values?.[name]} />
                    </div>
                  ) : null}
                  {row.new_values ? (
                    <div className="min-w-0 rounded-lg bg-[#EAF6E6] p-2.5">
                      <span className="block text-xs text-[#22571D]">{L('Après')}</span>
                      <Value row={row} name={name} value={row.new_values?.[name]} />
                    </div>
                  ) : null}
                </dd>
              </div>
            ))}
          </dl>
        </details>
      ) : null}
    </li>
  );
}

export function JournalPanel() {
  const [actors, setActors] = useState<JournalActor[]>([]);
  // Empty for everyone, "dashboard" for changes made without an admin account.
  const [actor, setActor] = useState('');
  const [rows, setRows] = useState<JournalRow[] | null>(null);
  const [complete, setComplete] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    listJournalActors()
      .then(setActors)
      .catch((loadError: unknown) => setError(errorText(loadError)));
  }, []);

  useEffect(() => {
    let cancelled = false;
    setRows(null);
    setError('');
    listJournal(actor)
      .then((page) => {
        if (cancelled) return;
        setRows(page);
        setComplete(page.length < JOURNAL_PAGE);
      })
      .catch((loadError: unknown) => !cancelled && setError(errorText(loadError)));
    return () => {
      cancelled = true;
    };
  }, [actor]);

  const showMore = async () => {
    if (!rows?.length) return;
    setBusy(true);
    setError('');
    try {
      const page = await listJournal(actor, rows[rows.length - 1].id);
      setRows([...rows, ...page]);
      setComplete(page.length < JOURNAL_PAGE);
    } catch (loadError) {
      setError(errorText(loadError));
    } finally {
      setBusy(false);
    }
  };

  return (
    <section>
      <PanelHeader
        title="Journal"
        intro="Chaque ajout, modification ou suppression, avec son auteur et sa date. Aucun administrateur ne peut modifier ni effacer ce journal depuis cet espace."
      />
      <div className="mb-5 max-w-md">
        <SelectField
          label="Afficher les actions de"
          value={actor}
          onChange={setActor}
          options={[
            { value: '', label: 'Tout le monde' },
            ...actors.map((item) => ({ value: item.actor_id ?? 'dashboard', label: actorLabel(item) })),
          ]}
        />
      </div>
      {rows?.length === 0 ? (
        <p className="rounded-xl border border-dashed border-[#C9962E]/60 px-5 py-10 text-center text-sm text-[#5E4A22]">
          {L('Aucune action enregistrée pour le moment.')}
        </p>
      ) : null}
      {rows ? (
        <ul className="space-y-3">
          {rows.map((row) => (
            <Entry key={row.id} row={row} />
          ))}
        </ul>
      ) : error ? null : (
        <Loading />
      )}
      {error ? (
        <div className="mt-4">
          <Notice tone="error">{error}</Notice>
        </div>
      ) : null}
      {rows && !complete ? (
        <Button className="mt-5 w-full" disabled={busy} onClick={() => void showMore()}>
          {busy ? L('Chargement…') : L('Afficher les actions plus anciennes')}
        </Button>
      ) : null}
    </section>
  );
}
