export interface OneEightyPayOptions {
  title: string;
  amount: number;
  currency?: 'INR' | 'USD';
  planCode: string;
  description?: string;
  sessionId?: string;
  customerName?: string;
  customerEmail?: string;
  customerPhone?: string;
  onSuccess?: (payload: Record<string, unknown>) => void;
  onError?: (err: Error) => void;
  onCancel?: () => void;
}

declare global {
  interface Window {
    OneEighty?: {
      pay?: {
        checkout?: (opts: Record<string, unknown>) => Promise<unknown>;
      };
    };
  }
}

const SDK_URLS = [
  'https://pay.vaishora.com/sdk/v1/180-core-sdk.min.js',
  'https://developer.180core.cloud/sdk/v1/180-core-sdk.min.js',
];

const PAY_SERVER_URL = 'https://pay.vaishora.com';
const PUBLIC_API_BASE = 'https://www.180trafficdirector.pro';
const CLIENT_ID = '180_client_8ae35dd071736d2b10915c60f5fdd037';

let sdkPromise: Promise<Window['OneEighty'] | null> | null = null;

export function load180PaySdk(): Promise<Window['OneEighty'] | null> {
  if (typeof window === 'undefined') return Promise.resolve(null);
  if (window.OneEighty?.pay?.checkout) return Promise.resolve(window.OneEighty);
  if (sdkPromise) return sdkPromise;

  sdkPromise = new Promise((resolve) => {
    const tryLoad = (idx: number) => {
      if (idx >= SDK_URLS.length) {
        resolve(null);
        return;
      }
      const script = document.createElement('script');
      script.src = SDK_URLS[idx];
      script.async = true;
      script.onload = () => resolve(window.OneEighty || null);
      script.onerror = () => tryLoad(idx + 1);
      document.head.appendChild(script);
    };
    tryLoad(0);
  });

  return sdkPromise;
}

export async function create180PayInquiryAndCheckout(opts: {
  offeringSlug: string;
  offeringTitle: string;
  amount: number;
  currency: 'INR' | 'USD';
  name: string;
  email: string;
  phone: string;
  notes?: string;
}): Promise<{ sessionId?: string; directCheckoutUrl?: string; apiError?: string }> {
  try {
    const inqRes = await fetch(`${PUBLIC_API_BASE}/api/public/forms/inquiry`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: opts.name,
        email: opts.email,
        phone: opts.phone,
        offering: opts.offeringTitle,
        notes: opts.notes || `Submitted via rahuladsfixer.online (${opts.offeringSlug})`,
      }),
    });
    const inqData = await inqRes.json().catch(() => ({}));
    const submissionId = inqData?.data?.id || inqData?.data?.submissionId || inqData?.submissionId;

    if (opts.offeringSlug === 'meta-ads-mastery-bootcamp' && submissionId) {
      const ckRes = await fetch(`${PUBLIC_API_BASE}/api/public/offerings/course-checkout`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          submissionId,
          courseSlug: 'meta-ads-mastery-bootcamp',
          returnUrl: `${window.location.origin}/courses`,
          cancelUrl: `${window.location.origin}/courses`,
        }),
      });
      const ckData = await ckRes.json().catch(() => ({}));
      if (ckRes.ok && ckData?.success && ckData?.data?.sessionId) {
        return { sessionId: ckData.data.sessionId };
      }
    }

    return {
      apiError:
        inqData?.error ||
        'Cross-origin checkout session could not be initialized automatically.',
    };
  } catch {
    return {
      apiError: 'Could not reach the 180pay session endpoint from this browser.',
    };
  }
}

export async function launch180PayPopup(opts: OneEightyPayOptions): Promise<void> {
  const sdk = await load180PaySdk();
  const sessionId =
    opts.sessionId || `raf_${opts.planCode}_${Date.now().toString(36)}`;

  if (sdk?.pay?.checkout) {
    await sdk.pay.checkout({
      sessionId,
      amount: opts.amount,
      currency: opts.currency || 'INR',
      title: opts.title,
      planCode: opts.planCode,
      description: opts.description,
      payServerUrl: PAY_SERVER_URL,
      returnUrl: window.location.href,
      cancelUrl: window.location.href,
      clientId: CLIENT_ID,
      appName: 'RahulAdsFixer',
      uxMode: 'popup',
      onSuccess: opts.onSuccess,
      onError: opts.onError,
      onCancel: opts.onCancel,
    });
    return;
  }

  // Fallback popup URL if SDK CDN is unreachable
  const params = new URLSearchParams({
    amount: String(opts.amount),
    currency: opts.currency || 'INR',
    plan: opts.planCode,
    title: opts.title,
    app: 'pay',
    appName: 'RahulAdsFixer',
    ux_mode: 'popup',
  });
  const popupUrl = `${PAY_SERVER_URL}/checkout/${encodeURIComponent(sessionId)}?${params.toString()}`;
  const popup = window.open(popupUrl, '180pay_checkout', 'width=520,height=720');
  if (!popup) {
    throw new Error('Popup blocked by browser. Please allow popups or complete via WhatsApp.');
  }
}
