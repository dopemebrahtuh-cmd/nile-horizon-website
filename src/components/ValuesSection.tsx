import { ShieldCheck } from 'lucide-react';
import { SITE_ASSETS, VALUES_CONTENT } from '../data/nileHorizonData';
import { ResilientImage } from './ResilientImage';

interface ValuesSectionProps {
  onOpenInquiry?: () => void;
  onOpenSafetyChart?: () => void;
}

export function ValuesSection(_props: ValuesSectionProps) {
  return (
    <section
      id="values"
      className="asher-blueprint-bg border-t border-white/10 py-14 lg:py-20"
    >
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        {/* Custom Nile Horizon white hard hat graphic (kept per review) */}
        <div className="flex justify-center">
          <div className="rounded-xl border border-asher-gold/40 bg-[#161f2b] p-3 w-full max-w-[460px] shadow-[0_14px_34px_rgba(3,10,20,0.45)]">
            <ResilientImage
              src={SITE_ASSETS.valuesHardhat}
              alt="White Nile Horizon safety hard hat resting in front of an industrial steel plant"
              fallbackLabel="Nile Horizon Safety & Values"
              className="w-full h-auto rounded-lg object-contain"
            />
          </div>
        </div>

        {/* Two Value Pillars — unified dark-navy cards with static governance badges */}
        <div className="mt-14 space-y-16">
          {VALUES_CONTENT.pillars.map((pillar) => (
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

                {/* Non-clickable static governance badge (no misleading external arrow) */}
                <div className="flex flex-col md:items-end gap-1.5 shrink-0">
                  <span className="font-mono text-[11px] tracking-wider text-slate-400 uppercase">
                    {pillar.footerLabel}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-asher-card border border-asher-gold/35 font-mono text-[11px] sm:text-xs font-bold tracking-wider text-asher-gold uppercase whitespace-nowrap">
                    <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{pillar.footerCta}</span>
                  </span>
                </div>
              </div>

              {/* 3 Unified Dark-Navy Value Cards */}
              <div className="mt-7 grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
                {pillar.items.map((item) => (
                  <article
                    key={item.title}
                    className="bg-asher-card border border-asher-gold/35 hover:border-asher-gold/75 rounded-xl p-6 flex flex-col transition-colors shadow-[0_12px_28px_rgba(3,10,20,0.35)]"
                  >
                    <h4 className="font-display text-base sm:text-lg font-extrabold tracking-wide text-asher-gold uppercase">
                      {item.title}
                    </h4>
                    <div
                      className="my-3.5 h-px bg-asher-gold/25"
                      aria-hidden="true"
                    />
                    <p className="flex-1 text-sm sm:text-[15px] text-slate-200 leading-relaxed">
                      {item.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
