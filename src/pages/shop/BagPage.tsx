import { CheckCircle2, Mail, Minus, Plus, ShoppingBag, Trash2, User } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { LuxuryButton } from '../../components/brand/LuxuryButton';
import { Breadcrumbs } from '../../components/shop/Breadcrumbs';
import { FulfilmentFields } from '../../components/shop/FulfilmentFields';
import { ProductImage } from '../../components/shop/ProductCard';
import { useClientStore } from '../../context/ClientStoreContext';
import { BRANCH_LOCATIONS } from '../../data/brand';
import { CONTACT } from '../../data/siteTexts';
import { branchLabel, checkFulfilment, EMPTY_FULFILMENT, formatDay, fulfilmentNotes, wantsDelivery } from '../../lib/booking';
import { formatPrice, getCatalog } from '../../lib/catalog';
import { tr } from '../../lib/i18n';
import { SiteLink } from '../../lib/shopRouter';
import { NotFound } from './NotFound';

/** Longest summary that the database accepts. */
const SUMMARY_MAX = 1000;

interface SentOrder {
  saved: boolean;
  branchCity: string;
  branchName: string;
  guestName: string;
  totalUnits: number;
  /** Such as "Pickup date: Friday, 2 January 2027". */
  dateText: string;
  message: string;
  emailSubject: string;
}

const inputClass =
  'mt-2 w-full rounded-[4px] border border-[#FAF6EE]/40 bg-[#14100B] px-3.5 py-3 text-base text-[#FFFFFF] placeholder:text-[#9A9082] focus:border-[#D4AA56] focus:ring-1 focus:ring-[#D4AA56] focus:outline-none';
const labelClass = 'block text-xs font-medium text-[#D0C8BC]';
const stepClass =
  'inline-flex h-10 w-10 cursor-pointer items-center justify-center text-[#D0C8BC] hover:text-[#FFFFFF] disabled:cursor-not-allowed disabled:opacity-40';

/** The bag with its total, and the reservation for pickup at a studio or for delivery. */
export function BagPage({ onOpenAccount }: { onOpenAccount: () => void }) {
  const { cartItems, cartCount, updateCartQuantity, removeFromCart, clearCart, currentUser, recordReservation } =
    useClientStore();
  const { byId } = getCatalog();

  const [branchId, setBranchId] = useState(BRANCH_LOCATIONS[0].id);
  const [guestName, setGuestName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [fulfilment, setFulfilment] = useState(EMPTY_FULFILMENT);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState<SentOrder | null>(null);

  useEffect(() => {
    if (!currentUser) return;
    setBranchId(currentUser.preferredBranchId);
    setGuestName((typed) => typed || currentUser.fullName);
    setPhone((typed) => typed || currentUser.phone);
  }, [currentUser]);

  const selectedBranch = BRANCH_LOCATIONS.find((branch) => branch.id === branchId) ?? BRANCH_LOCATIONS[0];
  const lines = cartItems.map((item) => {
    const product = byId.get(item.productId);
    const unitPrice = product?.priceValue ?? null;
    return {
      ...item,
      product,
      // The current name, in the visitor's language, when the product still exists.
      name: product?.name ?? item.name,
      priceText: product?.price ?? '',
      lineTotal: unitPrice === null ? null : unitPrice * item.quantity,
    };
  });
  const total = lines.reduce((sum, line) => sum + (line.lineTotal ?? 0), 0);
  const toConfirm = lines.filter((line) => line.lineTotal === null).length;
  const totalText = [
    total > 0 ? formatPrice(total) : '',
    toConfirm > 0 ? tr('{0} product(s) with a price to confirm', toConfirm) : '',
  ]
    .filter(Boolean)
    .join(' + ');

  const delivery = wantsDelivery(fulfilment);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (submitting || lines.length === 0) return;

    const problem = checkFulfilment(fulfilment);
    if (problem) {
      setError(problem.message);
      document.getElementById(`bag-${problem.field}`)?.focus();
      return;
    }
    const cleanName = guestName.trim();
    const cleanPhone = phone.trim();
    const digits = cleanPhone.replace(/\D/g, '');
    if (cleanName.length < 2) {
      setError(tr('Please enter your full name (at least 2 characters).'));
      return;
    }
    if (digits.length < 10 || digits.length > 15) {
      setError(tr('Please enter a valid mobile or WhatsApp number (10–15 digits, e.g. +63 9XX XXX XXXX).'));
      return;
    }

    const dateText = tr(delivery ? 'Delivery date: {0}' : 'Pickup date: {0}', formatDay(fulfilment.date));
    const message = [
      tr(
        delivery
          ? 'Hello AFROPINAS, I would like to reserve the following beauty products for delivery, sent from {0}:'
          : 'Hello AFROPINAS, I would like to reserve the following beauty products for pickup at {0}:',
        branchLabel(selectedBranch),
      ),
      ...lines.map((line) => `• ${line.name} × ${line.quantity}${line.lineTotal === null ? '' : ` · ${formatPrice(line.lineTotal)}`}`),
      tr('Total: {0}', totalText),
      dateText,
      delivery ? tr('Delivery address: {0}', fulfilment.address.trim()) : null,
      tr('Name: {0}', cleanName),
      tr('Contact: {0}', cleanPhone),
      currentUser ? tr('Client Email: {0}', currentUser.email) : null,
      notes.trim() ? tr('Notes: {0}', notes.trim()) : null,
    ]
      .filter(Boolean)
      .join('\n');
    const summary = `${tr('Total: {0}', totalText)} · ${lines.map((line) => `${line.name} (×${line.quantity})`).join(', ')}`;

    setError('');
    setSubmitting(true);
    const saved = await recordReservation({
      type: 'bag',
      branchId: selectedBranch.id,
      branchName: branchLabel(selectedBranch),
      // The complete list is in the items.
      summary: summary.length > SUMMARY_MAX ? `${summary.slice(0, SUMMARY_MAX - 1)}…` : summary,
      items: lines.map((line) => ({
        productId: line.productId,
        name: line.name,
        quantity: line.quantity,
        ...(line.priceText ? { price: line.priceText } : {}),
      })),
      customerName: cleanName,
      phone: cleanPhone,
      notes: fulfilmentNotes(fulfilment, notes),
      preferredDate: fulfilment.date,
    }).catch(() => false);
    setSubmitting(false);

    setSent({
      saved,
      branchCity: selectedBranch.city,
      branchName: branchLabel(selectedBranch),
      guestName: cleanName,
      totalUnits: cartCount,
      dateText,
      message,
      emailSubject: tr('AFROPINAS Beauty Bag Reservation ({0}) - {1}', selectedBranch.city, cleanName),
    });
    clearCart();
    setNotes('');
    setFulfilment(EMPTY_FULFILMENT);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  let content;
  if (sent) {
    content = (
      <div className="mx-auto max-w-xl py-12 text-center" role="status">
        <CheckCircle2 className="mx-auto h-10 w-10 text-[#D4AA56]" aria-hidden="true" />
        <h1 className="mt-4 font-display text-3xl">
          {tr(sent.saved ? 'Bag Reservation Received for {0}' : 'Bag Reservation Ready for {0}', sent.branchCity)}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#D0C8BC]">
          {tr('Thank you, {0}. Your selection of', sent.guestName)}{' '}
          <span className="text-[#FFFFFF] tabular-nums">{sent.totalUnits}</span>{' '}
          {sent.totalUnits === 1 ? tr('item') : tr('items')} {sent.saved ? tr('has been sent to') : tr('is ready to send to')}{' '}
          <span className="text-[#FFFFFF]">{sent.branchName}</span>.{' '}
          {sent.saved
            ? tr('Our team will contact you to confirm availability and studio pricing. You can also message us directly.')
            : tr('Send your bag list to our concierge to confirm availability and studio pricing.')}
        </p>
        <p className="mt-3 text-sm font-semibold text-[#E8C97E]">{sent.dateText}</p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <LuxuryButton
            href={`${CONTACT.whatsappHref}?text=${encodeURIComponent(sent.message)}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            {tr('Send via WhatsApp')}
          </LuxuryButton>
          <LuxuryButton
            variant="secondary"
            href={`${CONTACT.emailHref}?subject=${encodeURIComponent(sent.emailSubject)}&body=${encodeURIComponent(sent.message)}`}
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            {tr('Send via Email')}
          </LuxuryButton>
        </div>
        <SiteLink href="/shop" className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-[#E8C97E] hover:text-[#FFFFFF]">
          {tr('Continue shopping')}
        </SiteLink>
      </div>
    );
  } else if (lines.length === 0) {
    content = (
      <NotFound
        title={tr('Your Beauty Bag Is Empty')}
        text={tr('Add products to your bag to reserve them together.')}
      />
    );
  } else {
    content = (
      <>
        <div className="mt-3 flex flex-wrap items-baseline justify-between gap-3">
          <h1 className="font-display text-3xl font-medium sm:text-4xl">
            {tr('My bag')} <span className="font-sans text-base text-[#E8C97E] tabular-nums">({cartCount})</span>
          </h1>
          <button type="button" onClick={clearCart} className="min-h-10 cursor-pointer text-xs text-[#9A9082] hover:text-[#E8C97E]">
            {tr('Clear All')}
          </button>
        </div>

        <div className="mt-5 grid gap-8 lg:grid-cols-[1fr_24rem]">
          <ul className="self-start border-t border-[#D4AA56]/25">
            {lines.map((line) => (
              <li key={line.productId} className="flex gap-3 border-b border-[#D4AA56]/25 py-4 sm:gap-5">
                <SiteLink
                  href={line.product?.url ?? '/shop'}
                  tabIndex={-1}
                  aria-hidden="true"
                  className="h-20 w-20 shrink-0 overflow-hidden rounded-[6px] sm:h-24 sm:w-24"
                >
                  {line.product ? <ProductImage product={line.product} className="h-full w-full" /> : null}
                </SiteLink>
                <div className="min-w-0 flex-1">
                  <h2 className="font-sans text-sm leading-snug font-medium">
                    <SiteLink href={line.product?.url ?? '/shop'} className="line-clamp-2 hover:text-[#E8C97E]">
                      {line.name}
                    </SiteLink>
                  </h2>
                  <p className="mt-1 text-xs text-[#9A9082] tabular-nums">{line.priceText || tr('Price on request')}</p>
                  <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center rounded-[4px] border border-[#D4AA56]/40">
                      <button
                        type="button"
                        aria-label={tr('Decrease quantity for {0}', line.name)}
                        disabled={line.quantity <= 1}
                        onClick={() => updateCartQuantity(line.productId, line.quantity - 1)}
                        className={stepClass}
                      >
                        <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <span className="w-6 text-center text-sm font-semibold tabular-nums">{line.quantity}</span>
                      <button
                        type="button"
                        aria-label={tr('Increase quantity for {0}', line.name)}
                        disabled={line.quantity >= 10}
                        onClick={() => updateCartQuantity(line.productId, line.quantity + 1)}
                        className={stepClass}
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-[#E8C97E] tabular-nums">
                        {line.lineTotal !== null ? formatPrice(line.lineTotal) : ''}
                      </span>
                      <button
                        type="button"
                        aria-label={tr('Remove {0} from bag', line.name)}
                        onClick={() => removeFromCart(line.productId)}
                        className="inline-flex h-10 w-10 cursor-pointer items-center justify-center text-[#9A9082] hover:text-[#E8C97E]"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="space-y-5 self-start rounded-[8px] border border-[#D4AA56]/40 bg-[#0A0806] p-5 lg:sticky lg:top-24"
          >
            <div>
              <h2 className="font-display text-2xl">{tr('Your reservation')}</h2>
              <div className="mt-3 flex items-baseline justify-between gap-4">
                <span className="text-sm text-[#D0C8BC]">{tr('Total')}</span>
                <span className="text-2xl font-semibold text-[#E8C97E] tabular-nums">
                  {total > 0 ? formatPrice(total) : tr('Price on request')}
                </span>
              </div>
              {toConfirm > 0 && total > 0 ? (
                <p className="mt-1 text-right text-xs text-[#D0C8BC]">+ {tr('{0} product(s) with a price to confirm', toConfirm)}</p>
              ) : null}
              <p className="mt-2 text-xs leading-relaxed text-[#9A9082]">
                {tr('Nothing to pay online. Our team confirms availability with you first.')}
              </p>
            </div>

            <FulfilmentFields
              value={fulfilment}
              onChange={setFulfilment}
              idPrefix="bag"
              labelClass={labelClass}
              inputClass={inputClass}
            >
              <fieldset>
                <legend className={labelClass}>{tr(delivery ? 'Sent From' : 'Pickup Branch')}</legend>
                <div className="mt-2 space-y-2">
                  {BRANCH_LOCATIONS.map((branch) => (
                    <label
                      key={branch.id}
                      className={`flex cursor-pointer gap-3 rounded-[4px] border px-3.5 py-3 ${
                        branch.id === selectedBranch.id
                          ? 'border-[#D4AA56] bg-[#14100B]'
                          : 'border-[#FAF6EE]/15 hover:border-[#D4AA56]/45'
                      }`}
                    >
                      <input
                        type="radio"
                        name="pickup-branch"
                        checked={branch.id === selectedBranch.id}
                        onChange={() => setBranchId(branch.id)}
                        className="mt-0.5 h-4 w-4 shrink-0 accent-[#D4AA56]"
                      />
                      <span className="text-xs leading-snug text-[#D0C8BC]">
                        <span className="block text-sm font-semibold text-[#FFFFFF]">{branch.city}</span>
                        {branch.address}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>
            </FulfilmentFields>

            <div>
              <label htmlFor="bag-name" className={labelClass}>{tr('Full Name')}</label>
              <input
                id="bag-name"
                type="text"
                autoComplete="name"
                value={guestName}
                onChange={(event) => setGuestName(event.target.value)}
                placeholder={tr('Your full name')}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="bag-phone" className={labelClass}>{tr('Phone / WhatsApp')}</label>
              <input
                id="bag-phone"
                type="tel"
                autoComplete="tel"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                placeholder={tr('+63 9XX XXX XXXX')}
                className={`${inputClass} tabular-nums`}
              />
            </div>
            <div>
              <label htmlFor="bag-notes" className={labelClass}>{tr('Notes (Optional)')}</label>
              <input
                id="bag-notes"
                type="text"
                maxLength={500}
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
                placeholder={tr('Any note or question')}
                className={inputClass}
              />
            </div>

            {error ? <p role="alert" className="text-sm text-[#E8C97E]">{error}</p> : null}

            <LuxuryButton type="submit" size="lg" disabled={submitting} className="h-12 w-full disabled:opacity-60">
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              {submitting ? tr('Sending...') : tr('Reserve Bag ({0})', cartCount)}
            </LuxuryButton>

            {!currentUser ? (
              <button
                type="button"
                onClick={onOpenAccount}
                className="flex min-h-11 w-full cursor-pointer items-center gap-2 text-left text-xs leading-relaxed text-[#D0C8BC] hover:text-[#FFFFFF]"
              >
                <User className="h-4 w-4 shrink-0 text-[#D4AA56]" aria-hidden="true" />
                {tr('Create a client account to save your bag and track studio reservations.')}
              </button>
            ) : null}
          </form>
        </div>
      </>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-5 lg:px-8 lg:py-8">
      <Breadcrumbs items={[{ name: tr('My bag') }]} />
      {content}
    </div>
  );
}
