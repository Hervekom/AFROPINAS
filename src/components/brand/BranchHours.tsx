import { Clock } from 'lucide-react';
import { useEffect, useState } from 'react';
import { displayHours, openStatus, splitHoursLine } from '../../lib/hours';

/** Re-renders every minute, so that "open now" stays true while the page is open. */
function useMinute(): Date {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 60_000);
    return () => window.clearInterval(timer);
  }, []);
  return now;
}

export function OpenNowBadge({ hours, className = '' }: { hours?: readonly string[]; className?: string }) {
  const now = useMinute();
  const status = hours?.length ? openStatus(hours, now) : null;
  if (!status) return null;
  return (
    <span className={`inline-flex items-center gap-2 text-xs font-semibold ${status.open ? 'text-[#7EE2A0]' : 'text-[#F2A38F]'} ${className}`}>
      <span
        aria-hidden="true"
        className={`h-2 w-2 shrink-0 rounded-full ${status.open ? 'bg-[#4ADE80]' : 'bg-[#F87171]'}`}
      />
      {status.label}
    </span>
  );
}

/** The opening hours typed in the admin area. Nothing is shown when there are none. */
export function BranchHours({ hours, className = '' }: { hours?: readonly string[]; className?: string }) {
  const lines = (hours ?? []).map((line) => line.trim()).filter(Boolean);
  if (lines.length === 0) return null;
  return (
    <div className={className}>
      <OpenNowBadge hours={lines} />
      <dl className="mt-2 space-y-1 text-xs text-[#D0C8BC]">
        {lines.map((line) => {
          const { days, times } = splitHoursLine(line);
          return (
            <div key={line} className="flex items-baseline justify-between gap-3">
              <dt className="flex items-center gap-1.5">
                <Clock className="h-3 w-3 shrink-0 text-[#D4AA56]" aria-hidden="true" />
                {displayHours(days)}
              </dt>
              <dd className="tabular-nums text-[#FAF6EE]">{displayHours(times)}</dd>
            </div>
          );
        })}
      </dl>
    </div>
  );
}
