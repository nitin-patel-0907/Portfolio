export const FIELD_LIMITS = {
  name: 80,
  email: 120,
  phone: 30,
  message: 2000,
} as const;

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export interface ContactPayload {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  message?: unknown;
  _honey?: unknown;
  website?: unknown;
}

export interface ValidatedContact {
  name: string;
  email: string;
  phone: string;
  message: string;
}

export interface ValidationErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

export type ValidationResult =
  | { kind: 'spam' }
  | { kind: 'invalid'; errors: ValidationErrors; message: string }
  | { kind: 'valid'; data: ValidatedContact };

export function escapeHtml(input: string): string {
  return input
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function sanitizeHeaderValue(input: string): string {
  return input.replace(/[\r\n]+/g, ' ').trim();
}

export function validateContactPayload(
  payload: ContactPayload | null | undefined
): ValidationResult {
  if (!payload || typeof payload !== 'object') {
    return {
      kind: 'invalid',
      errors: { message: 'Request body must be a JSON object.' },
      message: 'Invalid request payload.',
    };
  }

  const honeyValue =
    typeof payload._honey === 'string'
      ? payload._honey.trim()
      : typeof payload.website === 'string'
        ? payload.website.trim()
        : '';

  if (honeyValue.length > 0) {
    return { kind: 'spam' };
  }

  const name = typeof payload.name === 'string' ? payload.name.trim() : '';
  const email = typeof payload.email === 'string' ? payload.email.trim() : '';
  const phone = typeof payload.phone === 'string' ? payload.phone.trim() : '';
  const message = typeof payload.message === 'string' ? payload.message.trim() : '';

  const errors: ValidationErrors = {};

  if (!name) {
    errors.name = 'Enter your name.';
  } else if (name.length > FIELD_LIMITS.name) {
    errors.name = `Name must be ${FIELD_LIMITS.name} characters or fewer.`;
  }

  if (!email) {
    errors.email = 'Enter your email address.';
  } else if (email.length > FIELD_LIMITS.email) {
    errors.email = `Email must be ${FIELD_LIMITS.email} characters or fewer.`;
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = 'Enter a valid email address.';
  }

  if (phone.length > FIELD_LIMITS.phone) {
    errors.phone = `Phone number must be ${FIELD_LIMITS.phone} characters or fewer.`;
  }

  if (!message) {
    errors.message = 'Enter a message.';
  } else if (message.length > FIELD_LIMITS.message) {
    errors.message = `Message must be ${FIELD_LIMITS.message} characters or fewer.`;
  }

  if (Object.keys(errors).length > 0) {
    return {
      kind: 'invalid',
      errors,
      message: 'Please fix the highlighted fields.',
    };
  }

  return {
    kind: 'valid',
    data: { name, email, phone, message },
  };
}

export function buildContactEmailHtml(data: ValidatedContact): string {
  const safeName = escapeHtml(data.name);
  const safeEmail = escapeHtml(data.email);
  const safePhone = data.phone ? escapeHtml(data.phone) : 'Not provided';
  const safeMessage = escapeHtml(data.message).replaceAll('\n', '<br />');

  return [
    '<div style="font-family:Inter,Arial,sans-serif;color:#111111;line-height:1.5;">',
    '<h2 style="margin:0 0 12px;">New portfolio message</h2>',
    `<p style="margin:4px 0;"><strong>Name:</strong> ${safeName}</p>`,
    `<p style="margin:4px 0;"><strong>Email:</strong> ${safeEmail}</p>`,
    `<p style="margin:4px 0;"><strong>Phone:</strong> ${safePhone}</p>`,
    '<hr style="border:none;border-top:1px solid #d4d4d8;margin:16px 0;" />',
    `<p style="margin:0;white-space:normal;">${safeMessage}</p>`,
    '</div>',
  ].join('');
}

export function buildContactEmailText(data: ValidatedContact): string {
  return [
    'New portfolio message',
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Phone: ${data.phone || 'Not provided'}`,
    '',
    data.message,
  ].join('\n');
}

interface RateEntry {
  count: number;
  resetAt: number;
}

/**
 * Best-effort in-memory sliding window limiter.
 * Note: serverless instances do not share memory, so this does not persist across cold starts or multiple instances.
 */
export function createRateLimiter(options: { maxRequests: number; windowMs: number }) {
  const buckets = new Map<string, RateEntry>();

  return function checkRateLimit(
    key: string,
    now = Date.now()
  ): {
    allowed: boolean;
    retryAfterSeconds: number;
  } {
    const existing = buckets.get(key);
    if (!existing || now >= existing.resetAt) {
      buckets.set(key, { count: 1, resetAt: now + options.windowMs });
      return { allowed: true, retryAfterSeconds: 0 };
    }

    if (existing.count >= options.maxRequests) {
      return {
        allowed: false,
        retryAfterSeconds: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
      };
    }

    existing.count += 1;
    return { allowed: true, retryAfterSeconds: 0 };
  };
}
