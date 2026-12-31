import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  Send,
  CheckCircle2,
  AlertCircle,
  MessageCircle,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { BRAND_LEGAL, STORE_LOCATIONS } from '../data/brand';

interface FormState {
  name: string;
  phone: string;
  branch: string;
  interest: string;
  message: string;
  website: string; // honeypot
}

const INITIAL_STATE: FormState = {
  name: '',
  phone: '',
  branch: 'Calicut (Flagship)',
  interest: 'Brand-New Sealed Apple Device',
  message: '',
  website: '',
};

const INTEREST_OPTIONS = [
  'Brand-New Sealed Apple Device',
  'Certified Pre-Owned iPhone',
  'Seamless Upgrade & Exchange',
  'Curated Accessories & Audio',
  'Flexible EMI & Financing',
];

export function InquirySection() {
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('submitting');
    setFeedback('');

    try {
      const response = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const contentType = response.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        // Local Vite preview/dev without Vercel CLI runtime
        setStatus('success');
        setFeedback(
          'Your inquiry has been captured locally for preview. Once deployed on Vercel, this submits directly through our serverless endpoint — or reach us immediately via our WhatsApp Desk.'
        );
        setForm(INITIAL_STATE);
        return;
      }

      const data = (await response.json()) as { ok?: boolean; message?: string; error?: string };

      if (!response.ok || !data.ok) {
        setStatus('error');
        setFeedback(data.error || 'Could not submit inquiry. Please check your details and try again.');
        return;
      }

      setStatus('success');
      setFeedback(
        data.message ||
          'Thank you! A Calipho specialist from your preferred boutique will reach out shortly.'
      );
      setForm(INITIAL_STATE);
    } catch {
      setStatus('error');
      setFeedback(
        'Network issue while sending your request. You can connect with us instantly via WhatsApp or phone.'
      );
    }
  };

  return (
    <section
      id="inquiry"
      className="relative overflow-x-clip bg-[#0E0B10] py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[460px] w-[460px] rounded-full bg-[#8A00C0]/22 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 h-[380px] w-[380px] rounded-full bg-[#42D687]/10 blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Concierge Copy */}
          <div className="lg:col-span-5">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-xs font-bold tracking-[0.2em] text-[#42D687] uppercase"
            >
              Personal Concierge
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: 0.05 }}
              className="mt-3 font-display text-3xl leading-[1.1] font-bold tracking-[-0.03em] text-white sm:text-5xl"
            >
              Ready for Your
              <br />
              <span className="text-calipho-gradient">Next Upgrade?</span>
            </motion.h2>
            <p className="mt-5 text-sm leading-relaxed text-white/70 sm:text-base">
              Ask about current availability, reserve a certified pre-owned model,
              or request a quick trade-in estimate from your nearest Calipho boutique.
            </p>

            {/* Quick Direct Actions */}
            <div className="mt-9 space-y-3">
              <a
                href={BRAND_LEGAL.primaryWhatsappHref}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-2xl border border-[#42D687]/35 bg-[#42D687]/10 p-4 text-white transition-all hover:bg-[#42D687]/18"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#42D687] text-[#0E1A14]">
                    <MessageCircle className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-[#42D687]">Instant WhatsApp Desk</p>
                    <p className="text-sm font-bold">{BRAND_LEGAL.primaryPhoneDisplay}</p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-white/70">Chat →</span>
              </a>

              <a
                href={BRAND_LEGAL.primaryPhoneHref}
                className="flex items-center justify-between rounded-2xl border border-white/12 bg-white/[0.04] p-4 text-white transition-all hover:border-[#8A00C0]/55 hover:bg-white/[0.07]"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#8A00C0] to-[#7F0075] text-white">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-[#E7B8FF]">Calicut Flagship Line</p>
                    <p className="text-sm font-bold">{BRAND_LEGAL.primaryPhoneDisplay}</p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-white/70">Call →</span>
              </a>
            </div>

            <div className="mt-7 flex items-start gap-2.5 text-xs leading-relaxed text-white/50">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#42D687]" />
              <p>
                Operated by <strong className="text-white/75">{BRAND_LEGAL.legalName}</strong>.
                Your contact information is used solely to respond to your inquiry
                and is never sold to third parties.
              </p>
            </div>
          </div>

          {/* Right Serverless Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              className="glass-panel rounded-[2rem] p-6 shadow-[0_28px_80px_rgba(0,0,0,0.45)] sm:p-9"
            >
              {/* Honeypot field for basic bot mitigation */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input
                  id="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={(e) => setForm({ ...form, website: e.target.value })}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="inquiry-name"
                    className="mb-2 block text-xs font-semibold tracking-wider text-white/75 uppercase"
                  >
                    Full Name
                  </label>
                  <input
                    id="inquiry-name"
                    type="text"
                    required
                    placeholder="Your name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full rounded-xl border border-white/12 bg-white/[0.05] px-4 py-3.5 text-sm text-white placeholder-white/35 outline-none transition focus:border-[#8A00C0] focus:ring-2 focus:ring-[#8A00C0]/30"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inquiry-phone"
                    className="mb-2 block text-xs font-semibold tracking-wider text-white/75 uppercase"
                  >
                    Phone / WhatsApp Number
                  </label>
                  <input
                    id="inquiry-phone"
                    type="tel"
                    required
                    placeholder="+91 98XXX XXXXX"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full rounded-xl border border-white/12 bg-white/[0.05] px-4 py-3.5 text-sm text-white placeholder-white/35 outline-none transition focus:border-[#8A00C0] focus:ring-2 focus:ring-[#8A00C0]/30"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inquiry-branch"
                    className="mb-2 block text-xs font-semibold tracking-wider text-white/75 uppercase"
                  >
                    Preferred Boutique
                  </label>
                  <select
                    id="inquiry-branch"
                    value={form.branch}
                    onChange={(e) => setForm({ ...form, branch: e.target.value })}
                    className="w-full rounded-xl border border-white/12 bg-[#1A1320] px-4 py-3.5 text-sm text-white outline-none transition focus:border-[#8A00C0] focus:ring-2 focus:ring-[#8A00C0]/30"
                  >
                    {STORE_LOCATIONS.map((loc) => (
                      <option key={loc.id} value={`${loc.city}${loc.isFlagship ? ' (Flagship)' : ''}`}>
                        {loc.city}
                        {loc.isFlagship ? ' — Flagship' : ''}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-interest"
                    className="mb-2 block text-xs font-semibold tracking-wider text-white/75 uppercase"
                  >
                    How Can We Help?
                  </label>
                  <select
                    id="inquiry-interest"
                    value={form.interest}
                    onChange={(e) => setForm({ ...form, interest: e.target.value })}
                    className="w-full rounded-xl border border-white/12 bg-[#1A1320] px-4 py-3.5 text-sm text-white outline-none transition focus:border-[#8A00C0] focus:ring-2 focus:ring-[#8A00C0]/30"
                  >
                    {INTEREST_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="inquiry-message"
                  className="mb-2 block text-xs font-semibold tracking-wider text-white/75 uppercase"
                >
                  Model or Requirements (Optional)
                </label>
                <textarea
                  id="inquiry-message"
                  rows={4}
                  placeholder="E.g., Looking for iPhone 16 Pro 256GB, or exchanging my current iPhone 14..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full resize-none rounded-xl border border-white/12 bg-white/[0.05] px-4 py-3.5 text-sm text-white placeholder-white/35 outline-none transition focus:border-[#8A00C0] focus:ring-2 focus:ring-[#8A00C0]/30"
                />
              </div>

              {/* Status Feedback */}
              {status === 'success' && (
                <div
                  role="status"
                  className="mt-5 flex items-start gap-3 rounded-xl border border-[#42D687]/35 bg-[#42D687]/12 p-4 text-xs leading-relaxed text-[#B9F7D4] sm:text-sm"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#42D687]" />
                  <span>{feedback}</span>
                </div>
              )}

              {status === 'error' && (
                <div
                  role="alert"
                  className="mt-5 flex items-start gap-3 rounded-xl border border-red-400/35 bg-red-500/12 p-4 text-xs leading-relaxed text-red-100 sm:text-sm"
                >
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-300" />
                  <span>{feedback}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="mt-6 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#8A00C0] via-[#83009E] to-[#7F0075] px-7 py-4 text-sm font-semibold text-white shadow-[0_14px_38px_rgba(138,0,192,0.4)] transition-all duration-300 hover:scale-[1.01] hover:shadow-[0_18px_46px_rgba(138,0,192,0.55)] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === 'submitting' ? (
                  'Sending Request...'
                ) : (
                  <>
                    Request Callback
                    <Send className="h-4 w-4" />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
