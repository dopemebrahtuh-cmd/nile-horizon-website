import { ArrowUpRight } from 'lucide-react';
import { SITE_ASSETS, VALUES_CONTENT } from '../data/nileHorizonData';
import { ResilientImage } from './ResilientImage';

interface ValuesSectionProps {
  onOpenInquiry: () => void;
  onOpenSafetyChart: () => void;
}

export function ValuesSection({
  onOpenInquiry,
  onOpenSafetyChart,
}: ValuesSectionProps) {
  return (
    <section
      id="values"
      className="asher-blueprint-bg border-t border-white/10 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        {/* Header + Real Nile Horizon Hard Hat visual */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-7">
            <p className="font-display text-xs sm:text-sm font-bold tracking-widest text-white/75 uppercase mb-2">
              {VALUES_CONTENT.kicker}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold tracking-tight text-asher-gold uppercase">
              {VALUES_CONTENT.headlineLead} {VALUES_CONTENT.headlineAccent}
            </h2>
            <p className="mt-5 text-base text-slate-200 leading-relaxed max-w-[60ch]">
              {VALUES_CONTENT.intro}
            </p>
          </div>

          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="asher-gold-frame rounded-xl p-2.5 w-full max-w-[420px]">
              <div className="rounded-lg bg-[#161f2b] p-2">
                <ResilientImage
                  src={SITE_ASSETS.valuesHardhat}
                  alt="White Nile Horizon safety hard hat resting in front of an industrial steel plant"
                  fallbackLabel="Nile Horizon Safety & Values"
                  className="w-full h-auto rounded-md object-contain"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Two Value Pillars modeled directly on Asher Power's iconic Gold-Framed Value Cards */}
        <div className="mt-16 space-y-16">
          {VALUES_CONTENT.pillars.map((pillar) => {
            const isMission = pillar.id === 'mission-first';
            return (
              <div key={pillar.id}>
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-white/12">
                  <div>
                    <p className="font-mono text-xs font-semibold tracking-widest text-asher-gold uppercase">
                      {pillar.tag}
                    </p>
                    <h3 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm sm:text-base text-slate-300 max-w-[62ch]">
                      {pillar.subtitle}
                    </p>
                  </div>
                  <div className="flex flex-col md:items-end gap-1 shrink-0">
                    <span className="font-mono text-xs text-slate-400">
                      {pillar.footerLabel}
                    </span>
                    <button
                      type="button"
                      onClick={isMission ? onOpenInquiry : onOpenSafetyChart}
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-asher-gold hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>{pillar.footerCta}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {/* 3 Gold-Framed Value Cards (exact Asher Power OUR VALUES card geometry) */}
                <div className="mt-7 grid grid-cols-1 md:grid-cols-3 gap-7 items-stretch">
                  {pillar.items.map((item) => (
                    <article
                      key={item.title}
                      className="asher-gold-frame rounded-xl p-4 sm:p-5 flex flex-col"
                    >
                      <h4 className="font-display text-center text-base sm:text-lg font-extrabold tracking-wide text-asher-navy uppercase">
                        {item.title}
                      </h4>
                      <div
                        className="my-3 h-px bg-asher-gold-rule/60"
                        aria-hidden="true"
                      />
                      <div className="flex-1 bg-asher-card rounded-lg p-6 text-center flex items-center justify-center">
                        <p className="text-sm sm:text-[15px] text-white leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
