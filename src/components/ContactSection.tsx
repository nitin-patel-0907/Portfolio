import React, { useState } from 'react';
import { SectionHeader } from './SectionHeader';
import { PERSONAL_INFO } from '../data/portfolioData';
import { Mail, CheckCircle2, AlertCircle, Copy, Check, ExternalLink, Send } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [status, setStatus] = useState<{ type: 'idle' | 'loading' | 'success' | 'error'; message: string }>({
    type: 'idle',
    message: ''
  });
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus({
        type: 'error',
        message: 'Please complete all required fields (*).'
      });
      return;
    }

    setStatus({ type: 'loading', message: 'TRANSMITTING MESSAGE TO NITIN...' });

    try {
      // Direct live delivery to nitinpatel7337@gmail.com via FormSubmit AJAX service
      const response = await fetch(`https://formsubmit.co/ajax/${PERSONAL_INFO.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json; charset=utf-8',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone || 'Not provided',
          message: formData.message,
          _subject: `New Portfolio Message from ${formData.name}`,
          _template: 'table',
          _captcha: 'false'
        })
      });

      const data = await response.json().catch(() => null);

      if (response.ok || (data && data.success === 'true')) {
        setStatus({
          type: 'success',
          message: ''
        });
        setFormData({ name: '', email: '', phone: '', message: '' });
      } else {
        // Fallback: If network issue or blocked, offer quick direct mailto link
        const mailtoUrl = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
          `Portfolio Inquiry from ${formData.name}`
        )}&body=${encodeURIComponent(
          `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\n\nMessage:\n${formData.message}`
        )}`;

        setStatus({
          type: 'error',
          message: 'Unable to dispatch automatically. Please click below to send via your email client.'
        });
        window.open(mailtoUrl, '_blank');
      }
    } catch (err) {
      // Graceful fallback for offline or strict ad-blocker environments
      const mailtoUrl = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
        `Portfolio Inquiry from ${formData.name}`
      )}&body=${encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\n\nMessage:\n${formData.message}`
      )}`;

      setStatus({
        type: 'error',
        message: 'Direct transmission encountered a network restriction. You can also send via your email client.'
      });
      window.open(mailtoUrl, '_blank');
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 3000);
  };

  const mailtoHref = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
    formData.name ? `Portfolio Inquiry from ${formData.name}` : 'Portfolio Collaboration Inquiry'
  )}&body=${encodeURIComponent(
    formData.message || 'Hi Nitin,\n\nI came across your portfolio and would love to connect regarding...'
  )}`;

  return (
    <section id="contact" className="py-24 sm:py-32 bg-[#e0e0e0] border-b border-[#c8c8cc]">
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        
        {/* Boxed Heading + Geometric Divider (Screenshot 4) */}
        <SectionHeader
          title="CONTACT"
          subtitle="Have an opportunity, internship inquiry, or technical collaboration? Feel free to send a message."
          showDivider={true}
        />

        {/* Contact Form matching Screenshot */}
        <div className="max-w-2xl mx-auto mt-10">
          <form onSubmit={handleSubmit} className="space-y-8">
            
            {/* Input: Name */}
            <div className="relative">
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="ENTER YOUR NAME*"
                required
                className="editorial-input"
              />
            </div>

            {/* Input: Email */}
            <div className="relative">
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="ENTER YOUR EMAIL*"
                required
                className="editorial-input"
              />
            </div>

            {/* Input: Phone */}
            <div className="relative">
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="PHONE NUMBER"
                className="editorial-input"
              />
            </div>

            {/* Input: Message */}
            <div className="relative">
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

            {/* Submit Action (Screenshot 4 | SUBMIT |) */}
            <div className="text-center pt-4 flex flex-col items-center gap-3">
              <button
                type="submit"
                disabled={status.type === 'loading'}
                className="editorial-action text-base sm:text-lg font-bold py-2 disabled:opacity-50 transition-transform active:scale-98 cursor-pointer"
              >
                <span className="pipe">|</span> {status.type === 'loading' ? 'TRANSMITTING...' : 'SUBMIT'} <span className="pipe">|</span>
              </button>

              <div className="text-[11px] font-mono text-[#66666e]">
                Messages are delivered directly to <strong className="text-[#111111]">{PERSONAL_INFO.email}</strong>
              </div>
            </div>

            {/* Status Feedback */}
            {status.type !== 'idle' && (
              <div
                className={`p-5 border-2 text-center transition-all shadow-md ${
                  status.type === 'success'
                    ? 'bg-emerald-50/90 border-emerald-700 text-emerald-950'
                    : status.type === 'error'
                    ? 'bg-amber-50/90 border-amber-700 text-amber-950'
                    : 'bg-zinc-100 border-zinc-900 text-zinc-900'
                }`}
              >
                {status.type === 'success' ? (
                  <div className="space-y-1.5 animate-in fade-in duration-300">
                    <div className="font-heading font-extrabold text-base sm:text-lg text-emerald-900 flex items-center justify-center gap-2">
                      <span>Message sent successfully! 🎉</span>
                    </div>
                    <p className="text-xs sm:text-sm text-emerald-800 font-medium font-sans">
                      Thank you for reaching out. I'll get back to you as soon as possible.
                    </p>
                  </div>
                ) : (
                  <div>
                    <div className="flex items-center justify-center gap-2 font-heading font-bold text-xs sm:text-sm uppercase tracking-wide">
                      {status.type === 'error' && <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />}
                      <span>{status.message}</span>
                    </div>

                    {status.type === 'error' && (
                      <a
                        href={mailtoHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 mt-2.5 px-3 py-1.5 bg-[#111111] text-white text-xs font-mono font-normal uppercase hover:bg-black transition-colors"
                      >
                        <span>Launch in Mail Client / Gmail</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            )}

          </form>

          {/* Quick Direct Email Option */}
          <div className="mt-14 pt-8 border-t border-black/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#55555c]">
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#111111]" />
              <span>Direct Email: <strong className="text-[#111111]">{PERSONAL_INFO.email}</strong></span>
            </div>
            <div className="flex items-center gap-2">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="inline-flex items-center gap-1 px-3 py-1.5 border border-[#111111] bg-white hover:bg-[#111111] hover:text-white transition-colors duration-150 font-bold uppercase text-[11px]"
              >
                <span>Compose Mail</span>
                <ExternalLink className="w-3 h-3" />
              </a>
              <button
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#111111] bg-white hover:bg-[#111111] hover:text-white transition-colors duration-150 font-bold uppercase text-[11px] cursor-pointer"
              >
                {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                {copiedEmail ? 'Copied' : 'Copy Email'}
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
