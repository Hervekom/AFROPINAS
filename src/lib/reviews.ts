import { supabase } from './supabase';

export interface ClientReview {
  id: string;
  author: string;
  rating: number;
  service: string;
  quote: string;
}

export type ReviewInput = Omit<ClientReview, 'id'>;

/** Published client reviews, or null when the database cannot take reviews. */
export async function loadReviews(): Promise<ClientReview[] | null> {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from('reviews')
    .select('id, author, rating, service, quote')
    .eq('status', 'published')
    .order('created_at', { ascending: false })
    .limit(60);
  if (error) {
    console.warn('Client reviews are unavailable:', error.message);
    return null;
  }
  return data;
}

export async function sendReview(input: ReviewInput): Promise<'sent' | 'already-pending' | 'failed'> {
  if (!supabase) return 'failed';
  const { error } = await supabase.from('reviews').insert(input);
  if (!error) return 'sent';
  if (error.code === '23505') return 'already-pending';
  console.error('Could not save the review:', error.message);
  return 'failed';
}
