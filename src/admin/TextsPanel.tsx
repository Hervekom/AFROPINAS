import { useEffect, useState, type FormEvent } from 'react';
import {
  FR_PREFIX,
  frenchText,
  isTranslatable,
  SITE_TEXT_GROUPS,
  type SiteTextField,
  type SiteTextGroup,
} from '../data/siteTexts';
import { errorText, listTexts, saveTexts } from './api';
import { L } from './i18n';
import { Button, ImageField, Loading, Notice, PanelHeader, SaveBar, Segmented, SelectField, TextField } from './ui';

const GROUPS: readonly SiteTextGroup[] = SITE_TEXT_GROUPS;

/** Version of the website being edited: the English original or its French translation. */
type SiteLang = 'en' | 'fr';

export function TextsPanel({ onDirtyChange }: { onDirtyChange: (dirty: boolean) => void }) {
  const [lang, setLang] = useState<SiteLang>('en');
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

  const french = lang === 'fr';
  // Contact details and images are the same in both languages.
  const groups = french ? GROUPS.filter((item) => item.fields.some(isTranslatable)) : GROUPS;
  const group = groups.find((item) => item.id === groupId) ?? groups[0];
  const fields = french ? group.fields.filter(isTranslatable) : group.fields;

  /** Key stored in the database: the French version has its own. */
  const keyOf = (field: SiteTextField) => (french ? `${FR_PREFIX}${field.key}` : field.key);
  /** Value when nothing is stored: the original text, or no translation. */
  const defaultOf = (field: SiteTextField) => (french ? '' : field.value);
  const english = (field: SiteTextField) => saved.get(field.key) ?? field.value;
  const current = (field: SiteTextField) => draft[keyOf(field)] ?? saved.get(keyOf(field)) ?? defaultOf(field);

  const update = (field: SiteTextField, value: string) => {
    setSuccess('');
    const key = keyOf(field);
    setDraft((prev) => {
      const next = { ...prev, [key]: value };
      if (value === (saved.get(key) ?? defaultOf(field))) delete next[key];
      return next;
    });
  };

  const confirmLeave = () => !dirty || window.confirm(L('Quitter cette partie sans enregistrer vos modifications ?'));

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const changed = fields
      .filter((field) => keyOf(field) in draft)
      .map((field) => ({ field, key: keyOf(field), value: draft[keyOf(field)].trim() }));

    const contactError = changed
      .map(({ field, value }) => {
        if (field.key === 'contact.email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
          return L('Entrez une adresse e-mail valide.');
        }
        if (
          (field.key === 'contact.phone' || field.key === 'contact.whatsapp') &&
          !/^\+\d{8,15}$/.test(value.replace(/[\s().-]/g, ''))
        ) {
          return L('{0} : écrivez le numéro avec l’indicatif du pays, par exemple +63 947 928 5946.', L(field.label));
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
      // A text set back to its default is forgotten: an empty translation, or the original English.
      await saveTexts(
        changed.filter(({ field, value }) => value !== defaultOf(field)).map(({ key, value }) => ({ key, value })),
        changed.filter(({ field, value }) => value === defaultOf(field)).map(({ key }) => key),
      );
      setSaved(await listTexts());
      setDraft({});
      setSuccess(L('C’est enregistré. Le site affiche la nouvelle version au prochain chargement de page.'));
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

      <div className="mb-7 space-y-5 border-b border-[#C9962E]/35 pb-6">
        <Segmented
          label="Version du site"
          value={lang}
          options={[
            { value: 'en', label: 'Anglais (originale)' },
            { value: 'fr', label: 'Français' },
          ]}
          onChange={(value) => {
            if (value === lang || !confirmLeave()) return;
            setDraft({});
            setError('');
            setSuccess('');
            setLang(value);
          }}
        />
        {french ? (
          <p className="rounded-xl border border-[#C9962E]/45 bg-[#FFFFFF] px-4 py-3 text-sm text-[#5E4A22]">
            {L(
              'Ce que les visiteurs voient quand ils choisissent FR sur le site. Un champ laissé vide affiche le texte grisé : la traduction prévue, ou le texte anglais quand celui-ci a été changé. Les coordonnées et les photos sont les mêmes dans les deux langues.',
            )}
          </p>
        ) : null}
        <SelectField
          label="Partie du site"
          value={group.id}
          options={groups.map((item) => ({ value: item.id, label: item.label }))}
          onChange={(value) => {
            if (!confirmLeave()) return;
            setDraft({});
            setError('');
            setSuccess('');
            setGroupId(value);
          }}
        />
      </div>

      <div className="space-y-5">
        {fields.map((field) => (
          <div key={keyOf(field)}>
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
                hint={french ? L('En anglais : « {0} »', english(field)) : field.hint}
                long={field.kind === 'long' || field.kind === 'lines'}
                max={field.max ?? 1500}
                placeholder={french ? frenchText(field.key, english(field)) : undefined}
                value={current(field)}
                onChange={(value) => update(field, value)}
              />
            )}
            {current(field) !== defaultOf(field) ? (
              <button
                type="button"
                onClick={() => update(field, defaultOf(field))}
                className="min-h-10 cursor-pointer text-sm text-[#8A5A00] underline underline-offset-2 hover:text-[#2B1D06]"
              >
                {french ? L('Effacer la traduction') : L('Remettre la version d’origine')}
              </button>
            ) : null}
          </div>
        ))}
      </div>

      <SaveBar>
        {error ? <Notice tone="error">{error}</Notice> : null}
        {success ? <Notice tone="success">{success}</Notice> : null}
        <div className="flex flex-wrap gap-3">
          <Button type="submit" tone="primary" className="flex-1 sm:flex-none" disabled={!dirty || busy || uploads > 0}>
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
      </SaveBar>
    </form>
  );
}
