import { ArrowDown, ArrowLeft, ArrowUp, Eye, EyeOff, Pencil, Plus, Trash2 } from 'lucide-react';
import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { SiteIcon } from '../components/brand/SiteIcon';
import type { SiteIconKey } from '../data/brand';
import { BLANK_ITEMS, REQUIRED_COLLECTIONS } from '../data/siteContent';
import {
  deleteItem,
  errorText,
  listItems,
  saveItems,
  type ContentRow,
  type ItemData,
} from './api';
import { ICON_LABELS, type CollectionConfig, type FieldConfig } from './collections';
import { Button, FieldShell, ImageField, Loading, Notice, PanelHeader, SelectField, TextField } from './ui';

interface PanelProps {
  config: CollectionConfig;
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

export function CollectionPanel({ config, onDirtyChange }: PanelProps) {
  const [rows, setRows] = useState<ContentRow[] | null>(null);
  const [choices, setChoices] = useState<Choices>({ branch: [], service: [] });
  const [editing, setEditing] = useState<ContentRow | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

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
  }, [config]);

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
            `« ${text(data, config.titleField)} » est enregistré. Le site affiche la nouvelle version au prochain chargement de page.`,
          );
          if (saved) setEditing(null);
        }}
      />
    );
  }

  const move = (index: number, step: -1 | 1) => {
    const next = [...rows];
    [next[index], next[index + step]] = [next[index + step], next[index]];
    void run(
      () => saveItems(next.map((row, position) => ({ ...row, position: position + 1 }))),
      'Le nouvel ordre est enregistré.',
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
            onClick={() => {
              setError('');
              setSuccess('');
              setEditing({
                collection: config.name,
                id: '',
                position: Math.max(0, ...rows.map((row) => row.position)) + 1,
                visible: true,
                data: { ...BLANK_ITEMS[config.name] },
              });
            }}
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            {config.addLabel}
          </Button>
        }
      />

      <div className="space-y-3">
        {error ? <Notice tone="error">{error}</Notice> : null}
        {success ? <Notice tone="success">{success}</Notice> : null}
        {rows.length === 0 ? (
          <p className="rounded-[3px] border border-dashed border-[#FAF6EE]/25 px-5 py-10 text-center text-sm text-[#D0C8BC]">
            Cette liste est vide. Le premier élément ajouté apparaîtra ici et sur le site.
          </p>
        ) : null}

        <ul className="divide-y divide-[#FAF6EE]/10 rounded-[3px] border border-[#FAF6EE]/12 bg-[#0B0907]">
          {rows.map((row, index) => {
            const title = text(row.data, config.titleField) || row.id;
            const image = text(row.data, config.imageField);
            return (
              <li key={row.id} className="flex flex-wrap items-center gap-x-4 gap-y-3 p-3 sm:p-4">
                {config.imageField && image ? (
                  <img
                    src={image}
                    alt=""
                    loading="lazy"
                    className={`h-14 w-16 shrink-0 rounded-[3px] object-cover ${row.visible ? '' : 'opacity-40'}`}
                  />
                ) : row.data.iconKey ? (
                  <SiteIcon
                    iconKey={row.data.iconKey as SiteIconKey}
                    className="h-7 w-7 shrink-0 text-[#D4AA56] stroke-[1.3]"
                  />
                ) : null}
                <div className="min-w-40 flex-1">
                  <p className={`text-sm font-medium ${row.visible ? 'text-[#FFFFFF]' : 'text-[#9A9082]'}`}>
                    {title}
                  </p>
                  <p className="text-xs text-[#9A9082]">
                    {[text(row.data, 'price'), text(row.data, config.subtitleField)]
                      .filter(Boolean)
                      .join(' · ')}
                    {row.visible ? null : <span className="text-[#E8C97E]"> · Masqué sur le site</span>}
                  </p>
                </div>
                <div className="flex items-center gap-1">
                  <IconButton label={`Monter ${title}`} disabled={busy || index === 0} onClick={() => move(index, -1)}>
                    <ArrowUp className="h-4 w-4" />
                  </IconButton>
                  <IconButton
                    label={`Descendre ${title}`}
                    disabled={busy || index === rows.length - 1}
                    onClick={() => move(index, 1)}
                  >
                    <ArrowDown className="h-4 w-4" />
                  </IconButton>
                  <IconButton
                    label={row.visible ? `Masquer ${title}` : `Afficher ${title}`}
                    disabled={busy}
                    onClick={() => {
                      if (isLastRequired(row)) {
                        setSuccess('');
                        setError('Le site a besoin d’au moins un élément visible dans cette liste.');
                        return;
                      }
                      void run(
                        () => saveItems([{ ...row, visible: !row.visible }]),
                        row.visible
                          ? `« ${title} » est masqué sur le site.`
                          : `« ${title} » est de nouveau affiché sur le site.`,
                      );
                    }}
                  >
                    {row.visible ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                  </IconButton>
                  <IconButton
                    label={`Supprimer ${title}`}
                    disabled={busy}
                    onClick={() => {
                      if (isLastRequired(row)) {
                        setSuccess('');
                        setError('Le site a besoin d’au moins un élément visible dans cette liste.');
                        return;
                      }
                      if (!window.confirm(`Supprimer définitivement « ${title} » ?`)) return;
                      void run(() => deleteItem(row.collection, row.id), `« ${title} » est supprimé.`);
                    }}
                  >
                    <Trash2 className="h-4 w-4" />
                  </IconButton>
                  <Button
                    className="ml-1"
                    disabled={busy}
                    aria-label={`Modifier ${title}`}
                    onClick={() => {
                      setError('');
                      setSuccess('');
                      setEditing(row);
                    }}
                  >
                    <Pencil className="h-4 w-4" aria-hidden="true" />
                    <span className="hidden sm:inline">Modifier</span>
                  </Button>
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
      className="inline-flex h-10 w-9 cursor-pointer items-center justify-center rounded-[3px] text-[#D0C8BC] transition-colors hover:bg-[#FAF6EE]/8 hover:text-[#E8C97E] disabled:cursor-not-allowed disabled:opacity-30"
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
  const [data, setData] = useState<ItemData>(() => ({ ...BLANK_ITEMS[config.name], ...row.data }));
  const [dirty, setDirty] = useState(false);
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
      setMissing(`À compléter : ${empty.map((field) => field.label).join(', ')}.`);
      return;
    }
    if ('imageAlt' in clean && !clean.imageAlt) clean.imageAlt = clean[config.titleField];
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
      case 'toggle':
        return (
          <div>
            <label className="flex cursor-pointer items-center gap-3 text-sm font-medium text-[#FAF6EE]">
              <input
                type="checkbox"
                checked={value === true}
                onChange={(event) => onChange(event.target.checked)}
                className="h-5 w-5 accent-[#D4AA56]"
              />
              {field.label}
            </label>
            {field.hint ? <p className="mt-1 text-xs text-[#9A9082]">{field.hint}</p> : null}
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
            <div role="radiogroup" aria-label={field.label} className="flex flex-wrap gap-2">
              {(Object.keys(ICON_LABELS) as SiteIconKey[]).map((icon) => (
                <button
                  key={icon}
                  type="button"
                  role="radio"
                  aria-checked={value === icon}
                  aria-label={ICON_LABELS[icon]}
                  title={ICON_LABELS[icon]}
                  onClick={() => onChange(icon)}
                  className={`inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-[3px] border transition-colors ${
                    value === icon
                      ? 'border-[#E8C97E] bg-[#D4AA56]/20 text-[#E8C97E]'
                      : 'border-[#FAF6EE]/15 text-[#D0C8BC] hover:border-[#D4AA56]'
                  }`}
                >
                  <SiteIcon iconKey={icon} className="h-5 w-5 stroke-[1.5]" />
                </button>
              ))}
            </div>
          </FieldShell>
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
    if (dirty && !window.confirm('Quitter sans enregistrer vos modifications ?')) return;
    onCancel();
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl" noValidate>
      <button
        type="button"
        onClick={cancel}
        className="mb-4 inline-flex min-h-10 cursor-pointer items-center gap-2 text-sm text-[#D0C8BC] hover:text-[#E8C97E]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        {config.label}
      </button>
      <PanelHeader title={isNew ? config.addLabel : text(row.data, config.titleField) || 'Modifier'} />

      <div className="space-y-5">
        {config.fields.map((field) => (
          <div key={field.name}>{renderField(field)}</div>
        ))}
      </div>

      <div className="sticky bottom-0 mt-6 space-y-3 border-t border-[#FAF6EE]/12 bg-[#050403] py-4">
        {missing || error ? <Notice tone="error">{missing || error}</Notice> : null}
        <div className="flex flex-wrap gap-3">
          <Button type="submit" tone="primary" disabled={saving || uploads > 0}>
            {saving ? 'Enregistrement…' : 'Enregistrer'}
          </Button>
          <Button onClick={cancel} disabled={saving}>
            Annuler
          </Button>
        </div>
      </div>
    </form>
  );
}
