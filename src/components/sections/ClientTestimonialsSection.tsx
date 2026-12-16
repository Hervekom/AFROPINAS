import { Star } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useClientStore } from '../../context/ClientStoreContext';
import { BRANCH_LOCATIONS, CLIENT_TESTIMONIALS } from '../../data/brand';
import { t } from '../../data/siteTexts';
import { loadReviews, type ClientReview } from '../../lib/reviews';
import { LuxuryButton } from '../brand/LuxuryButton';
import { SectionHeading } from '../brand/SectionHeading';
import { ReviewForm } from './ReviewForm';
import { tr } from '../../lib/i18n';

// The summary appears once clients have sent enough reviews to mean something.
const MIN_REVIEWS_FOR_SUMMARY = 3;

function RatingSummary({ reviews }: { reviews: ClientReview[] }) {
  const count = reviews.length;
  const average = reviews.reduce((sum, review) => sum + review.rating, 0) / count;
  const rounded = Math.round(average * 10) / 10;
  return (
    <div className="mx-auto mt-8 grid max-w-xl grid-cols-[auto_minmax(0,1fr)] lg:mt-0 items-center gap-6 rounded-[8px] border border-[#D4AA56]/32 bg-[#0A0806] p-5 sm:p-6">
      <div className="text-center">
        <p className="font-display text-5xl leading-none text-[#E8C97E] tabular-nums">
          {rounded.toFixed(1)}
        </p>
        <div className="mt-1.5 flex justify-center gap-0.5" role="img" aria-label={tr('Average {0} out of 5 stars', rounded)}>
          {[1, 2, 3, 4, 5].map((star) => (
            <Star
              key={star}
              aria-hidden="true"
              className={`h-3.5 w-3.5 text-[#D4AA56] ${star <= Math.round(average) ? 'fill-[#D4AA56]' : ''}`}
            />
          ))}
        </div>
        <p className="mt-1.5 text-xs text-[#9A9082]">
          {count > 1 ? tr('{0} client reviews', count) : tr('{0} client review', count)}
        </p>
      </div>
      <div className="space-y-1.5">
        {[5, 4, 3, 2, 1].map((stars) => {
          const share = reviews.filter((review) => review.rating === stars).length / count;
          return (
            <div key={stars} className="flex items-center gap-2 text-[11px] text-[#9A9082]">
              <span className="w-2 tabular-nums">{stars}</span>
              <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#2A2114]">
                <span className="block h-full rounded-full bg-[#D4AA56]" style={{ width: `${share * 100}%` }} />
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function ClientTestimonialsSection({ onOpenAccount }: { onOpenAccount: () => void }) {
  const { currentUser } = useClientStore();
  // Null until the database answers, or when it cannot take reviews.
  const [clientReviews, setClientReviews] = useState<ClientReview[] | null>(null);
  const [writing, setWriting] = useState(false);
  const [sent, setSent] = useState(false);
  const [branchFilter, setBranchFilter] = useState('');
  const showSummary = (clientReviews?.length ?? 0) >= MIN_REVIEWS_FOR_SUMMARY;
  const branchWords = BRANCH_LOCATIONS.map((branch) => branch.city.replace(/\s*City$/i, ''));
  const allReviews = [
    ...(clientReviews ?? []).map((review) => ({ ...review, avatarSrc: '' })),
    ...CLIENT_TESTIMONIALS.map((review) => ({ ...review, rating: 5 })),
  ];
  const reviews = branchFilter
    ? allReviews.filter((review) => review.service.toLowerCase().includes(branchFilter.toLowerCase()))
    : allReviews;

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
  const pageSize = showSummary ? 4 : 3;
  const totalPages = Math.ceil(reviews.length / pageSize);
  const visibleReviews = reviews.slice(
    pageIndex * pageSize,
    pageIndex * pageSize + pageSize,
  );

  if (allReviews.length === 0 && !clientReviews) return null;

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

        <div className={showSummary ? 'lg:mt-4 lg:grid lg:grid-cols-[320px_minmax(0,1fr)] lg:items-start lg:gap-12' : 'flex flex-col'}>
        {/* Without a summary, the review button stays under the reviews, as before. */}
        <div className={showSummary ? 'lg:sticky lg:top-24' : 'order-2'}>
        {showSummary && clientReviews ? (
          <>
            <RatingSummary reviews={clientReviews} />
            {branchWords.length > 1 ? (
              <div role="tablist" aria-label={tr('Filter reviews by studio')} className="mt-5 flex flex-wrap justify-center gap-2">
                {['', ...branchWords].map((word) => {
                  const active = branchFilter === word;
                  return (
                    <button
                      key={word || 'all'}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => {
                        setBranchFilter(word);
                        setPageIndex(0);
                      }}
                      className={`min-h-10 cursor-pointer rounded-full border px-4 text-xs font-medium transition-colors ${
                        active
                          ? 'border-[#E8C97E] bg-[#E8C97E] text-[#1A1206]'
                          : 'border-[#D4AA56]/35 text-[#D0C8BC] hover:border-[#E8C97E]'
                      }`}
                    >
                      {word || tr('All')}
                    </button>
                  );
                })}
              </div>
            ) : null}
          </>
        ) : null}
        {clientReviews ? (
          <div className="mt-6 text-center">
            {sent ? (
              <p role="status" className="text-sm text-[#E8C97E]">
                {tr('Thank you! Your review will appear here once our team has approved it.')}
              </p>
            ) : !currentUser ? (
              <>
                <p className="mb-3 text-sm text-[#D0C8BC]">{tr('You need a client account to leave a review.')}</p>
                <LuxuryButton variant="secondary" size="md" onClick={onOpenAccount}>
                  {tr('Sign in to leave a review')}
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
                {tr('Leave a review')}
              </LuxuryButton>
            )}
          </div>
        ) : null}
        </div>
        <div className={showSummary ? '' : 'order-1'}>
        <div className={`mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:gap-5 ${showSummary ? 'md:grid-cols-2 lg:mt-0' : 'md:grid-cols-3'}`}>
          {visibleReviews.map((review) => (
            <article
              key={review.id}
              className="flex items-start gap-3.5 rounded-[2px] border border-[#D4AA56]/32 bg-[#0A0806] p-5 sm:gap-4 sm:p-6"
            >
              {review.avatarSrc ? (
                <img
                  loading="lazy"
                  decoding="async"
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
                <p className="-mt-1 text-sm leading-relaxed break-words text-[#EFE9DF] lg:text-base">{review.quote}</p>

                <div className="mt-3 flex items-center gap-1" role="img" aria-label={tr('{0} out of 5 stars', review.rating)}>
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
                aria-label={tr('View testimonials page {0}', idx + 1)}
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
        </div>
      </div>
    </section>
  );
}
