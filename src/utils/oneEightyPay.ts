export interface OneEightyPayOptions {
  title: string;
  amount: number;
  currency?: 'INR' | 'USD';
  planCode: string;
  description?: string;
  customerName?: string;
  customerEmail?: string;
  customerPhone?: string;
  notes?: string;
  returnUrl?: string;
  onSuccess?: (payload: Record<string, unknown>) => void;
  onError?: (err: Error) => void;
  onCancel?: () => void;
}

declare global {
  interface Window {
    OneEighty?: {
      init?: (opts: { clientId: string }) => void;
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
const CLIENT_ID = '180_client_24ace606cb5befa84a57f1fd55dd7e8c';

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

async function createVerifiedServerSession(opts: OneEightyPayOptions): Promise<{
  sessionId: string;
  checkoutUrl: string;
}> {
  const res = await fetch('/api/pay/checkout/sessions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      amount: Math.round(opts.amount),
      currency: opts.currency || 'INR',
      title: opts.title,
      description: opts.description || 'RahulAdsFixer',
      planCode: opts.planCode,
      customerName: opts.customerName || '',
      customerEmail: opts.customerEmail || '',
      customerPhone: opts.customerPhone || '',
      notes: opts.notes || '',
      returnUrl: opts.returnUrl || window.location.href,
      cancelUrl: window.location.href,
    }),
  });

  const data = (await res.json().catch(() => ({}))) as {
    success?: boolean;
    sessionId?: string;
    checkoutUrl?: string;
    error?: string;
  };

  if (!res.ok || !data.success || !data.sessionId) {
    throw new Error(
      data.error || 'Could not create a verified 180pay payment session. Please try again.'
    );
  }

  return {
    sessionId: data.sessionId,
    checkoutUrl:
      data.checkoutUrl ||
      `${PAY_SERVER_URL}/checkout/${encodeURIComponent(data.sessionId)}`,
  };
}

export async function launch180PayPopup(opts: OneEightyPayOptions): Promise<void> {
  // Always create a REAL server-side session signed by our Cloudflare Worker secrets
  const [{ sessionId, checkoutUrl }, sdk] = await Promise.all([
    createVerifiedServerSession(opts),
    load180PaySdk(),
  ]);

  if (sdk?.pay?.checkout) {
    try {
      sdk.init?.({ clientId: CLIENT_ID });
    } catch {
      // ignore if init is unavailable
    }

    await sdk.pay.checkout({
      environment: 'production',
      sessionId,
      amount: Math.round(opts.amount),
      currency: opts.currency || 'INR',
      title: opts.title,
      planCode: opts.planCode,
      description: opts.description,
      payServerUrl: PAY_SERVER_URL,
      returnUrl: opts.returnUrl || window.location.href,
      cancelUrl: window.location.href,
      clientId: CLIENT_ID,
      appName: 'RahulAdsFixer',
      customerName: opts.customerName,
      customerEmail: opts.customerEmail,
      customerPhone: opts.customerPhone,
      uxMode: 'popup',
      onSuccess: opts.onSuccess,
      onError: opts.onError,
      onCancel: opts.onCancel,
    });
    return;
  }

  const popup = window.open(checkoutUrl, '180pay_checkout', 'width=520,height=720');
  if (!popup) {
    throw new Error('Popup blocked by browser. Please allow popups and retry.');
  }
}
