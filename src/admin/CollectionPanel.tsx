import { ArrowDown, ArrowLeft, ArrowUp, Eye, EyeOff, Pencil, Plus, Search, Trash2 } from 'lucide-react';
import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { SiteIcon } from '../components/brand/SiteIcon';
import type { SiteIconKey } from '../data/brand';
import { BLANK_ITEMS, defaultItemData, frenchField, REQUIRED_COLLECTIONS, TRANSLATABLE_FIELDS } from '../data/siteContent';
import {
  deleteItem,
  errorText,
  listItems,
  saveItems,
  type ContentRow,
  type ItemData,
} from './api';
import { ICON_LABELS, type CollectionConfig, type FieldConfig } from './collections';
import {
  Button,
  FieldShell,
  ImageField,
  INPUT_CLASS,
  Loading, Notice, PanelHeader, SaveBar, Segmented, SelectField, TextField, VideoField } from './ui';
import { L } from './i18n';

interface PanelProps {
  config: CollectionConfig;
  /** Opens an empty form at once, for the shortcuts of the home page. */
  startWithNew: boolean;
  onDirtyChange: (dirty: boolean) => void;
}

interface Choices {
  branch: Array<{ value: string; label: string }>;
  service: Array<{ value: string; label: string }>;
}

function text(data: ItemData, field: string | undefined): string {
  const value = field ? data[field] : '';
  return typeof value === 'string' ? value : '';
}

/** Readable id for a new entry. It is also the link to a service on the site. */
function createId(title: string, taken: string[]): string {
  const base =
    title
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 60) || 'element';
  let id = base;
  for (let suffix = 2; taken.includes(id); suffix += 1) id = `${base}-${suffix}`;
  return id;
}

function createRow(collection: ContentRow['collection'], rows: ContentRow[]): ContentRow {
  return {
    collection,
    id: '',
    position: Math.max(0, ...rows.map((row) => row.position)) + 1,
    visible: true,
    data: { ...BLANK_ITEMS[collection] },
  };
}


const AUDIENCE_CHOICES = [
  { value: '', label: 'Tout le monde (sans classement)' },
  { value: 'men', label: 'Hommes' },
  { value: 'women', label: 'Femmes' },
];
export function CollectionPanel({ config, startWithNew, onDirtyChange }: PanelProps) {
  const [rows, setRows] = useState<ContentRow[] | null>(null);
  const [choices, setChoices] = useState<Choices>({ branch: [], service: [] });
  const [editing, setEditing] = useState<ContentRow | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [search, setSearch] = useState('');

  const reload = useCallback(async () => {
    setRows(await listItems(config.name));
  }, [config.name]);

  useEffect(() => {
    let cancelled = false;
    const needs = (kind: FieldConfig['kind']) => config.fields.some((field) => field.kind === kind);
    Promise.all([
      listItems(config.name),
      needs('branch') ? listItems('branches') : [],
      needs('service') ? listItems('services') : [],
    ])
      .then(([items, branches, services]) => {
        if (cancelled) return;
        setRows(items);
        if (startWithNew) setEditing(createRow(config.name, items));
        setChoices({
          branch: branches.map((row) => ({
            value: row.id,
            label: `${text(row.data, 'city')} · ${text(row.data, 'name')}`,
          })),
          service: services.map((row) => ({ value: row.id, label: text(row.data, 'title') })),
        });
      })
      .catch((loadError: unknown) => {
        if (!cancelled) setError(errorText(loadError));
      });
    return () => {
      cancelled = true;
    };
  }, [config, startWithNew]);

  const run = async (action: () => Promise<void>, message: string): Promise<boolean> => {
    setBusy(true);
    setError('');
    setSuccess('');
    try {
      await action();
      await reload();
      setSuccess(message);
      return true;
    } catch (actionError) {
      setError(errorText(actionError));
      return false;
    } finally {
      setBusy(false);
    }
  };

  if (!rows) return error ? <Notice tone="error">{error}</Notice> : <Loading />;

  const visibleCount = rows.filter((row) => row.visible).length;
  const isLastRequired = (row: ContentRow) =>
    REQUIRED_COLLECTIONS.includes(config.name) && row.visible && visibleCount === 1;

  if (editing) {
    return (
      <ItemForm
        config={config}
        row={editing}
        isNew={editing.id === ''}
        choices={choices}
        categories={[...new Set(rows.map((row) => text(row.data, 'category')).filter(Boolean))]}
        saving={busy}
        error={error}
        onDirtyChange={onDirtyChange}
        onCancel={() => {
          setError('');
          setEditing(null);
        }}
        onSave={async (data) => {
          const id =
            editing.id ||
            createId(
              text(data, config.titleField),
              rows.map((row) => row.id),
            );
          const saved = await run(
            () => saveItems([{ ...editing, id, data }]),
            L('« {0} » est enregistré. Le site affiche la nouvelle version au prochain chargement de page.', text(data, config.titleField)),
          );
          if (saved) setEditing(null);
        }}
      />
    );
  }

  const openForm = (row: ContentRow) => {
    setError('');
    setSuccess('');
    setEditing(row);
    // The back button of the phone then closes the form instead of the admin area.
    window.history.pushState({}, '', window.location.hash);
  };

  const wanted = search.trim().toLowerCase();
  const shown = wanted
    ? rows.filter((row) =>
        `${text(row.data, config.titleField)} ${text(row.data, config.subtitleField)}`
          .toLowerCase()
          .includes(wanted),
      )
    : rows;

  const move = (index: number, step: -1 | 1) => {
    const next = [...rows];
    [next[index], next[index + step]] = [next[index + step], next[index]];
    void run(
      () => saveItems(next.map((row, position) => ({ ...row, position: position + 1 }))),
      L('Le nouvel ordre est enregistré.'),
    );
  };

  return (
    <section>
      <PanelHeader
        title={config.label}
        intro={config.intro}
        action={
          <Button
            tone="primary"
            className="w-full sm:w-auto"
            onClick={() => openForm(createRow(config.name, rows))}
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            {L(config.addLabel)}
          </Button>
        }
      />

      <div className="space-y-3">
        {error ? <Notice tone="error">{error}</Notice> : null}
        {success ? <Notice tone="success">{success}</Notice> : null}
        {rows.length === 0 ? (
          <p className="rounded-xl border border-dashed border-[#C9962E]/60 px-5 py-10 text-center text-sm text-[#5E4A22]">
            {L('Cette liste est vide. Le premier élément ajouté apparaîtra ici et sur le site.')}
          </p>
        ) : null}

        {rows.length > 5 ? (
          <label className="relative block">
            <span className="sr-only">{L('Rechercher dans la liste')}</span>
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-5 w-5 -translate-y-1/2 text-[#A06C0A]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={search}
              placeholder={L('Rechercher…')}
              onChange={(event) => setSearch(event.target.value)}
              className={`${INPUT_CLASS} pl-11`}
            />
          </label>
        ) : null}
        {rows.length > 0 && shown.length === 0 ? (
          <p className="py-8 text-center text-sm text-[#5E4A22]">{L('Aucun résultat pour « {0} ».', search)}</p>
        ) : null}

        <ul className="space-y-3">
          {shown.map((row) => {
            const index = rows.indexOf(row);
            const title = text(row.data, config.titleField) || row.id;
            const image = text(row.data, config.imageField);
            return (
              <li
                key={row.id}
                className={`overflow-hidden rounded-2xl border shadow-[0_2px_8px_rgba(138,90,0,0.08)] sm:flex sm:items-center ${
                  row.visible
                    ? 'border-[#C9962E]/45 bg-[#FFFFFF]'
                    : 'border-dashed border-[#C9962E]/60 bg-[#FFF8E6]'
                }`}
              >
                <button
                  type="button"
                  disabled={busy}
                  aria-label={L('Modifier {0}', title)}
                  onClick={() => openForm(row)}
                  className="flex w-full min-w-0 flex-1 cursor-pointer items-center gap-4 p-3 text-left transition-colors hover:bg-[#FFF8E6] sm:p-4"
                >
                  {config.imageField && image ? (
                    <img
                      src={image}
                      alt=""
                      loading="lazy"
                      className={`h-16 w-16 shrink-0 rounded-xl border border-[#C9962E]/45 object-cover ${row.visible ? '' : 'opacity-50'}`}
                    />
                  ) : row.data.iconKey ? (
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#F7DF9C] text-[#6B4500]">
                      <SiteIcon iconKey={row.data.iconKey as SiteIconKey} className="h-6 w-6 stroke-[1.5]" />
                    </span>
                  ) : null}
                  <span className="min-w-0 flex-1">
                    <span className="block text-base leading-snug font-semibold text-[#2B1D06]">{title}</span>
                    <span className="mt-0.5 block text-sm text-[#7A6332]">
                      {[text(row.data, 'price'), text(row.data, config.subtitleField)]
                        .filter(Boolean)
                        .join(' · ')}
                    </span>
                  </span>
                  <Pencil className="h-5 w-5 shrink-0 text-[#A06C0A]" aria-hidden="true" />
                </button>
                <div className="flex items-center gap-1 border-t border-[#C9962E]/25 bg-[#FFF8E6] px-2 py-1 sm:border-t-0 sm:bg-transparent sm:pr-3">
                  <button
                    type="button"
                    aria-label={row.visible ? L('Masquer {0}', title) : L('Afficher {0}', title)}
                    title={row.visible ? L('Masquer sur le site') : L('Afficher sur le site')}
                    disabled={busy}
                    onClick={() => {
                      if (isLastRequired(row)) {
                        setSuccess('');
                        setError(L('Le site a besoin d’au moins un élément visible dans cette liste.'));
                        return;
                      }
                      void run(
                        () => saveItems([{ ...row, visible: !row.visible }]),
                        row.visible
                          ? L('« {0} » est masqué sur le site.', title)
                          : L('« {0} » est de nouveau affiché sur le site.', title),
                      );
                    }}
                    className={`mr-auto inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-xl px-3 text-sm font-medium disabled:opacity-40 ${
                      row.visible ? 'text-[#22571D] hover:bg-[#EAF6E6]' : 'text-[#8A5A00] hover:bg-[#FBEFCF]'
                    }`}
                  >
                    {row.visible ? (
                      <Eye className="h-5 w-5" aria-hidden="true" />
                    ) : (
                      <EyeOff className="h-5 w-5" aria-hidden="true" />
                    )}
                    {row.visible ? L('Visible') : L('Masqué')}
                  </button>
                  {search ? null : (
                    <>
                      <IconButton label={L('Monter {0}', title)} disabled={busy || index === 0} onClick={() => move(index, -1)}>
                        <ArrowUp className="h-5 w-5" />
                      </IconButton>
                      <IconButton
                        label={L('Descendre {0}', title)}
                        disabled={busy || index === rows.length - 1}
                        onClick={() => move(index, 1)}
                      >
                        <ArrowDown className="h-5 w-5" />
                      </IconButton>
                    </>
                  )}
                  <IconButton
                    label={L('Supprimer {0}', title)}
                    disabled={busy}
                    onClick={() => {
                      if (isLastRequired(row)) {
                        setSuccess('');
                        setError(L('Le site a besoin d’au moins un élément visible dans cette liste.'));
                        return;
                      }
                      if (!window.confirm(L('Supprimer définitivement « {0} » ?', title))) return;
                      void run(() => deleteItem(row.collection, row.id), L('« {0} » est supprimé.', title));
                    }}
                  >
                    <Trash2 className="h-5 w-5" />
                  </IconButton>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function IconButton({
  label,
  disabled,
  onClick,
  children,
}: {
  label: string;
  disabled: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      disabled={disabled}
      onClick={onClick}
      className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl text-[#5E4A22] transition-colors hover:bg-[#FBEFCF] hover:text-[#8A5A00] disabled:cursor-not-allowed disabled:opacity-30"
    >
      {children}
    </button>
  );
}

function ItemForm({
  config,
  row,
  isNew,
  choices,
  categories,
  saving,
  error,
  onDirtyChange,
  onCancel,
  onSave,
}: {
  config: CollectionConfig;
  row: ContentRow;
  isNew: boolean;
  choices: Choices;
  categories: string[];
  saving: boolean;
  error: string;
  onDirtyChange: (dirty: boolean) => void;
  onCancel: () => void;
  onSave: (data: ItemData) => Promise<void>;
}) {
  const [data, setData] = useState<ItemData>(() => ({
    ...BLANK_ITEMS[config.name],
    ...(isNew ? {} : defaultItemData(config.name, row.id)),
    ...row.data,
  }));
  const [lang, setLang] = useState<'en' | 'fr'>('en');
  const [dirty, setDirty] = useState(false);
  const translatable = TRANSLATABLE_FIELDS[config.name] as readonly string[];
  const frenchFields = config.fields.filter((field) => translatable.includes(field.name));
  const frenchData = (data.fr && typeof data.fr === 'object' ? data.fr : {}) as ItemData;
  const [uploads, setUploads] = useState(0);
  const [missing, setMissing] = useState('');

  useEffect(() => {
    onDirtyChange(dirty);
    return () => onDirtyChange(false);
  }, [dirty, onDirtyChange]);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  const update = (name: string, value: unknown) => {
    setDirty(true);
    setMissing('');
    setData((prev) => ({ ...prev, [name]: value }));
  };

  const updateFrench = (name: string, value: unknown) => {
    setDirty(true);
    setData((prev) => {
      const fr = (prev.fr && typeof prev.fr === 'object' ? prev.fr : {}) as ItemData;
      return { ...prev, fr: { ...fr, [name]: value } };
    });
  };

  /** What the French site shows while a field has no translation. */
  const frenchFallback = (name: string): string => {
    const value = frenchField(config.name, { ...data, fr: undefined, id: row.id }, name);
    return Array.isArray(value) ? value.join('\n') : String(value ?? '');
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const clean: ItemData = { ...data };
    for (const field of config.fields) {
      const value = clean[field.name];
      if (typeof value === 'string') clean[field.name] = value.trim();
      if (field.kind === 'lines') {
        clean[field.name] = (value as string[]).map((line) => line.trim()).filter(Boolean);
      }
    }
    const empty = config.fields.filter((field) => field.required && !clean[field.name]);
    if (empty.length > 0) {
      setMissing(L('À compléter : {0}.', empty.map((field) => L(field.label)).join(', ')));
      return;
    }
    if ('imageAlt' in clean && !clean.imageAlt) clean.imageAlt = clean[config.titleField];
    // Only the translated fields are kept: an empty one shows the fallback.
    const fr: ItemData = {};
    for (const [name, value] of Object.entries(frenchData)) {
      if (Array.isArray(value)) {
        const lines = value.map((line) => String(line).trim()).filter(Boolean);
        if (lines.length) fr[name] = lines;
      } else if (typeof value === 'string' && value.trim()) {
        fr[name] = value.trim();
      }
    }
    if (Object.keys(fr).length) clean.fr = fr;
    else delete clean.fr;
    setMissing('');
    void onSave(clean);
  };

  const renderField = (field: FieldConfig) => {
    const common = { label: field.label, hint: field.hint, required: field.required };
    const value = data[field.name];
    const onChange = (next: unknown) => update(field.name, next);
    switch (field.kind) {
      case 'image':
        return (
          <ImageField
            {...common}
            value={String(value ?? '')}
            onChange={onChange}
            onBusyChange={(busy) => setUploads((count) => count + (busy ? 1 : -1))}
          />
        );
      case 'video':
        return (
          <VideoField
            {...common}
            value={String(value ?? '')}
            onChange={onChange}
            onBusyChange={(busy) => setUploads((count) => count + (busy ? 1 : -1))}
          />
        );
      case 'toggle':
        return (
          <div>
            <label className="flex cursor-pointer items-center gap-3 text-sm font-medium text-[#2B1D06]">
              <input
                type="checkbox"
                checked={value === true}
                onChange={(event) => onChange(event.target.checked)}
                className="h-5 w-5 accent-[#B07C16]"
              />
              {L(field.label)}
            </label>
            {field.hint ? <p className="mt-1 text-xs text-[#7A6332]">{L(field.hint)}</p> : null}
          </div>
        );
      case 'lines':
        return (
          <TextField
            {...common}
            long
            max={2000}
            value={Array.isArray(value) ? value.join('\n') : ''}
            onChange={(next) => onChange(next.split('\n'))}
          />
        );
      case 'icon':
        return (
          <FieldShell {...common}>
            <div role="radiogroup" aria-label={L(field.label)} className="flex flex-wrap gap-2">
              {(Object.keys(ICON_LABELS) as SiteIconKey[]).map((icon) => (
                <button
                  key={icon}
                  type="button"
                  role="radio"
                  aria-checked={value === icon}
                  aria-label={L(ICON_LABELS[icon])}
                  title={L(ICON_LABELS[icon])}
                  onClick={() => onChange(icon)}
                  className={`inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border transition-colors ${
                    value === icon
                      ? 'border-[#B07C16] bg-[#F7DF9C] text-[#8A5A00]'
                      : 'border-[#C9962E]/45 text-[#5E4A22] hover:border-[#B07C16]'
                  }`}
                >
                  <SiteIcon iconKey={icon} className="h-5 w-5 stroke-[1.5]" />
                </button>
              ))}
            </div>
          </FieldShell>
        );
      case 'audience':
        return (
          <SelectField
            {...common}
            value={String(value ?? '')}
            options={AUDIENCE_CHOICES}
            onChange={onChange}
          />
        );
      case 'branch':
      case 'service':
        return (
          <SelectField
            {...common}
            value={String(value ?? '')}
            options={choices[field.kind]}
            onChange={onChange}
          />
        );
      default:
        return (
          <TextField
            {...common}
            long={field.kind === 'long'}
            max={field.max}
            suggestions={field.kind === 'category' ? categories : undefined}
            hint={
              field.kind === 'category'
                ? 'Choisissez une catégorie existante ou écrivez-en une nouvelle.'
                : field.hint
            }
            value={String(value ?? '')}
            onChange={onChange}
          />
        );
    }
  };

  const cancel = () => {
    if (dirty && !window.confirm(L('Quitter sans enregistrer vos modifications ?'))) return;
    onCancel();
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl" noValidate>
      <button
        type="button"
        onClick={cancel}
        className="mb-4 inline-flex min-h-10 cursor-pointer items-center gap-2 text-sm text-[#5E4A22] hover:text-[#8A5A00]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        {L(config.label)}
      </button>
      <PanelHeader title={isNew ? config.addLabel : text(row.data, config.titleField) || 'Modifier'} />

      {frenchFields.length > 0 ? (
        <div className="mb-6 space-y-3 border-b border-[#C9962E]/35 pb-6">
          <Segmented
            label="Langue du contenu"
            value={lang}
            options={[
              { value: 'en', label: 'Anglais (originale)' },
              { value: 'fr', label: 'Français' },
            ]}
            onChange={setLang}
          />
          {lang === 'fr' ? (
            <p className="text-sm text-[#5E4A22]">
              {L(
                'Ce que les visiteurs voient quand ils choisissent FR sur le site. Un champ laissé vide affiche le texte grisé : la traduction prévue, ou le texte anglais. Les photos, prix et réglages sont communs aux deux langues.',
              )}
            </p>
          ) : null}
        </div>
      ) : null}

      <div className="space-y-5">
        {lang === 'fr'
          ? frenchFields.map((field) => {
              const value = frenchData[field.name];
              return (
                <div key={`fr-${field.name}`}>
                  <TextField
                    label={field.label}
                    hint={field.kind === 'lines' ? 'Un point par ligne.' : undefined}
                    long={field.kind === 'long' || field.kind === 'lines'}
                    max={field.kind === 'lines' ? 2000 : field.max}
                    placeholder={frenchFallback(field.name)}
                    value={Array.isArray(value) ? value.join('\n') : String(value ?? '')}
                    onChange={(next) => updateFrench(field.name, field.kind === 'lines' ? next.split('\n') : next)}
                  />
                </div>
              );
            })
          : config.fields.map((field) => <div key={field.name}>{renderField(field)}</div>)}
      </div>

      <SaveBar>
        {missing || error ? <Notice tone="error">{missing || error}</Notice> : null}
        <div className="flex flex-wrap gap-3">
          <Button type="submit" tone="primary" className="flex-1 sm:flex-none" disabled={saving || uploads > 0}>
            {saving ? L('Enregistrement…') : L('Enregistrer')}
          </Button>
          <Button onClick={cancel} disabled={saving}>
            Annuler
          </Button>
        </div>
      </SaveBar>
    </form>
  );
}
