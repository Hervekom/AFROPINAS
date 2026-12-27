import { CheckCircle2, Home, Store, X } from 'lucide-react';
import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { useClientStore } from '../../context/ClientStoreContext';
import { BEAUTY_PRODUCTS, BRANCH_LOCATIONS, DETAILED_SERVICE_CATALOG } from '../../data/brand';
import { CONTACT, t, tLines } from '../../data/siteTexts';
import { LuxuryButton } from '../brand/LuxuryButton';
import { tr } from '../../lib/i18n';
import {
  branchLabel,
  checkFulfilment,
  EMPTY_FULFILMENT,
  formatDay,
  fulfilmentNotes,
  getTodayIso,
  HOME_SERVICE_TAG,
  wantsDelivery,
} from '../../lib/booking';
import { FulfilmentFields } from '../shop/FulfilmentFields';
import { getServiceOptions, ServiceOptionButtons } from '../brand/ServiceOptions';

export type InquiryMode = 'appointment' | 'product';

interface BookingDrawerModalProps {
  open: boolean;
  mode?: InquiryMode;
  initialBranchId?: string;
  initialServiceTitle?: string;
  /** Choice of the service picked on the Services page, such as "1 hour · ₱600". */
  initialServiceOption?: string;
  initialProductName?: string;
  onClose: () => void;
}

export function BookingDrawerModal({
  open,
  mode = 'appointment',
  initialBranchId = BRANCH_LOCATIONS[0].id,
  initialServiceTitle = DETAILED_SERVICE_CATALOG[0].title,
  initialServiceOption = '',
  initialProductName = BEAUTY_PRODUCTS[0]?.name ?? '',
  onClose,
}: BookingDrawerModalProps) {
  const { currentUser, recordReservation } = useClientStore();
  const todayIso = getTodayIso();
  const timeWindows = tLines('booking.times');

  const [branchId, setBranchId] = useState(initialBranchId);
  const [service, setService] = useState(initialServiceTitle);
  const [serviceOption, setServiceOption] = useState(initialServiceOption);
  const [productName, setProductName] = useState(initialProductName);
  const [preferredDate, setPreferredDate] = useState(todayIso);
  const [timeWindow, setTimeWindow] = useState(
    () => timeWindows[Math.floor(timeWindows.length / 2)] ?? '',
  );
  const [guestName, setGuestName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [fulfilment, setFulfilment] = useState(EMPTY_FULFILMENT);
  const selectedServiceItem = DETAILED_SERVICE_CATALOG.find((item) => item.title === service);
  const serviceOptions = selectedServiceItem ? getServiceOptions(selectedServiceItem) : [];
  const chosenOption = serviceOptions.includes(serviceOption) ? serviceOption : '';
  const serviceLabel = chosenOption ? `${service} (${chosenOption})` : service;
  const [atHome, setAtHome] = useState(false);
  const [address, setAddress] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [saved, setSaved] = useState(false);

  const resetAndClose = useCallback(() => {
    setSubmitted(false);
    setError('');
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (open) {
      setBranchId(initialBranchId);
      setService(initialServiceTitle);
      setServiceOption(initialServiceOption);
      setProductName(initialProductName);
      if (currentUser) {
        setGuestName((prev) => prev || currentUser.fullName);
        setPhone((prev) => prev || currentUser.phone);
      }
      setFulfilment(EMPTY_FULFILMENT);
      setSubmitted(false);
      setError('');
    }
  }, [open, initialBranchId, initialServiceTitle, initialServiceOption, initialProductName, currentUser]);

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
  const isProductMode = mode === 'product';
  const subjectLabel = isProductMode ? productName : service;
  const homeLabel = t('booking.home.label');
  const homeNote = t('booking.home.note');
  const homeAreas = tLines('booking.home.areas');
  const homeService = !isProductMode && atHome && homeLabel !== '';
  const cleanAddress = address.trim();
  const delivery = isProductMode && wantsDelivery(fulfilment);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (submitting) return;
    const cleanName = guestName.trim();
    const cleanPhone = phone.trim();
    const digitsOnly = cleanPhone.replace(/\D/g, '');

    const problem = isProductMode ? checkFulfilment(fulfilment) : null;
    if (problem) {
      setError(problem.message);
      document.getElementById(`concierge-product-${problem.field}`)?.focus();
      return;
    }
    if (cleanName.length < 2) {
      setError(tr('Please enter your full name (at least 2 characters).'));
      return;
    }
    if (digitsOnly.length < 10 || digitsOnly.length > 15) {
      setError(tr('Please enter a valid mobile or WhatsApp number (10–15 digits, e.g. +63 9XX XXX XXXX).'));
      return;
    }
    if (!isProductMode) {
      if (!preferredDate) {
        setError(tr('Please select a preferred appointment date.'));
        return;
      }
      if (preferredDate < todayIso) {
        setError(tr('Preferred appointment date cannot be in the past.'));
        return;
      }
      if (homeService && cleanAddress.length < 8) {
        setError(tr('Please enter the full address where our team should come.'));
        document.getElementById('concierge-address')?.focus();
        return;
      }
    }

    setError('');
    setSubmitting(true);
    const stored = await recordReservation({
      type: isProductMode ? 'product' : 'appointment',
      branchId: selectedBranch.id,
      branchName: branchLabel(selectedBranch),
      summary: isProductMode
        ? productName
        : `${serviceLabel} · ${preferredDate}${timeWindow ? ` (${timeWindow})` : ''}${homeService ? ` · ${homeLabel}` : ''}`,
      customerName: cleanName,
      phone: cleanPhone,
      notes: homeService
        ? `${HOME_SERVICE_TAG}${cleanAddress}${notes.trim() ? `\n${notes.trim()}` : ''}`
        : isProductMode
          ? fulfilmentNotes(fulfilment, notes)
          : notes.trim(),
      preferredDate: isProductMode ? fulfilment.date : preferredDate,
      timeWindow: isProductMode ? undefined : timeWindow || undefined,
    }).catch(() => false);

    setSubmitting(false);
    setSaved(stored);
    setSubmitted(true);
  };

  const notesPart = notes.trim() ? tr(', Notes: {0}', notes.trim()) : '';
  const productDay = fulfilment.date ? formatDay(fulfilment.date) : '';
  const whatsappSummary = isProductMode
    ? (delivery
        ? tr('Hello AFROPINAS, I would like to reserve "{0}" for delivery on {1}. Address: {2}. Sent from: {3}. Name: {4}, Contact: {5}', productName, productDay, fulfilment.address.trim(), branchLabel(selectedBranch), guestName.trim(), phone.trim())
        : tr('Hello AFROPINAS, I would like to reserve "{0}" for pickup at {1} on {2}. Name: {3}, Contact: {4}', productName, branchLabel(selectedBranch), productDay, guestName.trim(), phone.trim())) + notesPart
    : homeService
      ? tr('Hello AFROPINAS, I would like to book {0} as a home service on {1} ({2}). Address: {3}. Name: {4}, Contact: {5}', serviceLabel, preferredDate, timeWindow, cleanAddress, guestName.trim(), phone.trim()) + notesPart
      : tr('Hello AFROPINAS, I would like to book {0} at {1} on {2} ({3}). Name: {4}, Contact: {5}', serviceLabel, branchLabel(selectedBranch), preferredDate, timeWindow, guestName.trim(), phone.trim()) + notesPart;

  const branchChoice = (
    <div>
      <label className="block text-[11px] font-medium tracking-[0.14em] text-[#D0C8BC] uppercase">
        {isProductMode ? tr(delivery ? 'Sent From' : 'Pickup Branch') : homeService ? tr('Team From') : tr('Preferred Studio')}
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
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          resetAndClose();
        }
      }}
      className="keyboard-safe fixed inset-0 z-50 flex items-end justify-center overflow-y-auto bg-black/85 px-3 py-3 backdrop-blur-sm sm:items-center sm:px-4 sm:py-6"
    >
      <div className="relative my-auto max-h-[92dvh] w-full max-w-lg overflow-y-auto rounded-[2px] border border-[#D4AA56]/40 bg-[#0A0806] p-5 sm:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-[#FAF6EE]/10 pb-4">
          <div>
            <p className="text-[11px] font-medium tracking-[0.2em] text-[#D4AA56] uppercase">
              {t(isProductMode ? 'booking.product.eyebrow' : 'booking.eyebrow')}
            </p>
            <h2 id="booking-modal-title" className="mt-1 font-display text-2xl text-[#FFFFFF]">
              {t(isProductMode ? 'booking.product.title' : 'booking.title')}
            </h2>
          </div>

          <button
            type="button"
            aria-label={tr('Close concierge dialog')}
            onClick={resetAndClose}
            className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-[#FAF6EE]/15 text-[#D0C8BC] transition-colors hover:border-[#E8C97E] hover:text-[#E8C97E] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {submitted ? (
          <div className="py-7 text-center">
            <CheckCircle2 className="mx-auto h-9 w-9 text-[#D4AA56]" aria-hidden="true" />
            <h3 className="mt-4 font-display text-2xl text-[#FFFFFF]">
              {isProductMode
                ? tr(saved ? 'Reservation Request Received for {0}' : 'Reservation Request Ready for {0}', selectedBranch.city)
                : homeService
                  ? tr(saved ? 'Home Service Request Received' : 'Home Service Request Ready')
                  : tr(saved ? 'Appointment Request Received for {0}' : 'Appointment Request Ready for {0}', selectedBranch.city)}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#D0C8BC]">
              {tr('Thank you, {0}.', guestName.trim())}{' '}
              {saved ? tr('We have received your request for') : tr('To complete your request for')}{' '}
              <span className="text-[#FFFFFF]">{subjectLabel}</span>{' '}
              {homeService ? (
                <>
                  {tr('at your address,')}{' '}
                  <span className="text-[#FFFFFF]">{cleanAddress}</span>
                </>
              ) : (
                <>
                  {tr('at')} <span className="text-[#FFFFFF]">{branchLabel(selectedBranch)}</span>
                </>
              )}
              {!isProductMode ? (
                <>
                  {' '}
                  {tr('on')} <span className="tabular-nums text-[#FFFFFF]">{preferredDate}</span> ({timeWindow})
                </>
              ) : null}
              {saved
                ? tr('. Our team will contact you to confirm it. You can also message us on WhatsApp.')
                : tr(', send your details directly to our concierge via WhatsApp.')}
            </p>
            {isProductMode ? (
              <p className="mt-3 text-sm font-semibold text-[#E8C97E]">
                {tr(delivery ? 'Delivery date: {0}' : 'Pickup date: {0}', productDay)}
              </p>
            ) : null}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <LuxuryButton
                variant="primary"
                size="md"
                href={`${CONTACT.whatsappHref}?text=${encodeURIComponent(
                  whatsappSummary,
                )}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {tr('Send via WhatsApp')}
              </LuxuryButton>
              <LuxuryButton variant="secondary" size="md" onClick={resetAndClose}>
                {tr('Done')}
              </LuxuryButton>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
            {!isProductMode && homeLabel ? (
              <div>
                <p className="block text-[11px] font-medium tracking-[0.14em] text-[#D0C8BC] uppercase">
                  {tr('Where?')}
                </p>
                <div className="mt-2 grid grid-cols-2 gap-2" role="radiogroup" aria-label={tr('Where?')}>
                  {[
                    { home: false, label: tr('At the studio'), Icon: Store },
                    { home: true, label: homeLabel, Icon: Home },
                  ].map(({ home, label, Icon }) => {
                    const active = atHome === home;
                    return (
                      <button
                        key={String(home)}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => setAtHome(home)}
                        className={`flex min-h-11 items-center gap-2 rounded-[2px] border px-3.5 py-2.5 text-left text-xs font-semibold tracking-[0.08em] uppercase transition-colors cursor-pointer ${
                          active
                            ? 'border-[#D4AA56] bg-[#14100B] text-[#FFFFFF]'
                            : 'border-[#FAF6EE]/15 bg-[#050403] text-[#D0C8BC] hover:border-[#D4AA56]/45'
                        }`}
                      >
                        <Icon className="h-4 w-4 shrink-0 text-[#D4AA56]" aria-hidden="true" />
                        <span>{label}</span>
                      </button>
                    );
                  })}
                </div>
                {homeService ? (
                  <div className="mt-3 space-y-3">
                    {homeNote ? (
                      <p className="text-xs leading-relaxed text-[#D0C8BC]">{homeNote}</p>
                    ) : null}
                    {homeAreas.length ? (
                      <p className="text-xs leading-relaxed text-[#D0C8BC]">
                        <span className="text-[#E8C97E]">{tr('Areas covered:')}</span>{' '}
                        {homeAreas.join(' · ')}
                      </p>
                    ) : null}
                    <div>
                      <label
                        htmlFor="concierge-address"
                        className="block text-[11px] font-medium tracking-[0.14em] text-[#D0C8BC] uppercase"
                      >
                        {tr('Home Address')}
                      </label>
                      <textarea
                        id="concierge-address"
                        rows={2}
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        autoComplete="street-address"
                        placeholder={tr('House / unit no., street, barangay, city')}
                        className="mt-2 w-full resize-none rounded-[2px] border border-[#FAF6EE]/40 bg-[#14100B] px-3.5 py-3 text-base text-[#FFFFFF] placeholder:text-[#9A9082] focus:border-[#D4AA56] focus:ring-1 focus:ring-[#D4AA56] focus:outline-none"
                      />
                    </div>
                  </div>
                ) : null}
              </div>
            ) : null}

            {isProductMode ? null : branchChoice}

            {isProductMode ? (
              <div>
                <label
                  htmlFor="concierge-product"
                  className="block text-[11px] font-medium tracking-[0.14em] text-[#D0C8BC] uppercase"
                >
                  {tr('Beauty Product')}
                </label>
                <select
                  id="concierge-product"
                  value={productName}
                  onChange={(e) => setProductName(e.target.value)}
                  className="mt-2 w-full rounded-[2px] border border-[#FAF6EE]/40 bg-[#14100B] px-3.5 py-3 text-base text-[#FFFFFF] focus:border-[#D4AA56] focus:ring-1 focus:ring-[#D4AA56] focus:outline-none"
                >
                  {BEAUTY_PRODUCTS.map((item) => (
                    <option key={item.id} value={item.name}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </div>
            ) : (
              <>
                <div>
                  <label
                    htmlFor="concierge-service"
                    className="block text-[11px] font-medium tracking-[0.14em] text-[#D0C8BC] uppercase"
                  >
                    {tr('Service Discipline')}
                  </label>
                  <select
                    id="concierge-service"
                    value={service}
                    onChange={(e) => {
                      setService(e.target.value);
                      setServiceOption('');
                    }}
                    className="mt-2 w-full rounded-[2px] border border-[#FAF6EE]/40 bg-[#14100B] px-3.5 py-3 text-base text-[#FFFFFF] focus:border-[#D4AA56] focus:ring-1 focus:ring-[#D4AA56] focus:outline-none"
                  >
                    {DETAILED_SERVICE_CATALOG.map((item, index) => (
                      <option key={item.id} value={item.title}>
                        {String(index + 1).padStart(2, '0')}. {item.title}
                      </option>
                    ))}
                  </select>
                  <ServiceOptionButtons
                    options={serviceOptions}
                    value={serviceOption}
                    onChange={setServiceOption}
                    label={tr('Choose your option')}
                    className="mt-3"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="concierge-date"
                      className="block text-[11px] font-medium tracking-[0.14em] text-[#D0C8BC] uppercase"
                    >
                      {tr('Preferred Date')}
                    </label>
                    <input
                      id="concierge-date"
                      type="date"
                      min={todayIso}
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="mt-2 w-full rounded-[2px] border border-[#FAF6EE]/40 bg-[#14100B] px-3.5 py-3 text-base text-[#FFFFFF] tabular-nums focus:border-[#D4AA56] focus:ring-1 focus:ring-[#D4AA56] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="concierge-time"
                      className="block text-[11px] font-medium tracking-[0.14em] text-[#D0C8BC] uppercase"
                    >
                      {tr('Time Preference')}
                    </label>
                    <select
                      id="concierge-time"
                      value={timeWindow}
                      onChange={(e) => setTimeWindow(e.target.value)}
                      className="mt-2 w-full rounded-[2px] border border-[#FAF6EE]/40 bg-[#14100B] px-3.5 py-3 text-base text-[#FFFFFF] focus:border-[#D4AA56] focus:ring-1 focus:ring-[#D4AA56] focus:outline-none"
                    >
                      {timeWindows.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </>
            )}

            {isProductMode ? (
              <FulfilmentFields
                value={fulfilment}
                onChange={setFulfilment}
                idPrefix="concierge-product"
                labelClass="block text-[11px] font-medium tracking-[0.14em] text-[#D0C8BC] uppercase"
                inputClass="mt-2 w-full rounded-[2px] border border-[#FAF6EE]/40 bg-[#14100B] px-3.5 py-3 text-base text-[#FFFFFF] placeholder:text-[#9A9082] focus:border-[#D4AA56] focus:ring-1 focus:ring-[#D4AA56] focus:outline-none"
              >
                {branchChoice}
              </FulfilmentFields>
            ) : null}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="concierge-name"
                  className="block text-[11px] font-medium tracking-[0.14em] text-[#D0C8BC] uppercase"
                >
                  {tr('Full Name')}
                </label>
                <input
                  id="concierge-name"
                  type="text"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder={tr('Your full name')}
                  className="mt-2 w-full rounded-[2px] border border-[#FAF6EE]/40 bg-[#14100B] px-3.5 py-3 text-base text-[#FFFFFF] placeholder:text-[#9A9082] focus:border-[#D4AA56] focus:ring-1 focus:ring-[#D4AA56] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="concierge-phone"
                  className="block text-[11px] font-medium tracking-[0.14em] text-[#D0C8BC] uppercase"
                >
                  {tr('Phone / WhatsApp')}
                </label>
                <input
                  id="concierge-phone"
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
                htmlFor="concierge-notes"
                className="block text-[11px] font-medium tracking-[0.14em] text-[#D0C8BC] uppercase"
              >
                {tr('Notes (Optional)')}
              </label>
              <input
                id="concierge-notes"
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={
                  isProductMode
                    ? tr('Any note or question')
                    : tr('Preferred style, length, or request')
                }
                className="mt-2 w-full rounded-[2px] border border-[#FAF6EE]/40 bg-[#14100B] px-3.5 py-3 text-base text-[#FFFFFF] placeholder:text-[#9A9082] focus:border-[#D4AA56] focus:ring-1 focus:ring-[#D4AA56] focus:outline-none"
              />
            </div>

            {error ? (
              <p role="alert" className="text-xs text-[#E8C97E]">
                {error}
              </p>
            ) : null}

            <div className="flex items-center justify-end gap-3 pt-2">
              <LuxuryButton variant="ghost" size="md" onClick={resetAndClose}>
                {tr('Cancel')}
              </LuxuryButton>
              <LuxuryButton type="submit" variant="primary" size="md" disabled={submitting}>
                {submitting
                  ? tr('Sending...')
                  : isProductMode
                    ? tr('Confirm Reservation')
                    : tr('Confirm Inquiry')}
              </LuxuryButton>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
