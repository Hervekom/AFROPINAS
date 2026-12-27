import type { BranchLocation } from '../data/brand';
import { t } from '../data/siteTexts';
import { getLang, tr } from './i18n';

/** Start of the note of a home service request, read back by the admin inbox. */
export const HOME_SERVICE_TAG = 'HOME SERVICE: ';
/** Start of the note of a product reservation to deliver, read back by the admin inbox. */
export const DELIVERY_TAG = 'DELIVERY: ';

/** Name and city of a branch: the branches can share the same name. */
export function branchLabel(branch: BranchLocation): string {
  return `${branch.name}, ${branch.city}`;
}

/** Today's date on the visitor's device, as YYYY-MM-DD. */
export function getTodayIso(): string {
  const now = new Date();
  const offsetMs = now.getTimezoneOffset() * 60000;
  return new Date(now.getTime() - offsetMs).toISOString().split('T')[0];
}

/** A YYYY-MM-DD date written in full, in the visitor's language. */
export function formatDay(iso: string): string {
  return new Date(`${iso}T00:00`).toLocaleDateString(getLang() === 'fr' ? 'fr-FR' : 'en-PH', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

/** How the visitor gets the reserved products, and on which day. */
export interface Fulfilment {
  delivery: boolean;
  date: string;
  address: string;
}

export const EMPTY_FULFILMENT: Fulfilment = { delivery: false, date: '', address: '' };

/** Delivery is offered as long as its name is filled in the admin area. */
export function wantsDelivery(value: Fulfilment): boolean {
  return value.delivery && t('booking.delivery.label') !== '';
}

/** First problem in the visitor's choice, with the field to go to, or null. */
export function checkFulfilment(value: Fulfilment): { field: 'date' | 'address'; message: string } | null {
  const delivery = wantsDelivery(value);
  if (delivery && value.address.trim().length < 8) {
    return { field: 'address', message: tr('Please enter the full delivery address.') };
  }
  if (!value.date) {
    return { field: 'date', message: tr(delivery ? 'Please choose a delivery date.' : 'Please choose a pickup date.') };
  }
  if (value.date < getTodayIso()) {
    return { field: 'date', message: tr('The date cannot be in the past.') };
  }
  return null;
}

/** Note stored with the reservation: the address on the first line, then the visitor's own note. */
export function fulfilmentNotes(value: Fulfilment, notes: string): string {
  const note = notes.trim();
  if (!wantsDelivery(value)) return note;
  const address = value.address.trim().replace(/\s*\n\s*/g, ', ');
  return `${DELIVERY_TAG}${address}${note ? `\n${note}` : ''}`;
}
