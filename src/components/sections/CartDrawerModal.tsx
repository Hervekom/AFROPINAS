import { CheckCircle2, Mail, Minus, Plus, ShoppingBag, Trash2, User, X } from 'lucide-react';
import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { useClientStore } from '../../context/ClientStoreContext';
import { BEAUTY_PRODUCTS, BRANCH_LOCATIONS } from '../../data/brand';
import { CONTACT } from '../../data/siteTexts';
import { LuxuryButton } from '../brand/LuxuryButton';
import { tr } from '../../lib/i18n';

interface CartDrawerModalProps {
  open: boolean;
  onClose: () => void;
  onBrowseProducts: () => void;
  onOpenAccount: () => void;
}

interface SubmittedBagState {
  saved: boolean;
  branchCity: string;
  branchName: string;
  guestName: string;
  totalUnits: number;
  whatsappText: string;
  emailSubject: string;
  emailBody: string;
}

export function CartDrawerModal({
  open,
  onClose,
  onBrowseProducts,
  onOpenAccount,
}: CartDrawerModalProps) {
  const {
    cartItems,
    cartCount,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    currentUser,
    recordReservation,
  } = useClientStore();

  const [branchId, setBranchId] = useState(BRANCH_LOCATIONS[0].id);
  const [guestName, setGuestName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedBag, setSubmittedBag] = useState<SubmittedBagState | null>(null);

  const resetAndClose = useCallback(() => {
    setSubmittedBag(null);
    setError('');
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (!open) return;
    setSubmittedBag(null);
    setError('');
    if (currentUser) {
      setBranchId(currentUser.preferredBranchId);
      setGuestName(currentUser.fullName);
      setPhone(currentUser.phone);
    }
  }, [open, currentUser]);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        resetAndClose();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, resetAndClose]);

  if (!open) return null;

  const selectedBranch =
    BRANCH_LOCATIONS.find((branch) => branch.id === branchId) ?? BRANCH_LOCATIONS[0];

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (submitting) return;

    if (cartItems.length === 0) {
      setError(tr('Your beauty bag is currently empty.'));
      return;
    }

    const cleanName = guestName.trim();
    const cleanPhone = phone.trim();
    const digitsOnly = cleanPhone.replace(/\D/g, '');

    if (cleanName.length < 2) {
      setError(tr('Please enter your full name (at least 2 characters).'));
      return;
    }
    if (digitsOnly.length < 10 || digitsOnly.length > 15) {
      setError(
        tr('Please enter a valid mobile or WhatsApp number (10–15 digits, e.g. +63 9XX XXX XXXX).'),
      );
      return;
    }

    const itemizedList = cartItems
      .map((item) => `• ${item.name} × ${item.quantity}`)
      .join('\n');
    const compactSummary = cartItems
      .map((item) => `${item.name} (×${item.quantity})`)
      .join(', ');

    const whatsappText = [
      tr('Hello AFROPINAS, I would like to reserve the following beauty products for pickup at {0}:', selectedBranch.name),
      itemizedList,
      tr('Name: {0}', cleanName),
      tr('Contact: {0}', cleanPhone),
      currentUser ? tr('Client Email: {0}', currentUser.email) : null,
      notes.trim() ? tr('Notes: {0}', notes.trim()) : null,
    ]
      .filter(Boolean)
      .join('\n');

    const emailSubject = tr('AFROPINAS Beauty Bag Reservation ({0}) - {1}', selectedBranch.city, cleanName);
    const emailBody = whatsappText;

    setError('');
    setSubmitting(true);
    const saved = await recordReservation({
      type: 'bag',
      branchId: selectedBranch.id,
      branchName: selectedBranch.name,
      summary: compactSummary,
      items: cartItems.map((item) => ({
        productId: item.productId,
        name: item.name,
        quantity: item.quantity,
      })),
      customerName: cleanName,
      phone: cleanPhone,
      notes: notes.trim(),
    }).catch(() => false);
    setSubmitting(false);

    const totalUnits = cartCount;
    clearCart();
    setNotes('');
    setError('');
    setSubmittedBag({
      saved,
      branchCity: selectedBranch.city,
      branchName: selectedBranch.name,
      guestName: cleanName,
      totalUnits,
      whatsappText,
      emailSubject,
      emailBody,
    });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          resetAndClose();
        }
      }}
      className="keyboard-safe fixed inset-0 z-50 flex items-end justify-center overflow-y-auto bg-black/85 px-3 py-3 backdrop-blur-sm sm:items-center sm:px-4 sm:py-6"
    >
      <div className="relative my-auto max-h-[92dvh] w-full max-w-xl overflow-y-auto rounded-[2px] border border-[#D4AA56]/40 bg-[#0A0806] p-5 sm:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-[#FAF6EE]/10 pb-4">
          <div>
            <p className="text-[11px] font-medium tracking-[0.2em] text-[#D4AA56] uppercase">
              {tr('Studio Pickup Selection')}
            </p>
            <h2 id="cart-modal-title" className="mt-1 font-display text-2xl text-[#FFFFFF]">
              {tr('AFROPINAS Beauty Bag')}
              {cartCount > 0 ? (
                <span className="ml-2 text-base font-sans font-normal text-[#E8C97E] tabular-nums">
                  ({cartCount})
                </span>
              ) : null}
            </h2>
          </div>

          <button
            type="button"
            aria-label={tr('Close beauty bag dialog')}
            onClick={resetAndClose}
            className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-[#FAF6EE]/15 text-[#D0C8BC] transition-colors hover:border-[#E8C97E] hover:text-[#E8C97E] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {submittedBag ? (
          <div className="py-7 text-center">
            <CheckCircle2 className="mx-auto h-9 w-9 text-[#D4AA56]" aria-hidden="true" />
            <h3 className="mt-4 font-display text-2xl text-[#FFFFFF]">
              {tr(submittedBag.saved ? 'Bag Reservation Received for {0}' : 'Bag Reservation Ready for {0}', submittedBag.branchCity)}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#D0C8BC]">
              {tr('Thank you, {0}. Your selection of', submittedBag.guestName)}{' '}
              <span className="tabular-nums text-[#FFFFFF]">{submittedBag.totalUnits}</span>{' '}
              {submittedBag.totalUnits === 1 ? tr('item') : tr('items')}{' '}
              {submittedBag.saved ? tr('has been sent to') : tr('is ready to send to')}{' '}
              <span className="text-[#FFFFFF]">{submittedBag.branchName}</span>.{' '}
              {submittedBag.saved
                ? tr('Our team will contact you to confirm availability and studio pricing. You can also message us directly.')
                : tr('Send your bag list to our concierge to confirm availability and studio pricing.')}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <LuxuryButton
                variant="primary"
                size="md"
                href={`${CONTACT.whatsappHref}?text=${encodeURIComponent(
                  submittedBag.whatsappText,
                )}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {tr('Send via WhatsApp')}
              </LuxuryButton>
              <LuxuryButton
                variant="secondary"
                size="md"
                href={`${CONTACT.emailHref}?subject=${encodeURIComponent(
                  submittedBag.emailSubject,
                )}&body=${encodeURIComponent(submittedBag.emailBody)}`}
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                {tr('Send via Email')}
              </LuxuryButton>
              <LuxuryButton variant="ghost" size="md" onClick={resetAndClose}>
                {tr('Done')}
              </LuxuryButton>
            </div>
          </div>
        ) : cartItems.length === 0 ? (
          <div className="py-10 text-center">
            <ShoppingBag className="mx-auto h-10 w-10 text-[#D4AA56]/80" aria-hidden="true" />
            <h3 className="mt-4 font-display text-2xl text-[#FFFFFF]">
              {tr('Your Beauty Bag Is Empty')}
            </h3>
            <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-[#D0C8BC]">
              {tr('Add salon-grade hair elixirs, braid care, beard essentials, or skin treatments to reserve them together for studio pickup in Pasig or Taguig.')}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <LuxuryButton
                variant="primary"
                size="md"
                onClick={() => {
                  resetAndClose();
                  onBrowseProducts();
                }}
              >
                <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                {tr('Browse Products')}
              </LuxuryButton>

              {!currentUser ? (
                <LuxuryButton
                  variant="secondary"
                  size="md"
                  onClick={() => {
                    resetAndClose();
                    onOpenAccount();
                  }}
                >
                  <User className="h-3.5 w-3.5" aria-hidden="true" />
                  Sign In / Account
                </LuxuryButton>
              ) : null}
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-5" noValidate>
            {!currentUser ? (
              <div className="flex flex-col gap-2 rounded-[2px] border border-[#D4AA56]/25 bg-[#050403] px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-[#D0C8BC]">
                  {tr('Create a client account to save your bag and track studio reservations.')}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    resetAndClose();
                    onOpenAccount();
                  }}
                  className="inline-flex shrink-0 items-center gap-1.5 text-[11px] font-semibold tracking-[0.14em] text-[#E8C97E] uppercase hover:text-[#FFFFFF] cursor-pointer"
                >
                  <User className="h-3.5 w-3.5" aria-hidden="true" />
                  {tr('Client Account')}
                </button>
              </div>
            ) : (
              <div className="flex items-center justify-between rounded-[2px] border border-[#D4AA56]/25 bg-[#050403] px-4 py-2.5">
                <p className="text-xs text-[#D0C8BC]">
                  Signed in as <span className="font-medium text-[#E8C97E]">{currentUser.fullName}</span>
                </p>
                <button
                  type="button"
                  onClick={() => {
                    resetAndClose();
                    onOpenAccount();
                  }}
                  className="text-[11px] font-medium tracking-[0.12em] text-[#D4AA56] uppercase hover:text-[#FFFFFF] cursor-pointer"
                >
                  {tr('Profile')}
                </button>
              </div>
            )}

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-[11px] font-medium tracking-[0.14em] text-[#D0C8BC] uppercase">
                  Selected Essentials ({cartItems.length})
                </p>
                <button
                  type="button"
                  onClick={clearCart}
                  className="text-[11px] tracking-[0.1em] text-[#9A9082] uppercase transition-colors hover:text-[#E8C97E] cursor-pointer"
                >
                  {tr('Clear All')}
                </button>
              </div>

              <div className="max-h-60 space-y-2.5 overflow-y-auto pr-1">
                {cartItems.map((stored) => {
                  // The current name, in the visitor's language, when the product still exists.
                  const product = BEAUTY_PRODUCTS.find((entry) => entry.id === stored.productId);
                  const item = { ...stored, name: product?.name ?? stored.name, category: product?.category ?? stored.category };
                  return (
                  <div
                    key={item.productId}
                    className="flex items-center gap-3 rounded-[2px] border border-[#FAF6EE]/12 bg-[#050403] p-3"
                  >
                    <img
                  loading="lazy"
                  decoding="async"
                      src={item.imageSrc}
                      alt={item.name}
                      referrerPolicy="no-referrer"
                      className="h-16 w-16 shrink-0 rounded-[2px] object-cover"
                    />

                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] font-medium tracking-[0.16em] text-[#D4AA56] uppercase">
                        {item.category}
                      </p>
                      <h3 className="truncate font-display text-lg text-[#FFFFFF]">
                        {item.name}
                      </h3>
                      <p className="text-[11px] text-[#9A9082]">
                        {tr('Studio Pickup')} ·{' '}
                        {BEAUTY_PRODUCTS.find((product) => product.id === item.productId)?.price ||
                          tr('Price Confirmed on Inquiry')}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-1.5">
                      <button
                        type="button"
                        aria-label={tr('Decrease quantity for {0}', item.name)}
                        onClick={() => updateCartQuantity(item.productId, item.quantity - 1)}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-[2px] border border-[#FAF6EE]/15 text-[#D0C8BC] transition-colors hover:border-[#D4AA56] hover:text-[#FFFFFF] cursor-pointer"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-6 text-center text-xs font-medium text-[#FFFFFF] tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        aria-label={tr('Increase quantity for {0}', item.name)}
                        onClick={() => updateCartQuantity(item.productId, item.quantity + 1)}
                        disabled={item.quantity >= 10}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-[2px] border border-[#FAF6EE]/15 text-[#D0C8BC] transition-colors hover:border-[#D4AA56] hover:text-[#FFFFFF] disabled:opacity-40 cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        aria-label={tr('Remove {0} from bag', item.name)}
                        onClick={() => removeFromCart(item.productId)}
                        className="ml-0.5 inline-flex h-9 w-9 items-center justify-center rounded-[2px] border border-transparent text-[#9A9082] transition-colors hover:border-[#D4AA56]/40 hover:text-[#E8C97E] cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-medium tracking-[0.14em] text-[#D0C8BC] uppercase">
                {tr('Pickup Branch')}
              </label>
              <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {BRANCH_LOCATIONS.map((branch) => {
                  const active = branch.id === selectedBranch.id;
                  return (
                    <button
                      key={branch.id}
                      type="button"
                      onClick={() => setBranchId(branch.id)}
                      className={`rounded-[2px] border px-3.5 py-2.5 text-left transition-colors cursor-pointer ${
                        active
                          ? 'border-[#D4AA56] bg-[#14100B] text-[#FFFFFF]'
                          : 'border-[#FAF6EE]/15 bg-[#050403] text-[#D0C8BC] hover:border-[#D4AA56]/45'
                      }`}
                    >
                      <p className="text-xs font-semibold tracking-[0.08em] uppercase">
                        {branch.city}
                      </p>
                      <p className="mt-0.5 text-[11px] leading-snug opacity-80">{branch.address}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="cart-guest-name"
                  className="block text-[11px] font-medium tracking-[0.14em] text-[#D0C8BC] uppercase"
                >
                  {tr('Full Name')}
                </label>
                <input
                  id="cart-guest-name"
                  type="text"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder={tr('Your full name')}
                  className="mt-2 w-full rounded-[2px] border border-[#FAF6EE]/40 bg-[#14100B] px-3.5 py-3 text-base text-[#FFFFFF] placeholder:text-[#9A9082] focus:border-[#D4AA56] focus:ring-1 focus:ring-[#D4AA56] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="cart-guest-phone"
                  className="block text-[11px] font-medium tracking-[0.14em] text-[#D0C8BC] uppercase"
                >
                  {tr('Phone / WhatsApp')}
                </label>
                <input
                  id="cart-guest-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder={tr('+63 9XX XXX XXXX')}
                  className="mt-2 w-full rounded-[2px] border border-[#FAF6EE]/40 bg-[#14100B] px-3.5 py-3 text-base text-[#FFFFFF] placeholder:text-[#9A9082] tabular-nums focus:border-[#D4AA56] focus:ring-1 focus:ring-[#D4AA56] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="cart-guest-notes"
                className="block text-[11px] font-medium tracking-[0.14em] text-[#D0C8BC] uppercase"
              >
                {tr('Pickup Notes (Optional)')}
              </label>
              <input
                id="cart-guest-notes"
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={tr('Preferred pickup day or product question')}
                className="mt-2 w-full rounded-[2px] border border-[#FAF6EE]/40 bg-[#14100B] px-3.5 py-3 text-base text-[#FFFFFF] placeholder:text-[#9A9082] focus:border-[#D4AA56] focus:ring-1 focus:ring-[#D4AA56] focus:outline-none"
              />
            </div>

            {error ? (
              <p role="alert" className="text-xs text-[#E8C97E]">
                {error}
              </p>
            ) : null}

            <div className="flex flex-wrap items-center justify-end gap-3 border-t border-[#FAF6EE]/10 pt-4">
              <LuxuryButton variant="ghost" size="md" onClick={resetAndClose}>
                {tr('Continue Browsing')}
              </LuxuryButton>
              <LuxuryButton type="submit" variant="primary" size="md" disabled={submitting}>
                <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                {submitting ? tr('Sending...') : tr('Reserve Bag ({0})', cartCount)}
              </LuxuryButton>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
