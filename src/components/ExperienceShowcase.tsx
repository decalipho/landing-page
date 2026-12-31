import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { BRAND_LEGAL, EXPERIENCE_PILLARS, TRUST_METRICS } from '../data/brand';
import { BrandPattern } from './BrandPattern';

export function ExperienceShowcase() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Rich depth parallax for brand bag photography
  const imgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.14, 1.04, 1.0]);
  const imgY = useTransform(scrollYProgress, [0, 1], [-36, 44]);
  const badgeY = useTransform(scrollYProgress, [0, 1], [18, -12]);
  const patternY = useTransform(scrollYProgress, [0, 1], [-40, 60]);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative overflow-x-clip bg-[#0E0B10] py-24 sm:py-32"
    >
      {/* Subtle Parallax Background Pattern */}
      <motion.div
        style={{ y: patternY }}
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <BrandPattern color="#7F0075" accentColor="#8A00C0" opacity={0.07} size={120} />
      </motion.div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -left-32 h-[420px] w-[420px] rounded-full bg-[#8A00C0]/20 blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Parallax Brand Photography */}
          <div className="lg:sticky lg:top-32 lg:col-span-5">
            <div className="relative">
              <div className="overflow-hidden rounded-[2rem] border border-white/12 bg-[#16101B] shadow-[0_32px_80px_rgba(0,0,0,0.65)]">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <motion.img
                    src="/brand/calipho-bag.jpg"
                    alt="Calipho signature luxury retail bag featuring Calipho wordmark and geometric identity"
                    style={{ scale: imgScale, y: imgY }}
                    className="h-full w-full object-cover will-change-transform"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E0B10]/85 via-transparent to-[#0E0B10]/20"
                  />
                  <div className="absolute right-6 bottom-6 left-6">
                    <img
                      src="/brand/logo-primary-white.svg"
                      alt="Calipho"
                      className="h-7 w-auto opacity-95"
                    />
                    <p className="mt-2 max-w-xs text-xs font-medium leading-relaxed tracking-wide text-white/80">
                      Crafted retail experience across Calicut, Nadapuram &amp; Perinthalmanna
                    </p>
                  </div>
                </div>
              </div>

              {/* Parallax Legacy Card (positioned cleanly below image with zero overlap) */}
              <motion.div
                style={{ y: badgeY }}
                className="mt-5 flex items-center justify-between gap-4 rounded-2xl border border-white/12 bg-[#1B1323]/92 px-5 py-4 shadow-[0_20px_50px_rgba(0,0,0,0.45)] backdrop-blur-xl"
              >
                <div>
                  <p className="text-[10px] font-bold tracking-[0.18em] text-[#42D687] uppercase">
                    Brand Legacy
                  </p>
                  <p className="mt-1 font-display text-xl font-bold text-white sm:text-2xl">
                    {BRAND_LEGAL.foundedYear} → {BRAND_LEGAL.reintroducedYear}
                  </p>
                </div>
                <p className="max-w-[140px] text-right text-[11px] leading-snug text-white/60">
                  Evolved into {BRAND_LEGAL.marketingName} · {BRAND_LEGAL.legalName}
                </p>
              </motion.div>
            </div>
          </div>

          {/* Right Narrative & Pillars */}
          <div className="lg:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-xs font-bold tracking-[0.2em] text-[#42D687] uppercase"
            >
              Our Story &amp; Philosophy
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: 0.06 }}
              className="mt-3 font-display text-3xl leading-[1.1] font-bold tracking-[-0.03em] text-white sm:text-5xl"
            >
              Built on Trust.
              <br />
              <span className="text-calipho-gradient">Reimagined for Tomorrow.</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: 0.12 }}
              className="mt-6 text-base leading-relaxed text-white/70 sm:text-lg"
            >
              What began in {BRAND_LEGAL.foundedYear} as a customer-first mobile venture
              was strategically reborn in {BRAND_LEGAL.reintroducedYear} as{' '}
              <strong className="font-semibold text-white">{BRAND_LEGAL.marketingName}</strong>{' '}
              (operated by{' '}
              <strong className="font-semibold text-white">{BRAND_LEGAL.legalName}</strong>)
              —combining luxury boutique aesthetics, solar-powered flagship design,
              and a seamless upgrade ecosystem trusted by over 170,000 community members.
            </motion.p>

            {/* 4 Pillars Timeline */}
            <div className="mt-12 space-y-5">
              {EXPERIENCE_PILLARS.map((pillar, idx) => (
                <motion.div
                  key={pillar.step}
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: 0.6,
                    delay: idx * 0.07,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group glass-panel flex gap-5 rounded-2xl p-6 transition-all duration-300 hover:border-[#8A00C0]/45 hover:bg-white/[0.06]"
                >
                  <span className="font-display text-sm font-bold tracking-wider text-[#42D687]">
                    {pillar.step}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-white transition-colors group-hover:text-[#E7B8FF]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-white/65">
                      {pillar.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Trust Metrics Strip */}
            <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {TRUST_METRICS.map((metric, idx) => (
                <motion.div
                  key={metric.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.55, delay: idx * 0.06 }}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"
                >
                  <p className="font-display text-2xl font-bold text-white sm:text-3xl">
                    {metric.value}
                  </p>
                  <p className="mt-1 text-xs font-semibold text-[#42D687]">
                    {metric.label}
                  </p>
                  <p className="mt-1 text-[11px] leading-snug text-white/50">
                    {metric.detail}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
