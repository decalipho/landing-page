import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Story', href: '#experience' },
  { label: 'Standards', href: '#standards' },
  { label: 'Boutiques', href: '#locations' },
  { label: 'Contact', href: '#inquiry' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'py-3' : 'py-5'
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Primary navigation"
            className={`flex items-center justify-between rounded-full px-5 py-2.5 transition-all duration-500 ${
              scrolled
                ? 'border border-white/12 bg-[#140F17]/82 shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl'
                : 'border border-white/8 bg-white/[0.04] backdrop-blur-md'
            }`}
          >
            {/* Official Primary Logo */}
            <a
              href="#top"
              className="flex shrink-0 items-center gap-2 focus:outline-none"
              aria-label="Calipho Home"
            >
              <img
                src="/brand/logo-primary-white.svg"
                alt="Calipho"
                className="h-7 w-auto sm:h-8"
              />
            </a>

            {/* Desktop Nav Links */}
            <div className="hidden items-center gap-1 md:flex">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="rounded-full px-4 py-2 text-xs font-medium tracking-wide text-white/75 transition-colors duration-200 hover:bg-white/8 hover:text-white"
                >
                  {item.label}
                </a>
              ))}
            </div>

            {/* Desktop Actions */}
            <div className="hidden items-center gap-2.5 md:flex">
              <a
                href="#legal"
                className="rounded-full px-3.5 py-2 text-[11px] font-medium tracking-wide text-white/60 transition-colors hover:text-[#42D687]"
              >
                Legal Info
              </a>
              <a
                href="#locations"
                className="group inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#8A00C0] to-[#7F0075] px-4 py-2 text-xs font-semibold tracking-wide text-white shadow-[0_6px_24px_rgba(138,0,192,0.4)] transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_10px_28px_rgba(138,0,192,0.55)]"
              >
                Visit Store
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>

            {/* Mobile Toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition hover:bg-white/10 md:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </nav>
        </div>
      </motion.header>

      {/* Mobile Fullscreen Sheet */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#0E0B10]/97 px-6 pt-28 pb-10 backdrop-blur-2xl md:hidden"
          >
            <div className="flex flex-col gap-2">
              {NAV_LINKS.map((item, idx) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05, duration: 0.35 }}
                  onClick={() => setMobileOpen(false)}
                  className="border-b border-white/10 py-4 font-display text-2xl font-semibold tracking-tight text-white/90 transition-colors hover:text-[#42D687]"
                >
                  {item.label}
                </motion.a>
              ))}
              <motion.a
                href="#legal"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.28, duration: 0.35 }}
                onClick={() => setMobileOpen(false)}
                className="py-4 text-sm font-medium text-white/60 transition-colors hover:text-white"
              >
                Legal &amp; Meta Verification Info
              </motion.a>
            </div>

            <div className="space-y-4">
              <a
                href="#locations"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#8A00C0] to-[#7F0075] px-6 py-4 text-sm font-semibold text-white shadow-[0_12px_32px_rgba(138,0,192,0.45)]"
              >
                Explore Store Locations
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <p className="text-center text-xs text-white/45">
                DE CALIPHO LLP · Calicut · Nadapuram · Perinthalmanna
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
