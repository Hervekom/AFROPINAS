import { useEffect, useState, type FormEvent } from 'react';
import { SITE_TEXT_GROUPS, type SiteTextField, type SiteTextGroup } from '../data/siteTexts';
import { errorText, listTexts, saveTexts } from './api';
import { Button, ImageField, Loading, Notice, PanelHeader, SelectField, TextField } from './ui';

const GROUPS: readonly SiteTextGroup[] = SITE_TEXT_GROUPS;

export function TextsPanel({ onDirtyChange }: { onDirtyChange: (dirty: boolean) => void }) {
  const [groupId, setGroupId] = useState(GROUPS[0].id);
  const [saved, setSaved] = useState<Map<string, string> | null>(null);
  const [draft, setDraft] = useState<Record<string, string>>({});
  const [uploads, setUploads] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const dirty = Object.keys(draft).length > 0;

  useEffect(() => {
    let cancelled = false;
    listTexts()
      .then((texts) => !cancelled && setSaved(texts))
      .catch((loadError: unknown) => !cancelled && setError(errorText(loadError)));
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    onDirtyChange(dirty);
    return () => onDirtyChange(false);
  }, [dirty, onDirtyChange]);

  if (!saved) return error ? <Notice tone="error">{error}</Notice> : <Loading />;

  const group = GROUPS.find((item) => item.id === groupId) ?? GROUPS[0];
  const current = (field: SiteTextField) => draft[field.key] ?? saved.get(field.key) ?? field.value;

  const update = (field: SiteTextField, value: string) => {
    setSuccess('');
    setDraft((prev) => {
      const next = { ...prev, [field.key]: value };
      if (value === (saved.get(field.key) ?? field.value)) delete next[field.key];
      return next;
    });
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const changed = group.fields
      .filter((field) => field.key in draft)
      .map((field) => ({ field, value: draft[field.key].trim() }));

    const contactError = changed
      .map(({ field, value }) => {
        if (field.key === 'contact.email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
          return 'Entrez une adresse e-mail valide.';
        }
        if (
          (field.key === 'contact.phone' || field.key === 'contact.whatsapp') &&
          !/^\+\d{8,15}$/.test(value.replace(/[\s().-]/g, ''))
        ) {
          return `${field.label} : écrivez le numéro avec l’indicatif du pays, par exemple +63 947 928 5946.`;
        }
        return '';
      })
      .find(Boolean);
    if (contactError) {
      setError(contactError);
      return;
    }

    setBusy(true);
    setError('');
    setSuccess('');
    try {
      await saveTexts(
        changed
          .filter(({ field, value }) => value !== field.value)
          .map(({ field, value }) => ({ key: field.key, value })),
        changed.filter(({ field, value }) => value === field.value).map(({ field }) => field.key),
      );
      setSaved(await listTexts());
      setDraft({});
      setSuccess('C’est enregistré. Le site affiche la nouvelle version au prochain chargement de page.');
    } catch (saveError) {
      setError(errorText(saveError));
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl" noValidate>
      <PanelHeader
        title="Textes et images"
        intro="Les textes, les grandes photos et les coordonnées de chaque page."
      />

      <div className="mb-7 border-b border-[#FAF6EE]/12 pb-6">
        <SelectField
          label="Partie du site"
          value={group.id}
          options={GROUPS.map((item) => ({ value: item.id, label: item.label }))}
          onChange={(value) => {
            if (dirty && !window.confirm('Quitter cette partie sans enregistrer vos modifications ?')) {
              return;
            }
            setDraft({});
            setError('');
            setSuccess('');
            setGroupId(value);
          }}
        />
      </div>

      <div className="space-y-5">
        {group.fields.map((field) => (
          <div key={field.key}>
            {field.kind === 'image' ? (
              <ImageField
                label={field.label}
                hint={field.hint}
                required
                value={current(field)}
                onChange={(value) => update(field, value)}
                onBusyChange={(isBusy) => setUploads((count) => count + (isBusy ? 1 : -1))}
              />
            ) : (
              <TextField
                label={field.label}
                hint={field.hint}
                long={field.kind === 'long' || field.kind === 'lines'}
                max={field.max ?? 1500}
                value={current(field)}
                onChange={(value) => update(field, value)}
              />
            )}
            {current(field) !== field.value ? (
              <button
                type="button"
                onClick={() => update(field, field.value)}
                className="mt-1 cursor-pointer text-xs text-[#E8C97E] underline underline-offset-2 hover:text-[#FFFFFF]"
              >
                Remettre la version d’origine
              </button>
            ) : null}
          </div>
        ))}
      </div>

      <div className="sticky bottom-0 mt-6 space-y-3 border-t border-[#FAF6EE]/12 bg-[#050403] py-4">
        {error ? <Notice tone="error">{error}</Notice> : null}
        {success ? <Notice tone="success">{success}</Notice> : null}
        <div className="flex flex-wrap gap-3">
          <Button type="submit" tone="primary" disabled={!dirty || busy || uploads > 0}>
            {busy ? 'Enregistrement…' : 'Enregistrer'}
          </Button>
          {dirty ? (
            <Button
              disabled={busy}
              onClick={() => {
                setDraft({});
                setError('');
              }}
            >
              Annuler
            </Button>
          ) : null}
        </div>
      </div>
    </form>
  );
}
