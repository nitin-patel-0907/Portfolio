import React, { useState, useRef, useEffect } from 'react';
import { SectionHeader } from './SectionHeader';
import { PERSONAL_INFO, UI_COPY } from '../data/profile';
import { Mail, AlertCircle, Copy, Check, ExternalLink, CheckCircle2 } from 'lucide-react';
import {
  FIELD_LIMITS,
  validateContactPayload,
  type ValidationErrors,
} from '../../api/contact.helpers';

const REQUEST_TIMEOUT_MS = 15_000;
const FIELD_ORDER: Array<keyof ValidationErrors> = ['name', 'email', 'phone', 'message'];

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    _honey: '',
  });
  const [fieldErrors, setFieldErrors] = useState<ValidationErrors>({});
  const [status, setStatus] = useState<{
    type: 'idle' | 'loading' | 'success' | 'error';
    message: string;
  }>({
    type: 'idle',
    message: '',
  });
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'error'>('idle');

  const copyTimerRef = useRef<number | null>(null);
  const submittingRef = useRef(false);
  const nameRef = useRef<HTMLInputElement | null>(null);
  const emailRef = useRef<HTMLInputElement | null>(null);
  const phoneRef = useRef<HTMLInputElement | null>(null);
  const messageRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const focusFirstInvalidField = (errors: ValidationErrors) => {
    const refMap = {
      name: nameRef,
      email: emailRef,
      phone: phoneRef,
      message: messageRef,
    };

    for (const key of FIELD_ORDER) {
      if (errors[key]) {
        refMap[key].current?.focus();
        break;
      }
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (name in fieldErrors) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[name as keyof ValidationErrors];
        return next;
      });
    }

    if (status.type === 'error' || status.type === 'success') {
      setStatus({ type: 'idle', message: '' });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submittingRef.current) return;

    const validation = validateContactPayload(formData);

    if (validation.kind === 'spam') {
      setStatus({ type: 'success', message: UI_COPY.contact.successBody });
      setFormData({ name: '', email: '', phone: '', message: '', _honey: '' });
      return;
    }

    if (validation.kind === 'invalid') {
      setFieldErrors(validation.errors);
      setStatus({ type: 'idle', message: '' });
      focusFirstInvalidField(validation.errors);
      return;
    }

    setFieldErrors({});
    submittingRef.current = true;
    setStatus({ type: 'loading', message: UI_COPY.contact.sendingText });

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    const customEndpoint = import.meta.env.VITE_CONTACT_ENDPOINT?.trim() ?? '';
    const useCustomApi = customEndpoint.length > 0;
    const targetUrl = useCustomApi
      ? customEndpoint
      : `https://formsubmit.co/ajax/${PERSONAL_INFO.email}`;

    const requestBody = useCustomApi
      ? {
          name: validation.data.name,
          email: validation.data.email,
          phone: validation.data.phone,
          message: validation.data.message,
          _honey: formData._honey,
        }
      : {
          name: validation.data.name,
          email: validation.data.email,
          phone: validation.data.phone || 'Not provided',
          message: validation.data.message,
          _subject: `New Portfolio Message from ${validation.data.name}`,
          _template: 'table',
          _captcha: 'false',
          _honey: formData._honey,
          _url: `${window.location.origin}${window.location.pathname}`,
        };

    try {
      const response = await fetch(targetUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(requestBody),
        signal: controller.signal,
      });

      const data: unknown = await response.json().catch(() => null);
      const parsed =
        typeof data === 'object' && data !== null ? (data as Record<string, unknown>) : null;
      const isConfirmed =
        response.ok && parsed !== null && (parsed.success === true || parsed.success === 'true');

      if (isConfirmed) {
        setStatus({
          type: 'success',
          message: UI_COPY.contact.successBody,
        });
        setFormData({ name: '', email: '', phone: '', message: '', _honey: '' });
      } else {
        const serverErrors =
          parsed && typeof parsed.errors === 'object' && parsed.errors !== null
            ? (parsed.errors as ValidationErrors)
            : null;
        if (serverErrors && Object.keys(serverErrors).length > 0) {
          setFieldErrors(serverErrors);
          focusFirstInvalidField(serverErrors);
        }

        const rawMessage =
          parsed && typeof parsed.message === 'string' ? parsed.message.trim() : '';
        const needsActivation = /needs?\s+activation/i.test(rawMessage);
        const serverMessage = needsActivation
          ? UI_COPY.contact.activationError
          : rawMessage || UI_COPY.contact.providerError;

        setStatus({
          type: 'error',
          message: serverMessage,
        });
      }
    } catch (error) {
      const isTimeout = error instanceof DOMException && error.name === 'AbortError';
      setStatus({
        type: 'error',
        message: isTimeout ? UI_COPY.contact.timeoutError : UI_COPY.contact.networkError,
      });
    } finally {
      window.clearTimeout(timeoutId);
      submittingRef.current = false;
    }
  };

  const handleCopyEmail = async () => {
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }

    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(PERSONAL_INFO.email);
      } else {
        const tempInput = document.createElement('textarea');
        tempInput.value = PERSONAL_INFO.email;
        tempInput.setAttribute('readonly', '');
        tempInput.style.position = 'fixed';
        tempInput.style.opacity = '0';
        document.body.appendChild(tempInput);
        tempInput.select();
        const copied = document.execCommand('copy');
        document.body.removeChild(tempInput);
        if (!copied) {
          throw new Error('Copy command failed');
        }
      }
      setCopyState('copied');
    } catch {
      setCopyState('error');
    }

    copyTimerRef.current = window.setTimeout(() => {
      setCopyState('idle');
      copyTimerRef.current = null;
    }, 3000);
  };

  const mailtoHref = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
    formData.name.trim() ? `Portfolio Inquiry from ${formData.name.trim()}` : 'Portfolio Inquiry'
  )}&body=${encodeURIComponent(
    formData.message.trim()
      ? `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\nPhone: ${formData.phone.trim() || 'Not provided'}\n\n${formData.message.trim()}`
      : 'Hi Nitin,\n\nI came across your portfolio and would like to connect regarding...'
  )}`;

  return (
    <section id="contact" className="py-20 sm:py-28 bg-[#e0e0e0] border-b border-[#c8c8cc]">
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        <SectionHeader
          title={UI_COPY.contact.title}
          subtitle={UI_COPY.contact.subtitle}
          showDivider={true}
        />

        <div className="max-w-2xl mx-auto mt-10">
          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            {/* Hidden Honeypot Field for Spam Filtering */}
            <div
              aria-hidden="true"
              className="absolute -left-[9999px] top-auto w-px h-px overflow-hidden"
            >
              <label htmlFor="contact-honey">{UI_COPY.contact.honeypotLabel}</label>
              <input
                type="text"
                id="contact-honey"
                name="_honey"
                value={formData._honey}
                onChange={handleChange}
                tabIndex={-1}
                autoComplete="off"
              />
            </div>

            {/* Name */}
            <div className="relative">
              <label htmlFor="name" className="sr-only">
                {UI_COPY.contact.nameLabel}
              </label>
              <input
                ref={nameRef}
                type="text"
                id="name"
                name="name"
                autoComplete="name"
                maxLength={FIELD_LIMITS.name}
                value={formData.name}
                onChange={handleChange}
                placeholder={UI_COPY.contact.namePlaceholder}
                required
                aria-invalid={Boolean(fieldErrors.name)}
                aria-describedby={fieldErrors.name ? 'name-error' : undefined}
                className="editorial-input"
              />
              {fieldErrors.name && (
                <p id="name-error" role="alert" className="mt-1.5 text-xs font-mono text-red-800">
                  {fieldErrors.name}
                </p>
              )}
            </div>

            {/* Email */}
            <div className="relative">
              <label htmlFor="email" className="sr-only">
                {UI_COPY.contact.emailLabel}
              </label>
              <input
                ref={emailRef}
                type="email"
                id="email"
                name="email"
                autoComplete="email"
                maxLength={FIELD_LIMITS.email}
                value={formData.email}
                onChange={handleChange}
                placeholder={UI_COPY.contact.emailPlaceholder}
                required
                aria-invalid={Boolean(fieldErrors.email)}
                aria-describedby={fieldErrors.email ? 'email-error' : undefined}
                className="editorial-input"
              />
              {fieldErrors.email && (
                <p id="email-error" role="alert" className="mt-1.5 text-xs font-mono text-red-800">
                  {fieldErrors.email}
                </p>
              )}
            </div>

            {/* Phone */}
            <div className="relative">
              <label htmlFor="phone" className="sr-only">
                {UI_COPY.contact.phoneLabel}
              </label>
              <input
                ref={phoneRef}
                type="tel"
                id="phone"
                name="phone"
                autoComplete="tel"
                maxLength={FIELD_LIMITS.phone}
                value={formData.phone}
                onChange={handleChange}
                placeholder={UI_COPY.contact.phonePlaceholder}
                aria-invalid={Boolean(fieldErrors.phone)}
                aria-describedby={fieldErrors.phone ? 'phone-error' : undefined}
                className="editorial-input"
              />
              {fieldErrors.phone && (
                <p id="phone-error" role="alert" className="mt-1.5 text-xs font-mono text-red-800">
                  {fieldErrors.phone}
                </p>
              )}
            </div>

            {/* Message */}
            <div className="relative">
              <label htmlFor="message" className="sr-only">
                {UI_COPY.contact.messageLabel}
              </label>
              <textarea
                ref={messageRef}
                id="message"
                name="message"
                rows={5}
                maxLength={FIELD_LIMITS.message}
                value={formData.message}
                onChange={handleChange}
                placeholder={UI_COPY.contact.messagePlaceholder}
                required
                aria-invalid={Boolean(fieldErrors.message)}
                aria-describedby={fieldErrors.message ? 'message-error' : undefined}
                className="editorial-textarea"
              />
              {fieldErrors.message && (
                <p
                  id="message-error"
                  role="alert"
                  className="mt-1.5 text-xs font-mono text-red-800"
                >
                  {fieldErrors.message}
                </p>
              )}
            </div>

            <div className="text-center pt-2 flex flex-col items-center gap-2">
              <button
                type="submit"
                disabled={status.type === 'loading'}
                className="editorial-action text-base sm:text-lg font-bold px-4 py-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                <span className="pipe">|</span>{' '}
                {status.type === 'loading'
                  ? UI_COPY.contact.sendingText
                  : UI_COPY.contact.submitText}{' '}
                <span className="pipe">|</span>
              </button>

              <div className="text-xs font-mono text-[#3f3f46]">{UI_COPY.contact.deliveryHint}</div>
            </div>

            <div aria-live="polite">
              {status.type !== 'idle' && (
                <div
                  role={status.type === 'error' ? 'alert' : 'status'}
                  className={`p-5 border-2 text-center shadow-sm ${
                    status.type === 'success'
                      ? 'bg-emerald-50 border-emerald-700 text-emerald-950'
                      : status.type === 'error'
                        ? 'bg-amber-50 border-amber-700 text-amber-950'
                        : 'bg-zinc-100 border-zinc-900 text-zinc-900'
                  }`}
                >
                  {status.type === 'success' ? (
                    <div className="space-y-1.5">
                      <div className="font-heading font-extrabold text-sm sm:text-base text-emerald-900 flex items-center justify-center gap-2">
                        <CheckCircle2
                          className="w-5 h-5 text-emerald-700 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{UI_COPY.contact.successHeading}</span>
                      </div>
                      <p className="text-xs sm:text-sm text-emerald-900 font-medium">
                        {status.message}
                      </p>
                    </div>
                  ) : (
                    <div>
                      <div className="flex items-start sm:items-center justify-center gap-2 font-heading font-bold text-xs sm:text-sm">
                        {status.type === 'error' && (
                          <AlertCircle
                            className="w-4 h-4 text-amber-800 shrink-0 mt-0.5 sm:mt-0"
                            aria-hidden="true"
                          />
                        )}
                        <span>{status.message}</span>
                      </div>

                      {status.type === 'error' && (
                        <a
                          href={mailtoHref}
                          className="inline-flex items-center gap-1.5 min-h-[44px] mt-3 px-4 py-2 bg-[#111111] text-white text-xs font-mono uppercase hover:bg-black/85 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
                        >
                          <span>{UI_COPY.contact.openMailClient}</span>
                          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          </form>

          {/* Direct Email Fallback */}
          <div className="mt-12 pt-7 border-t border-black/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#3f3f46]">
            <div className="flex items-center gap-2 min-w-0">
              <Mail className="w-4 h-4 text-[#111111] shrink-0" aria-hidden="true" />
              <span className="break-all">
                {UI_COPY.contact.directEmailLabel}{' '}
                <strong className="text-[#111111]">{PERSONAL_INFO.email}</strong>
              </span>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2 shrink-0">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 border border-[#111111] bg-white hover:bg-[#111111] hover:text-white transition-colors duration-150 font-bold uppercase text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
              >
                <span>{UI_COPY.contact.composeMail}</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 border border-[#111111] bg-white hover:bg-[#111111] hover:text-white transition-colors duration-150 font-bold uppercase text-xs cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
              >
                {copyState === 'copied' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                    <span>{UI_COPY.contact.copiedEmail}</span>
                  </>
                ) : copyState === 'error' ? (
                  <>
                    <AlertCircle className="w-3.5 h-3.5 text-amber-800" aria-hidden="true" />
                    <span>{UI_COPY.contact.copyFailed}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{UI_COPY.contact.copyEmail}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
