import { Instagram, Globe, Phone, Building2, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { BRAND_LEGAL, STORE_LOCATIONS } from '../data/brand';
import type { LegalDocType } from './LegalModal';

interface FooterProps {
  onOpenLegal: (doc: LegalDocType) => void;
}

export function Footer({ onOpenLegal }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer
      id="legal"
      className="relative overflow-hidden border-t border-white/10 bg-[#0A080C] pt-20 pb-10 text-white"
    >
      {/* Subtle brand top glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-px w-3/4 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#8A00C0] to-transparent"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Official Legal & Meta Business Verification Card */}
        <div className="mb-16 rounded-[2rem] border border-white/12 bg-gradient-to-br from-[#191121] via-[#130D19] to-[#0F1814] p-7 sm:p-9">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#42D687]/30 bg-[#42D687]/10 px-3.5 py-1.5 text-[10px] font-bold tracking-[0.16em] text-[#42D687] uppercase">
                <ShieldCheck className="h-3.5 w-3.5" />
                Verified Business &amp; Meta Identity
              </span>
              <h3 className="mt-4 font-display text-2xl font-bold text-white sm:text-3xl">
                Official Entity Information
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/65">
                Public business details maintained for customer transparency,
                authorized store verification, and Meta Business / WhatsApp API verification.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:min-w-[440px]">
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                <div className="flex items-center gap-2 text-[10px] font-bold tracking-[0.16em] text-white/50 uppercase">
                  <Building2 className="h-3.5 w-3.5 text-[#E7B8FF]" />
                  Legal Entity Name
                </div>
                <p className="mt-2 font-display text-lg font-bold tracking-wide text-white">
                  {BRAND_LEGAL.legalName}
                </p>
                <p className="mt-1 text-[11px] text-white/50">{BRAND_LEGAL.entityType}</p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                <div className="flex items-center gap-2 text-[10px] font-bold tracking-[0.16em] text-white/50 uppercase">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#42D687]" />
                  Marketing / Meta Name
                </div>
                <p className="mt-2 font-display text-lg font-bold tracking-wide text-[#42D687]">
                  {BRAND_LEGAL.marketingName}
                </p>
                <p className="mt-1 text-[11px] text-white/50">
                  Brand Display: {BRAND_LEGAL.displayMark}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 pt-5 text-xs text-white/60">
            <span>
              <strong className="text-white/85">GSTIN:</strong>{' '}
              <span className="font-mono tracking-wide text-white/90">
                {BRAND_LEGAL.gstin}
              </span>
            </span>
            <span>
              <strong className="text-white/85">Registered Region:</strong>{' '}
              {BRAND_LEGAL.jurisdiction}
            </span>
            <span>
              <strong className="text-white/85">Website:</strong>{' '}
              <a
                href={BRAND_LEGAL.website}
                target="_blank"
                rel="noreferrer"
                className="text-[#E7B8FF] underline decoration-white/25 underline-offset-4 hover:text-white"
              >
                {BRAND_LEGAL.websiteDisplay}
              </a>
            </span>
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="text-[#42D687] underline decoration-[#42D687]/35 underline-offset-4 transition hover:text-white"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="text-[#42D687] underline decoration-[#42D687]/35 underline-offset-4 transition hover:text-white"
            >
              Terms of Service
            </button>
          </div>
        </div>

        {/* Main Footer Grid */}
        <div className="grid gap-10 pb-14 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <img
              src="/brand/logo-primary-white.svg"
              alt="Calipho"
              className="h-9 w-auto"
            />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">
              {BRAND_LEGAL.tagline} Brand-new sealed Apple devices, certified
              pre-owned iPhones, seamless upgrades, and curated accessories across Kerala.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              {BRAND_LEGAL.instagramAccounts.map((account) => (
                <a
                  key={account.handle}
                  href={account.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Calipho ${account.label} Instagram (${account.handle})`}
                  className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-white/80 transition hover:border-[#8A00C0] hover:bg-[#8A00C0]/20 hover:text-white"
                >
                  <Instagram className="h-3.5 w-3.5 shrink-0" />
                  {account.handle}
                </a>
              ))}
              <a
                href={BRAND_LEGAL.website}
                target="_blank"
                rel="noreferrer"
                aria-label="Calipho Website"
                className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-white/80 transition hover:border-[#42D687] hover:bg-[#42D687]/15 hover:text-white"
              >
                <Globe className="h-3.5 w-3.5 shrink-0" />
                {BRAND_LEGAL.websiteDisplay}
              </a>
            </div>
          </div>

          {/* Branch Directory */}
          <div className="grid gap-8 sm:grid-cols-3 lg:col-span-8">
            {STORE_LOCATIONS.map((store) => (
              <div key={store.id}>
                <p className="font-display text-sm font-bold text-white">
                  {store.city}
                  {store.isFlagship ? (
                    <span className="ml-2 rounded-full bg-[#8A00C0]/25 px-2 py-0.5 text-[9px] font-bold tracking-wider text-[#E7B8FF] uppercase">
                      Flagship
                    </span>
                  ) : null}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-white/60">
                  {store.addressLine1}
                  <br />
                  {store.addressLine2}
                  {store.pin ? (
                    <>
                      {' '}
                      <span className="whitespace-nowrap">- {store.pin}</span>
                    </>
                  ) : null}
                </p>
                <a
                  href={store.phoneHref}
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#42D687] hover:text-white"
                >
                  <Phone className="h-3 w-3" />
                  {store.phoneDisplay}
                </a>
                <br />
                <div className="mt-2 flex flex-col items-start gap-1.5">
                  <a
                    href={store.mapsHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-medium text-white/50 transition hover:text-white"
                  >
                    Google Maps
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                  <a
                    href={store.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${store.city} Instagram (${store.instagramHandle})`}
                    className="inline-flex items-center gap-1.5 text-[11px] font-medium text-white/50 transition hover:text-[#E7B8FF]"
                  >
                    <Instagram className="h-3 w-3 shrink-0" />
                    {store.instagramHandle}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Copyright Line */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/45 sm:flex-row">
          <p>
            © {year} <span className="text-white/75">{BRAND_LEGAL.legalName}</span> (
            {BRAND_LEGAL.marketingName}). All rights reserved.
          </p>
          <p className="text-center text-[11px] text-white/40 sm:text-right">
            Apple, iPhone, iPad, AirPods, Mac, and MagSafe are trademarks of Apple Inc.
          </p>
        </div>
      </div>
    </footer>
  );
}
