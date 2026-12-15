import { Star } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { DETAILED_SERVICE_CATALOG } from '../../data/brand';
import { sendReview } from '../../lib/reviews';
import { LuxuryButton } from '../brand/LuxuryButton';

const LABEL = 'block text-[11px] font-medium tracking-[0.14em] text-[#D0C8BC] uppercase';
const FIELD =
  'mt-2 w-full rounded-[2px] border border-[#FAF6EE]/40 bg-[#14100B] px-3.5 py-3 text-base text-[#FFFFFF] placeholder:text-[#9A9082] focus:border-[#E8C97E] focus:ring-2 focus:ring-[#D4AA56]/45 focus:outline-none';

export function ReviewForm({
  initialName,
  onSent,
  onCancel,
}: {
  initialName: string;
  onSent: () => void;
  onCancel: () => void;
}) {
  const [rating, setRating] = useState(0);
  const [author, setAuthor] = useState(initialName.slice(0, 60));
  const [service, setService] = useState('');
  const [quote, setQuote] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (busy) return;
    if (rating === 0) return setError('Please choose a rating from 1 to 5 stars.');
    if (author.trim().length < 2) return setError('Please enter the name to show with your review.');
    if (quote.trim().length < 10) return setError('Please write at least 10 characters about your visit.');
    setError('');
    setBusy(true);
    const result = await sendReview({
      rating,
      author: author.trim(),
      service,
      quote: quote.trim(),
    }).catch(() => 'failed' as const);
    setBusy(false);
    if (result === 'sent') onSent();
    else if (result === 'already-pending') {
      setError('Your previous review is still waiting for approval. You can write another one after that.');
    } else setError('Your review could not be sent. Check your connection and try again.');
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-label="Leave a review"
      className="mx-auto mt-8 max-w-xl space-y-4 rounded-[2px] border border-[#D4AA56]/38 bg-[#0A0806] p-5 text-left sm:p-8"
    >
      <fieldset>
        <legend className={LABEL}>Your rating</legend>
        <div className="mt-1 flex">
          {[1, 2, 3, 4, 5].map((value) => (
            <label
              key={value}
              className="cursor-pointer rounded-[2px] p-2 focus-within:outline-2 focus-within:outline-[#E8C97E]"
            >
              <input
                type="radio"
                name="review-rating"
                value={value}
                checked={rating === value}
                onChange={() => setRating(value)}
                className="sr-only"
              />
              <span className="sr-only">{value === 1 ? '1 star' : `${value} stars`}</span>
              <Star
                aria-hidden="true"
                className={`h-7 w-7 text-[#D4AA56] ${value <= rating ? 'fill-[#D4AA56]' : ''}`}
              />
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="review-author" className={LABEL}>
          Name shown
        </label>
        <input
          id="review-author"
          value={author}
          maxLength={60}
          autoComplete="name"
          onChange={(event) => setAuthor(event.target.value)}
          className={FIELD}
        />
      </div>

      <div>
        <label htmlFor="review-service" className={LABEL}>
          Service (optional)
        </label>
        <select
          id="review-service"
          value={service}
          onChange={(event) => setService(event.target.value)}
          className={FIELD}
        >
          <option value="">Choose a service</option>
          {DETAILED_SERVICE_CATALOG.map((item) => (
            <option key={item.id} value={item.title}>
              {item.title}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="review-quote" className={LABEL}>
          Your review
        </label>
        <textarea
          id="review-quote"
          rows={4}
          value={quote}
          maxLength={500}
          placeholder="Tell us about your visit"
          onChange={(event) => setQuote(event.target.value)}
          className={FIELD}
        />
      </div>

      {error ? (
        <p role="alert" className="text-sm text-[#F0A89C]">
          {error}
        </p>
      ) : null}
      <div className="flex flex-wrap gap-3">
        <LuxuryButton type="submit" variant="primary" size="md" disabled={busy}>
          {busy ? 'Sending…' : 'Send review'}
        </LuxuryButton>
        <LuxuryButton variant="secondary" size="md" onClick={onCancel}>
          Cancel
        </LuxuryButton>
      </div>
    </form>
  );
}
