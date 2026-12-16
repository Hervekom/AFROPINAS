import { CheckCircle2, Clock, LogOut, ShoppingBag, User, UserPlus, X } from 'lucide-react';
import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { useClientStore } from '../../context/ClientStoreContext';
import { BRANCH_LOCATIONS } from '../../data/brand';
import { LuxuryButton } from '../brand/LuxuryButton';
import { getLang, tr } from '../../lib/i18n';

interface AccountDrawerModalProps {
  open: boolean;
  onClose: () => void;
  onOpenCart: () => void;
}

type AuthTab = 'register' | 'signin';
type MemberTab = 'profile' | 'history';

function formatReservationDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString(getLang() === 'fr' ? 'fr-FR' : 'en-PH', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  } catch {
    return iso;
  }
}

export function AccountDrawerModal({ open, onClose, onOpenCart }: AccountDrawerModalProps) {
  const {
    currentUser,
    reservations,
    cartCount,
    registerAccount,
    loginAccount,
    logoutAccount,
    updateProfile,
  } = useClientStore();

  const [authTab, setAuthTab] = useState<AuthTab>('register');
  const [memberTab, setMemberTab] = useState<MemberTab>('profile');

  // Auth form fields
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredBranchId, setPreferredBranchId] = useState(BRANCH_LOCATIONS[0].id);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Signed-in profile fields
  const [editName, setEditName] = useState('');
  const [editPhone, setEditPhone] = useState('');
  const [editBranchId, setEditBranchId] = useState(BRANCH_LOCATIONS[0].id);
  const [profileSaved, setProfileSaved] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const resetAndClose = useCallback(() => {
    setError('');
    setNotice('');
    setProfileSaved(false);
    setPassword('');
    setConfirmPassword('');
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (!open) return;
    setError('');
    if (currentUser) {
      setEditName(currentUser.fullName);
      setEditPhone(currentUser.phone);
      setEditBranchId(currentUser.preferredBranchId);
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

  const handleRegisterSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError(tr('Passwords do not match.'));
      return;
    }

    setSubmitting(true);
    try {
      const result = await registerAccount({
        fullName,
        email,
        phone,
        preferredBranchId,
        password,
      });
      if (!result.ok) {
        setError(result.error);
        return;
      }
      setPassword('');
      setConfirmPassword('');
      setMemberTab('profile');
      if (result.needsEmailConfirmation) {
        setNotice(tr('Check {0} for a confirmation link, then sign in here.', email.trim()));
        setAuthTab('signin');
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleLoginSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const result = await loginAccount({ email, password });
      if (!result.ok) {
        setError(result.error);
        return;
      }
      setPassword('');
      setNotice('');
      setMemberTab('profile');
    } finally {
      setSubmitting(false);
    }
  };

  const handleProfileSave = async (event: FormEvent) => {
    event.preventDefault();
    setError('');
    setProfileSaved(false);
    setSubmitting(true);
    try {
      const result = await updateProfile({
        fullName: editName,
        phone: editPhone,
        preferredBranchId: editBranchId,
      });
      if (!result.ok) {
        setError(result.error);
        return;
      }
      setProfileSaved(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="account-modal-title"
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
              {currentUser ? tr('AFROPINAS Client Member') : tr('Client Access')}
            </p>
            <h2 id="account-modal-title" className="mt-1 font-display text-2xl text-[#FFFFFF]">
              {currentUser ? tr('Welcome, {0}', currentUser.fullName) : tr('Your AFROPINAS Account')}
            </h2>
          </div>

          <button
            type="button"
            aria-label={tr('Close account dialog')}
            onClick={resetAndClose}
            className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-[#FAF6EE]/15 text-[#D0C8BC] transition-colors hover:border-[#E8C97E] hover:text-[#E8C97E] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {currentUser ? (
          <div className="mt-5 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-[2px] border border-[#D4AA56]/25 bg-[#050403] px-4 py-3">
              <div className="min-w-0">
                <p className="truncate text-xs font-medium text-[#FFFFFF]">{currentUser.email}</p>
                <p className="mt-0.5 text-[11px] text-[#9A9082]">
                  Home Studio:{' '}
                  {BRANCH_LOCATIONS.find((branch) => branch.id === currentUser.preferredBranchId)
                    ?.city ?? BRANCH_LOCATIONS[0].city}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    resetAndClose();
                    onOpenCart();
                  }}
                  className="inline-flex h-9 items-center gap-1.5 rounded-[2px] border border-[#D4AA56]/45 bg-[#14100B] px-3 text-[11px] font-medium tracking-[0.12em] text-[#E8C97E] uppercase transition-colors hover:border-[#E8C97E] hover:text-[#FFFFFF] cursor-pointer"
                >
                  <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                  {tr('Bag ({0})', cartCount)}
                </button>
                <button
                  type="button"
                  onClick={() => void logoutAccount()}
                  className="inline-flex h-9 items-center gap-1.5 rounded-[2px] border border-[#FAF6EE]/15 px-3 text-[11px] font-medium tracking-[0.12em] text-[#D0C8BC] uppercase transition-colors hover:border-[#E8C97E] hover:text-[#FFFFFF] cursor-pointer"
                >
                  <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                  {tr('Sign Out')}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2" role="tablist" aria-label={tr('Account sections')}>
              <button
                type="button"
                role="tab"
                aria-selected={memberTab === 'profile'}
                onClick={() => {
                  setMemberTab('profile');
                  setError('');
                }}
                className={`flex min-h-[42px] items-center justify-center gap-2 rounded-[2px] border text-xs font-medium tracking-[0.14em] uppercase transition-colors cursor-pointer ${
                  memberTab === 'profile'
                    ? 'btn-gold-metallic font-semibold'
                    : 'border-[#FAF6EE]/15 bg-[#050403] text-[#D0C8BC] hover:border-[#D4AA56]/45'
                }`}
              >
                <User className="h-3.5 w-3.5" aria-hidden="true" />
                {tr('My Profile')}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={memberTab === 'history'}
                onClick={() => {
                  setMemberTab('history');
                  setError('');
                }}
                className={`flex min-h-[42px] items-center justify-center gap-2 rounded-[2px] border text-xs font-medium tracking-[0.14em] uppercase transition-colors cursor-pointer ${
                  memberTab === 'history'
                    ? 'btn-gold-metallic font-semibold'
                    : 'border-[#FAF6EE]/15 bg-[#050403] text-[#D0C8BC] hover:border-[#D4AA56]/45'
                }`}
              >
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {tr('History ({0})', reservations.length)}
              </button>
            </div>

            {memberTab === 'profile' ? (
              <form onSubmit={handleProfileSave} className="space-y-4" noValidate>
                <div>
                  <label
                    htmlFor="profile-name"
                    className="block text-[11px] font-medium tracking-[0.14em] text-[#D0C8BC] uppercase"
                  >
                    {tr('Full Name')}
                  </label>
                  <input
                    id="profile-name"
                    type="text"
                    value={editName}
                    onChange={(e) => {
                      setEditName(e.target.value);
                      setProfileSaved(false);
                    }}
                    className="mt-2 w-full rounded-[2px] border border-[#FAF6EE]/40 bg-[#14100B] px-3.5 py-3 text-base text-[#FFFFFF] focus:border-[#D4AA56] focus:ring-1 focus:ring-[#D4AA56] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="profile-phone"
                    className="block text-[11px] font-medium tracking-[0.14em] text-[#D0C8BC] uppercase"
                  >
                    {tr('Phone / WhatsApp')}
                  </label>
                  <input
                    id="profile-phone"
                    type="tel"
                    value={editPhone}
                    onChange={(e) => {
                      setEditPhone(e.target.value);
                      setProfileSaved(false);
                    }}
                    className="mt-2 w-full rounded-[2px] border border-[#FAF6EE]/40 bg-[#14100B] px-3.5 py-3 text-base text-[#FFFFFF] tabular-nums focus:border-[#D4AA56] focus:ring-1 focus:ring-[#D4AA56] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-medium tracking-[0.14em] text-[#D0C8BC] uppercase">
                    {tr('Preferred Studio')}
                  </label>
                  <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {BRANCH_LOCATIONS.map((branch) => {
                      const active = branch.id === editBranchId;
                      return (
                        <button
                          key={branch.id}
                          type="button"
                          onClick={() => {
                            setEditBranchId(branch.id);
                            setProfileSaved(false);
                          }}
                          className={`rounded-[2px] border px-3.5 py-2.5 text-left transition-colors cursor-pointer ${
                            active
                              ? 'border-[#D4AA56] bg-[#14100B] text-[#FFFFFF]'
                              : 'border-[#FAF6EE]/15 bg-[#050403] text-[#D0C8BC] hover:border-[#D4AA56]/45'
                          }`}
                        >
                          <p className="text-xs font-semibold tracking-[0.08em] uppercase">
                            {branch.city}
                          </p>
                          <p className="mt-0.5 truncate text-[11px] opacity-80">{branch.name}</p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {error ? (
                  <p role="alert" className="text-xs text-[#E8C97E]">
                    {error}
                  </p>
                ) : null}

                {profileSaved ? (
                  <p className="flex items-center gap-1.5 text-xs text-[#E8C97E]">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    {tr('Profile preferences saved.')}
                  </p>
                ) : null}

                <div className="flex justify-end pt-2">
                  <LuxuryButton type="submit" variant="primary" size="md" disabled={submitting}>
                    {submitting ? tr('Saving...') : tr('Save Changes')}
                  </LuxuryButton>
                </div>
              </form>
            ) : (
              <div className="space-y-3">
                {reservations.length === 0 ? (
                  <div className="rounded-[2px] border border-[#FAF6EE]/12 bg-[#050403] px-5 py-8 text-center">
                    <Clock className="mx-auto h-7 w-7 text-[#D4AA56]/75" aria-hidden="true" />
                    <p className="mt-3 text-sm text-[#FFFFFF]">{tr('No saved requests yet')}</p>
                    <p className="mt-1 text-xs text-[#9A9082]">
                      {tr('Your studio bookings and reserved beauty bags will appear here automatically.')}
                    </p>
                  </div>
                ) : (
                  <div className="max-h-72 space-y-2.5 overflow-y-auto pr-1">
                    {reservations.map((entry) => (
                      <div
                        key={entry.id}
                        className="rounded-[2px] border border-[#FAF6EE]/12 bg-[#050403] p-4"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10px] font-semibold tracking-[0.18em] text-[#D4AA56] uppercase">
                            {entry.type === 'bag'
                              ? tr('Beauty Bag Reservation')
                              : entry.type === 'product'
                                ? tr('Product Inquiry')
                                : tr('Studio Appointment')}
                          </span>
                          <span className="text-[11px] text-[#9A9082] tabular-nums">
                            {formatReservationDate(entry.createdAt)}
                          </span>
                        </div>
                        <p className="mt-1.5 text-sm font-medium text-[#FFFFFF]">
                          {entry.summary}
                        </p>
                        <p className="mt-1 text-xs text-[#D0C8BC]">{entry.branchName}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        ) : (
          <div className="mt-5 space-y-5">
            <div className="grid grid-cols-2 gap-2" role="tablist" aria-label={tr('Account mode')}>
              <button
                type="button"
                role="tab"
                aria-selected={authTab === 'register'}
                onClick={() => {
                  setAuthTab('register');
                  setError('');
                }}
                className={`flex min-h-[42px] items-center justify-center gap-2 rounded-[2px] border text-xs font-medium tracking-[0.14em] uppercase transition-colors cursor-pointer ${
                  authTab === 'register'
                    ? 'btn-gold-metallic font-semibold'
                    : 'border-[#FAF6EE]/15 bg-[#050403] text-[#D0C8BC] hover:border-[#D4AA56]/45'
                }`}
              >
                <UserPlus className="h-3.5 w-3.5" aria-hidden="true" />
                {tr('Create Account')}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={authTab === 'signin'}
                onClick={() => {
                  setAuthTab('signin');
                  setError('');
                }}
                className={`flex min-h-[42px] items-center justify-center gap-2 rounded-[2px] border text-xs font-medium tracking-[0.14em] uppercase transition-colors cursor-pointer ${
                  authTab === 'signin'
                    ? 'btn-gold-metallic font-semibold'
                    : 'border-[#FAF6EE]/15 bg-[#050403] text-[#D0C8BC] hover:border-[#D4AA56]/45'
                }`}
              >
                <User className="h-3.5 w-3.5" aria-hidden="true" />
                {tr('Sign In')}
              </button>
            </div>

            {authTab === 'register' ? (
              <form onSubmit={handleRegisterSubmit} className="space-y-4" noValidate>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="register-name"
                      className="block text-[11px] font-medium tracking-[0.14em] text-[#D0C8BC] uppercase"
                    >
                      {tr('Full Name')}
                    </label>
                    <input
                      id="register-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder={tr('Your full name')}
                      className="mt-2 w-full rounded-[2px] border border-[#FAF6EE]/40 bg-[#14100B] px-3.5 py-3 text-base text-[#FFFFFF] placeholder:text-[#9A9082] focus:border-[#D4AA56] focus:ring-1 focus:ring-[#D4AA56] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="register-phone"
                      className="block text-[11px] font-medium tracking-[0.14em] text-[#D0C8BC] uppercase"
                    >
                      {tr('Phone / WhatsApp')}
                    </label>
                    <input
                      id="register-phone"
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
                    htmlFor="register-email"
                    className="block text-[11px] font-medium tracking-[0.14em] text-[#D0C8BC] uppercase"
                  >
                    {tr('Email Address')}
                  </label>
                  <input
                    id="register-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={tr('you@example.com')}
                    className="mt-2 w-full rounded-[2px] border border-[#FAF6EE]/40 bg-[#14100B] px-3.5 py-3 text-base text-[#FFFFFF] placeholder:text-[#9A9082] focus:border-[#D4AA56] focus:ring-1 focus:ring-[#D4AA56] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-medium tracking-[0.14em] text-[#D0C8BC] uppercase">
                    {tr('Preferred Studio')}
                  </label>
                  <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {BRANCH_LOCATIONS.map((branch) => {
                      const active = branch.id === preferredBranchId;
                      return (
                        <button
                          key={branch.id}
                          type="button"
                          onClick={() => setPreferredBranchId(branch.id)}
                          className={`rounded-[2px] border px-3.5 py-2.5 text-left transition-colors cursor-pointer ${
                            active
                              ? 'border-[#D4AA56] bg-[#14100B] text-[#FFFFFF]'
                              : 'border-[#FAF6EE]/15 bg-[#050403] text-[#D0C8BC] hover:border-[#D4AA56]/45'
                          }`}
                        >
                          <p className="text-xs font-semibold tracking-[0.08em] uppercase">
                            {branch.city}
                          </p>
                          <p className="mt-0.5 truncate text-[11px] opacity-80">{branch.name}</p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="register-password"
                      className="block text-[11px] font-medium tracking-[0.14em] text-[#D0C8BC] uppercase"
                    >
                      {tr('Password')}
                    </label>
                    <input
                      id="register-password"
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder={tr('Min. 6 characters')}
                      className="mt-2 w-full rounded-[2px] border border-[#FAF6EE]/40 bg-[#14100B] px-3.5 py-3 text-base text-[#FFFFFF] placeholder:text-[#9A9082] focus:border-[#D4AA56] focus:ring-1 focus:ring-[#D4AA56] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="register-confirm"
                      className="block text-[11px] font-medium tracking-[0.14em] text-[#D0C8BC] uppercase"
                    >
                      {tr('Confirm Password')}
                    </label>
                    <input
                      id="register-confirm"
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder={tr('Repeat password')}
                      className="mt-2 w-full rounded-[2px] border border-[#FAF6EE]/40 bg-[#14100B] px-3.5 py-3 text-base text-[#FFFFFF] placeholder:text-[#9A9082] focus:border-[#D4AA56] focus:ring-1 focus:ring-[#D4AA56] focus:outline-none"
                    />
                  </div>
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
                    {submitting ? tr('Creating Account...') : tr('Create Account')}
                  </LuxuryButton>
                </div>
              </form>
            ) : (
              <form onSubmit={handleLoginSubmit} className="space-y-4" noValidate>
                {notice ? (
                  <p role="status" className="text-xs text-[#E8C97E]">
                    {notice}
                  </p>
                ) : null}

                <div>
                  <label
                    htmlFor="signin-email"
                    className="block text-[11px] font-medium tracking-[0.14em] text-[#D0C8BC] uppercase"
                  >
                    {tr('Email Address')}
                  </label>
                  <input
                    id="signin-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={tr('you@example.com')}
                    className="mt-2 w-full rounded-[2px] border border-[#FAF6EE]/40 bg-[#14100B] px-3.5 py-3 text-base text-[#FFFFFF] placeholder:text-[#9A9082] focus:border-[#D4AA56] focus:ring-1 focus:ring-[#D4AA56] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="signin-password"
                    className="block text-[11px] font-medium tracking-[0.14em] text-[#D0C8BC] uppercase"
                  >
                    {tr('Password')}
                  </label>
                  <input
                    id="signin-password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={tr('Enter your password')}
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
                    {submitting ? tr('Signing In...') : tr('Sign In')}
                  </LuxuryButton>
                </div>
              </form>
            )}

            <p className="border-t border-[#FAF6EE]/10 pt-3 text-center text-[11px] text-[#9A9082]">
              {tr('Sign in on any device to find your profile, beauty bag, and reservation history.')}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
