import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ShieldCheck } from 'lucide-react';
import { BRAND_LEGAL, STORE_LOCATIONS } from '../data/brand';

export type LegalDocType = 'privacy' | 'terms' | null;

interface LegalModalProps {
  activeDoc: LegalDocType;
  onClose: () => void;
}

export function LegalModal({ activeDoc, onClose }: LegalModalProps) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (activeDoc) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKey);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [activeDoc, onClose]);

  return (
    <AnimatePresence>
      {activeDoc && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-[1.8rem] border border-white/15 bg-[#150F1A] p-7 text-white shadow-[0_32px_90px_rgba(0,0,0,0.75)] sm:p-9"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close legal document"
              className="absolute top-5 right-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-white/5 text-white/80 transition hover:bg-white/12 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-2.5 text-xs font-bold tracking-[0.16em] text-[#42D687] uppercase">
              <ShieldCheck className="h-4 w-4" />
              {BRAND_LEGAL.legalName} · {BRAND_LEGAL.marketingName}
            </div>

            <h2
              id="legal-modal-title"
              className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl"
            >
              {activeDoc === 'privacy' ? 'Privacy Policy' : 'Terms of Service'}
            </h2>
            <p className="mt-1 text-xs text-white/50">
              Effective Date: January 1, 2026 · Operated by {BRAND_LEGAL.legalName} · GSTIN:{' '}
              <span className="font-mono tracking-wide text-white/75">{BRAND_LEGAL.gstin}</span>
            </p>

            {activeDoc === 'privacy' ? (
              <div className="mt-6 space-y-4 text-sm leading-relaxed text-white/75">
                <p>
                  <strong className="text-white">{BRAND_LEGAL.legalName}</strong>, operating
                  under the consumer brand name{' '}
                  <strong className="text-white">{BRAND_LEGAL.marketingName}</strong> (
                  {BRAND_LEGAL.websiteDisplay}), respects your privacy. This policy explains
                  how we handle personal information submitted through our website, store
                  Stores, phone lines, and official WhatsApp Business / Meta channels.
                </p>
                <h3 className="pt-2 font-display text-base font-semibold text-white">
                  1. Information We Collect
                </h3>
                <p>
                  When you submit a callback request, trade-in inquiry, or message us via
                  WhatsApp, we collect only the details you voluntarily share: your name,
                  phone number, preferred branch, device interest, and inquiry notes.
                </p>
                <h3 className="pt-2 font-display text-base font-semibold text-white">
                  2. How We Use Information
                </h3>
                <p>
                  Information is used strictly to answer product availability questions,
                  provide trade-in valuations, arrange in-store visits, offer after-sales
                  assistance, and send service updates requested by you via phone or WhatsApp
                  Business API messaging.
                </p>
                <h3 className="pt-2 font-display text-base font-semibold text-white">
                  3. Data Protection &amp; Opt-Out
                </h3>
                <p>
                  We do not sell or rent personal data to third parties. To update or delete
                  your contact record, or to opt out of WhatsApp communications, reply{' '}
                  <strong className="text-white">STOP</strong> on WhatsApp or call our
                  flagship desk at {BRAND_LEGAL.primaryPhoneDisplay}.
                </p>
              </div>
            ) : (
              <div className="mt-6 space-y-4 text-sm leading-relaxed text-white/75">
                <p>
                  These terms govern inquiries, consultations, and retail services offered by{' '}
                  <strong className="text-white">{BRAND_LEGAL.legalName}</strong> (trading as{' '}
                  <strong className="text-white">{BRAND_LEGAL.marketingName}</strong>) across
                  our authorized Kerala Stores and digital channels.
                </p>
                <h3 className="pt-2 font-display text-base font-semibold text-white">
                  1. Product Availability &amp; Pricing
                </h3>
                <p>
                  All brand-new sealed devices, certified pre-owned iPhones, and accessories
                  are subject to live branch inventory. Quotes shared online or via WhatsApp
                  are confirmed in person following physical verification where applicable.
                </p>
                <h3 className="pt-2 font-display text-base font-semibold text-white">
                  2. Trade-In &amp; Upgrade Valuations
                </h3>
                <p>
                  Exchange valuations are finalized after in-store inspection covering device
                  condition, originality, battery health, and ownership verification.
                </p>
                <h3 className="pt-2 font-display text-base font-semibold text-white">
                  3. Registered Business &amp; Branches
                </h3>
                <ul className="space-y-2 pl-4 text-xs text-white/70">
                  {STORE_LOCATIONS.map((loc) => (
                    <li key={loc.id} className="list-disc">
                      <strong className="text-white">{loc.city}:</strong> {loc.addressLine1},{' '}
                      {loc.addressLine2}
                      {loc.pin ? ` - ${loc.pin}` : ''} · {loc.phoneDisplay}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
