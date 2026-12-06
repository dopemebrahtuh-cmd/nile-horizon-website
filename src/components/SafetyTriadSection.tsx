import { ArrowDown, ArrowUpRight, Award, ShieldCheck } from 'lucide-react';
import { GOLDEN_TRIAD_CONTENT, SITE_ASSETS } from '../data/nileHorizonData';
import { ResilientImage } from './ResilientImage';

interface SafetyTriadSectionProps {
  onOpenSafetyChart: () => void;
  onSelectProtocol: (protocolTitle: string) => void;
}

export function SafetyTriadSection({
  onOpenSafetyChart,
  onSelectProtocol,
}: SafetyTriadSectionProps) {
  return (
    <section id="safety" className="bg-asher-navy-deep text-white border-t border-white/10">
      {/* Upper Golden Triad header & -52% Gold-Framed Index Card */}
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8 py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <p className="font-display text-xs sm:text-sm font-bold tracking-widest text-white/75 uppercase mb-2">
              {GOLDEN_TRIAD_CONTENT.kicker}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold tracking-tight text-asher-gold text-balance leading-[1.1]">
              {GOLDEN_TRIAD_CONTENT.headline}
            </h2>
            <p className="mt-5 text-base text-slate-200 leading-relaxed max-w-[62ch]">
              {GOLDEN_TRIAD_CONTENT.intro}
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="asher-gold-frame rounded-xl p-4 sm:p-5">
              <p className="font-display text-center text-sm font-extrabold tracking-wider text-asher-navy uppercase">
                {GOLDEN_TRIAD_CONTENT.indexCard.label}
              </p>
              <div className="my-3 h-px bg-asher-gold-rule/60" aria-hidden="true" />
              <div className="bg-asher-card rounded-lg p-7 text-center">
                <div className="flex items-center justify-center gap-3">
                  <span className="inline-flex items-center justify-center h-11 w-11 rounded-md bg-asher-gold/15 text-asher-gold">
                    <ArrowDown className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-5xl sm:text-6xl font-bold text-asher-gold tabular-nums tracking-tight">
                    {GOLDEN_TRIAD_CONTENT.indexCard.metric}
                  </span>
                </div>
                <p className="mt-3 text-sm text-white">
                  {GOLDEN_TRIAD_CONTENT.indexCard.caption}
                </p>
                <div className="mt-5 pt-4 border-t border-white/10 inline-flex items-center justify-center gap-2 text-xs font-bold text-asher-gold">
                  <Award className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{GOLDEN_TRIAD_CONTENT.indexCard.badge}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-bleed burnished gold Safety Campaign Directives Band */}
      <div className="asher-gold-band text-asher-navy py-16 lg:py-20">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <div className="rounded-xl bg-[#0c3568] p-2.5 shadow-2xl border-2 border-asher-navy/20">
                <ResilientImage
                  src={SITE_ASSETS.safetyEngineer}
                  alt="Nile Horizon field engineer wearing safety hard hat, protective eyewear, and branded reflective vest"
                  fallbackLabel="Be Vigilant! Safety Campaign"
                  className="w-full h-auto rounded-lg object-contain"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 text-xs font-extrabold tracking-widest text-asher-navy uppercase mb-3">
                <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{GOLDEN_TRIAD_CONTENT.campaign.label}</span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-asher-navy leading-tight text-balance">
                {GOLDEN_TRIAD_CONTENT.campaign.headlineLead}{' '}
                {GOLDEN_TRIAD_CONTENT.campaign.headlineAccent}
              </h3>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="bg-asher-card text-white rounded-lg p-6 shadow-md">
                  <h4 className="font-display text-sm font-extrabold text-asher-gold tracking-wide uppercase">
                    {GOLDEN_TRIAD_CONTENT.campaign.warningTitle}
                  </h4>
                  <p className="mt-2.5 text-sm text-slate-100 leading-relaxed">
                    {GOLDEN_TRIAD_CONTENT.campaign.warningBody}
                  </p>
                </div>

                <div className="bg-asher-navy text-white rounded-lg p-6 shadow-md">
                  <h4 className="font-display text-sm font-extrabold text-asher-gold tracking-wide uppercase">
                    {GOLDEN_TRIAD_CONTENT.campaign.goalTitle}
                  </h4>
                  <p className="mt-2.5 text-sm text-slate-100 leading-relaxed">
                    {GOLDEN_TRIAD_CONTENT.campaign.goalBody}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 1. SAFETY FIRST | 2. QUALITY CONTROL | 3. TRUE PRODUCTIVITY in Gold-Framed Cards */}
      <div id="productivity" className="asher-blueprint-bg py-20 lg:py-24">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
            {GOLDEN_TRIAD_CONTENT.steps.map((step) => (
              <article
                key={step.id}
                className="asher-gold-frame rounded-xl p-4 sm:p-5 flex flex-col justify-between"
              >
                <div className="flex flex-col flex-1">
                  <h3 className="font-display text-center text-lg font-extrabold text-asher-navy tracking-wide uppercase">
                    {step.title}
                  </h3>
                  <div className="my-3 h-px bg-asher-gold-rule/60" aria-hidden="true" />
                  <div className="flex-1 bg-asher-card rounded-lg p-6 text-white">
                    <p className="text-sm sm:text-[15px] text-slate-100 leading-relaxed">
                      {step.body}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex justify-end">
                  <button
                    type="button"
                    onClick={() => onSelectProtocol(step.cta)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-bold text-asher-gold bg-asher-card hover:bg-asher-navy-deep rounded-md transition-colors cursor-pointer text-right"
                  >
                    <span>{step.cta}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* Contractor Value Synthesis strip */}
          <div className="mt-12 bg-asher-card border border-asher-gold/40 rounded-xl p-7 sm:p-9 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-3xl">
              <p className="font-mono text-xs font-bold text-asher-gold tracking-widest uppercase">
                {GOLDEN_TRIAD_CONTENT.synthesis.label}
              </p>
              <p className="mt-2.5 text-sm sm:text-base text-slate-100 leading-relaxed">
                {GOLDEN_TRIAD_CONTENT.synthesis.body}
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenSafetyChart}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-asher-navy bg-asher-gold hover:bg-asher-gold-light rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>{GOLDEN_TRIAD_CONTENT.synthesis.cta}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
