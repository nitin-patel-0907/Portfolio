import React, { useState, useRef, useEffect } from 'react';
import { SectionHeader } from './SectionHeader';
import { PERSONAL_INFO } from '../data/portfolioData';
import { Mail, AlertCircle, Copy, Check, ExternalLink, CheckCircle2 } from 'lucide-react';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [status, setStatus] = useState<{
    type: 'idle' | 'loading' | 'success' | 'error';
    message: string;
  }>({
    type: 'idle',
    message: ''
  });
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'error'>('idle');
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (status.type === 'error' || status.type === 'success') {
      setStatus({ type: 'idle', message: '' });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedPhone = formData.phone.trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setStatus({
        type: 'error',
        message: 'Please complete your name, email address, and message.'
      });
      return;
    }

    if (!EMAIL_REGEX.test(trimmedEmail)) {
      setStatus({
        type: 'error',
        message: 'Please enter a valid email address.'
      });
      return;
    }

    setStatus({ type: 'loading', message: 'Sending your message...' });

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${PERSONAL_INFO.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json; charset=utf-8',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          phone: trimmedPhone || 'Not provided',
          message: trimmedMessage,
          _subject: `New Portfolio Message from ${trimmedName}`,
          _template: 'table',
          _captcha: 'false'
        })
      });

      const data = await response.json().catch(() => null);
      const isConfirmed =
        response.ok &&
        data !== null &&
        (data.success === true || data.success === 'true');

      if (isConfirmed) {
        setStatus({
          type: 'success',
          message: 'Message delivered successfully. Thank you for reaching out — I will respond as soon as possible.'
        });
        setFormData({ name: '', email: '', phone: '', message: '' });
      } else {
        const serverMessage =
          data && typeof data.message === 'string' && data.message.trim()
            ? data.message.trim()
            : 'The form service did not confirm delivery.';
        setStatus({
          type: 'error',
          message: `${serverMessage} You can send your message directly using your email client below.`
        });
      }
    } catch {
      setStatus({
        type: 'error',
        message: 'Unable to reach the form service due to a network error. Please use the direct email option below.'
      });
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
          title="CONTACT"
          subtitle="Have an internship opportunity, collaboration idea, or question? Send a message below or email directly."
          showDivider={true}
        />

        <div className="max-w-2xl mx-auto mt-10">
          <form onSubmit={handleSubmit} noValidate className="space-y-7">
            <div className="relative">
              <label htmlFor="name" className="sr-only">
                Your Name (required)
              </label>
              <input
                type="text"
                id="name"
                name="name"
                autoComplete="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="ENTER YOUR NAME*"
                required
                className="editorial-input"
              />
            </div>

            <div className="relative">
              <label htmlFor="email" className="sr-only">
                Your Email (required)
              </label>
              <input
                type="email"
                id="email"
                name="email"
                autoComplete="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="ENTER YOUR EMAIL*"
                required
                className="editorial-input"
              />
            </div>

            <div className="relative">
              <label htmlFor="phone" className="sr-only">
                Phone Number (optional)
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                autoComplete="tel"
                value={formData.phone}
                onChange={handleChange}
                placeholder="PHONE NUMBER (OPTIONAL)"
                className="editorial-input"
              />
            </div>

            <div className="relative">
              <label htmlFor="message" className="sr-only">
                Your Message (required)
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={formData.message}
                onChange={handleChange}
                placeholder="YOUR MESSAGE*"
                required
                className="editorial-textarea"
              />
            </div>

            <div className="text-center pt-2 flex flex-col items-center gap-3">
              <button
                type="submit"
                disabled={status.type === 'loading'}
                className="editorial-action text-base sm:text-lg font-bold py-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                <span className="pipe">|</span> {status.type === 'loading' ? 'SENDING...' : 'SUBMIT'} <span className="pipe">|</span>
              </button>

              <div className="text-[11px] font-mono text-[#55555c] break-all">
                Delivered via FormSubmit to <strong className="text-[#111111]">{PERSONAL_INFO.email}</strong>
              </div>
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
                        <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" aria-hidden="true" />
                        <span>Message Confirmed</span>
                      </div>
                      <p className="text-xs sm:text-sm text-emerald-800 font-medium">
                        {status.message}
                      </p>
                    </div>
                  ) : (
                    <div>
                      <div className="flex items-start sm:items-center justify-center gap-2 font-heading font-bold text-xs sm:text-sm">
                        {status.type === 'error' && (
                          <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
                        )}
                        <span>{status.message}</span>
                      </div>

                      {status.type === 'error' && (
                        <a
                          href={mailtoHref}
                          className="inline-flex items-center gap-1.5 mt-3 px-4 py-2 bg-[#111111] text-white text-xs font-mono uppercase hover:bg-black/85 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
                        >
                          <span>Open Email Client</span>
                          <ExternalLink className="w-3 h-3" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          </form>

          {/* Direct Email Fallback */}
          <div className="mt-12 pt-7 border-t border-black/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#44444c]">
            <div className="flex items-center gap-2 min-w-0">
              <Mail className="w-4 h-4 text-[#111111] shrink-0" aria-hidden="true" />
              <span className="break-all">
                Direct Email: <strong className="text-[#111111]">{PERSONAL_INFO.email}</strong>
              </span>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2 shrink-0">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="inline-flex items-center gap-1.5 px-3 py-2 border border-[#111111] bg-white hover:bg-[#111111] hover:text-white transition-colors duration-150 font-bold uppercase text-[11px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
              >
                <span>Compose Mail</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 px-3 py-2 border border-[#111111] bg-white hover:bg-[#111111] hover:text-white transition-colors duration-150 font-bold uppercase text-[11px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
              >
                {copyState === 'copied' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : copyState === 'error' ? (
                  <>
                    <AlertCircle className="w-3.5 h-3.5 text-amber-700" aria-hidden="true" />
                    <span>Copy Failed</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy Email</span>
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
