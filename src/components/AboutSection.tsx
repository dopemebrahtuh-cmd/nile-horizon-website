import { ArrowUpRight } from 'lucide-react';
import { ABOUT_CONTENT, COMPANY_INFO, SITE_ASSETS } from '../data/nileHorizonData';
import { ResilientImage } from './ResilientImage';

interface AboutSectionProps {
  onStartConversation: () => void;
}

export function AboutSection({ onStartConversation }: AboutSectionProps) {
  return (
    <>
      {/* Exact Asher Power Full-Bleed Burnished Gold Editorial Band (screenshot 20-36-20) */}
      <section id="about" className="asher-gold-band text-asher-navy py-20 lg:py-24 overflow-hidden">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Real Nile Horizon field engineer photographs with clean Asher Power drop shadow */}
            <div className="lg:col-span-5 space-y-5">
              <div className="rounded-md overflow-hidden shadow-[0_22px_45px_-18px_rgba(12,24,40,0.6)] bg-asher-navy">
                <ResilientImage
                  src={SITE_ASSETS.aboutWomanEngineer}
                  alt="Nile Horizon General Trading PLC field engineer wearing branded white hard hat and safety vest at an active road construction site"
                  fallbackLabel="Nile Horizon Engineering Team"
                  className="w-full aspect-[4/3.4] object-cover object-top"
                />
              </div>
              <div className="rounded-md overflow-hidden shadow-[0_18px_36px_-16px_rgba(12,24,40,0.5)] bg-[#161f2b] p-2">
                <ResilientImage
                  src={SITE_ASSETS.heroEngineer}
                  alt="Nile Horizon General Trading PLC engineer in safety vest looking at industrial plant and crane"
                  fallbackLabel="Nile Horizon Engineering & Construction"
                  className="w-full h-auto rounded-xs object-contain"
                />
              </div>
            </div>

            {/* Verbatim About Copy in high-contrast dark midnight navy on burnished gold */}
            <div className="lg:col-span-7">
              <p className="font-display text-xs sm:text-sm font-extrabold tracking-widest text-asher-navy/80 uppercase mb-3">
                {ABOUT_CONTENT.kicker}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-tight text-asher-navy text-balance leading-[1.12]">
                {ABOUT_CONTENT.headlineLead} {ABOUT_CONTENT.headlineAccent}
              </h2>

              <div className="mt-6 space-y-4 text-base sm:text-[1.06rem] text-asher-navy/92 leading-relaxed font-medium">
                {ABOUT_CONTENT.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              {/* Signature Asher Power oversized translucent closing quote mark callout */}
              <div className="relative mt-9 py-3">
                <span
                  aria-hidden="true"
                  className="pointer-events-none select-none absolute -top-6 right-0 sm:right-8 font-display text-[9rem] font-black leading-none text-asher-navy/12"
                >
                  ”
                </span>
                <p className="relative font-display text-2xl sm:text-3xl font-extrabold text-asher-navy leading-tight max-w-[26ch]">
                  {COMPANY_INFO.mottoQuoted}
                </p>
              </div>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={onStartConversation}
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 text-sm font-bold text-asher-gold bg-asher-navy hover:bg-asher-navy-deep rounded-md shadow-lg transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-asher-navy"
                >
                  <span>{ABOUT_CONTENT.cta}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Pillars — Asher Power dark-navy stacked row & grid layout (inspired by 20-36-25) */}
      <section id="pillars" className="bg-asher-navy-deep py-20 lg:py-28 border-t border-white/10">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="font-display text-xs sm:text-sm font-bold tracking-widest text-white/75 uppercase mb-2">
              {ABOUT_CONTENT.pillarsKicker}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-asher-gold uppercase">
              {ABOUT_CONTENT.pillarsHeadingLead} {ABOUT_CONTENT.pillarsHeadingAccent}
            </h2>
            <p className="mt-3 text-base text-slate-200 leading-relaxed">
              {ABOUT_CONTENT.pillarsIntro}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {ABOUT_CONTENT.pillars.map((pillar) => (
              <article
                key={pillar.id}
                className="bg-asher-card hover:bg-asher-card-hover border border-white/10 rounded-lg p-6 sm:p-7 flex flex-col justify-between transition-colors shadow-lg"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="font-mono text-xs font-bold text-slate-400 tabular-nums">
                        {pillar.number}.
                      </span>
                      <h3 className="mt-1 font-display text-xl font-bold tracking-tight text-asher-gold leading-snug">
                        {pillar.title}
                      </h3>
                    </div>
                    <ArrowUpRight
                      className="h-6 w-6 text-asher-gold shrink-0 mt-1"
                      strokeWidth={1.9}
                      aria-hidden="true"
                    />
                  </div>
                  <div className="my-4 h-px bg-white/10" aria-hidden="true" />
                  <p className="text-sm sm:text-[15px] text-slate-100 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
