import { Star } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useClientStore } from '../../context/ClientStoreContext';
import { CLIENT_TESTIMONIALS } from '../../data/brand';
import { t } from '../../data/siteTexts';
import { loadReviews, type ClientReview } from '../../lib/reviews';
import { LuxuryButton } from '../brand/LuxuryButton';
import { SectionHeading } from '../brand/SectionHeading';
import { ReviewForm } from './ReviewForm';

export function ClientTestimonialsSection({ onOpenAccount }: { onOpenAccount: () => void }) {
  const { currentUser } = useClientStore();
  // Null until the database answers, or when it cannot take reviews.
  const [clientReviews, setClientReviews] = useState<ClientReview[] | null>(null);
  const [writing, setWriting] = useState(false);
  const [sent, setSent] = useState(false);
  const reviews = [
    ...(clientReviews ?? []).map((review) => ({ ...review, avatarSrc: '' })),
    ...CLIENT_TESTIMONIALS.map((review) => ({ ...review, rating: 5 })),
  ];

  useEffect(() => {
    let cancelled = false;
    loadReviews()
      .then((list) => !cancelled && setClientReviews(list))
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  const [pageIndex, setPageIndex] = useState(0);
  const pageSize = 3;
  const totalPages = Math.ceil(reviews.length / pageSize);
  const visibleReviews = reviews.slice(
    pageIndex * pageSize,
    pageIndex * pageSize + pageSize,
  );

  if (reviews.length === 0 && !clientReviews) return null;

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
                <p className="-mt-1 text-xs leading-relaxed break-words text-[#EFE9DF]">{review.quote}</p>

                <div className="mt-3 flex items-center gap-1" role="img" aria-label={`${review.rating} out of 5 stars`}>
                  {[0, 1, 2, 3, 4].map((star) => (
                    <Star
                      key={star}
                      className={`h-3 w-3 text-[#D4AA56] ${star < review.rating ? 'fill-[#D4AA56]' : ''}`}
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

        {clientReviews ? (
          <div className="mt-6 text-center">
            {sent ? (
              <p role="status" className="text-sm text-[#E8C97E]">
                Thank you! Your review will appear here once our team has approved it.
              </p>
            ) : !currentUser ? (
              <>
                <p className="mb-3 text-sm text-[#D0C8BC]">You need a client account to leave a review.</p>
                <LuxuryButton variant="secondary" size="md" onClick={onOpenAccount}>
                  Sign in to leave a review
                </LuxuryButton>
              </>
            ) : writing ? (
              <ReviewForm
                initialName={currentUser.fullName}
                onCancel={() => setWriting(false)}
                onSent={() => {
                  setWriting(false);
                  setSent(true);
                }}
              />
            ) : (
              <LuxuryButton variant="secondary" size="md" onClick={() => setWriting(true)}>
                Leave a review
              </LuxuryButton>
            )}
          </div>
        ) : null}
      </div>
    </section>
  );
}
