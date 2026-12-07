import { useState } from 'react';
import { ArrowUpRight, Check, Phone } from 'lucide-react';
import {
  CAPABILITIES_CONTENT,
  COMPANY_INFO,
  SITE_ASSETS,
} from '../data/nileHorizonData';
import { ExpertiseSlider } from './ExpertiseSlider';
import { SafetyProgramShowcase } from './SafetyProgramShowcase';
import { FaqSection } from './FaqSection';
import { Grade5EpcModal } from './Grade5EpcModal';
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
  const [epcModalOpen, setEpcModalOpen] = useState(false);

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
            {/* Stacked Asher Power headline: Your vision, / Our horizon */}
            <h1 className="font-display font-extrabold tracking-tight leading-[1.06] drop-shadow-[0_2px_10px_rgba(6,24,44,0.28)]">
              <span className="block text-asher-gold text-[clamp(2.25rem,4.8vw,3.85rem)]">
                Your vision,
              </span>
              <span className="block text-white text-[clamp(2.6rem,5.6vw,4.5rem)] leading-[1.03] mt-0.5">
                Our horizon
              </span>
            </h1>

            {/* Crisp subtitle */}
            <p className="mt-6 text-[1.05rem] sm:text-xl text-white/95 leading-[1.48] max-w-[40ch] font-light drop-shadow-[0_1px_6px_rgba(6,24,44,0.35)]">
              Building durable structures and reliable electro-mechanical systems—delivered safely and on schedule.
            </p>

            {/* Exact Asher Power button stack visible above the fold */}
            <div className="mt-9 flex flex-col items-start gap-3.5">
              <button
                type="button"
                onClick={onRequestProposal}
                className="w-[204px] inline-flex items-center justify-center px-6 py-3 text-[15px] font-medium text-asher-navy-deep bg-asher-gold hover:bg-asher-gold-light rounded-md transition-colors cursor-pointer shadow-md"
              >
                Request a Quote
              </button>

              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="w-[204px] inline-flex items-center justify-center px-6 py-3 text-[15px] font-medium text-asher-gold border-[1.75px] border-asher-gold bg-asher-navy/20 hover:bg-asher-gold hover:text-asher-navy-deep rounded-md transition-colors backdrop-blur-[2px]"
              >
                Email Us
              </a>

              {/* Bottom icon + compact outlined Grade 5 EPC & Safety buttons */}
              <div className="mt-0.5 flex flex-wrap items-center gap-3">
                <a
                  href="tel:+251913421883"
                  aria-label="Call Nile Horizon Procurement Desk"
                  className="h-11 w-11 rounded-md bg-asher-gold hover:bg-asher-gold-light text-asher-navy-deep inline-flex items-center justify-center transition-colors shadow-md"
                >
                  <Phone className="h-5 w-5" strokeWidth={2.3} aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={() => setEpcModalOpen(true)}
                  aria-label="GRADE 5 | EPC — View qualification and delivery details"
                  className="h-11 px-5 rounded-md border-[1.75px] border-asher-gold bg-asher-navy/20 hover:bg-asher-gold hover:text-asher-navy-deep text-asher-gold text-sm font-semibold tracking-wide uppercase inline-flex items-center gap-2.5 transition-colors cursor-pointer backdrop-blur-[2px]"
                >
                  <span>GRADE 5</span>
                  <span aria-hidden="true" className="h-3.5 w-[1.5px] bg-current opacity-70" />
                  <span>EPC</span>
                </button>

                <button
                  type="button"
                  onClick={onOpenSafetyChart}
                  className="h-11 px-5 rounded-md border-[1.75px] border-asher-gold bg-asher-navy/20 hover:bg-asher-gold hover:text-asher-navy-deep text-asher-gold text-sm font-semibold tracking-wide transition-colors cursor-pointer backdrop-blur-[2px]"
                >
                  Safety
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. EXACT ASHER POWER GOLD-FRAMED CHECKLIST CARDS + CENTERED GOLD QUOTE */}
      <section className="asher-blueprint-bg pt-10 pb-16 lg:py-20">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch">
            {/* Card 1: Construction Works */}
            <article className="asher-gold-frame rounded-xl p-5 flex flex-col justify-between">
              <div className="flex flex-col flex-1">
                <h2 className="font-display text-center text-base sm:text-lg font-extrabold tracking-wide text-asher-navy uppercase leading-snug">
                  CONSTRUCTION WORKS
                </h2>
                <div className="my-3.5 h-px bg-asher-gold-rule/60" aria-hidden="true" />
                <ul className="flex-1 bg-asher-card rounded-lg p-5 sm:p-6 space-y-3 text-sm sm:text-[15px] font-semibold text-white min-h-[218px]">
                  {[
                    'Building & Commercial Construction',
                    'Road & Highway Construction',
                    'Bridge & Culvert Structures',
                    'Structural Steelwork & Industrial',
                    'Water, Drainage & Civil Works',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check
                        className="h-4 w-4 text-asher-gold mt-1 shrink-0"
                        strokeWidth={2.8}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-4 flex justify-end">
                <button
                  type="button"
                  onClick={() => onNavigate('projects')}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-bold text-asher-gold bg-asher-card hover:bg-asher-navy-deep rounded-md transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Read More</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>

            {/* Card 2: Electromechanical Works */}
            <article className="asher-gold-frame rounded-xl p-5 flex flex-col justify-between">
              <div className="flex flex-col flex-1">
                <h2 className="font-display text-center text-base sm:text-lg font-extrabold tracking-wide text-asher-navy uppercase leading-snug">
                  ELECTROMECHANICAL WORKS
                </h2>
                <div className="my-3.5 h-px bg-asher-gold-rule/60" aria-hidden="true" />
                <ul className="flex-1 bg-asher-card rounded-lg p-5 sm:p-6 space-y-3 text-sm sm:text-[15px] font-semibold text-white min-h-[218px]">
                  {[
                    'High-Voltage Transmission',
                    'Substations & Power Systems',
                    'Renewable Energy & Grid Tie',
                    'Automation & SCADA Controls',
                    'EV Charging & HVAC Plant',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check
                        className="h-4 w-4 text-asher-gold mt-1 shrink-0"
                        strokeWidth={2.8}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-4 flex justify-end">
                <button
                  type="button"
                  onClick={() => onNavigate('capabilities')}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-bold text-asher-gold bg-asher-card hover:bg-asher-navy-deep rounded-md transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Read More</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>

            {/* Card 2: Projects Portfolio (39 Works) */}
            <article className="asher-gold-frame rounded-xl p-5 flex flex-col justify-between">
              <div className="flex flex-col flex-1">
                <h2 className="font-display text-center text-lg sm:text-xl font-extrabold tracking-wide text-asher-navy uppercase">
                  OUR PROJECTS
                </h2>
                <div className="my-3.5 h-px bg-asher-gold-rule/60" aria-hidden="true" />
                <ul className="flex-1 bg-asher-card rounded-lg p-5 sm:p-6 space-y-3 text-sm sm:text-[15px] font-semibold text-white min-h-[218px]">
                  {[
                    'Extensive Delivered Works',
                    'All Work Categories',
                    'Sebeta 2 & 400kV Corridors',
                    'Construction & Steelwork',
                    'Road, Civil & Telecom Towers',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check
                        className="h-4 w-4 text-asher-gold mt-1 shrink-0"
                        strokeWidth={2.8}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-4 flex justify-end">
                <button
                  type="button"
                  onClick={() => onNavigate('projects')}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-bold text-asher-gold bg-asher-card hover:bg-asher-navy-deep rounded-md transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Read More</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>

            {/* Card 3: Safety & Quality */}
            <article className="asher-gold-frame rounded-xl p-5 flex flex-col justify-between">
              <div className="flex flex-col flex-1">
                <h2 className="font-display text-center text-lg sm:text-xl font-extrabold tracking-wide text-asher-navy uppercase">
                  SAFETY &amp; QUALITY
                </h2>
                <div className="my-3.5 h-px bg-asher-gold-rule/60" aria-hidden="true" />
                <ul className="flex-1 bg-asher-card rounded-lg p-5 sm:p-6 space-y-3 text-sm sm:text-[15px] font-semibold text-white min-h-[218px]">
                  {[
                    '100+ Operating Companies',
                    '52% Lower Incident Rate',
                    'Zero Injuries Commitment',
                    'BE VIGILANT! HSE Programme',
                    'ISO 9001 & 45001 Standards',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check
                        className="h-4 w-4 text-asher-gold mt-1 shrink-0"
                        strokeWidth={2.8}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-4 flex justify-end">
                <button
                  type="button"
                  onClick={() => onNavigate('safety')}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-bold text-asher-gold bg-asher-card hover:bg-asher-navy-deep rounded-md transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Read More</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          </div>

          {/* Exact Asher Power Centered Gold Quote */}
          <div className="mt-16 lg:mt-20 max-w-3xl mx-auto text-center">
            <blockquote className="font-display text-2xl sm:text-3xl lg:text-[2.15rem] font-extrabold text-asher-gold text-balance leading-snug">
              “{CAPABILITIES_CONTENT.quote}”
            </blockquote>
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE "WE ARE EXPERTS IN" PHOTO SLIDER WITH LEARN MORE */}
      <ExpertiseSlider onNavigate={onNavigate} />

      {/* 4. GRAPHIC SAFETY PROGRAM SHOWCASE ("BE VIGILANT!") ABOVE FAQ */}
      <SafetyProgramShowcase
        onNavigate={onNavigate}
        onOpenSafetyChart={onOpenSafetyChart}
      />

      {/* 5. EXACT ASHER POWER STACKED NAVY FAQ SECTION */}
      <FaqSection
        limit={5}
        onNavigate={onNavigate}
        onRequestQuote={onRequestProposal}
      />
      <Grade5EpcModal
        open={epcModalOpen}
        onClose={() => setEpcModalOpen(false)}
        onViewProjects={() => onNavigate('projects')}
        onRequestQuote={onRequestProposal}
      />
    </div>
  );
}
