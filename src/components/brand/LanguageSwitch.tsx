import { getLang, LANGS, setLang, tr, type Lang } from '../../lib/i18n';

const NAMES: Record<Lang, string> = { en: 'English', fr: 'Français' };

/**
 * EN | FR buttons. The page is drawn again in the chosen language.
 * The compact form is one button that switches to the other language.
 */
export function LanguageSwitch({ className = '', compact = false }: { className?: string; compact?: boolean }) {
  const current = getLang();
  if (compact) {
    const other = LANGS.find((lang) => lang !== current) ?? 'en';
    return (
      <button
        type="button"
        lang={other}
        aria-label={NAMES[other]}
        title={NAMES[other]}
        onClick={() => setLang(other)}
        className={`inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-[2px] border border-[#D4AA56]/30 bg-[#0A0806] text-[11px] font-semibold tracking-[0.1em] text-[#E8C97E] uppercase transition-colors hover:border-[#E8C97E] ${className}`}
      >
        {other}
      </button>
    );
  }
  return (
    <div
      role="group"
      aria-label={tr('Language')}
      className={`inline-flex h-10 shrink-0 items-center rounded-[2px] border border-[#D4AA56]/30 bg-[#0A0806] p-0.5 ${className}`}
    >
      {LANGS.map((lang) => {
        const active = lang === current;
        return (
          <button
            key={lang}
            type="button"
            lang={lang}
            aria-pressed={active}
            aria-label={NAMES[lang]}
            title={NAMES[lang]}
            onClick={() => setLang(lang)}
            className={`inline-flex h-full min-w-8 cursor-pointer items-center justify-center rounded-[1px] px-1.5 text-[10px] font-semibold tracking-[0.12em] uppercase transition-colors ${
              active ? 'bg-[#D4AA56] text-[#050403]' : 'text-[#D0C8BC] hover:text-[#E8C97E]'
            }`}
          >
            {lang}
          </button>
        );
      })}
    </div>
  );
}
