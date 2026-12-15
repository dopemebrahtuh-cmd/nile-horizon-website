import { ArrowUpRight, Award, Phone, ShieldCheck } from 'lucide-react';
import {
  CAPABILITIES_CONTENT,
  COMPANY_INFO,
  SITE_ASSETS,
} from '../data/nileHorizonData';
import { ExpertiseSlider } from './ExpertiseSlider';
import { SafetyProgramShowcase } from './SafetyProgramShowcase';
import { FlagshipCaseStudiesSection } from './FlagshipCaseStudiesSection';
import { ClientReviewsSection } from './ClientReviewsSection';
import { FaqSection } from './FaqSection';
import { ResilientImage } from './ResilientImage';
import type { PageId } from './Header';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onOpenSafetyChart: () => void;
  onRequestProposal: (discipline?: string, note?: string) => void;
  adminMode?: boolean;
  onExitAdmin?: () => void;
}

export function HomePage({
  onNavigate,
  onOpenSafetyChart,
  onRequestProposal,
  adminMode = false,
  onExitAdmin,
}: HomePageProps) {
  return (
    <div id="top" className="bg-asher-navy text-white">
      {/* 1. ABOVE-THE-FOLD HERO */}
      <section className="relative min-h-[540px] sm:min-h-[580px] lg:min-h-[620px] flex items-center overflow-hidden pt-24 pb-10 sm:pt-28 sm:pb-12 lg:pt-28 lg:pb-14">
        <div className="absolute inset-0">
          <ResilientImage
            src={SITE_ASSETS.heroBackdrop}
            alt="Electrical substation and power infrastructure illuminated at dusk"
            fallbackLabel="Nile Horizon Power & Infrastructure"
            priority
            className="h-full w-full object-cover object-right sm:object-center brightness-110 contrast-105"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#071f36]/96 via-[#0c3d66]/76 to-[#0c2136]/62"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#061b30]/88 via-[#0c3a62]/54 to-transparent"
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1220px] px-6 sm:px-8">
          <div className="max-w-[700px]">
            <h1 className="font-display font-extrabold tracking-tight leading-[1.06] drop-shadow-[0_3px_14px_rgba(4,14,28,0.5)]">
              <span className="block text-asher-gold text-[clamp(2.2rem,4.8vw,3.85rem)]">
                Your Vision,
              </span>{' '}
              <span className="block text-white text-[clamp(2.55rem,5.6vw,4.5rem)] leading-[1.03] mt-0.5">
                Our Horizon
              </span>
            </h1>

            <p className="mt-3.5 font-display text-sm sm:text-base font-semibold tracking-wide text-asher-gold/95 uppercase drop-shadow-[0_1px_4px_rgba(6,24,44,0.45)]">
              Engineering, Construction &amp; Electromechanical Contracting
            </p>

            <p className="mt-2.5 text-[1rem] sm:text-lg text-white/92 leading-[1.5] max-w-[44ch] font-light drop-shadow-[0_1px_6px_rgba(6,24,44,0.35)]">
              Building durable structures and reliable electromechanical systems, delivered safely and on schedule.
            </p>

            <div className="mt-6 sm:mt-7 flex flex-col sm:flex-row sm:items-center gap-3 max-w-[290px] sm:max-w-none">
              <button
                type="button"
                onClick={() => onRequestProposal()}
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
                  aria-label="Call Nile Horizon Corporate Office"
                  className="h-[48px] w-[48px] shrink-0 rounded-md border border-white/45 bg-asher-navy/30 hover:border-asher-gold hover:text-asher-gold text-asher-gold inline-flex items-center justify-center transition-colors backdrop-blur-[2px]"
                >
                  <Phone className="h-4.5 w-4.5" strokeWidth={2.2} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div
              aria-label="Company credentials"
              className="mt-6 pt-3.5 border-t border-white/25 inline-flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-mono font-semibold uppercase tracking-[0.12em] text-white/95 select-none"
            >
              <span className="inline-flex items-center gap-2">
                <Award className="h-4 w-4 text-asher-gold shrink-0" strokeWidth={2.2} aria-hidden="true" />
                <span>GRADE 5 · EPC</span>
              </span>{' '}
              <span aria-hidden="true" className="h-3 w-px bg-white/35" />{' '}
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-asher-gold shrink-0" strokeWidth={2.2} aria-hidden="true" />
                <span>Safety First</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. UNIFIED INTERACTIVE CAPABILITIES & PROJECTS SLIDER (MERGED CHECKLISTS) */}
      <ExpertiseSlider onNavigate={onNavigate} />

      {/* 3. SECTORS SERVED + EXECUTIVE QUOTE (TIGHTENED VERTICAL RHYTHM) */}
      <section className="bg-asher-navy-deep py-6 sm:py-8 lg:py-10">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <div className="rounded-xl bg-asher-card/80 border border-asher-gold/25 px-5 py-3.5 sm:px-7 sm:py-4">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-2.5 lg:gap-4">
              <span className="font-mono text-xs font-bold tracking-[0.14em] text-asher-gold uppercase shrink-0">
                SECTORS SERVED
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-wrap lg:items-center gap-x-6 gap-y-1.5 text-xs sm:text-[13px] font-semibold text-slate-200">
                {[
                  'Telecommunications Infrastructure',
                  'National Power Utilities (EEP / EEU)',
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

          <figure className="mt-5 sm:mt-7 max-w-2xl lg:max-w-3xl mx-auto text-center px-1">
            <blockquote className="font-display text-[1.18rem] sm:text-2xl lg:text-[1.8rem] font-extrabold text-asher-gold text-balance leading-[1.3] tracking-tight">
              “{CAPABILITIES_CONTENT.quote}”
            </blockquote>
            <figcaption className="mt-3.5 flex flex-col items-center gap-1">
              <span className="font-display text-sm font-bold tracking-wide text-white">
                — {CAPABILITIES_CONTENT.quoteAuthor}
              </span>{' '}
              <span className="font-mono text-[11px] sm:text-xs font-semibold tracking-[0.1em] uppercase text-slate-200 leading-snug">
                {CAPABILITIES_CONTENT.quoteRole}
              </span>{' '}
              <span className="mt-0.5 inline-flex items-center font-mono text-[10.5px] sm:text-[11px] font-bold tracking-[0.14em] uppercase text-asher-gold bg-asher-gold/12 border border-asher-gold/35 rounded-sm px-2.5 py-0.5">
                {CAPABILITIES_CONTENT.quoteBadge}
              </span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* 4. HSE GOVERNANCE & COMPLIANCE SHOWCASE */}
      <SafetyProgramShowcase
        onNavigate={onNavigate}
        onOpenSafetyChart={onOpenSafetyChart}
      />

      {/* 5. FLAGSHIP PROJECT CASE STUDIES (public) OR ADMIN MODERATION (/admin) */}
      {adminMode ? (
        <ClientReviewsSection adminMode onExitAdmin={onExitAdmin} />
      ) : (
        <FlagshipCaseStudiesSection
          onOpenProjects={() => onNavigate('projects')}
          onRequestProposal={(discipline, note) => onRequestProposal(discipline, note)}
        />
      )}

      {/* 6. STACKED NAVY FAQ SECTION */}
      <FaqSection
        limit={5}
        onNavigate={onNavigate}
        onRequestQuote={() => onRequestProposal()}
      />
    </div>
  );
}
