import {
  ArrowUpRight,
  BarChart3,
  ClipboardCheck,
  ShieldCheck,
} from 'lucide-react';
import type { PageId } from './Header';

interface SafetyProgramShowcaseProps {
  onNavigate: (page: PageId) => void;
  onOpenSafetyChart: () => void;
}

export function SafetyProgramShowcase({
  onNavigate,
  onOpenSafetyChart,
}: SafetyProgramShowcaseProps) {
  return (
    <section
      aria-labelledby="safety-program-heading"
      className="relative bg-[#0a1626] text-white border-t border-asher-gold/25 overflow-hidden"
    >
      {/* Subtle architectural grid & soft spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 asher-blueprint-bg opacity-65"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-asher-gold/8 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-[#1a67a3]/12 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-[1120px] px-5 sm:px-8 py-14 lg:py-20">
        {/* Executive HSE kicker */}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono font-semibold tracking-[0.16em] text-asher-gold uppercase mb-4">
          <span className="inline-flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>HSE Governance &amp; Compliance</span>
          </span>
          <span aria-hidden="true" className="text-white/30">
            ·
          </span>
          <span className="text-slate-300 tracking-[0.12em]">
            ISO 9001 &amp; ISO 45001 Aligned
          </span>
        </div>

        <h2
          id="safety-program-heading"
          className="font-display font-extrabold tracking-tight leading-[1.08] text-[clamp(1.95rem,4vw,3.15rem)] text-balance max-w-3xl"
        >
          <span className="block text-asher-gold">Engineered for Zero Harm.</span>
          <span className="block text-white mt-1">
            Disciplined Safety Across Every Site.
          </span>
        </h2>

        <div className="mt-5 h-[2px] w-20 bg-asher-gold/85" aria-hidden="true" />

        {/* Executive two-column HSE governance cards */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
          <article className="bg-asher-card/90 text-white rounded-xl p-6 sm:p-7 border border-asher-gold/40 shadow-xl flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 text-[11px] font-mono font-bold tracking-widest uppercase text-asher-gold mb-2.5">
                <ClipboardCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Proactive Risk Management</span>
              </div>
              <h3 className="font-display text-lg font-bold tracking-tight leading-snug text-white">
                Preventive Field Controls &amp; Audit Rigour
              </h3>
              <p className="mt-3 text-sm sm:text-[15px] text-slate-200/90 leading-relaxed">
                Structured hazard identification, formal permit-to-work authorisation, and dedicated HSE engineering oversight ensure every project team operates within strict international safety margins—maintaining an incident rate 52% below the industry benchmark.
              </p>
            </div>
          </article>

          <article className="bg-[#122640] text-white rounded-xl p-6 sm:p-7 border border-white/12 shadow-xl flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 text-[11px] font-mono font-bold tracking-widest uppercase text-asher-gold mb-2.5">
                <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Zero-Harm Mandate</span>
              </div>
              <h3 className="font-display text-lg font-bold tracking-tight leading-snug text-white">
                Zero Lost-Time Injuries Standard
              </h3>
              <p className="mt-3 text-sm sm:text-[15px] text-slate-200/90 leading-relaxed">
                Every jobsite undergoes daily pre-task hazard analysis (PTHA), mandatory arc-flash inspections, high-angle harness checks, and lockout/tagout protocol verification before energised power or mechanical tooling activates.
              </p>
            </div>
          </article>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5">
          <button
            type="button"
            onClick={() => onNavigate('safety')}
            className="min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-bold text-asher-navy bg-asher-gold hover:bg-asher-gold-light rounded-md transition-colors cursor-pointer shadow-lg whitespace-nowrap"
          >
            <span>Explore HSE Framework</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onOpenSafetyChart}
            className="min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-bold text-asher-gold border border-asher-gold/75 bg-transparent hover:bg-asher-gold hover:text-asher-navy rounded-md transition-colors cursor-pointer whitespace-nowrap"
          >
            <BarChart3 className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>View Safety Metrics</span>
          </button>
        </div>

        {/* Clean 3-column Golden Triad anchor strip */}
        <div className="mt-10 pt-7 border-t border-white/12 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            { num: '01', label: 'SAFETY GOVERNANCE', sub: 'Daily PTHA & permit-to-work controls' },
            { num: '02', label: 'QUALITY ASSURANCE', sub: 'ISO-aligned engineering & QA/QC audits' },
            { num: '03', label: 'SCHEDULE INTEGRITY', sub: 'Disciplined execution & on-time handover' },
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
    </section>
  );
}
