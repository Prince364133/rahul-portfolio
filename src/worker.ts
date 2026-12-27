export interface WorkerEnv {
  ASSETS: { fetch: (req: Request) => Promise<Response> };
  PAY_180_CLIENT_ID?: string;
  PAY_180_CLIENT_SECRET?: string;
  PAY_180_WEBHOOK_SECRET?: string;
}

const PAY_SESSION_API = 'https://api.180core.cloud/api/v1/pay/checkout/sessions';

function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

async function handleCreateSession(request: Request, env: WorkerEnv): Promise<Response> {
  const clientId = env.PAY_180_CLIENT_ID?.trim();
  const clientSecret = env.PAY_180_CLIENT_SECRET?.trim();

  if (!clientId || !clientSecret) {
    return json(
      { success: false, error: 'Payment gateway secrets are not configured on the server.' },
      500
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return json({ success: false, error: 'Invalid JSON request body.' }, 400);
  }

  const amount = Math.round(Number(body.amount));
  const currency = String(body.currency || 'INR').toUpperCase() === 'USD' ? 'USD' : 'INR';
  if (!Number.isFinite(amount) || amount <= 0) {
    return json({ success: false, error: 'Amount must be a positive whole number.' }, 400);
  }

  const origin = new URL(request.url).origin;
  const returnUrl = typeof body.returnUrl === 'string' && body.returnUrl.startsWith('http')
    ? body.returnUrl
    : `${origin}/courses`;
  const cancelUrl = typeof body.cancelUrl === 'string' && body.cancelUrl.startsWith('http')
    ? body.cancelUrl
    : `${origin}/courses`;

  const payload = {
    amount,
    currency,
    title: String(body.title || 'RahulAdsFixer Payment').slice(0, 180),
    description: String(body.description || 'RahulAdsFixer').slice(0, 300),
    planCode: String(body.planCode || 'meta-ads-mastery-bootcamp').slice(0, 80),
    clientId,
    appName: 'RahulAdsFixer',
    customerName: String(body.customerName || '').slice(0, 120),
    customerEmail: String(body.customerEmail || '').slice(0, 160),
    customerPhone: String(body.customerPhone || '').slice(0, 40),
    returnUrl,
    cancelUrl,
    metadata: {
      source: 'rahuladsfixer.online',
      planCode: String(body.planCode || ''),
      customerName: String(body.customerName || ''),
      customerEmail: String(body.customerEmail || ''),
      customerPhone: String(body.customerPhone || ''),
      notes: String(body.notes || '').slice(0, 300),
    },
  };

  try {
    const upstream = await fetch(PAY_SESSION_API, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-client-id': clientId,
        'x-client-secret': clientSecret,
        Authorization: `Bearer ${clientSecret}`,
      },
      body: JSON.stringify(payload),
    });

    const data = (await upstream.json().catch(() => ({}))) as Record<string, unknown>;
    const nested = (data.data || {}) as Record<string, unknown>;
    const sessionId =
      typeof data.sessionId === 'string'
        ? data.sessionId
        : typeof nested.sessionId === 'string'
        ? nested.sessionId
        : undefined;
    const checkoutUrl =
      typeof data.checkoutUrl === 'string'
        ? data.checkoutUrl
        : typeof nested.checkoutUrl === 'string'
        ? nested.checkoutUrl
        : undefined;

    if (!upstream.ok || !sessionId) {
      console.error('180pay session create failed', upstream.status, JSON.stringify(data));
      return json(
        {
          success: false,
          error:
            (typeof data.error === 'string' && data.error) ||
            'Could not create a verified 180pay checkout session.',
        },
        upstream.status >= 400 ? upstream.status : 502
      );
    }

    return json({
      success: true,
      sessionId,
      checkoutUrl: checkoutUrl || `https://pay.vaishora.com/checkout/${encodeURIComponent(sessionId)}`,
      amount,
      currency,
    });
  } catch (err) {
    console.error('180pay upstream error', err);
    return json({ success: false, error: 'Failed to reach 180pay gateway.' }, 502);
  }
}

async function handleWebhook(request: Request, env: WorkerEnv): Promise<Response> {
  const rawBody = await request.text();
  const sigHeader =
    request.headers.get('x-180pay-signature') ||
    request.headers.get('x-webhook-signature') ||
    request.headers.get('x-signature') ||
    '';

  const webhookSecret = env.PAY_180_WEBHOOK_SECRET?.trim();
  if (webhookSecret && sigHeader) {
    try {
      const enc = new TextEncoder();
      const key = await crypto.subtle.importKey(
        'raw',
        enc.encode(webhookSecret),
        { name: 'HMAC', hash: 'SHA-256' },
        false,
        ['sign']
      );
      const sigBuf = await crypto.subtle.sign('HMAC', key, enc.encode(rawBody));
      const expectedHex = Array.from(new Uint8Array(sigBuf))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');
      const cleaned = sigHeader.replace(/^sha256=/i, '').trim().toLowerCase();
      if (cleaned !== expectedHex) {
        console.warn('180pay webhook signature mismatch');
      }
    } catch (e) {
      console.warn('180pay webhook verify error', e);
    }
  }

  console.log('180pay webhook received', rawBody.slice(0, 500));
  return json({ received: true });
}

export default {
  async fetch(request: Request, env: WorkerEnv): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === '/api/pay/checkout/sessions' && request.method === 'POST') {
      return handleCreateSession(request, env);
    }

    if (url.pathname === '/api/pay/webhook' && request.method === 'POST') {
      return handleWebhook(request, env);
    }

    return env.ASSETS.fetch(request);
  },
};
