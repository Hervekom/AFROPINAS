import { Camera, Film, ImagePlus, Loader2, type LucideIcon } from 'lucide-react';
import { useId, useState, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { errorText, uploadImage, uploadVideo } from './api';
import { L } from './i18n';

/** Texts given to these components are translated here, so that callers can pass the French text. */
function text(node: ReactNode): ReactNode {
  return typeof node === 'string' ? L(node) : node;
}

export const INPUT_CLASS =
  'w-full rounded-xl border border-[#C9962E]/55 bg-[#FFFFFF] min-h-12 px-3.5 py-2.5 text-base text-[#2B1D06] placeholder:text-[#7A6332] placeholder:italic focus:border-[#B07C16] focus:ring-2 focus:ring-[#E5C57B] focus:outline-none';

type ButtonTone = 'primary' | 'secondary' | 'danger';

const TONES: Record<ButtonTone, string> = {
  primary: 'btn-gold-metallic font-semibold shadow-[0_3px_10px_rgba(176,124,22,0.35)]',
  secondary: 'border bg-[#FFFFFF] border-[#C9962E]/70 text-[#2B1D06] hover:border-[#8A5A00] hover:text-[#8A5A00]',
  danger: 'border border-[#C0392B]/45 text-[#B3261E] hover:border-[#B3261E] hover:bg-[#FDECE8]',
};

export function Button({
  tone = 'secondary',
  className = '',
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { tone?: ButtonTone }) {
  return (
    <button
      type="button"
      className={`inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm transition-colors disabled:cursor-not-allowed disabled:opacity-45 ${TONES[tone]} ${className}`}
      {...props}
    >
      {text(props.children)}
    </button>
  );
}

export function Notice({ tone, children }: { tone: 'error' | 'success'; children: ReactNode }) {
  return (
    <p
      role={tone === 'error' ? 'alert' : 'status'}
      className={`rounded-xl border px-4 py-3 text-sm ${
        tone === 'error'
          ? 'border-[#C0392B]/45 bg-[#FDECE8] text-[#8C1D13]'
          : 'border-[#4F9A48]/50 bg-[#EAF6E6] text-[#22571D]'
      }`}
    >
      {text(children)}
    </p>
  );
}

export function PanelHeader({
  title,
  intro,
  action,
}: {
  title: string;
  intro?: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-5 flex flex-wrap items-start justify-between gap-4">
      <div className="max-w-2xl">
        <h1 className="font-display text-3xl font-semibold text-[#2B1D06]">{L(title)}</h1>
        {intro ? <p className="mt-1 text-sm text-[#5E4A22]">{L(intro)}</p> : null}
      </div>
      {action}
    </div>
  );
}

export function Loading() {
  return (
    <p role="status" className="flex items-center gap-2 py-10 text-sm text-[#5E4A22]">
      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
      {L('Chargement…')}
    </p>
  );
}

export function FieldShell({
  label,
  hint,
  required,
  htmlFor,
  children,
}: {
  label: string;
  hint?: string;
  required?: boolean;
  htmlFor?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-medium text-[#2B1D06]">
        {L(label)}
        {required ? <span className="text-[#8A5A00]"> *</span> : null}
      </label>
      {children}
      {hint ? <p className="mt-1 text-xs text-[#7A6332]">{L(hint)}</p> : null}
    </div>
  );
}

export function TextField({
  label,
  hint,
  required,
  value,
  onChange,
  long = false,
  max,
  type = 'text',
  suggestions,
  autoComplete,
  placeholder,
}: {
  label: string;
  hint?: string;
  required?: boolean;
  value: string;
  onChange: (value: string) => void;
  long?: boolean;
  max?: number;
  type?: string;
  suggestions?: string[];
  autoComplete?: string;
  /** Shown while the field is empty, such as the text used in its place. */
  placeholder?: string;
}) {
  const id = useId();
  return (
    <FieldShell label={label} hint={hint} required={required} htmlFor={id}>
      {long ? (
        <textarea
          id={id}
          rows={4}
          value={value}
          maxLength={max}
          placeholder={placeholder}
          onChange={(event) => onChange(event.target.value)}
          className={INPUT_CLASS}
        />
      ) : (
        <input
          id={id}
          type={type}
          value={value}
          maxLength={max}
          autoComplete={autoComplete}
          placeholder={placeholder}
          list={suggestions ? `${id}-list` : undefined}
          onChange={(event) => onChange(event.target.value)}
          className={INPUT_CLASS}
        />
      )}
      {suggestions ? (
        <datalist id={`${id}-list`}>
          {suggestions.map((suggestion) => (
            <option key={suggestion} value={suggestion} />
          ))}
        </datalist>
      ) : null}
    </FieldShell>
  );
}

export function SelectField({
  label,
  hint,
  required,
  value,
  options,
  onChange,
}: {
  label: string;
  hint?: string;
  required?: boolean;
  value: string;
  options: Array<{ value: string; label: string }>;
  onChange: (value: string) => void;
}) {
  const id = useId();
  return (
    <FieldShell label={label} hint={hint} required={required} htmlFor={id}>
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={INPUT_CLASS}
      >
        {options.some((option) => option.value === value) ? null : (
          <option value={value}>{L('Choisir…')}</option>
        )}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {L(option.label)}
          </option>
        ))}
      </select>
    </FieldShell>
  );
}

/**
 * Opens the photos of the device, or its camera. The exact file types matter:
 * with "image/*" alone, some phones only offer the camera.
 */
function PhotoButton({
  id,
  icon: Icon,
  busy,
  fromCamera = false,
  accept,
  onFile,
  children,
}: {
  id: string;
  icon: LucideIcon;
  busy: boolean;
  fromCamera?: boolean;
  accept?: string;
  onFile: (file: File | undefined) => Promise<void>;
  children: ReactNode;
}) {
  return (
    <label
      htmlFor={id}
      className={`inline-flex min-h-12 items-center gap-2 rounded-xl border border-[#C9962E]/70 bg-[#FFFFFF] px-4 py-2 text-sm text-[#2B1D06] transition-colors focus-within:outline-2 focus-within:outline-[#8A5A00] hover:border-[#8A5A00] hover:text-[#8A5A00] ${
        busy ? 'pointer-events-none opacity-60' : 'cursor-pointer'
      }`}
    >
      {busy ? (
        <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
      ) : (
        <Icon className="h-5 w-5" aria-hidden="true" />
      )}
      {busy ? L('Envoi…') : children}
      <input
        id={id}
        type="file"
        accept={accept ?? (fromCamera ? 'image/*' : 'image/jpeg,image/png,image/webp')}
        capture={fromCamera ? 'environment' : undefined}
        disabled={busy}
        className="sr-only"
        onChange={(event) => {
          void onFile(event.target.files?.[0]);
          event.target.value = '';
        }}
      />
    </label>
  );
}

export function ImageField({
  label,
  hint,
  required,
  value,
  onChange,
  onBusyChange,
}: {
  label: string;
  hint?: string;
  required?: boolean;
  value: string;
  onChange: (value: string) => void;
  onBusyChange: (busy: boolean) => void;
}) {
  const id = useId();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const handleFile = async (file: File | undefined) => {
    if (!file) return;
    setError('');
    setBusy(true);
    onBusyChange(true);
    try {
      onChange(await uploadImage(file));
    } catch (uploadError) {
      setError(errorText(uploadError));
    } finally {
      setBusy(false);
      onBusyChange(false);
    }
  };

  return (
    <FieldShell label={label} hint={hint} required={required} htmlFor={id}>
      <div className="flex flex-wrap items-center gap-4">
        {value ? (
          <img
            src={value}
            alt=""
            className="h-28 w-36 rounded-xl border border-[#C9962E]/45 bg-[#FBEFCF] object-cover"
          />
        ) : (
          <div className="flex h-28 w-36 items-center justify-center rounded-xl border border-dashed border-[#C9962E]/60 text-xs text-[#7A6332]">
            {L('Aucune photo')}
          </div>
        )}
        <div className="flex flex-wrap gap-2">
          <PhotoButton id={id} icon={ImagePlus} busy={busy} onFile={handleFile}>
            <span className="pointer-coarse:hidden">{value ? L('Changer la photo') : L('Choisir une photo')}</span>
            <span className="hidden pointer-coarse:inline">{L('Choisir dans la galerie')}</span>
          </PhotoButton>
          <div className="hidden pointer-coarse:block">
            <PhotoButton id={`${id}-camera`} icon={Camera} busy={busy} fromCamera onFile={handleFile}>
              {L('Prendre une photo')}
            </PhotoButton>
          </div>
          {value && !required ? <Button onClick={() => onChange('')}>Retirer</Button> : null}
        </div>
      </div>
      {error ? (
        <p role="alert" className="mt-2 text-sm text-[#B3261E]">
          {L(error)}
        </p>
      ) : null}
    </FieldShell>
  );
}

export function VideoField({
  label,
  hint,
  required,
  value,
  onChange,
  onBusyChange,
}: {
  label: string;
  hint?: string;
  required?: boolean;
  value: string;
  onChange: (value: string) => void;
  onBusyChange: (busy: boolean) => void;
}) {
  const id = useId();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const handleFile = async (file: File | undefined) => {
    if (!file) return;
    setError('');
    setBusy(true);
    onBusyChange(true);
    try {
      onChange(await uploadVideo(file));
    } catch (uploadError) {
      setError(errorText(uploadError));
    } finally {
      setBusy(false);
      onBusyChange(false);
    }
  };

  return (
    <FieldShell label={label} hint={hint} required={required} htmlFor={id}>
      <div className="flex flex-wrap items-center gap-4">
        {value ? (
          <video
            src={value}
            muted
            loop
            playsInline
            controls
            preload="metadata"
            className="h-40 w-24 rounded-xl border border-[#C9962E]/45 bg-[#2B1D06] object-cover"
          />
        ) : (
          <div className="flex h-40 w-24 items-center justify-center rounded-xl border border-dashed border-[#C9962E]/60 p-2 text-center text-xs text-[#7A6332]">
            {L('Aucune vidéo')}
          </div>
        )}
        <div className="flex flex-wrap gap-2">
          <PhotoButton id={id} icon={Film} busy={busy} accept="video/mp4,video/webm,video/quicktime" onFile={handleFile}>
            {value ? L('Changer la vidéo') : L('Choisir une vidéo')}
          </PhotoButton>
          {value && !required ? <Button onClick={() => onChange('')}>Retirer</Button> : null}
        </div>
      </div>
      {error ? (
        <p role="alert" className="mt-2 text-sm text-[#B3261E]">
          {L(error)}
        </p>
      ) : null}
    </FieldShell>
  );
}

/** Save bar that stays in reach, above the phone menu. */
export function SaveBar({ children }: { children: ReactNode }) {
  return (
    <div className="sticky bottom-17 z-10 -mx-4 mt-6 space-y-3 border-t border-[#C9962E]/40 bg-[#FFF8E6] px-4 py-3 sm:mx-0 sm:px-0 lg:bottom-0">
      {children}
    </div>
  );
}

/** Number of requests that nobody has handled yet. */
export function Badge({ count }: { count: number | undefined }) {
  if (!count) return null;
  return (
    <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#B3261E] px-1.5 text-[11px] font-bold tabular-nums text-[#FFFFFF]">
      {count}
      <span className="sr-only"> {L('à traiter')}</span>
    </span>
  );
}

/** Two or more choices side by side, such as the language of the content being edited. */
export function Segmented<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: Array<{ value: T; label: string }>;
  onChange: (value: T) => void;
}) {
  return (
    <div>
      <p className="mb-1.5 block text-sm font-medium text-[#2B1D06]">{L(label)}</p>
      <div role="group" aria-label={L(label)} className="inline-flex flex-wrap gap-1 rounded-xl border border-[#C9962E]/55 bg-[#FFFFFF] p-1">
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            aria-pressed={option.value === value}
            onClick={() => onChange(option.value)}
            className={`min-h-10 cursor-pointer rounded-lg px-4 text-sm font-medium transition-colors ${
              option.value === value ? 'btn-gold-metallic font-semibold' : 'text-[#5E4A22] hover:bg-[#FBEFCF]'
            }`}
          >
            {L(option.label)}
          </button>
        ))}
      </div>
    </div>
  );
}
