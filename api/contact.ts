import {
  buildContactEmailHtml,
  buildContactEmailText,
  createRateLimiter,
  sanitizeHeaderValue,
  validateContactPayload,
  type ContactPayload,
} from './contact.helpers.js';

interface ApiRequest {
  method?: string;
  body?: unknown;
  headers: Record<string, string | string[] | undefined>;
  socket?: { remoteAddress?: string };
}

interface ApiResponse {
  setHeader: (name: string, value: string) => void;
  status: (code: number) => ApiResponse;
  json: (body: Record<string, unknown>) => void;
}

// Note: in-memory rate limiting is best-effort only and does not persist across serverless instances.
const checkRateLimit = createRateLimiter({
  maxRequests: 5,
  windowMs: 15 * 60 * 1000,
});

function getClientIp(req: ApiRequest): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.trim()) {
    return forwarded.split(',')[0].trim();
  }
  if (Array.isArray(forwarded) && forwarded[0]) {
    return forwarded[0].trim();
  }
  return req.socket?.remoteAddress ?? 'unknown';
}

function parseBody(raw: unknown): ContactPayload | null {
  if (!raw) return null;
  if (typeof raw === 'string') {
    try {
      const parsed: unknown = JSON.parse(raw);
      return typeof parsed === 'object' && parsed !== null ? (parsed as ContactPayload) : null;
    } catch {
      return null;
    }
  }
  return typeof raw === 'object' ? (raw as ContactPayload) : null;
}

export default async function handler(req: ApiRequest, res: ApiResponse): Promise<void> {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    res.status(405).json({ success: false, message: 'Method not allowed.' });
    return;
  }

  const rate = checkRateLimit(getClientIp(req));
  if (!rate.allowed) {
    res.setHeader('Retry-After', String(rate.retryAfterSeconds));
    res.status(429).json({
      success: false,
      message: 'Too many requests. Try again later or use email directly.',
    });
    return;
  }

  const validation = validateContactPayload(parseBody(req.body));

  if (validation.kind === 'spam') {
    res.status(200).json({ success: true, message: 'Message received.' });
    return;
  }

  if (validation.kind === 'invalid') {
    res.status(400).json({
      success: false,
      message: validation.message,
      errors: validation.errors,
    });
    return;
  }

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;
  const fromEmail = process.env.CONTACT_FROM_EMAIL || 'Portfolio Contact <onboarding@resend.dev>';

  if (!apiKey || !toEmail) {
    res.status(503).json({
      success: false,
      message: 'Email service is not configured.',
    });
    return;
  }

  const { data } = validation;
  const subject = `Portfolio message from ${sanitizeHeaderValue(data.name)}`;

  try {
    const providerResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: data.email,
        subject,
        html: buildContactEmailHtml(data),
        text: buildContactEmailText(data),
      }),
      signal: AbortSignal.timeout(10_000),
    });

    if (!providerResponse.ok) {
      const status = providerResponse.status;
      const safeMessage =
        status === 401 || status === 403
          ? 'Email service credentials or sender address need verification.'
          : status === 429
            ? 'Email service is temporarily rate limited. Please try again shortly.'
            : 'Email provider rejected the request.';

      res.status(502).json({
        success: false,
        message: safeMessage,
      });
      return;
    }

    res.status(200).json({ success: true, message: 'Message sent.' });
  } catch (error) {
    const isTimeout = error instanceof Error && error.name === 'TimeoutError';
    res.status(502).json({
      success: false,
      message: isTimeout
        ? 'Email provider timed out. Please try again.'
        : 'Could not reach the email provider.',
    });
  }
}
