import { ImagePlus, Loader2 } from 'lucide-react';
import { useId, useState, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { errorText, uploadImage } from './api';

export const INPUT_CLASS =
  'w-full rounded-[3px] border border-[#FAF6EE]/20 bg-[#050403] px-3 py-2.5 text-base text-[#FFFFFF] placeholder:text-[#9A9082] focus:border-[#D4AA56] focus:outline-none sm:text-sm';

type ButtonTone = 'primary' | 'secondary' | 'danger';

const TONES: Record<ButtonTone, string> = {
  primary: 'btn-gold-metallic font-semibold',
  secondary: 'border border-[#D4AA56]/45 text-[#FAF6EE] hover:border-[#E8C97E] hover:text-[#E8C97E]',
  danger: 'border border-[#E58B7B]/50 text-[#F0A89B] hover:border-[#F0A89B] hover:bg-[#F0A89B]/10',
};

export function Button({
  tone = 'secondary',
  className = '',
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { tone?: ButtonTone }) {
  return (
    <button
      type="button"
      className={`inline-flex min-h-10 cursor-pointer items-center justify-center gap-2 rounded-[3px] px-4 py-2 text-sm transition-colors disabled:cursor-not-allowed disabled:opacity-45 ${TONES[tone]} ${className}`}
      {...props}
    />
  );
}

export function Notice({ tone, children }: { tone: 'error' | 'success'; children: ReactNode }) {
  return (
    <p
      role={tone === 'error' ? 'alert' : 'status'}
      className={`rounded-[3px] border px-4 py-3 text-sm ${
        tone === 'error'
          ? 'border-[#E58B7B]/50 bg-[#2A100B] text-[#F6C4BA]'
          : 'border-[#8FBF8A]/45 bg-[#0E1C0D] text-[#C5E3C1]'
      }`}
    >
      {children}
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
    <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
      <div className="max-w-2xl">
        <h1 className="font-display text-3xl font-medium text-[#FFFFFF]">{title}</h1>
        {intro ? <p className="mt-1 text-sm text-[#D0C8BC]">{intro}</p> : null}
      </div>
      {action}
    </div>
  );
}

export function Loading() {
  return (
    <p role="status" className="flex items-center gap-2 py-10 text-sm text-[#D0C8BC]">
      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
      Chargement…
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
      <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-medium text-[#FAF6EE]">
        {label}
        {required ? <span className="text-[#E8C97E]"> *</span> : null}
      </label>
      {children}
      {hint ? <p className="mt-1 text-xs text-[#9A9082]">{hint}</p> : null}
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
          <option value={value}>Choisir…</option>
        )}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </FieldShell>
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
            className="h-28 w-36 rounded-[3px] border border-[#FAF6EE]/15 bg-[#120E0A] object-cover"
          />
        ) : (
          <div className="flex h-28 w-36 items-center justify-center rounded-[3px] border border-dashed border-[#FAF6EE]/25 text-xs text-[#9A9082]">
            Aucune photo
          </div>
        )}
        <div className="flex flex-wrap gap-2">
          <label
            htmlFor={id}
            className={`inline-flex min-h-10 items-center gap-2 rounded-[3px] border border-[#D4AA56]/45 px-4 py-2 text-sm text-[#FAF6EE] transition-colors focus-within:outline-2 focus-within:outline-[#E8C97E] hover:border-[#E8C97E] hover:text-[#E8C97E] ${
              busy ? 'pointer-events-none opacity-60' : 'cursor-pointer'
            }`}
          >
            {busy ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            ) : (
              <ImagePlus className="h-4 w-4" aria-hidden="true" />
            )}
            {busy ? 'Envoi…' : value ? 'Changer la photo' : 'Choisir une photo'}
            <input
              id={id}
              type="file"
              accept="image/*"
              disabled={busy}
              className="sr-only"
              onChange={(event) => {
                void handleFile(event.target.files?.[0]);
                event.target.value = '';
              }}
            />
          </label>
          {value && !required ? <Button onClick={() => onChange('')}>Retirer</Button> : null}
        </div>
      </div>
      {error ? (
        <p role="alert" className="mt-2 text-sm text-[#F0A89B]">
          {error}
        </p>
      ) : null}
    </FieldShell>
  );
}
