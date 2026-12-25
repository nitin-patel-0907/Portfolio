import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildContactEmailHtml,
  createRateLimiter,
  escapeHtml,
  FIELD_LIMITS,
  sanitizeHeaderValue,
  validateContactPayload,
} from './contact.helpers';

test('escapeHtml neutralizes HTML special characters', () => {
  assert.equal(
    escapeHtml('<script>alert("x" & \'y\')</script>'),
    '&lt;script&gt;alert(&quot;x&quot; &amp; &#39;y&#39;)&lt;/script&gt;'
  );
});

test('sanitizeHeaderValue removes CRLF characters', () => {
  assert.equal(
    sanitizeHeaderValue('Alice\r\nBcc: evil@example.com'),
    'Alice Bcc: evil@example.com'
  );
});

test('validateContactPayload flags honeypot submissions as spam', () => {
  const result = validateContactPayload({
    name: 'Bot',
    email: 'bot@example.com',
    message: 'Buy links',
    _honey: 'http://spam.example',
  });
  assert.equal(result.kind, 'spam');
});

test('validateContactPayload enforces required fields, email format, and length limits', () => {
  const empty = validateContactPayload({ name: ' ', email: '', message: '' });
  assert.equal(empty.kind, 'invalid');
  assert.ok(empty.errors.name);
  assert.ok(empty.errors.email);
  assert.ok(empty.errors.message);

  const badEmail = validateContactPayload({
    name: 'Nitin',
    email: 'not-an-email',
    message: 'Hello',
  });
  assert.equal(badEmail.kind, 'invalid');
  assert.ok(badEmail.errors.email);

  const tooLong = validateContactPayload({
    name: 'a'.repeat(FIELD_LIMITS.name + 1),
    email: `${'b'.repeat(FIELD_LIMITS.email)}@x.co`,
    message: 'c'.repeat(FIELD_LIMITS.message + 1),
  });
  assert.equal(tooLong.kind, 'invalid');
  assert.ok(tooLong.errors.name);
  assert.ok(tooLong.errors.email);
  assert.ok(tooLong.errors.message);
});

test('buildContactEmailHtml escapes user content', () => {
  const html = buildContactEmailHtml({
    name: '<b>Alice</b>',
    email: 'alice@example.com',
    phone: '',
    message: 'Line 1\n<img src=x onerror=alert(1)>',
  });
  assert.ok(html.includes('&lt;b&gt;Alice&lt;/b&gt;'));
  assert.ok(html.includes('&lt;img src=x onerror=alert(1)&gt;'));
  assert.ok(!html.includes('<img '));
});

test('createRateLimiter blocks requests over the configured threshold', () => {
  const check = createRateLimiter({ maxRequests: 2, windowMs: 10_000 });
  assert.equal(check('1.2.3.4', 0).allowed, true);
  assert.equal(check('1.2.3.4', 1000).allowed, true);
  const blocked = check('1.2.3.4', 2000);
  assert.equal(blocked.allowed, false);
  assert.equal(blocked.retryAfterSeconds, 8);
  assert.equal(check('1.2.3.4', 10_001).allowed, true);
});
