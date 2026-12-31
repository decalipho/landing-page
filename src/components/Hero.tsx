import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, MapPin, ShieldCheck, Sparkles } from 'lucide-react';
import { BrandPattern } from './BrandPattern';
import { BRAND_LEGAL } from '../data/brand';

export function Hero() {
  const containerRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  // Layered parallax depths
  const patternY = useTransform(scrollYProgress, [0, 1], ['0%', '28%']);
  const orbOneY = useTransform(scrollYProgress, [0, 1], ['0%', '45%']);
  const orbTwoY = useTransform(scrollYProgress, [0, 1], ['0%', '-20%']);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0]);
  const visualY = useTransform(scrollYProgress, [0, 1], ['0%', '-12%']);
  const visualScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);

  return (
    <section
      id="top"
      ref={containerRef}
      className="relative flex min-h-screen items-center overflow-x-clip bg-[#0E0B10] pt-28 pb-20 lg:pt-32 lg:pb-24"
    >
      {/* Parallax Geometric Brand Pattern */}
      <motion.div
        style={{ y: patternY }}
        className="pointer-events-none absolute inset-0 -top-20 overflow-hidden"
      >
        <BrandPattern color="#8A00C0" accentColor="#7F0075" opacity={0.09} size={110} />
      </motion.div>

      {/* Ambient Brand Glow Orbs */}
      <motion.div
        aria-hidden="true"
        style={{ y: orbOneY }}
        className="pointer-events-none absolute -top-24 -left-24 h-[520px] w-[520px] rounded-full bg-[#8A00C0]/28 blur-[130px]"
      />
      <motion.div
        aria-hidden="true"
        style={{ y: orbTwoY }}
        className="pointer-events-none absolute right-[-140px] bottom-[-60px] h-[540px] w-[540px] rounded-full bg-[#7F0075]/32 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[28%] right-[24%] h-[280px] w-[280px] rounded-full bg-[#42D687]/10 blur-[120px]"
      />

      {/* Bottom fade into marquee */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0E0B10] to-transparent"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Column */}
          <motion.div
            style={{ y: contentY, opacity: contentOpacity }}
            className="lg:col-span-7"
          >
            {/* Official Eyebrow Badge */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.05] px-4 py-2 backdrop-blur-md"
            >
              <span className="flex h-2 w-2 rounded-full bg-[#42D687] shadow-[0_0_12px_#42D687]" />
              <span className="text-[11px] font-semibold tracking-[0.16em] text-white/85 uppercase">
                {BRAND_LEGAL.marketingName} · {BRAND_LEGAL.legalName}
              </span>
            </motion.div>

            {/* Primary Display Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-4xl leading-[1.04] font-bold tracking-[-0.03em] text-white sm:text-6xl xl:text-[4.55rem]"
            >
              Your Digital
              <br />
              <span className="text-calipho-gradient">Partner.</span>
            </motion.h1>

            {/* Elevated Brand Copy */}
            <motion.p
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.78, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg"
            >
              Kerala&apos;s destination for brand-new sealed Apple products,
              multi-point certified pre-owned iPhones, seamless device upgrades,
              and curated accessories—crafted around trust since {BRAND_LEGAL.foundedYear}.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.78, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <a
                href="#services"
                className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#8A00C0] via-[#83009E] to-[#7F0075] px-7 py-4 text-sm font-semibold text-white shadow-[0_14px_40px_rgba(138,0,192,0.42)] transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_18px_48px_rgba(138,0,192,0.58)]"
              >
                Explore Services
                <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
              <a
                href="#locations"
                className="inline-flex items-center gap-2.5 rounded-full border border-white/16 bg-white/[0.05] px-7 py-4 text-sm font-semibold text-white/90 backdrop-blur-md transition-all duration-300 hover:border-[#42D687]/50 hover:bg-white/[0.09] hover:text-white"
              >
                <MapPin className="h-4 w-4 text-[#42D687]" />
                Find a Boutique
              </a>
            </motion.div>

            {/* Subtle Trust Bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.38 }}
              className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-white/10 pt-7"
            >
              <div>
                <p className="font-display text-xl font-bold text-white sm:text-2xl">170K+</p>
                <p className="mt-1 text-[11px] font-medium tracking-wide text-white/50 uppercase">
                  Community
                </p>
              </div>
              <div>
                <p className="font-display text-xl font-bold text-white sm:text-2xl">03</p>
                <p className="mt-1 text-[11px] font-medium tracking-wide text-white/50 uppercase">
                  Boutiques
                </p>
              </div>
              <div>
                <p className="font-display text-xl font-bold text-[#42D687] sm:text-2xl">2017</p>
                <p className="mt-1 text-[11px] font-medium tracking-wide text-white/50 uppercase">
                  Established
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Parallax Showcase Frame */}
          <motion.div
            style={{ y: visualY, scale: visualScale }}
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-5"
          >
            {/* Outer ambient gradient frame */}
            <div className="relative rounded-[2.2rem] bg-gradient-to-br from-[#8A00C0]/60 via-[#7F0075]/30 to-[#42D687]/40 p-[1px] shadow-[0_32px_90px_rgba(0,0,0,0.65)]">
              <div className="relative overflow-hidden rounded-[2.15rem] bg-[#16101B]">
                {/* Official Calipho Brand Motion Film */}
                <div className="relative aspect-[4/5] w-full overflow-hidden">
                  <video
                    src="/brand/calipho-animation-color.mp4"
                    poster="/brand/calipho-bag.jpg"
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="h-full w-full object-cover"
                  />
                  {/* Soft vignette for premium integration */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E0B10]/90 via-transparent to-[#0E0B10]/25"
                  />

                  {/* Top subtle corner brand mark */}
                  <div className="absolute top-5 right-5 left-5 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/55 px-3 py-1.5 text-[10px] font-semibold tracking-[0.14em] text-white/95 uppercase backdrop-blur-md">
                      <Sparkles className="h-3 w-3 text-[#42D687]" />
                      Apple Specialist
                    </span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/50 backdrop-blur-md">
                      <img
                        src="/brand/brand-mark-white.svg"
                        alt=""
                        aria-hidden="true"
                        className="h-5 w-5 opacity-95"
                      />
                    </span>
                  </div>

                  {/* Bottom glass card inside visual */}
                  <div className="absolute right-5 bottom-5 left-5 rounded-2xl border border-white/14 bg-[#140E18]/78 p-4 backdrop-blur-xl">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-[11px] font-semibold tracking-[0.12em] text-[#42D687] uppercase">
                          Flagship Experience
                        </p>
                        <p className="mt-1 font-display text-sm font-semibold text-white">
                          Calicut · Nadapuram · Perinthalmanna
                        </p>
                      </div>
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#8A00C0] to-[#7F0075] text-white">
                        <ShieldCheck className="h-4.5 w-4.5" />
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Subtle Floating Accent Bar (positioned cleanly below card with zero overlap) */}
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="mt-4 flex items-center justify-between gap-3 rounded-2xl border border-white/12 bg-[#191220]/90 px-4 py-3 shadow-[0_20px_50px_rgba(0,0,0,0.45)] backdrop-blur-xl"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#42D687]/15 text-[#42D687]">
                  <ShieldCheck className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-white">Certified Standard</p>
                  <p className="text-[11px] text-white/55">Sealed &amp; Pre-Owned Verified</p>
                </div>
              </div>
              <span className="hidden rounded-full border border-[#42D687]/30 bg-[#42D687]/10 px-2.5 py-1 text-[10px] font-bold tracking-wider text-[#42D687] uppercase sm:inline-block">
                DE CALIPHO LLP
              </span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
