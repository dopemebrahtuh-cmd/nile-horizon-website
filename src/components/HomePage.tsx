import { ArrowUpRight, Award, Check, Phone, ShieldCheck } from 'lucide-react';
import {
  CAPABILITIES_CONTENT,
  COMPANY_INFO,
  SITE_ASSETS,
} from '../data/nileHorizonData';
import { ExpertiseSlider } from './ExpertiseSlider';
import { SafetyProgramShowcase } from './SafetyProgramShowcase';
import { ClientReviewsSection } from './ClientReviewsSection';
import { FaqSection } from './FaqSection';
import { ResilientImage } from './ResilientImage';
import type { PageId } from './Header';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onOpenSafetyChart: () => void;
  onRequestProposal: () => void;
}

export function HomePage({
  onNavigate,
  onOpenSafetyChart,
  onRequestProposal,
}: HomePageProps) {
  return (
    <div id="top" className="bg-asher-navy text-white">
      {/* 1. EXACT ASHER POWER ABOVE-THE-FOLD HERO: Bright steel-blue sky gradient, glowing substation lights, 3-line headline & compact CTA stack */}
      <section className="relative min-h-[82svh] lg:min-h-[680px] flex items-center overflow-hidden pt-28 pb-14 lg:pt-32 lg:pb-20">
        <div className="absolute inset-0">
          <ResilientImage
            src={SITE_ASSETS.heroBackdrop}
            alt="High-voltage electrical substation infrastructure illuminated at dusk"
            fallbackLabel="Nile Horizon Power & Infrastructure"
            priority
            className="h-full w-full object-cover object-right sm:object-center brightness-110 contrast-105"
          />
          {/* Crisp Asher Power cerulean sky-blue top/left wash leaving warm golden lights visible */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#0e5a8d]/90 via-[#1f6da3]/58 to-[#12263c]/52"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0e4e7c]/82 via-[#155b8d]/42 to-transparent"
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1220px] px-6 sm:px-8">
          <div className="max-w-[700px]">
            {/* Stacked headline with consistent Title Case capitalization */}
            <h1 className="font-display font-extrabold tracking-tight leading-[1.06] drop-shadow-[0_2px_10px_rgba(6,24,44,0.28)]">
              <span className="block text-asher-gold text-[clamp(2.25rem,4.8vw,3.85rem)]">
                Your Vision,
              </span>{' '}
              <span className="block text-white text-[clamp(2.6rem,5.6vw,4.5rem)] leading-[1.03] mt-0.5">
                Our Horizon
              </span>
            </h1>

            {/* Core positioning sub-headline */}
            <p className="mt-4 font-display text-sm sm:text-base font-semibold tracking-wide text-asher-gold/95 uppercase drop-shadow-[0_1px_4px_rgba(6,24,44,0.45)]">
              Engineering, Construction &amp; Electromechanical Contracting.
            </p>

            {/* Crisp subtitle */}
            <p className="mt-3 text-[1rem] sm:text-lg text-white/92 leading-[1.52] max-w-[44ch] font-light drop-shadow-[0_1px_6px_rgba(6,24,44,0.35)]">
              Building durable structures and reliable electromechanical systems—delivered safely and on schedule.
            </p>

            {/* Clear CTA hierarchy: prominent Request a Tender / Proposal + compact Email/Call row */}
            <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3 max-w-[290px] sm:max-w-none">
              <button
                type="button"
                onClick={onRequestProposal}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-[14.5px] font-bold text-asher-navy-deep bg-asher-gold hover:bg-asher-gold-light rounded-md transition-colors cursor-pointer shadow-[0_10px_24px_rgba(3,12,24,0.35)] whitespace-nowrap"
              >
                <span>Request a Tender / Proposal</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden="true" />
              </button>

              <div className="flex items-center gap-2.5 w-full sm:w-auto">
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="flex-1 sm:flex-none h-[48px] inline-flex items-center justify-center px-6 text-[14.5px] font-medium text-white border border-white/45 bg-asher-navy/30 hover:border-asher-gold hover:text-asher-gold rounded-md transition-colors backdrop-blur-[2px]"
                >
                  Email Us
                </a>
                <a
                  href="tel:+251913421883"
                  aria-label="Call Nile Horizon Procurement Desk"
                  className="h-[48px] w-[48px] shrink-0 rounded-md border border-white/45 bg-asher-navy/30 hover:border-asher-gold hover:text-asher-gold text-asher-gold inline-flex items-center justify-center transition-colors backdrop-blur-[2px]"
                >
                  <Phone className="h-4.5 w-4.5" strokeWidth={2.2} aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Subtle, non-clickable trust indicators */}
            <div
              aria-label="Company credentials"
              className="mt-7 pt-4 border-t border-white/18 inline-flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-mono uppercase tracking-[0.12em] text-white/85 select-none"
            >
              <span className="inline-flex items-center gap-2">
                <Award className="h-3.5 w-3.5 text-asher-gold shrink-0" strokeWidth={2.2} aria-hidden="true" />
                <span>GRADE 5 · EPC</span>
              </span>
              <span aria-hidden="true" className="h-3 w-px bg-white/30" />
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="h-3.5 w-3.5 text-asher-gold shrink-0" strokeWidth={2.2} aria-hidden="true" />
                <span>Safety First</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. GOLD-FRAMED CAPABILITY & TRACK-RECORD CARDS */}
      <section className="asher-blueprint-bg pt-10 pb-10 lg:py-16">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 items-stretch">
            {/* Card 1: Construction Works */}
            <article className="asher-gold-frame rounded-xl p-4 flex flex-col justify-between">
              <div className="flex flex-col flex-1">
                <h2 className="font-display text-center text-[15px] sm:text-base font-extrabold tracking-wide text-asher-navy uppercase leading-snug">
                  CONSTRUCTION WORKS
                </h2>
                <div className="my-2.5 h-px bg-asher-gold-rule/60" aria-hidden="true" />
                <ul className="flex-1 bg-asher-card rounded-lg p-4 sm:p-5 space-y-2.5 text-[13.5px] sm:text-sm font-semibold text-white">
                  {[
                    'Building & Commercial Construction',
                    'Road & Highway Construction',
                    'Bridge & Culvert Structures',
                    'Structural Steelwork & Industrial',
                    'Water, Drainage & Civil Works',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check
                        className="h-4 w-4 text-asher-gold mt-0.5 shrink-0"
                        strokeWidth={2.8}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-3 flex justify-end">
                <button
                  type="button"
                  onClick={() => onNavigate('projects')}
                  className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs sm:text-[13px] font-bold text-asher-gold bg-asher-card hover:bg-asher-navy-deep rounded-md transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>View Civil Capabilities</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </article>

            {/* Card 2: Electromechanical Works */}
            <article className="asher-gold-frame rounded-xl p-4 flex flex-col justify-between">
              <div className="flex flex-col flex-1">
                <h2 className="font-display text-center text-[15px] sm:text-base font-extrabold tracking-wide text-asher-navy uppercase leading-snug">
                  ELECTROMECHANICAL WORKS
                </h2>
                <div className="my-2.5 h-px bg-asher-gold-rule/60" aria-hidden="true" />
                <ul className="flex-1 bg-asher-card rounded-lg p-4 sm:p-5 space-y-2.5 text-[13.5px] sm:text-sm font-semibold text-white">
                  {[
                    'High-Voltage Transmission',
                    'Substations & Power Systems',
                    'Renewable Energy & Grid Tie',
                    'Automation & SCADA Controls',
                    'EV Charging & HVAC Plant',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check
                        className="h-4 w-4 text-asher-gold mt-0.5 shrink-0"
                        strokeWidth={2.8}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-3 flex justify-end">
                <button
                  type="button"
                  onClick={() => onNavigate('capabilities')}
                  className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs sm:text-[13px] font-bold text-asher-gold bg-asher-card hover:bg-asher-navy-deep rounded-md transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>View Power Capabilities</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </article>

            {/* Card 3: Flagship Projects */}
            <article className="asher-gold-frame rounded-xl p-4 flex flex-col justify-between">
              <div className="flex flex-col flex-1">
                <h2 className="font-display text-center text-[15px] sm:text-base font-extrabold tracking-wide text-asher-navy uppercase leading-snug">
                  FLAGSHIP PROJECTS
                </h2>
                <div className="my-2.5 h-px bg-asher-gold-rule/60" aria-hidden="true" />
                <ul className="flex-1 bg-asher-card rounded-lg p-4 sm:p-5 space-y-2.5 text-[13.5px] sm:text-sm font-semibold text-white">
                  {[
                    'Sebeta 2 Substation Subcontracting',
                    'HV Corridor Support (up to 400kV)',
                    'Multi-Storey RC & Steel Frames',
                    'Urban Asphalt Roads & Culverts',
                    'Lattice Telecom Towers & Masts',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check
                        className="h-4 w-4 text-asher-gold mt-0.5 shrink-0"
                        strokeWidth={2.8}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-3 flex justify-end">
                <button
                  type="button"
                  onClick={() => onNavigate('projects')}
                  className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs sm:text-[13px] font-bold text-asher-gold bg-asher-card hover:bg-asher-navy-deep rounded-md transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>View Project Portfolio</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </article>

            {/* Card 4: Safety & Quality */}
            <article className="asher-gold-frame rounded-xl p-4 flex flex-col justify-between">
              <div className="flex flex-col flex-1">
                <h2 className="font-display text-center text-[15px] sm:text-base font-extrabold tracking-wide text-asher-navy uppercase leading-snug">
                  SAFETY &amp; QUALITY
                </h2>
                <div className="my-2.5 h-px bg-asher-gold-rule/60" aria-hidden="true" />
                <ul className="flex-1 bg-asher-card rounded-lg p-4 sm:p-5 space-y-2.5 text-[13.5px] sm:text-sm font-semibold text-white">
                  {[
                    'ISO 9001 & 45001 Aligned',
                    '52% Lower Incident Rate',
                    'Zero Lost-Time Injury Target',
                    'Daily Pre-Task Hazard Analysis',
                    'Accredited QA/QC Supervision',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check
                        className="h-4 w-4 text-asher-gold mt-0.5 shrink-0"
                        strokeWidth={2.8}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-3 flex justify-end">
                <button
                  type="button"
                  onClick={() => onNavigate('safety')}
                  className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs sm:text-[13px] font-bold text-asher-gold bg-asher-card hover:bg-asher-navy-deep rounded-md transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>View HSE Standards</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </article>
          </div>

          {/* Sectors Served Strip (NDA-safe enterprise sector alignment) */}
          <div className="mt-10 rounded-xl bg-asher-card/80 border border-asher-gold/25 px-5 py-4 sm:px-7 sm:py-5">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3.5">
              <span className="font-mono text-[11px] font-bold tracking-[0.16em] text-asher-gold uppercase shrink-0">
                SECTORS SERVED
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-wrap lg:items-center gap-x-6 gap-y-2 text-xs sm:text-[13px] font-semibold text-slate-200">
                {[
                  'Telecommunications Infrastructure',
                  'National Power Utilities',
                  'Fuel & Energy Depots',
                  'Commercial & Civil Real Estate',
                ].map((sector) => (
                  <span key={sector} className="inline-flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-asher-gold shrink-0" aria-hidden="true" />
                    <span>{sector}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Centered Gold Executive Quote */}
          <figure className="mt-10 sm:mt-12 lg:mt-14 max-w-2xl lg:max-w-3xl mx-auto text-center px-1">
            <blockquote className="font-display text-[1.28rem] sm:text-2xl lg:text-[1.95rem] font-extrabold text-asher-gold text-balance leading-[1.3] tracking-tight">
              “{CAPABILITIES_CONTENT.quote}”
            </blockquote>
            <figcaption className="mt-4 flex flex-col items-center gap-1">
              <span className="font-display text-sm font-bold tracking-wide text-white">
                — {CAPABILITIES_CONTENT.quoteAuthor}
              </span>
              <span className="font-mono text-[10.5px] sm:text-[11px] tracking-[0.13em] uppercase text-slate-300 leading-snug">
                {CAPABILITIES_CONTENT.quoteRole}
              </span>
              <span className="mt-0.5 inline-flex items-center font-mono text-[9.5px] sm:text-[10px] tracking-[0.16em] uppercase text-asher-gold/90 bg-asher-gold/10 border border-asher-gold/25 rounded-sm px-2.5 py-0.5">
                {CAPABILITIES_CONTENT.quoteBadge}
              </span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* 3. INTERACTIVE "WE ARE EXPERTS IN" PHOTO SLIDER WITH LEARN MORE */}
      <ExpertiseSlider onNavigate={onNavigate} />

      {/* 4. GRAPHIC SAFETY PROGRAM SHOWCASE ("BE VIGILANT!") ABOVE FAQ */}
      <SafetyProgramShowcase
        onNavigate={onNavigate}
        onOpenSafetyChart={onOpenSafetyChart}
      />

      {/* 5. VERIFIED 5-STAR CLIENT REVIEWS & RATINGS */}
      <ClientReviewsSection />

      {/* 6. EXACT ASHER POWER STACKED NAVY FAQ SECTION */}
      <FaqSection
        limit={5}
        onNavigate={onNavigate}
        onRequestQuote={onRequestProposal}
      />
    </div>
  );
}
