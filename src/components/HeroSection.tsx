import { ArrowUpRight, Check, MapPin } from 'lucide-react';
import {
  CAPABILITIES_CONTENT,
  COMPANY_INFO,
  HERO_CONTENT,
  SITE_ASSETS,
} from '../data/nileHorizonData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onOpenSafetyChart: () => void;
  onOpenProjects: () => void;
}

export function HeroSection({ onOpenSafetyChart, onOpenProjects }: HeroSectionProps) {
  return (
    <section id="top" className="relative bg-asher-navy text-white">
      {/* Exact Asher Power full-bleed steel-blue industrial hero — clean left-aligned copy over dramatic substation photograph */}
      <div className="relative min-h-[660px] lg:min-h-[760px] flex items-center overflow-hidden pt-28 pb-20 lg:pt-32 lg:pb-24">
        <div className="absolute inset-0">
          <ResilientImage
            src={SITE_ASSETS.heroBackdrop}
            alt="High-voltage electrical substation infrastructure"
            fallbackLabel="Nile Horizon Power & Infrastructure"
            priority
            className="h-full w-full object-cover object-center"
          />
          {/* Signature Asher Power steel-blue duotone photographic wash with bright substation warmth on the right */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[#155286]/68 mix-blend-multiply"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0f3458]/90 via-[#154c7c]/68 to-transparent"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-asher-navy via-transparent to-[#0d2a47]/55"
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1220px] px-5 sm:px-8">
          <div className="max-w-[740px]">
            <p className="font-display text-xs sm:text-sm font-bold text-asher-gold tracking-widest uppercase mb-4">
              {COMPANY_INFO.safetyPrefix} · {COMPANY_INFO.taglineBanner}
            </p>

            {/* Stacked Gold / Oversized White / Gold headline matching Asher Power's exact hierarchy */}
            <h1 className="font-display font-extrabold tracking-tight leading-[1.06]">
              <span className="block text-asher-gold text-[clamp(1.65rem,3vw,2.5rem)] uppercase">
                {HERO_CONTENT.headlineLead}
              </span>{' '}
              <span className="block text-white text-[clamp(2.55rem,5.4vw,4.35rem)] uppercase my-1 leading-[1.02]">
                {HERO_CONTENT.headlineAccent}
              </span>{' '}
              <span className="block text-asher-gold text-[clamp(1.65rem,3vw,2.5rem)] uppercase">
                {HERO_CONTENT.headlineTail}
              </span>
            </h1>

            <p className="mt-7 text-base sm:text-lg lg:text-[1.2rem] text-white/95 leading-relaxed max-w-[56ch] font-normal">
              {HERO_CONTENT.description}
            </p>

            {/* Exact Asher Power CTA stack: solid gold button + outlined gold button + quick Projects link */}
            <div className="mt-9 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 max-w-[300px] sm:max-w-none">
              <a
                href="#capabilities"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-bold text-asher-navy bg-asher-gold hover:bg-asher-gold-light rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>{HERO_CONTENT.primaryCta}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onOpenSafetyChart}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-bold text-asher-gold border-2 border-asher-gold bg-asher-navy/25 hover:bg-asher-gold hover:text-asher-navy rounded-md transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>{HERO_CONTENT.secondaryCta}</span>
              </button>

              <button
                type="button"
                onClick={onOpenProjects}
                className="inline-flex items-center justify-center gap-1.5 px-6 py-3.5 text-sm font-bold text-white border-2 border-white/40 bg-asher-navy/35 hover:border-asher-gold hover:text-asher-gold rounded-md transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>OUR PROJECTS</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Exact Asher Power 3 Signature Gold-Framed Cards on dark blueprint grid */}
      <div className="asher-blueprint-bg border-t border-white/10 py-16 lg:py-20">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 items-stretch">
            {/* Stat Card 1 */}
            <div className="asher-gold-frame rounded-xl p-5 flex flex-col justify-between">
              <div>
                <h2 className="font-display text-center text-lg font-extrabold tracking-wide text-asher-navy uppercase">
                  {HERO_CONTENT.stats[0].title}
                </h2>
                <div className="my-3.5 h-px bg-asher-gold-rule/60" aria-hidden="true" />
                <div className="bg-asher-card rounded-lg p-5 sm:p-6 text-white min-h-[164px] flex flex-col justify-center">
                  <div className="font-mono text-4xl font-bold text-asher-gold tabular-nums">
                    {HERO_CONTENT.stats[0].value}
                  </div>
                  <p className="mt-3 text-sm text-white leading-relaxed flex items-start gap-2.5 font-medium">
                    <Check className="h-4 w-4 text-asher-gold mt-0.5 shrink-0" strokeWidth={2.5} aria-hidden="true" />
                    <span>{HERO_CONTENT.stats[0].description}</span>
                  </p>
                </div>
              </div>
              <div className="mt-4 flex justify-end">
                <a
                  href="#about"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-bold text-asher-gold bg-asher-card hover:bg-asher-navy-deep rounded-md transition-colors whitespace-nowrap"
                >
                  <span>Read More</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Stat Card 2 */}
            <div className="asher-gold-frame rounded-xl p-5 flex flex-col justify-between">
              <div>
                <h2 className="font-display text-center text-lg font-extrabold tracking-wide text-asher-navy uppercase">
                  {HERO_CONTENT.stats[1].title}
                </h2>
                <div className="my-3.5 h-px bg-asher-gold-rule/60" aria-hidden="true" />
                <div className="bg-asher-card rounded-lg p-5 sm:p-6 text-white min-h-[164px] flex flex-col justify-center">
                  <div className="font-mono text-4xl font-bold text-asher-gold tabular-nums">
                    {HERO_CONTENT.stats[1].value}
                  </div>
                  <p className="mt-3 text-sm text-white leading-relaxed flex items-start gap-2.5 font-medium">
                    <Check className="h-4 w-4 text-asher-gold mt-0.5 shrink-0" strokeWidth={2.5} aria-hidden="true" />
                    <span>{HERO_CONTENT.stats[1].description}</span>
                  </p>
                </div>
              </div>
              <div className="mt-4 flex justify-end">
                <button
                  type="button"
                  onClick={onOpenSafetyChart}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-bold text-asher-gold bg-asher-card hover:bg-asher-navy-deep rounded-md transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Read More</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Stat Card 3 */}
            <div className="asher-gold-frame rounded-xl p-5 flex flex-col justify-between">
              <div>
                <h2 className="font-display text-center text-lg font-extrabold tracking-wide text-asher-navy uppercase">
                  {HERO_CONTENT.stats[2].value}
                </h2>
                <div className="my-3.5 h-px bg-asher-gold-rule/60" aria-hidden="true" />
                <div className="bg-asher-card rounded-lg p-5 sm:p-6 text-white min-h-[164px] flex flex-col justify-center">
                  <div className="font-display text-lg font-bold text-asher-gold leading-snug">
                    {HERO_CONTENT.stats[2].title}
                  </div>
                  <div className="mt-3.5 flex items-center gap-2 text-xs font-semibold text-white tracking-wide">
                    <MapPin className="h-4 w-4 text-asher-gold shrink-0" aria-hidden="true" />
                    <span>{HERO_CONTENT.stats[2].description}</span>
                  </div>
                </div>
              </div>
              <div className="mt-4 flex justify-end">
                <a
                  href="#safety"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-bold text-asher-gold bg-asher-card hover:bg-asher-navy-deep rounded-md transition-colors whitespace-nowrap"
                >
                  <span>Read More</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Exact Asher Power centered gold pull-quote directly beneath the 3 gold cards */}
          <div className="mt-16 lg:mt-20 max-w-3xl mx-auto text-center">
            <blockquote className="font-display text-2xl sm:text-3xl lg:text-[2.1rem] font-extrabold text-asher-gold text-balance leading-snug">
              “{CAPABILITIES_CONTENT.quote}”
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
