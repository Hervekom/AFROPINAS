import { Calendar, CheckCircle2, Mail, MapPin, MessageCircle, Navigation, Phone, Send } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { BranchHours } from '../components/brand/BranchHours';
import { LuxuryButton } from '../components/brand/LuxuryButton';
import { placeOf } from '../components/sections/StudioMapSection';
import { BRANCH_LOCATIONS, DETAILED_SERVICE_CATALOG } from '../data/brand';
import { CONTACT, t } from '../data/siteTexts';
import { saveContactMessage } from '../lib/supabase';
import { branchLabel } from '../lib/booking';
import { getLang, tr } from '../lib/i18n';

interface ContactPageProps {
  onOpenBooking: (branchId?: string, serviceTitle?: string) => void;
}

export function ContactPage({ onOpenBooking }: ContactPageProps) {
  const [branchId, setBranchId] = useState(BRANCH_LOCATIONS[0].id);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState(DETAILED_SERVICE_CATALOG[0].title);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [saved, setSaved] = useState(false);

  const selectedBranch =
    BRANCH_LOCATIONS.find((branch) => branch.id === branchId) ?? BRANCH_LOCATIONS[0];

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (submitting) return;
    const cleanName = fullName.trim();
    const cleanEmail = email.trim();
    const cleanPhone = phone.trim();
    const cleanMessage = message.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneDigits = cleanPhone.replace(/\D/g, '');

    if (cleanName.length < 2) {
      setError(tr('Please enter your full name.'));
      return;
    }
    if (!emailPattern.test(cleanEmail)) {
      setError(tr('Please enter a valid email address.'));
      return;
    }
    if (phoneDigits.length < 10 || phoneDigits.length > 15) {
      setError(tr('Please enter a valid 10–15 digit phone or WhatsApp number.'));
      return;
    }
    if (cleanMessage.length < 10) {
      setError(tr('Please enter a brief message (at least 10 characters).'));
      return;
    }

    setError('');
    setSubmitting(true);
    const stored = await saveContactMessage({
      branchId,
      fullName: cleanName,
      email: cleanEmail,
      phone: cleanPhone,
      topic,
      message: cleanMessage,
    }).catch(() => false);
    setSubmitting(false);
    setSaved(stored);
    setSubmitted(true);
  };

  const whatsappMessage = tr('Hello AFROPINAS ({0}), I am {1}. Topic: {2}. Email: {3}, Phone: {4}. Message: {5}', branchLabel(selectedBranch), fullName.trim(), topic, email.trim(), phone.trim(), message.trim());
  const mailtoSubject = tr('AFROPINAS Inquiry - {0} ({1})', topic, selectedBranch.city);
  const mailtoBody = tr('Name: {0}\nEmail: {1}\nPhone: {2}\nBranch: {3}\nTopic: {4}\n\nMessage:\n{5}', fullName.trim(), email.trim(), phone.trim(), branchLabel(selectedBranch), topic, message.trim());

  return (
    <div className="bg-[#050403] text-[#FAF6EE]">
      {/* Page Hero */}
      <section className="relative overflow-hidden bg-[#050403]">
        <div className="hero-ambient-glow pointer-events-none absolute inset-0" aria-hidden="true" />

        <div className="relative mx-auto max-w-6xl px-6 pt-14 pb-12 text-center lg:px-8 lg:pt-20 lg:pb-16">
          <p className="text-[11px] font-medium tracking-[0.26em] text-[#D4AA56] uppercase">
            {t('contactPage.eyebrow')}
          </p>

          <h1 className="mt-3 font-display text-4xl font-medium uppercase tracking-[0.06em] leading-[1.06] sm:text-5xl lg:text-[58px]">
            <span className="text-champagne-gradient">{t('contactPage.title')}</span>
          </h1>

          <div className="mx-auto mt-5 flex max-w-md items-center gap-2.5 sm:gap-3">
            <span aria-hidden="true" className="h-px flex-1 bg-[#D4AA56]/45" />
            <span className="text-[10px] font-medium tracking-[0.12em] text-[#D4AA56] uppercase whitespace-nowrap sm:text-[11px] sm:tracking-[0.2em]">
              {t('contactPage.subtitle')}
            </span>
            <span aria-hidden="true" className="h-px flex-1 bg-[#D4AA56]/45" />
          </div>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-[#E5DDD0]">
            {t('contactPage.text')}
          </p>
        </div>

        {/* Direct Channels Strip */}
        <div className="luxury-veined-band border-y border-[#D4AA56]/30">
          <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 divide-y divide-[#D4AA56]/20 md:grid-cols-3 md:divide-x md:divide-y-0">
              <a
                href={CONTACT.phoneHref}
                className="flex items-center justify-start gap-3.5 px-2 py-4 transition-colors hover:text-[#E8C97E] md:justify-center md:px-4 md:py-5"
              >
                <Phone className="h-5 w-5 shrink-0 text-[#D4AA56]" aria-hidden="true" />
                <div>
                  <p className="text-[10px] tracking-[0.14em] text-[#9A9082] uppercase">{tr('Call Us')}</p>
                  <p className="font-display text-xl text-[#FFFFFF] tabular-nums">
                    {CONTACT.phone}
                  </p>
                </div>
              </a>

              <a
                href={CONTACT.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-start gap-3.5 px-2 py-4 transition-colors hover:text-[#E8C97E] md:justify-center md:px-4 md:py-5"
              >
                <MessageCircle className="h-5 w-5 shrink-0 text-[#D4AA56]" aria-hidden="true" />
                <div>
                  <p className="text-[10px] tracking-[0.14em] text-[#9A9082] uppercase">WhatsApp</p>
                  <p className="font-display text-xl text-[#FFFFFF] tabular-nums">
                    {CONTACT.whatsapp}
                  </p>
                </div>
              </a>

              <a
                href={CONTACT.emailHref}
                className="flex items-center justify-start gap-3.5 px-2 py-4 transition-colors hover:text-[#E8C97E] md:justify-center md:px-4 md:py-5"
              >
                <Mail className="h-5 w-5 shrink-0 text-[#D4AA56]" aria-hidden="true" />
                <div>
                  <p className="text-[10px] tracking-[0.14em] text-[#9A9082] uppercase">{tr('Email')}</p>
                  <p className="font-display text-xl text-[#FFFFFF]">
                    {CONTACT.email}
                  </p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Main Split: Pasig & Taguig Branches + Validated Contact Form */}
      <section className="bg-[#050403] py-14 lg:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Branch Selection Cards */}
            <div className="space-y-5 lg:col-span-5">
              <div>
                <p className="text-[11px] font-medium tracking-[0.2em] text-[#D4AA56] uppercase">
                  {t('contactPage.branches.eyebrow')}
                </p>
                <h2 className="mt-2 font-display text-3xl font-medium text-[#FFFFFF]">
                  {t('contactPage.branches.title')}
                </h2>
              </div>

              {BRANCH_LOCATIONS.map((branch) => {
                const active = branch.id === branchId;
                return (
                  <div
                    key={branch.id}
                    className={`rounded-[2px] border p-6 transition-colors ${
                      active
                        ? 'border-[#D4AA56] bg-[#120E0A]'
                        : 'border-[#D4AA56]/30 bg-[#0A0806]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-medium tracking-[0.18em] text-[#D4AA56] uppercase">
                        {branch.city}
                      </span>
                      <button
                        type="button"
                        onClick={() => setBranchId(branch.id)}
                        className={`text-[11px] font-medium tracking-[0.12em] uppercase cursor-pointer ${
                          active ? 'text-[#E8C97E]' : 'text-[#9A9082] hover:text-[#FFFFFF]'
                        }`}
                      >
                        {active ? tr('Selected · on map') : tr('Show on map')}
                      </button>
                    </div>

                    <h3 className="mt-2 font-display text-2xl text-[#FFFFFF]">{branch.name}</h3>
                    <p className="mt-2 flex items-start gap-2 text-xs text-[#FAF6EE]">
                      <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D4AA56]" aria-hidden="true" />
                      <span>{branch.address}</span>
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[#D0C8BC]">
                      {branch.specialty}
                    </p>
                    <BranchHours hours={branch.hours} className="mt-4" />

                    <div className="mt-4 flex flex-wrap gap-2.5 border-t border-[#FAF6EE]/10 pt-4">
                      <LuxuryButton variant="primary" size="md" onClick={() => onOpenBooking(branch.id)}>
                        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                        Book in {branch.city.replace(/\s*City$/i, '')}
                      </LuxuryButton>
                      <LuxuryButton
                        variant="secondary"
                        size="md"
                        href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(placeOf(branch))}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                        {t('map.button')}
                      </LuxuryButton>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Map of the selected studio, beside the studio cards. */}
            <div id="map" className="scroll-mt-24 lg:col-span-7">
              <iframe
                key={selectedBranch.id}
                title={tr('Map of {0}', branchLabel(selectedBranch))}
                src={`https://www.google.com/maps?q=${encodeURIComponent(placeOf(selectedBranch))}&z=16&hl=${getLang()}&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="h-80 w-full rounded-[2px] border border-[#D4AA56]/38 bg-[#14100B] sm:h-96 lg:sticky lg:top-24 lg:h-[560px]"
              />
            </div>

            {/* Validated Contact Form */}
            <div className="rounded-[2px] border border-[#D4AA56]/38 bg-[#0A0806] p-7 sm:p-9 lg:col-span-12 lg:mx-auto lg:w-full lg:max-w-3xl">
              <p className="text-[11px] font-medium tracking-[0.2em] text-[#D4AA56] uppercase">
                {t('contactPage.form.eyebrow')}
              </p>
              <h2 className="mt-2 font-display text-3xl font-medium text-[#FFFFFF]">
                {t('contactPage.form.title')}
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[#D0C8BC]">
                Addressing your inquiry to{' '}
                <span className="text-[#E8C97E]">{branchLabel(selectedBranch)}</span>.
              </p>

              {submitted ? (
                <div className="mt-8 rounded-[2px] border border-[#D4AA56]/30 bg-[#050403] p-7 text-center">
                  <CheckCircle2 className="mx-auto h-9 w-9 text-[#D4AA56]" aria-hidden="true" />
                  <h3 className="mt-4 font-display text-2xl text-[#FFFFFF]">
                    {saved ? tr('Your Message Has Been Sent') : tr('Your Inquiry Is Ready to Send')}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#D0C8BC]">
                    Thank you, {fullName.trim()}.{' '}
                    {saved
                      ? tr('Our {0} team has received your message and will reply by phone or email. You can also reach us directly below.', selectedBranch.city)
                      : tr('Choose your preferred channel below to send your validated message directly to our {0} team.', selectedBranch.city)}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    <LuxuryButton
                      variant="primary"
                      size="md"
                      href={`${CONTACT.whatsappHref}?text=${encodeURIComponent(
                        whatsappMessage,
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      {tr('Send via WhatsApp')}
                    </LuxuryButton>
                    <LuxuryButton
                      variant="secondary"
                      size="md"
                      href={`mailto:${CONTACT.email}?subject=${encodeURIComponent(
                        mailtoSubject,
                      )}&body=${encodeURIComponent(mailtoBody)}`}
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      {tr('Send via Email')}
                    </LuxuryButton>
                    <LuxuryButton
                      variant="ghost"
                      size="md"
                      onClick={() => {
                        setSubmitted(false);
                        if (saved) setMessage('');
                      }}
                    >
                      {saved ? tr('New Message') : tr('Edit Message')}
                    </LuxuryButton>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-[11px] font-medium tracking-[0.14em] text-[#D0C8BC] uppercase"
                      >
                        {tr('Full Name')}
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder={tr('Your full name')}
                        className="mt-2 w-full rounded-[2px] border border-[#FAF6EE]/40 bg-[#14100B] px-3.5 py-3 text-base text-[#FFFFFF] placeholder:text-[#9A9082] focus:border-[#D4AA56] focus:ring-1 focus:ring-[#D4AA56] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-[11px] font-medium tracking-[0.14em] text-[#D0C8BC] uppercase"
                      >
                        {tr('Email Address')}
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={tr('you@example.com')}
                        className="mt-2 w-full rounded-[2px] border border-[#FAF6EE]/40 bg-[#14100B] px-3.5 py-3 text-base text-[#FFFFFF] placeholder:text-[#9A9082] focus:border-[#D4AA56] focus:ring-1 focus:ring-[#D4AA56] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-[11px] font-medium tracking-[0.14em] text-[#D0C8BC] uppercase"
                      >
                        {tr('Phone / WhatsApp')}
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={tr('+63 9XX XXX XXXX')}
                        className="mt-2 w-full rounded-[2px] border border-[#FAF6EE]/40 bg-[#14100B] px-3.5 py-3 text-base text-[#FFFFFF] placeholder:text-[#9A9082] tabular-nums focus:border-[#D4AA56] focus:ring-1 focus:ring-[#D4AA56] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-topic"
                        className="block text-[11px] font-medium tracking-[0.14em] text-[#D0C8BC] uppercase"
                      >
                        {tr('Inquiry Topic')}
                      </label>
                      <select
                        id="contact-topic"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        className="mt-2 w-full rounded-[2px] border border-[#FAF6EE]/40 bg-[#14100B] px-3.5 py-3 text-base text-[#FFFFFF] focus:border-[#D4AA56] focus:ring-1 focus:ring-[#D4AA56] focus:outline-none"
                      >
                        {DETAILED_SERVICE_CATALOG.map((item) => (
                          <option key={item.id} value={item.title}>
                            {item.title}
                          </option>
                        ))}
                        <option value={tr('Beauty Products')}>{tr('Beauty Products')}</option>
                        <option value={tr('General Inquiry')}>{tr('General Inquiry')}</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-[11px] font-medium tracking-[0.14em] text-[#D0C8BC] uppercase"
                    >
                      {tr('Message')}
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={tr('Share your styling, beauty product, or appointment question...')}
                      className="mt-2 w-full rounded-[2px] border border-[#FAF6EE]/40 bg-[#14100B] px-3.5 py-3 text-base text-[#FFFFFF] placeholder:text-[#9A9082] focus:border-[#D4AA56] focus:ring-1 focus:ring-[#D4AA56] focus:outline-none"
                    />
                  </div>

                  {error ? (
                    <p role="alert" className="text-xs text-[#E8C97E]">
                      {error}
                    </p>
                  ) : null}

                  <div className="pt-2">
                    <LuxuryButton type="submit" variant="primary" size="lg" disabled={submitting}>
                      <Send className="h-3.5 w-3.5" aria-hidden="true" />
                      {submitting ? tr('Sending...') : tr('Send Message')}
                    </LuxuryButton>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
