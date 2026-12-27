import React, { useEffect, useState } from 'react';
import { CheckCircle2, CreditCard, ShieldCheck, X } from 'lucide-react';
import { trackEvent } from '../utils/analytics';
import { launch180PayPopup } from '../utils/oneEightyPay';

export interface PaymentSelection {
  slug: string;
  title: string;
  amountInr: number;
  amountUsd: number;
  badge: string;
  description: string;
  splitLabel?: string;
}

interface PaymentModalProps {
  selection: PaymentSelection | null;
  onClose: () => void;
}

export const PaymentModal: React.FC<PaymentModalProps> = ({ selection, onClose }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [currency, setCurrency] = useState<'INR' | 'USD'>('INR');
  const [payMode, setPayMode] = useState<'deposit' | 'full'>('deposit');
  const [addAuditCall, setAddAuditCall] = useState(false);
  const [notes, setNotes] = useState('');
  const [busy, setBusy] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successWaUrl, setSuccessWaUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!selection) return;
    const onKey = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selection, onClose]);

  if (!selection) return null;

  const hasSplit = Boolean(selection.splitLabel && /50%/.test(selection.splitLabel));
  const isCourse = selection.slug === 'meta-ads-mastery-bootcamp';
  const bumpInr = 499;
  const bumpUsd = 6;
  const bumpAmount = isCourse && addAuditCall ? (currency === 'INR' ? bumpInr : bumpUsd) : 0;
  const baseAmount = currency === 'INR' ? selection.amountInr : selection.amountUsd;
  const displayAmount =
    (hasSplit && payMode === 'deposit' ? Math.round(baseAmount / 2) : baseAmount) + bumpAmount;
  const effectiveTitle =
    isCourse && addAuditCall
      ? `${selection.title} + 20-Min 1-on-1 Account Audit Call`
      : selection.title;
  const symbol = currency === 'INR' ? '₹' : '$';
  const thankYouParams = new URLSearchParams({
    plan: effectiveTitle,
    amount: String(displayAmount),
    currency,
    name: name.trim(),
    email: email.trim(),
    phone: phone.trim(),
    notes: notes.trim(),
  });
  const buildThankYouPath = (sessionId?: string) => {
    const p = new URLSearchParams(thankYouParams);
    if (sessionId) p.set('session', sessionId);
    return `/thank-you?${p.toString()}`;
  };

  const handle180Pay = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setStatusMsg(null);
    setSuccessWaUrl(null);
    if (!name.trim() || !phone.trim() || !email.trim()) {
      setErrorMsg('Please enter your Name, WhatsApp/Phone, and Email (required for receipt & access).');
      return;
    }

    setBusy(true);
    trackEvent('180pay_checkout_initiated', {
      plan: selection.slug,
      amount: displayAmount,
      currency,
      mode: hasSplit ? payMode : 'one_time',
      audit_bump: isCourse && addAuditCall,
    });

    try {
      try {
        window.sessionStorage.setItem(
          'raf_last_order',
          JSON.stringify({
            plan: effectiveTitle,
            amount: String(displayAmount),
            currency,
            name: name.trim(),
            email: email.trim(),
            phone: phone.trim(),
            notes: notes.trim(),
          })
        );
      } catch {
        // ignore storage errors
      }
      await launch180PayPopup({
        amount: displayAmount,
        currency,
        planCode: selection.slug,
        title: `${effectiveTitle} (${symbol}${displayAmount})`,
        description: selection.description,
        customerName: name.trim(),
        customerEmail: email.trim(),
        customerPhone: phone.trim(),
        notes: notes.trim(),
        returnUrl: `${window.location.origin}${buildThankYouPath()}`,
        onSuccess: (payload) => {
          const sid =
            typeof payload?.sessionId === 'string'
              ? payload.sessionId
              : typeof payload?.session_id === 'string'
              ? payload.session_id
              : undefined;
          const nextUrl = buildThankYouPath(sid);
          setSuccessWaUrl(nextUrl);
          setStatusMsg('Payment successful via 180pay! Redirecting to Thank You page...');
          trackEvent('180pay_checkout_success', {
            plan: selection.slug,
            amount: displayAmount,
            currency,
          });
          window.location.href = nextUrl;
        },
        onError: (err) => {
          setErrorMsg(
            err.message || '180pay checkout could not complete. Please try again.'
          );
        },
        onCancel: () => {
          setStatusMsg('Checkout closed before completion. You can retry anytime.');
        },
      });
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Unable to open 180pay checkout. Please try again.'
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <div
      aria-modal="true"
      className="rm-modal-backdrop"
      role="dialog"
      onClick={onClose}
    >
      <div
        className="rm-modal-card max-w-[540px] p-6 text-white sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#38BDF8]/40 bg-[#38BDF8]/15 px-3 py-0.5 label-ui text-[10px] uppercase tracking-[0.12em] text-[#38BDF8]">
              <ShieldCheck className="h-3.5 w-3.5" /> 180pay Checkout · {selection.badge}
            </span>
            <h3 className="mt-2 text-xl font-black leading-tight text-white">
              {selection.title}
            </h3>
            <p className="mt-1 text-xs text-[#94A3B8]">
              {selection.splitLabel || selection.description}
            </p>
          </div>
          <button
            aria-label="Close payment modal"
            className="glass-chip flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center text-white"
            type="button"
            onClick={onClose}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form className="mt-5 space-y-3.5" onSubmit={handle180Pay}>
          <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#050810] px-4 py-3">
            <div>
              <p className="label-ui text-[10px] uppercase tracking-[0.12em] text-[#94A3B8]">
                Selected Amount
              </p>
              <p className="text-2xl font-black text-[#38BDF8]">
                {symbol}
                {displayAmount.toLocaleString()}
              </p>
            </div>
            <div className="inline-flex rounded-full border border-white/15 bg-white/5 p-0.5">
              {(['INR', 'USD'] as const).map((cur) => (
                <button
                  className={`cursor-pointer rounded-full px-3 py-1 label-ui text-[10px] uppercase ${
                    currency === cur ? 'bg-[#38BDF8] text-[#050810]' : 'text-[#CBD5E1]'
                  }`}
                  key={cur}
                  type="button"
                  onClick={() => setCurrency(cur)}
                >
                  {cur}
                </button>
              ))}
            </div>
          </div>

          {isCourse && (
            <div className="space-y-3">
              {/* Launch Batch Pricing Strip */}
              <div className="rounded-2xl border border-[#38BDF8]/30 bg-[#050810] p-3.5">
                <div className="flex items-center justify-between gap-2 text-xs font-bold">
                  <span className="text-[#7DD3FC]">Current Launch Pricing · {symbol}{currency === 'INR' ? selection.amountInr : selection.amountUsd}</span>
                  <span className="text-emerald-400">
                    {currency === 'INR' ? 'Save ₹700' : 'Save $9'}
                  </span>
                </div>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: '68%',
                      background: 'linear-gradient(90deg, #38BDF8 0%, #10B981 100%)',
                    }}
                  />
                </div>
                <p className="mt-1.5 text-[10.5px] text-[#94A3B8]">
                  Introductory lifetime access pass · Regular fee {currency === 'INR' ? '₹1,499' : '$18'}
                </p>
              </div>

              {/* Optional 20-Min 1-on-1 Account Audit Call Order Bump */}
              <label
                className={`block cursor-pointer rounded-2xl border border-dashed p-3.5 transition ${
                  addAuditCall
                    ? 'border-[#38BDF8] bg-[#38BDF8]/10'
                    : 'border-white/25 bg-[#050810]/80 hover:border-[#38BDF8]/60'
                }`}
              >
                <div className="flex items-start gap-3">
                  <input
                    checked={addAuditCall}
                    className="mt-1 h-4 w-4 shrink-0 accent-[#38BDF8]"
                    type="checkbox"
                    onChange={(e) => setAddAuditCall(e.target.checked)}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-[#38BDF8]/20 px-2 py-0.5 label-ui text-[9px] font-bold uppercase tracking-[0.08em] text-[#7DD3FC]">
                        Optional Add-On · 67% Off
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm font-extrabold text-white">
                      Add 20-Min 1-on-1 Account Audit Call{' '}
                      <span className="text-[#38BDF8]">
                        +{symbol}{currency === 'INR' ? bumpInr : bumpUsd}
                      </span>{' '}
                      <span className="text-xs font-medium text-[#94A3B8] line-through">
                        {currency === 'INR' ? '₹1,499' : '$18'}
                      </span>
                    </p>
                    <p className="mt-1 text-[11px] leading-relaxed text-[#CBD5E1]">
                      Direct review of your Profile, Business Manager &amp; Ad Account to spot policy flags and map a clear step-by-step fix plan.
                    </p>
                    <ul className="mt-2 grid grid-cols-1 gap-1 text-[11px] text-emerald-300 sm:grid-cols-2">
                      <li>✓ BM &amp; ad account health check</li>
                      <li>✓ Policy flag &amp; ban diagnosis</li>
                      <li>✓ Step-by-step action plan</li>
                      <li>✓ Checkout-only special rate</li>
                    </ul>
                  </div>
                </div>
              </label>
            </div>
          )}

          {hasSplit && (
            <div className="grid grid-cols-2 gap-2">
              <button
                className={`cursor-pointer rounded-xl border px-3 py-2 text-left text-xs font-bold transition ${
                  payMode === 'deposit'
                    ? 'border-[#38BDF8] bg-[#38BDF8]/15 text-white'
                    : 'border-white/15 bg-[#050810] text-[#94A3B8]'
                }`}
                type="button"
                onClick={() => setPayMode('deposit')}
              >
                50% Start Deposit
                <span className="mt-0.5 block text-[10px] font-medium text-[#7DD3FC]">
                  {symbol}{Math.round(baseAmount / 2).toLocaleString()} now · rest Day 15
                </span>
              </button>
              <button
                className={`cursor-pointer rounded-xl border px-3 py-2 text-left text-xs font-bold transition ${
                  payMode === 'full'
                    ? 'border-[#38BDF8] bg-[#38BDF8]/15 text-white'
                    : 'border-white/15 bg-[#050810] text-[#94A3B8]'
                }`}
                type="button"
                onClick={() => setPayMode('full')}
              >
                Pay Full Amount
                <span className="mt-0.5 block text-[10px] font-medium text-[#94A3B8]">
                  {symbol}{baseAmount.toLocaleString()} one-time
                </span>
              </button>
            </div>
          )}

          <div>
            <label className="block label-ui text-[10px] uppercase tracking-[0.1em] text-[#CBD5E1]">
              Full Name *
            </label>
            <input
              className="mt-1 w-full rounded-xl border border-white/15 bg-[#050810] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#38BDF8]"
              placeholder="Your name"
              required
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="block label-ui text-[10px] uppercase tracking-[0.1em] text-[#CBD5E1]">
                WhatsApp / Phone *
              </label>
              <input
                className="mt-1 w-full rounded-xl border border-white/15 bg-[#050810] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#38BDF8]"
                placeholder="+91 ..."
                required
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
            <div>
              <label className="block label-ui text-[10px] uppercase tracking-[0.1em] text-[#CBD5E1]">
                Email (for receipt &amp; access) *
              </label>
              <input
                className="mt-1 w-full rounded-xl border border-white/15 bg-[#050810] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#38BDF8]"
                placeholder="you@brand.com"
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div>
            <label className="block label-ui text-[10px] uppercase tracking-[0.1em] text-[#CBD5E1]">
              Business / Ad Niche (Optional)
            </label>
            <input
              className="mt-1 w-full rounded-xl border border-white/15 bg-[#050810] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#38BDF8]"
              placeholder="e.g. Nutra, Ayurvedic, Real Estate, E-Com..."
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>

          {errorMsg && (
            <div className="rounded-xl border border-amber-400/40 bg-amber-500/10 px-3.5 py-2.5 text-xs text-amber-200">
              {errorMsg}
            </div>
          )}

          {statusMsg && (
            <div className="flex items-start gap-2 rounded-xl border border-emerald-400/40 bg-emerald-500/10 px-3.5 py-2.5 text-xs text-emerald-200">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
              <span>
                {statusMsg}{' '}
                {successWaUrl && (
                  <a
                    className="font-bold underline hover:text-white"
                    href={successWaUrl}
                  >
                    Go to Thank You page →
                  </a>
                )}
              </span>
            </div>
          )}

          <p className="rounded-xl border border-emerald-400/25 bg-emerald-500/10 px-3 py-2 text-center text-[11px] font-medium text-emerald-200">
            {isCourse
              ? '✓ 7-Day Money-Back Guarantee (<20% watched) · Instant Access · UPI / Card / NetBanking'
              : '✓ 100% your ad account & pixel · Ad spend paid directly to Meta · Remaining 50% after Day 15'}
          </p>

          <div className="flex flex-col gap-2.5 pt-1">
            <button
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#38BDF8] px-6 py-3 label-ui text-xs uppercase tracking-[0.08em] text-[#050810] transition hover:bg-[#7DD3FC] disabled:opacity-60"
              disabled={busy}
              type="submit"
            >
              <CreditCard className="h-4 w-4" />
              {busy ? 'Opening 180pay...' : `Pay ${symbol}${displayAmount} via 180pay ↗`}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
