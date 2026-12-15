import { Star } from 'lucide-react';
import { useState } from 'react';
import { CLIENT_TESTIMONIALS } from '../../data/brand';
import { t } from '../../data/siteTexts';
import { SectionHeading } from '../brand/SectionHeading';

export function ClientTestimonialsSection() {
  const [pageIndex, setPageIndex] = useState(0);
  const pageSize = 3;
  const totalPages = Math.ceil(CLIENT_TESTIMONIALS.length / pageSize);
  const visibleReviews = CLIENT_TESTIMONIALS.slice(
    pageIndex * pageSize,
    pageIndex * pageSize + pageSize,
  );

  if (CLIENT_TESTIMONIALS.length === 0) return null;

  return (
    <section id="reviews" className="bg-[#050403] py-14 sm:py-18">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t('home.reviews.eyebrow')}
          title={t('home.reviews.title')}
          align="center"
        />

        <div aria-hidden="true" className="mt-3 flex items-center justify-center gap-2 text-[#D4AA56]">
          <span className="h-px w-8 bg-[#D4AA56]/45" />
          <Star className="h-3 w-3 fill-[#D4AA56]" />
          <Star className="h-2.5 w-2.5 fill-[#D4AA56]" />
          <span className="h-px w-8 bg-[#D4AA56]/45" />
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:gap-5 md:grid-cols-3">
          {visibleReviews.map((review) => (
            <article
              key={review.id}
              className="flex items-start gap-3.5 rounded-[2px] border border-[#D4AA56]/32 bg-[#0A0806] p-5 sm:gap-4 sm:p-6"
            >
              {review.avatarSrc ? (
                <img
                  src={review.avatarSrc}
                  alt={review.author}
                  referrerPolicy="no-referrer"
                  className="h-12 w-12 shrink-0 rounded-full border border-[#D4AA56]/70 object-cover object-top sm:h-15 sm:w-15"
                />
              ) : (
                <span
                  aria-hidden="true"
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#D4AA56]/70 font-display text-xl text-[#E8C97E] sm:h-15 sm:w-15"
                >
                  {review.author.charAt(0)}
                </span>
              )}

              <div className="min-w-0">
                <span
                  aria-hidden="true"
                  className="block font-display text-2xl leading-none text-[#D4AA56]"
                >
                  “
                </span>
                <p className="-mt-1 text-xs leading-relaxed text-[#EFE9DF]">{review.quote}</p>

                <div className="mt-3 flex items-center gap-1" aria-label="5 out of 5 stars">
                  {[0, 1, 2, 3, 4].map((star) => (
                    <Star
                      key={star}
                      className="h-3 w-3 fill-[#D4AA56] text-[#D4AA56]"
                      aria-hidden="true"
                    />
                  ))}
                </div>

                <p className="mt-2 text-xs font-medium text-[#E8C97E]">
                  — {review.author}{' '}
                  {review.service ? (
                    <span className="font-normal text-[#9A9082]">· {review.service}</span>
                  ) : null}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-center gap-1 sm:mt-7">
          {Array.from({ length: totalPages > 1 ? totalPages : 0 }).map((_, idx) => {
            const active = idx === pageIndex;
            return (
              <button
                key={idx}
                type="button"
                aria-label={`View testimonials page ${idx + 1}`}
                aria-pressed={active}
                onClick={() => setPageIndex(idx)}
                className="inline-flex h-9 items-center justify-center px-2 cursor-pointer"
              >
                <span
                  className={`block transition-all duration-150 ${
                    active
                      ? 'h-1 w-6 rounded-full bg-[#D4AA56]'
                      : 'h-2 w-2 rounded-full bg-[#D4AA56]/35 hover:bg-[#D4AA56]/70'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
