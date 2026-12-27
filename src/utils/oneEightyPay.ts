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
  notes?: string;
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

/**
 * Note: Do NOT create checkout sessions through 180trafficdirector.pro here —
 * that routes transactions into 180trafficdirector's project instead of Rahul's
 * 180pay app (180_client_24ace606cb5befa84a57f1fd55dd7e8c).
 */
export async function launch180PayPopup(opts: OneEightyPayOptions): Promise<void> {
  const sdk = await load180PaySdk();
  const metadata = {
    source: 'rahuladsfixer.online',
    planCode: opts.planCode,
    customerName: opts.customerName || '',
    customerEmail: opts.customerEmail || '',
    customerPhone: opts.customerPhone || '',
    notes: opts.notes || '',
  };

  if (sdk?.pay?.checkout) {
    try {
      sdk.init?.({ clientId: CLIENT_ID });
    } catch {
      // ignore if init is unavailable
    }

    await sdk.pay.checkout({
      environment: 'production',
      sessionId: opts.sessionId, // omit to let SDK generate a fresh cs_* production session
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
      customerName: opts.customerName,
      customerEmail: opts.customerEmail,
      customerPhone: opts.customerPhone,
      metadata,
      uxMode: 'popup',
      onSuccess: opts.onSuccess,
      onError: opts.onError,
      onCancel: opts.onCancel,
    });
    return;
  }

  // Fallback popup URL if SDK CDN is unreachable
  const fallbackSession =
    opts.sessionId || `cs_raf_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
  const params = new URLSearchParams({
    amount: String(opts.amount),
    currency: (opts.currency || 'INR').toUpperCase(),
    plan: opts.planCode,
    title: opts.title,
    client_id: CLIENT_ID,
    clientId: CLIENT_ID,
    app: 'pay',
    appName: 'RahulAdsFixer',
    env: 'production',
    ux_mode: 'popup',
    returnUrl: window.location.href,
    cancelUrl: window.location.href,
    metadata: JSON.stringify(metadata),
  });
  if (opts.customerEmail) {
    params.set('customerEmail', opts.customerEmail);
    params.set('customer_email', opts.customerEmail);
  }
  if (opts.customerPhone) {
    params.set('customerPhone', opts.customerPhone);
  }
  const popupUrl = `${PAY_SERVER_URL}/checkout/${encodeURIComponent(fallbackSession)}?${params.toString()}`;
  const popup = window.open(popupUrl, '180pay_checkout', 'width=520,height=720');
  if (!popup) {
    throw new Error('Popup blocked by browser. Please allow popups and retry.');
  }
}
