import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { VIDEO_CLIPS, type VideoClip } from '../../data/brand';
import { t } from '../../data/siteTexts';
import { tr } from '../../lib/i18n';
import { SectionHeading } from '../brand/SectionHeading';

const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * One clip. It plays silently, in a loop, while it is on screen, and pauses
 * when it leaves. With reduced motion, it waits for a tap.
 */
function ReelCard({ clip }: { clip: VideoClip }) {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const element = video.current;
    if (!element || reducedMotion() || typeof IntersectionObserver === 'undefined') return;
    const watcher = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) void element.play().catch(() => undefined);
        else element.pause();
      },
      { threshold: 0.6 },
    );
    watcher.observe(element);
    return () => watcher.disconnect();
  }, [clip.videoSrc]);

  const toggle = () => {
    const element = video.current;
    if (!element) return;
    if (element.paused) void element.play().catch(() => undefined);
    else element.pause();
  };

  return (
    <li className="relative w-[46%] shrink-0 snap-start overflow-hidden rounded-[4px] border border-[#D4AA56]/40 bg-[#0A0806] sm:w-[31%] lg:w-[23%]">
      <video
        ref={video}
        src={clip.videoSrc}
        poster={clip.posterSrc || undefined}
        muted
        loop
        playsInline
        preload="none"
        aria-label={clip.title}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="aspect-[9/16] w-full bg-[#120E0A] object-cover"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent from-55% to-[#050403]/85"
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={tr(playing ? 'Pause {0}' : 'Play {0}', clip.title)}
        className="absolute inset-0 flex items-start justify-end p-2.5 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#E8C97E]"
      >
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E8C97E] text-[#1A1206] shadow-lg">
          {playing ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="ml-0.5 h-4 w-4" aria-hidden="true" />}
        </span>
      </button>
      <p className="pointer-events-none absolute right-3 bottom-3 left-3 text-sm font-medium text-[#FFFFFF]">{clip.title}</p>
    </li>
  );
}

/** Short clips filmed in the salon. Hidden while the list in the admin area is empty. */
export function VideoReelsSection() {
  const row = useRef<HTMLUListElement>(null);
  const clips = VIDEO_CLIPS.filter((clip) => clip.videoSrc);
  if (clips.length === 0) return null;

  const scroll = (direction: 1 | -1) => {
    const element = row.current;
    if (!element) return;
    element.scrollBy({ left: direction * element.clientWidth * 0.8, behavior: reducedMotion() ? 'auto' : 'smooth' });
  };

  return (
    <section id="videos" aria-label={tr('AFROPINAS videos')} className="bg-[#050403] pb-14 sm:pb-18">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={t('home.videos.eyebrow')} title={t('home.videos.title')} align="center" />
        <ul
          ref={row}
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.key === 'ArrowRight') scroll(1);
            if (event.key === 'ArrowLeft') scroll(-1);
          }}
          className="mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 [scrollbar-width:none] focus-visible:outline-2 focus-visible:outline-[#E8C97E] sm:gap-4"
        >
          {clips.map((clip) => (
            <ReelCard key={clip.id} clip={clip} />
          ))}
        </ul>
        {clips.length > 2 ? (
          <div className={`mt-4 flex justify-center gap-3 ${clips.length <= 4 ? 'lg:hidden' : ''}`}>
            {([-1, 1] as const).map((direction) => (
              <button
                key={direction}
                type="button"
                onClick={() => scroll(direction)}
                aria-label={tr(direction < 0 ? 'Previous video' : 'Next video')}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AA56]/50 text-[#E8C97E] transition-colors hover:border-[#E8C97E] focus-visible:outline-2 focus-visible:outline-[#E8C97E]"
              >
                {direction < 0 ? <ChevronLeft className="h-5 w-5" aria-hidden="true" /> : <ChevronRight className="h-5 w-5" aria-hidden="true" />}
              </button>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
