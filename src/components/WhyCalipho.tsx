import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { BadgeCheck, Sparkles, Repeat2, ArrowRight } from 'lucide-react';

const COLLECTIONS = [
  {
    badge: 'Flagship Sealed',
    title: 'Brand-New Sealed',
    subtitle: 'Latest Generation Apple Lineup',
    description:
      'Factory-sealed iPhones, AirPods, Watch, and iPad models with manufacturer warranty and personal white-glove setup.',
    highlights: [
      'Unopened official retail boxes',
      'Direct serial & warranty verification',
      'Complimentary data transfer guidance',
    ],
    icon: Sparkles,
    gradient: 'from-[#8A00C0] via-[#7F0075] to-[#4A0B64]',
  },
  {
    badge: 'Signature Grade',
    title: 'Certified Pre-Owned',
    subtitle: 'Inspected. Verified. Pristine.',
    description:
      'Flagship Apple craftsmanship made effortlessly accessible through multi-point diagnostics and honest condition grading.',
    highlights: [
      'Verified hardware & display originality',
      'Transparent battery health reporting',
      'Dedicated Calipho after-sales support',
    ],
    icon: BadgeCheck,
    gradient: 'from-[#18382B] via-[#122620] to-[#0F1B18]',
    accentMint: true,
  },
  {
    badge: 'Effortless Evolution',
    title: 'Seamless Exchange',
    subtitle: 'Upgrade Without Friction',
    description:
      'Trade in your current smartphone for a competitive instant valuation and transition directly into your next device.',
    highlights: [
      'Fair, transparent appraisal process',
      'Instant deduction on new or certified units',
      'Guided secure reset & backup assistance',
    ],
    icon: Repeat2,
    gradient: 'from-[#3D124F] via-[#2A0E38] to-[#1A0D22]',
  },
];

export function WhyCalipho() {
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const leftCardY = useTransform(scrollYProgress, [0, 1], [44, -24]);
  const centerCardY = useTransform(scrollYProgress, [0, 1], [18, -42]);
  const rightCardY = useTransform(scrollYProgress, [0, 1], [54, -18]);
  const cardOffsets = [leftCardY, centerCardY, rightCardY];

  return (
    <section
      id="standards"
      ref={ref}
      className="relative overflow-x-clip bg-gradient-to-b from-[#0E0B10] via-[#180E20] to-[#0E0B10] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-xs font-bold tracking-[0.2em] text-[#42D687] uppercase"
            >
              Three Ways to Own
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: 0.06 }}
              className="mt-3 font-display text-3xl leading-[1.1] font-bold tracking-[-0.03em] text-white sm:text-5xl"
            >
              Precision-Curated Tiers.
              <br />
              <span className="text-calipho-gradient">One Trusted Name.</span>
            </motion.h2>
          </div>

          <a
            href="#inquiry"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-white/80 transition-colors hover:text-[#42D687]"
          >
            Request availability &amp; pricing
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>

        {/* Parallax Staggered Trio */}
        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {COLLECTIONS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                style={{ y: cardOffsets[idx] }}
                className={`relative flex flex-col justify-between overflow-hidden rounded-[2rem] border p-8 shadow-[0_24px_70px_rgba(0,0,0,0.5)] will-change-transform bg-gradient-to-br ${item.gradient} ${
                  item.accentMint ? 'border-[#42D687]/35' : 'border-white/14'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${
                        item.accentMint
                          ? 'bg-[#42D687]/18 text-[#42D687]'
                          : 'bg-white/12 text-white'
                      }`}
                    >
                      <Icon className="h-6 w-6" />
                    </span>
                    <span
                      className={`rounded-full px-3 py-1 text-[10px] font-bold tracking-[0.14em] uppercase ${
                        item.accentMint
                          ? 'bg-[#42D687]/18 text-[#42D687]'
                          : 'bg-white/12 text-white/90'
                      }`}
                    >
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="mt-8 font-display text-2xl font-bold tracking-[-0.02em] text-white sm:text-[1.75rem]">
                    {item.title}
                  </h3>
                  <p
                    className={`mt-1 text-xs font-semibold tracking-wider uppercase ${
                      item.accentMint ? 'text-[#42D687]' : 'text-[#E7B8FF]'
                    }`}
                  >
                    {item.subtitle}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-white/75">
                    {item.description}
                  </p>
                </div>

                <ul className="mt-8 space-y-2.5 border-t border-white/14 pt-6">
                  {item.highlights.map((line) => (
                    <li
                      key={line}
                      className="flex items-center gap-2.5 text-xs font-medium text-white/88 sm:text-sm"
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          item.accentMint ? 'bg-[#42D687]' : 'bg-[#E7B8FF]'
                        }`}
                      />
                      {line}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
