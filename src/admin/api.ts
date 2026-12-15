import { supabase } from '../lib/supabase';
import type { CollectionName } from '../data/siteContent';

export type ItemData = Record<string, unknown>;

export interface ContentRow {
  collection: CollectionName;
  id: string;
  position: number;
  visible: boolean;
  data: ItemData;
}

export interface ReservationRow {
  id: string;
  created_at: string;
  status: 'new' | 'confirmed' | 'completed' | 'cancelled';
  type: 'appointment' | 'product' | 'bag';
  branch_id: string;
  customer_name: string;
  phone: string;
  summary: string;
  preferred_date: string | null;
  time_window: string | null;
  notes: string | null;
}

export interface MessageRow {
  id: string;
  created_at: string;
  status: 'new' | 'answered' | 'archived';
  branch_id: string;
  full_name: string;
  email: string;
  phone: string;
  topic: string;
  message: string;
}

const MEDIA_BUCKET = 'site-media';
const MAX_IMAGE_SIDE = 1600;

/** The admin area is only rendered when the database is configured. */
export function db() {
  if (!supabase) throw new Error('La base de données n’est pas configurée.');
  return supabase;
}

function check(error: { message: string } | null): void {
  if (!error) return;
  console.error('Admin request failed:', error.message);
  throw new Error('L’enregistrement a échoué. Vérifiez votre connexion, puis réessayez.');
}

/** A refused change returns no row instead of an error. */
function checkChanged(rows: unknown[] | null): void {
  if (!rows?.length) {
    throw new Error('Aucune modification enregistrée. Rechargez la page et reconnectez-vous.');
  }
}

export async function listItems(collection: CollectionName): Promise<ContentRow[]> {
  const { data, error } = await db()
    .from('content_items')
    .select('collection, id, position, visible, data')
    .eq('collection', collection)
    .order('position')
    .order('id');
  if (error) {
    console.error('Could not load the content:', error.message);
    throw new Error('Le chargement a échoué. Vérifiez votre connexion, puis réessayez.');
  }
  return data as ContentRow[];
}

/** Creates or replaces entries in one request. */
export async function saveItems(rows: ContentRow[]): Promise<void> {
  const { data, error } = await db().from('content_items').upsert(rows).select('id');
  check(error);
  checkChanged(data);
}

export async function deleteItem(collection: CollectionName, id: string): Promise<void> {
  const { data, error } = await db()
    .from('content_items')
    .delete()
    .eq('collection', collection)
    .eq('id', id)
    .select('id');
  check(error);
  checkChanged(data);
}

export async function listTexts(): Promise<Map<string, string>> {
  const { data, error } = await db().from('site_texts').select('key, value');
  if (error) {
    console.error('Could not load the texts:', error.message);
    throw new Error('Le chargement a échoué. Vérifiez votre connexion, puis réessayez.');
  }
  return new Map(data.map((row) => [row.key as string, row.value as string]));
}

/** Stores the changed texts and forgets those set back to their default. */
export async function saveTexts(
  changed: Array<{ key: string; value: string }>,
  reset: string[],
): Promise<void> {
  if (changed.length > 0) {
    const { data, error } = await db().from('site_texts').upsert(changed).select('key');
    check(error);
    checkChanged(data);
  }
  if (reset.length > 0) {
    const { error } = await db().from('site_texts').delete().in('key', reset);
    check(error);
  }
}

export async function listInbox<T>(
  table: 'reservations' | 'contact_messages',
  limit = 300,
): Promise<T[]> {
  const { data, error } = await db()
    .from(table)
    .select('*')
    .order('created_at', { ascending: false })
    .limit(limit);
  if (error) {
    console.error('Could not load the list:', error.message);
    throw new Error('Le chargement a échoué. Vérifiez votre connexion, puis réessayez.');
  }
  return data as T[];
}

export async function countNew(table: 'reservations' | 'contact_messages'): Promise<number> {
  const { data, error } = await db().from(table).select('id').eq('status', 'new').limit(300);
  if (error) {
    console.error('Could not count the new requests:', error.message);
    return 0;
  }
  return data.length;
}

export async function setInboxStatus(
  table: 'reservations' | 'contact_messages',
  id: string,
  status: string,
): Promise<void> {
  const { data, error } = await db().from(table).update({ status }).eq('id', id).select('id');
  check(error);
  checkChanged(data);
}

export async function deleteInboxRow(
  table: 'reservations' | 'contact_messages',
  id: string,
): Promise<void> {
  const { data, error } = await db().from(table).delete().eq('id', id).select('id');
  check(error);
  checkChanged(data);
}

function toBlob(canvas: HTMLCanvasElement, type: string): Promise<Blob | null> {
  return new Promise((resolve) => canvas.toBlob(resolve, type, 0.85));
}

/** Resizes a photo so that the website stays fast, whatever the phone sent. */
async function shrinkImage(file: File): Promise<Blob> {
  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(file);
  } catch {
    throw new Error('Cette photo ne peut pas être lue. Choisissez une image JPG, PNG ou WebP.');
  }
  const scale = Math.min(1, MAX_IMAGE_SIDE / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(bitmap.width * scale));
  canvas.height = Math.max(1, Math.round(bitmap.height * scale));
  canvas.getContext('2d')?.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();

  // Browsers that cannot write WebP answer with a PNG, which is heavy for photos.
  let blob = await toBlob(canvas, 'image/webp');
  if (blob?.type !== 'image/webp' && file.type !== 'image/png') {
    blob = await toBlob(canvas, 'image/jpeg');
  }
  if (!blob) throw new Error('Cette photo n’a pas pu être préparée. Essayez-en une autre.');
  return blob;
}

export async function uploadImage(file: File): Promise<string> {
  const blob = await shrinkImage(file);
  const path = `${crypto.randomUUID()}.${blob.type.split('/')[1]}`;
  const bucket = db().storage.from(MEDIA_BUCKET);
  const { error } = await bucket.upload(path, blob, {
    contentType: blob.type,
    cacheControl: '31536000',
  });
  if (error) {
    console.error('Image upload failed:', error.message);
    throw new Error('L’envoi de la photo a échoué. Réessayez.');
  }
  return bucket.getPublicUrl(path).data.publicUrl;
}

export function errorText(error: unknown): string {
  return error instanceof Error ? error.message : 'Une erreur est survenue. Réessayez.';
}
