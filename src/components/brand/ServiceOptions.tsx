import type { DetailedServiceItem } from '../../data/brand';

/**
 * Choices of a service, such as "1 hour · ₱600": the lines of "Détail des
 * prestations" written as "length · price" in the admin area.
 */
export function getServiceOptions(service: Pick<DetailedServiceItem, 'craftFocus'>): string[] {
  return service.craftFocus.filter((line) => isOptionLine(line));
}

export function isOptionLine(line: string): boolean {
  return /\s·\s.*\d/.test(line.trim());
}

/** One button per choice, with its length and price. The client picks one. */
export function ServiceOptionButtons({
  options,
  value,
  onChange,
  label,
  className = '',
}: {
  options: string[];
  value: string;
  onChange: (option: string) => void;
  label: string;
  className?: string;
}) {
  if (options.length === 0) return null;
  return (
    <div role="radiogroup" aria-label={label} className={`flex flex-wrap gap-2 ${className}`}>
      {options.map((option) => {
        const [length, ...rest] = option.split(' · ');
        const priceText = rest.join(' · ').trim();
        // "₱1,300 (discount)": the note in brackets is shown smaller.
        const note = priceText.match(/^(.*?)\s*(\([^)]*\))$/);
        const price = note ? note[1] : priceText;
        const active = option === value;
        return (
          <button
            key={option}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(active ? '' : option)}
            className={`flex min-h-12 min-w-[92px] flex-1 cursor-pointer flex-col items-start justify-center rounded-[8px] border px-3 py-1.5 text-left transition-colors sm:flex-none ${
              active
                ? 'border-[#E8C97E] bg-[#E8C97E] text-[#1A1206]'
                : 'border-[#D4AA56]/40 bg-[#050403] text-[#FAF6EE] hover:border-[#E8C97E]'
            }`}
          >
            <span className={`text-[11px] font-medium ${active ? 'text-[#3A2A0A]' : 'text-[#D0C8BC]'}`}>{length.trim()}</span>
            <span className="text-sm font-semibold leading-tight">
              {price}
              {note ? <span className="ml-1 text-[10px] font-medium">{note[2]}</span> : null}
            </span>
          </button>
        );
      })}
    </div>
  );
}
