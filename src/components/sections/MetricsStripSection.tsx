import { Award, Heart, MapPin, Sparkles, Users } from 'lucide-react';
import { STUDIO_METRICS } from '../../data/brand';

function MetricIcon({ iconKey }: { iconKey: (typeof STUDIO_METRICS)[number]['iconKey'] }) {
  const cls = 'h-7 w-7 shrink-0 text-[#D4AA56] stroke-[1.25]';
  switch (iconKey) {
    case 'users':
      return <Users className={cls} aria-hidden="true" />;
    case 'award':
      return <Award className={cls} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={cls} aria-hidden="true" />;
    case 'map':
      return <MapPin className={cls} aria-hidden="true" />;
    case 'heart':
      return <Heart className={cls} aria-hidden="true" />;
  }
}

export function MetricsStripSection() {
  return (
    <section
      aria-label="AFROPINAS studio highlights"
      className="luxury-veined-band border-y border-[#D4AA56]/30"
    >
      <div className="mx-auto max-w-6xl px-5 py-7 sm:px-6 sm:py-9 lg:px-8">
        <div className="grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-3 sm:gap-6 lg:grid-cols-5">
          {STUDIO_METRICS.map((metric, idx) => (
            <div
              key={metric.id}
              className={`flex items-center justify-center gap-3 sm:gap-3.5 ${
                idx === STUDIO_METRICS.length - 1 ? 'col-span-2 sm:col-span-1' : ''
              }`}
            >
              <MetricIcon iconKey={metric.iconKey} />
              <div>
                <p className="font-display text-2xl font-medium leading-none text-[#FFFFFF] tabular-nums sm:text-[34px]">
                  {metric.value}
                </p>
                <p className="mt-1 text-[11px] tracking-[0.04em] text-[#E5DDD0] sm:tracking-[0.06em]">
                  {metric.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
