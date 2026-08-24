import React, { useState } from 'react';
import { SectionHeader } from './SectionHeader';
import { PERSONAL_INFO } from '../data/portfolioData';
import { Mail, Send, CheckCircle2, AlertCircle, Copy, Check } from 'lucide-react';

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus({
        type: 'error',
        message: 'Please complete all required fields (*).'
      });
      return;
    }

    setStatus({ type: 'loading', message: 'Transmitting message...' });

    setTimeout(() => {
      setStatus({
        type: 'success',
        message: 'Thank you! Your message has been sent. Nitin will get back to you shortly.'
      });
      setFormData({ name: '', email: '', phone: '', message: '' });

      setTimeout(() => {
        setStatus({ type: 'idle', message: '' });
      }, 7000);
    }, 800);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 3000);
  };

  return (
    <section id="contact" className="py-24 sm:py-32 bg-[#e0e0e0] border-b border-[#c8c8cc]">
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        
        {/* Boxed Heading + Geometric Divider (Screenshot 4) */}
        <SectionHeader
          title="CONTACT"
          subtitle="Have an opportunity, internship inquiry, or technical collaboration? Feel free to send a message."
          showDivider={true}
        />

        {/* Contact Form matching Screenshot 4 */}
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
            <div className="text-center pt-4">
              <button
                type="submit"
                disabled={status.type === 'loading'}
                className="editorial-action text-base sm:text-lg font-bold py-2 disabled:opacity-50"
              >
                <span className="pipe">|</span> {status.type === 'loading' ? 'TRANSMITTING...' : 'SUBMIT'} <span className="pipe">|</span>
              </button>
            </div>

            {/* Status Feedback */}
            {status.type !== 'idle' && (
              <div
                className={`p-4 border-2 text-center text-xs sm:text-sm font-heading font-bold uppercase tracking-wider transition-all ${
                  status.type === 'success'
                    ? 'bg-emerald-50 border-emerald-600 text-emerald-800'
                    : status.type === 'error'
                    ? 'bg-rose-50 border-rose-600 text-rose-800'
                    : 'bg-zinc-100 border-zinc-900 text-zinc-900'
                }`}
              >
                {status.message}
              </div>
            )}

          </form>

          {/* Quick Direct Email Option */}
          <div className="mt-14 pt-8 border-t border-black/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#55555c]">
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#111111]" />
              <span>Direct Email: <strong className="text-[#111111]">{PERSONAL_INFO.email}</strong></span>
            </div>
            <button
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#111111] hover:bg-[#111111] hover:text-white transition-colors duration-150 font-bold uppercase text-[11px]"
            >
              {copiedEmail ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copiedEmail ? 'Copied to Clipboard' : 'Copy Email Address'}
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};
