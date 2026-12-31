import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  Smartphone,
  ShieldCheck,
  RefreshCw,
  Headphones,
  Wallet,
  Sparkles,
  Check,
  ArrowUpRight,
} from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/brand';

const ICON_MAP = {
  smartphone: Smartphone,
  shield: ShieldCheck,
  refresh: RefreshCw,
  headphones: Headphones,
  wallet: Wallet,
  sparkles: Sparkles,
};

function ServiceCard({ service, index }: { service: ServiceItem; index: number }) {
  const Icon = ICON_MAP[service.icon];

  const accentStyles = {
    violet: {
      iconBg: 'bg-[#8A00C0]/12 text-[#8A00C0]',
      pill: 'bg-[#8A00C0]/10 text-[#7F0075]',
      check: 'text-[#8A00C0]',
      borderHover: 'hover:border-[#8A00C0]/45',
    },
    plum: {
      iconBg: 'bg-[#7F0075]/12 text-[#7F0075]',
      pill: 'bg-[#7F0075]/10 text-[#7F0075]',
      check: 'text-[#7F0075]',
      borderHover: 'hover:border-[#7F0075]/45',
    },
    mint: {
      iconBg: 'bg-[#42D687]/18 text-[#108A4B]',
      pill: 'bg-[#42D687]/18 text-[#0E6D3B]',
      check: 'text-[#129954]',
      borderHover: 'hover:border-[#42D687]/65',
    },
  }[service.accent];

  return (
    <motion.article
      initial={{ opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.65,
        delay: (index % 3) * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -6 }}
      className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-[1.8rem] border border-[#231F20]/10 bg-white p-7 shadow-[0_10px_40px_rgba(35,31,32,0.06)] transition-all duration-300 sm:p-8 ${accentStyles.borderHover} hover:shadow-[0_22px_55px_rgba(138,0,192,0.12)]`}
    >
      {/* Subtle corner radial glow on hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-20 h-44 w-44 rounded-full bg-gradient-to-br from-[#8A00C0]/10 via-[#7F0075]/8 to-[#42D687]/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
      />

      <div className="relative z-10">
        <div className="flex items-start justify-between gap-4">
          <div
            className={`flex h-13 w-13 items-center justify-center rounded-2xl ${accentStyles.iconBg} transition-transform duration-300 group-hover:scale-105`}
          >
            <Icon className="h-6 w-6" />
          </div>
          <span
            className={`rounded-full px-3 py-1 text-[10px] font-bold tracking-[0.14em] uppercase ${accentStyles.pill}`}
          >
            {service.eyebrow}
          </span>
        </div>

        <h3 className="mt-6 font-display text-xl font-bold tracking-[-0.02em] text-[#231F20] sm:text-2xl">
          {service.title}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-[#231F20]/70 sm:text-[15px]">
          {service.description}
        </p>
      </div>

      <div className="relative z-10 mt-7 border-t border-[#231F20]/8 pt-5">
        <ul className="space-y-2.5">
          {service.features.map((feature) => (
            <li
              key={feature}
              className="flex items-start gap-2.5 text-xs font-medium text-[#231F20]/80 sm:text-sm"
            >
              <Check className={`mt-0.5 h-4 w-4 shrink-0 ${accentStyles.check}`} />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        <a
          href="#inquiry"
          className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#8A00C0] uppercase transition-colors hover:text-[#7F0075]"
        >
          Inquire Now
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </div>
    </motion.article>
  );
}

export function ServicesSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const markY = useTransform(scrollYProgress, [0, 1], [-80, 120]);
  const markRotate = useTransform(scrollYProgress, [0, 1], [-8, 10]);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative overflow-x-clip bg-[#EDEDED] py-24 text-[#231F20] sm:py-32"
    >
      {/* Parallax Official Brand Mark Watermark */}
      <motion.img
        src="/brand/brand-mark-violet.svg"
        alt=""
        aria-hidden="true"
        style={{ y: markY, rotate: markRotate }}
        className="pointer-events-none absolute -top-10 -right-24 h-[380px] w-[380px] opacity-[0.045] sm:h-[520px] sm:w-[520px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="text-xs font-bold tracking-[0.2em] text-[#8A00C0] uppercase"
          >
            Curated Offerings
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.06 }}
            className="mt-3 font-display text-3xl leading-[1.1] font-bold tracking-[-0.03em] text-[#231F20] sm:text-5xl"
          >
            Everything Apple.
            <br />
            <span className="text-calipho-violet-gradient">Elevated to a Standard.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.12 }}
            className="mt-5 text-base leading-relaxed text-[#231F20]/70 sm:text-lg"
          >
            Whether unboxing the latest factory-sealed flagship or choosing a
            certified pre-owned iPhone with complete confidence, every Calipho
            experience is built on transparency and craftsmanship.
          </motion.p>
        </div>

        {/* Editorial Grid: 2 Flagship Featured + 4 Core Services */}
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {SERVICES.slice(0, 2).map((service, idx) => (
            <ServiceCard key={service.id} service={service} index={idx} />
          ))}
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {SERVICES.slice(2).map((service, idx) => (
            <ServiceCard key={service.id} service={{ ...service, featured: false }} index={idx + 2} />
          ))}
        </div>
      </div>
    </section>
  );
}
