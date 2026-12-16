import { Eye, EyeOff, Star, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { deleteInboxRow, errorText, listReviews, setInboxStatus, type ReviewRow } from './api';
import { Button, Loading, Notice, PanelHeader } from './ui';
import { adminLocale, L } from './i18n';

export const REVIEW_STATUS: Record<ReviewRow['status'], string> = {
  pending: 'À valider',
  published: 'Publié',
  hidden: 'Masqué',
};

export function ReviewsPanel({ onNewCount }: { onNewCount: (count: number) => void }) {
  const [reviews, setReviews] = useState<ReviewRow[] | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;
    listReviews()
      .then((rows) => !cancelled && setReviews(rows))
      .catch((loadError: unknown) => !cancelled && setError(errorText(loadError)));
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (reviews) onNewCount(reviews.filter((review) => review.status === 'pending').length);
  }, [reviews, onNewCount]);

  const change = async (action: () => Promise<void>, apply: (list: ReviewRow[]) => ReviewRow[]) => {
    setBusy(true);
    setError('');
    try {
      await action();
      setReviews((prev) => (prev ? apply(prev) : prev));
    } catch (actionError) {
      setError(errorText(actionError));
    } finally {
      setBusy(false);
    }
  };

  const setStatus = (review: ReviewRow, status: ReviewRow['status']) =>
    change(
      () => setInboxStatus('reviews', review.id, status),
      (list) => list.map((item) => (item.id === review.id ? { ...item, status } : item)),
    );

  return (
    <section>
      <PanelHeader
        title="Avis reçus"
        intro="Les avis écrits par les clients qui ont un compte. Un avis apparaît sur la page d’accueil une fois publié."
      />
      {error ? (
        <div className="mb-4">
          <Notice tone="error">{error}</Notice>
        </div>
      ) : null}
      {!reviews ? (
        error ? null : <Loading />
      ) : reviews.length === 0 ? (
        <p className="rounded-xl border border-dashed border-[#C9962E]/60 px-5 py-10 text-center text-sm text-[#5E4A22]">
          {L('Aucun avis reçu pour le moment.')}
        </p>
      ) : (
        <ul className="space-y-3">
          {reviews.map((review) => (
            <li
              key={review.id}
              className={`rounded-2xl border bg-[#FFFFFF] p-4 shadow-[0_2px_8px_rgba(138,90,0,0.08)] sm:p-5 ${
                review.status === 'pending' ? 'border-2 border-[#C9962E]' : 'border-[#C9962E]/35'
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <p className="text-lg font-semibold break-words text-[#2B1D06]">{review.author}</p>
                  <p className="text-xs text-[#7A6332]">
                    {review.service ? `${review.service} · ` : ''}
                    {new Date(review.created_at).toLocaleString(adminLocale(), { dateStyle: 'long', timeStyle: 'short' })}
                  </p>
                </div>
                <span className="rounded-full bg-[#F7DF9C] px-3 py-1 text-xs font-semibold text-[#5C3B00]">
                  {L(REVIEW_STATUS[review.status])}
                </span>
              </div>
              <p className="mt-3 flex gap-1" role="img" aria-label={L('Note : {0} sur 5', review.rating)}>
                {[1, 2, 3, 4, 5].map((value) => (
                  <Star
                    key={value}
                    aria-hidden="true"
                    className={`h-5 w-5 text-[#B07C16] ${value <= review.rating ? 'fill-[#D4AA56]' : ''}`}
                  />
                ))}
              </p>
              <p className="mt-2 text-sm break-words whitespace-pre-wrap text-[#2B1D06]">{review.quote}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {review.status !== 'published' ? (
                  <Button tone="primary" disabled={busy} onClick={() => void setStatus(review, 'published')}>
                    <Eye className="h-5 w-5" aria-hidden="true" />
                    {L('Publier')}
                  </Button>
                ) : null}
                {review.status !== 'hidden' ? (
                  <Button disabled={busy} onClick={() => void setStatus(review, 'hidden')}>
                    <EyeOff className="h-5 w-5" aria-hidden="true" />
                    {review.status === 'pending' ? L('Ne pas publier') : L('Masquer')}
                  </Button>
                ) : null}
                <Button
                  tone="danger"
                  disabled={busy}
                  onClick={() => {
                    if (!window.confirm(L('Supprimer définitivement l’avis de {0} ?', review.author))) return;
                    void change(
                      () => deleteInboxRow('reviews', review.id),
                      (list) => list.filter((item) => item.id !== review.id),
                    );
                  }}
                >
                  <Trash2 className="h-5 w-5" aria-hidden="true" />
                  {L('Supprimer')}
                </Button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
