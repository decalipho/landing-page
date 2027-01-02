import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin,
  Phone,
  Clock,
  Navigation,
  MessageCircle,
  Instagram,
  Sparkles,
} from 'lucide-react';
import { STORE_LOCATIONS, type StoreLocation } from '../data/brand';

type FilterId = 'all' | StoreLocation['id'];

const FILTERS: { id: FilterId; label: string }[] = [
  { id: 'all', label: 'All Stores (3)' },
  { id: 'calicut', label: 'Calicut' },
  { id: 'nadapuram', label: 'Nadapuram' },
  { id: 'perinthalmanna', label: 'Perinthalmanna' },
];

export function LocationsSection() {
  const [active, setActive] = useState<FilterId>('all');

  const visibleStores =
    active === 'all'
      ? STORE_LOCATIONS
      : STORE_LOCATIONS.filter((store) => store.id === active);

  return (
    <section
      id="locations"
      className="relative overflow-x-clip bg-[#EDEDED] py-24 text-[#231F20] sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header + Filter Bar */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-xs font-bold tracking-[0.2em] text-[#8A00C0] uppercase"
            >
              Visit Our Stores
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: 0.05 }}
              className="mt-3 font-display text-3xl leading-[1.1] font-bold tracking-[-0.03em] text-[#231F20] sm:text-5xl"
            >
              Three Destinations.
              <br />
              <span className="text-calipho-violet-gradient">Across Malabar.</span>
            </motion.h2>
            <p className="mt-4 text-sm leading-relaxed text-[#231F20]/70 sm:text-base">
              Experience devices firsthand, explore accessories, or get an instant
              upgrade valuation at any official Calipho store.
            </p>
          </div>

          {/* Interactive Branch Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter store locations"
            className="flex flex-wrap gap-2"
          >
            {FILTERS.map((filter) => {
              const selected = active === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActive(filter.id)}
                  className={`relative rounded-full px-4 py-2 text-xs font-semibold transition-all duration-300 ${selected
                    ? 'bg-[#231F20] text-white shadow-[0_8px_24px_rgba(35,31,32,0.2)]'
                    : 'border border-[#231F20]/15 bg-white text-[#231F20]/75 hover:border-[#8A00C0]/45 hover:text-[#8A00C0]'
                    }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Store Cards */}
        <motion.div
          layout
          className={`mt-12 grid gap-6 ${visibleStores.length === 1
            ? 'max-w-2xl grid-cols-1'
            : 'md:grid-cols-2 lg:grid-cols-3'
            }`}
        >
          <AnimatePresence mode="popLayout">
            {visibleStores.map((store, idx) => (
              <motion.article
                key={store.id}
                layout
                initial={{ opacity: 0, y: 24, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-[2rem] p-7 transition-all duration-300 sm:p-8 ${store.isFlagship
                  ? 'border border-[#8A00C0]/30 bg-gradient-to-br from-[#231F20] via-[#1C1222] to-[#341142] text-white shadow-[0_24px_65px_rgba(138,0,192,0.2)]'
                  : 'border border-[#231F20]/10 bg-white text-[#231F20] shadow-[0_12px_40px_rgba(35,31,32,0.06)] hover:border-[#8A00C0]/40 hover:shadow-[0_20px_50px_rgba(138,0,192,0.12)]'
                  }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-bold tracking-[0.14em] uppercase ${store.isFlagship
                          ? 'bg-[#42D687]/18 text-[#42D687]'
                          : 'bg-[#8A00C0]/10 text-[#8A00C0]'
                          }`}
                      >
                        {store.isFlagship ? (
                          <>
                            <Sparkles className="h-3 w-3" />
                            Flagship Store
                          </>
                        ) : (
                          'Official Store'
                        )}
                      </span>
                      <h3 className="mt-4 font-display text-2xl font-bold tracking-[-0.02em]">
                        {store.city}
                      </h3>
                      <p
                        className={`mt-1 text-xs font-medium ${store.isFlagship ? 'text-white/60' : 'text-[#231F20]/55'
                          }`}
                      >
                        {store.label}
                      </p>
                    </div>
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${store.isFlagship
                        ? 'bg-white/10 text-[#42D687]'
                        : 'bg-[#8A00C0]/10 text-[#8A00C0]'
                        }`}
                    >
                      <MapPin className="h-5 w-5" />
                    </span>
                  </div>

                  {/* Address */}
                  <div
                    className={`mt-6 space-y-1 text-sm leading-relaxed ${store.isFlagship ? 'text-white/85' : 'text-[#231F20]/80'
                      }`}
                  >
                    <p className="font-medium">{store.addressLine1}</p>
                    <p>
                      {store.addressLine2}
                      {store.pin ? (
                        <>
                          {' '}
                          <span className="whitespace-nowrap">- {store.pin}</span>
                        </>
                      ) : null}
                    </p>
                  </div>

                  {/* Phone & Hours */}
                  <div className="mt-5 space-y-2.5 text-sm">
                    <a
                      href={store.phoneHref}
                      className={`flex items-center gap-2.5 font-semibold transition-colors ${store.isFlagship
                        ? 'text-[#42D687] hover:text-white'
                        : 'text-[#8A00C0] hover:text-[#7F0075]'
                        }`}
                    >
                      <Phone className="h-4 w-4 shrink-0" />
                      {store.phoneDisplay}
                    </a>
                    <div
                      className={`flex items-center gap-2.5 text-xs ${store.isFlagship ? 'text-white/60' : 'text-[#231F20]/60'
                        }`}
                    >
                      <Clock className="h-3.5 w-3.5 shrink-0" />
                      {store.hours}
                    </div>
                    <a
                      href={store.instagramUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Calipho ${store.city} Instagram (${store.instagramHandle})`}
                      className={`inline-flex items-center gap-2 text-xs font-medium transition-colors ${store.isFlagship
                        ? 'text-white/75 hover:text-[#E7B8FF]'
                        : 'text-[#231F20]/70 hover:text-[#8A00C0]'
                        }`}
                    >
                      <Instagram className="h-3.5 w-3.5 shrink-0" />
                      {store.instagramHandle}
                    </a>
                  </div>

                  {/* Highlight Tags */}
                  <div className="mt-6 flex flex-wrap gap-2">
                    {store.highlights.map((tag) => (
                      <span
                        key={tag}
                        className={`rounded-full px-3 py-1 text-[11px] font-medium ${store.isFlagship
                          ? 'bg-white/10 text-white/80'
                          : 'bg-[#EDEDED] text-[#231F20]/75'
                          }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div
                  className={`mt-8 grid grid-cols-2 gap-3 border-t pt-6 ${store.isFlagship ? 'border-white/12' : 'border-[#231F20]/10'
                    }`}
                >
                  <a
                    href={store.mapsHref}
                    target="_blank"
                    rel="noreferrer"
                    className={`inline-flex items-center justify-center gap-2 rounded-full px-4 py-3 text-xs font-semibold transition-all ${store.isFlagship
                      ? 'bg-white text-[#231F20] hover:bg-[#EDEDED]'
                      : 'bg-[#231F20] text-white hover:bg-[#8A00C0]'
                      }`}
                  >
                    <Navigation className="h-3.5 w-3.5" />
                    Directions
                  </a>
                  <a
                    href={store.whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className={`inline-flex items-center justify-center gap-2 rounded-full px-4 py-3 text-xs font-semibold transition-all ${store.isFlagship
                      ? 'bg-[#42D687] text-[#0E1A14] hover:bg-[#5BE39A]'
                      : 'bg-[#42D687]/18 text-[#0E6D3B] hover:bg-[#42D687] hover:text-[#0E1A14]'
                      }`}
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    WhatsApp
                  </a>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
