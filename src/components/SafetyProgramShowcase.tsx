import {
  AlertTriangle,
  ArrowUpRight,
  BarChart3,
  ShieldCheck,
} from 'lucide-react';
import { GOLDEN_TRIAD_CONTENT } from '../data/nileHorizonData';
import type { PageId } from './Header';

interface SafetyProgramShowcaseProps {
  onNavigate: (page: PageId) => void;
  onOpenSafetyChart: () => void;
}

export function SafetyProgramShowcase({
  onNavigate,
  onOpenSafetyChart,
}: SafetyProgramShowcaseProps) {
  const { campaign } = GOLDEN_TRIAD_CONTENT;

  return (
    <section
      aria-labelledby="safety-program-heading"
      className="relative bg-[#0a1626] text-white border-t border-white/10 overflow-hidden"
    >
      {/* Top architectural safety-chevron ribbon */}
      <div
        aria-hidden="true"
        className="h-2 w-full bg-[repeating-linear-gradient(-45deg,#e3a734_0_12px,#0d1f35_12px_24px)] opacity-90"
      />

      {/* Subtle architectural grid & radial spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 asher-blueprint-bg opacity-65"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-asher-gold/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-[#1a67a3]/15 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-[1120px] px-5 sm:px-8 py-14 lg:py-20">
        {/* Quiet unboxed kicker line */}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-bold tracking-[0.18em] text-asher-gold uppercase mb-4">
          <span className="inline-flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{campaign.label}</span>
          </span>
          <span aria-hidden="true" className="text-white/30">
            ·
          </span>
          <span className="text-slate-300 tracking-[0.14em]">ISO 9001 &amp; ISO 45001</span>
        </div>

        <h2
          id="safety-program-heading"
          className="font-display font-extrabold tracking-tight leading-[1.04] text-[clamp(2.1rem,4.4vw,3.45rem)] text-balance max-w-3xl"
        >
          <span className="block text-asher-gold">BE VIGILANT!</span>
          <span className="block text-white mt-1">
            WHILE YOU WORK, INJURIES LURK.
          </span>
        </h2>

        <div className="mt-5 h-[3px] w-24 bg-asher-gold" aria-hidden="true" />

        {/* High-contrast poster directive pair */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
          {/* Directive 1: Bold Burnished Gold Warning Block */}
          <article className="asher-gold-band text-asher-navy rounded-xl p-6 sm:p-7 shadow-xl flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 text-[11px] font-mono font-extrabold tracking-widest uppercase text-asher-navy/80 mb-2.5">
                <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Core Safety Warning</span>
              </div>
              <h3 className="font-display text-lg font-extrabold tracking-tight uppercase leading-snug text-asher-navy">
                {campaign.warningTitle}
              </h3>
              <p className="mt-3 text-sm sm:text-[15px] font-medium text-asher-navy/90 leading-relaxed">
                {campaign.warningBody}
              </p>
            </div>
          </article>

          {/* Directive 2: Deep Navy Zero-Injury Standard Block */}
          <article className="bg-[#122640] text-white rounded-xl p-6 sm:p-7 border border-asher-gold/40 shadow-xl flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 text-[11px] font-mono font-bold tracking-widest uppercase text-asher-gold mb-2.5">
                <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Zero-Harm Mandate</span>
              </div>
              <h3 className="font-display text-lg font-extrabold tracking-tight uppercase leading-snug text-asher-gold">
                {campaign.goalTitle}
              </h3>
              <p className="mt-3 text-sm sm:text-[15px] text-slate-200 leading-relaxed">
                {campaign.goalBody}
              </p>
            </div>
          </article>
        </div>

        {/* Primary & Secondary Action Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5">
          <button
            type="button"
            onClick={() => onNavigate('safety')}
            className="min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-bold text-asher-navy bg-asher-gold hover:bg-asher-gold-light rounded-md transition-colors cursor-pointer shadow-lg whitespace-nowrap"
          >
            <span>EXPLORE SAFETY PROGRAM</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onOpenSafetyChart}
            className="min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-bold text-asher-gold border-2 border-asher-gold bg-transparent hover:bg-asher-gold hover:text-asher-navy rounded-md transition-colors cursor-pointer whitespace-nowrap"
          >
            <BarChart3 className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>SAFETY CHART</span>
          </button>
        </div>

        {/* Clean 3-column Golden Triad footer anchor strip */}
        <div className="mt-10 pt-7 border-t border-white/12 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            { num: '01', label: 'SAFETY FIRST', sub: 'Be Vigilant! daily behavioral safety' },
            { num: '02', label: 'QUALITY CONTROL', sub: 'ISO-aligned engineering & inspection' },
            { num: '03', label: 'TRUE PRODUCTIVITY', sub: 'No shortcuts — on-time delivery' },
          ].map((pillar) => (
            <button
              key={pillar.num}
              type="button"
              onClick={() => onNavigate('safety')}
              className="group flex items-baseline gap-3 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-asher-gold rounded-md py-1"
            >
              <span className="font-mono text-xl font-extrabold text-asher-gold tabular-nums">
                {pillar.num}
              </span>
              <div>
                <div className="font-display text-sm font-extrabold tracking-wider text-white group-hover:text-asher-gold transition-colors uppercase inline-flex items-center gap-1">
                  <span>{pillar.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-70 group-hover:opacity-100" aria-hidden="true" />
                </div>
                <p className="text-xs text-slate-300 mt-0.5">{pillar.sub}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Bottom architectural safety-chevron ribbon */}
      <div
        aria-hidden="true"
        className="h-2 w-full bg-[repeating-linear-gradient(-45deg,#e3a734_0_12px,#0d1f35_12px_24px)] opacity-90"
      />
    </section>
  );
}
