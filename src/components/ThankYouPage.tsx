import React, { useEffect } from 'react';
import { ArrowLeft, CheckCircle2, MessageCircle, ShieldCheck } from 'lucide-react';
import { rahulProfile } from '../data/rahulData';
import { buildWhatsAppHref, trackEvent } from '../utils/analytics';

interface ThankYouPageProps {
  onNavigate: (path: string) => void;
}

const META_PIXEL_ID = '1504928951021857';

declare global {
  interface Window {
    fbq?: ((...args: unknown[]) => void) & {
      callMethod?: (...args: unknown[]) => void;
      queue?: unknown[];
      loaded?: boolean;
      version?: string;
      push?: (...args: unknown[]) => void;
    };
    _fbq?: unknown;
  }
}

export const ThankYouPage: React.FC<ThankYouPageProps> = ({ onNavigate }) => {
  // Ensure Meta Pixel fires even on SPA client-side navigation without duplicating full-page load
  useEffect(() => {
    if (typeof window === 'undefined' || window.fbq) return;
    const n = function (...args: unknown[]) {
      if (n.callMethod) {
        n.callMethod(...args);
      } else {
        n.queue.push(args);
      }
    } as NonNullable<Window['fbq']> & { queue: unknown[] };
    n.push = n;
    n.loaded = true;
    n.version = '2.0';
    n.queue = [];
    window.fbq = n;
    if (!window._fbq) window._fbq = n;

    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://connect.facebook.net/en_US/fbevents.js';
    const firstScript = document.getElementsByTagName('script')[0];
    if (firstScript?.parentNode) {
      firstScript.parentNode.insertBefore(script, firstScript);
    } else {
      document.head.appendChild(script);
    }

    window.fbq('init', META_PIXEL_ID);
    window.fbq('track', 'PageView');
  }, []);
  const params =
    typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : new URLSearchParams();
  let savedOrder: Record<string, string> = {};
  if (typeof window !== 'undefined') {
    try {
      savedOrder = JSON.parse(window.sessionStorage.getItem('raf_last_order') || '{}');
    } catch {
      savedOrder = {};
    }
  }

  const plan = params.get('plan') || savedOrder.plan || 'RahulAdsFixer Order';
  const amount = params.get('amount') || savedOrder.amount || '';
  const currency = params.get('currency') || savedOrder.currency || 'INR';
  const symbol = currency === 'USD' ? '$' : '₹';
  const buyerName = params.get('name') || savedOrder.name || '';
  const buyerEmail = params.get('email') || savedOrder.email || '';
  const buyerPhone = params.get('phone') || savedOrder.phone || '';
  const notes = params.get('notes') || savedOrder.notes || '';
  const sessionId = params.get('session') || params.get('session_id') || params.get('sessionId') || '';

  const waLines = [
    `Hi RahulAdsFixer, my payment is successful! Please confirm & share my access/onboarding.`,
    `Order: ${plan}`,
    amount ? `Amount: ${symbol}${amount} ${currency}` : '',
    sessionId ? `Session ID: ${sessionId}` : '',
    buyerName ? `Name: ${buyerName}` : '',
    buyerEmail ? `Email: ${buyerEmail}` : '',
    buyerPhone ? `Phone: ${buyerPhone}` : '',
    notes ? `Niche/Note: ${notes}` : '',
  ].filter(Boolean);

  const waHref = buildWhatsAppHref(rahulProfile.whatsappUrl, waLines.join('\n'));

  return (
    <section className="min-h-[82vh] bg-[#050810] px-5 pb-20 pt-28 text-white sm:px-8 sm:pt-32">
      <div className="mx-auto max-w-[680px]">
        <div
          className="relative overflow-hidden rounded-[28px] border border-emerald-400/35 p-7 text-center sm:p-10"
          style={{
            background:
              'linear-gradient(155deg, rgba(10, 28, 42, 0.96) 0%, rgba(9, 14, 26, 0.98) 100%)',
            boxShadow: '0 24px 70px rgba(0, 0, 0, 0.55), 0 0 40px rgba(16, 185, 129, 0.14)',
          }}
        >
          <span
            aria-hidden="true"
            className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-emerald-400/50 bg-emerald-500/15 text-emerald-400"
          >
            <CheckCircle2 className="h-9 w-9" />
          </span>

          <p className="mt-5 label-ui text-[11px] font-bold uppercase tracking-[0.16em] text-emerald-400">
            Payment Confirmed · Thank You
          </p>
          <h1 className="hero-heading mt-2 text-3xl font-black uppercase leading-tight text-white sm:text-4xl">
            Thank You For Your Order!
          </h1>
          <p className="mx-auto mt-3 max-w-[520px] text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
            Your payment via 180pay is complete. Click the button below to message Rahul Mishra directly on WhatsApp and get instant course access or service onboarding.
          </p>

          {(plan || amount || sessionId) && (
            <div className="mt-6 rounded-2xl border border-white/10 bg-[#050810]/80 p-4 text-left text-xs sm:text-sm">
              <p className="label-ui text-[10px] font-bold uppercase tracking-[0.14em] text-[#38BDF8]">
                Order Summary
              </p>
              <div className="mt-2.5 space-y-1.5 text-[#E2E8F0]">
                <p>
                  <span className="text-[#94A3B8]">Package:</span>{' '}
                  <strong className="text-white">{plan}</strong>
                </p>
                {amount && (
                  <p>
                    <span className="text-[#94A3B8]">Amount:</span>{' '}
                    <strong className="text-emerald-400">
                      {symbol}
                      {amount} {currency}
                    </strong>
                  </p>
                )}
                {buyerName && (
                  <p>
                    <span className="text-[#94A3B8]">Name:</span> {buyerName}
                  </p>
                )}
                {buyerEmail && (
                  <p>
                    <span className="text-[#94A3B8]">Email:</span> {buyerEmail}
                  </p>
                )}
                {sessionId && (
                  <p className="break-all">
                    <span className="text-[#94A3B8]">Session ID:</span>{' '}
                    <code className="text-xs text-[#7DD3FC]">{sessionId}</code>
                  </p>
                )}
              </div>
            </div>
          )}

          <div className="mt-6 grid grid-cols-3 gap-2 rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-center">
            <div>
              <p className="label-ui text-[10px] font-bold uppercase text-[#38BDF8]">Step 1</p>
              <p className="mt-1 text-[11px] text-[#CBD5E1]">Tap WhatsApp button</p>
            </div>
            <div>
              <p className="label-ui text-[10px] font-bold uppercase text-[#38BDF8]">Step 2</p>
              <p className="mt-1 text-[11px] text-[#CBD5E1]">Send pre-filled message</p>
            </div>
            <div>
              <p className="label-ui text-[10px] font-bold uppercase text-[#38BDF8]">Step 3</p>
              <p className="mt-1 text-[11px] text-[#CBD5E1]">Get instant access</p>
            </div>
          </div>

          <div className="mt-7 flex flex-col gap-3">
            <a
              className="flex w-full items-center justify-center gap-2.5 rounded-full bg-[#25D366] px-6 py-4 label-ui text-xs font-black uppercase tracking-[0.08em] text-[#052e16] shadow-[0_12px_30px_rgba(37,211,102,0.3)] transition hover:bg-[#3ee07a] sm:text-sm"
              href={waHref}
              rel="noreferrer noopener"
              target="_blank"
              onClick={() =>
                trackEvent('whatsapp_cta_clicked', {
                  location: 'thank_you_page',
                  plan,
                })
              }
            >
              <MessageCircle className="h-5 w-5" />
              Message Rahul on WhatsApp Now ↗
            </a>

            <button
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 label-ui text-[11px] uppercase tracking-[0.08em] text-[#CBD5E1] transition hover:border-[#38BDF8] hover:text-white"
              type="button"
              onClick={() => onNavigate('/')}
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back to Home
            </button>
          </div>

          <p className="mt-5 flex items-center justify-center gap-1.5 text-[11px] text-[#94A3B8]">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
            Direct support: {rahulProfile.phone} · {rahulProfile.email}
          </p>
        </div>
      </div>
    </section>
  );
};
