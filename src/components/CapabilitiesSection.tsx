import { useState } from 'react';
import { ArrowRight, Award, CheckCircle2, ShieldCheck, Zap } from 'lucide-react';
import {
  CAPABILITIES_CONTENT,
  type CapabilityFilter,
} from '../data/nileHorizonData';
import { ResilientImage } from './ResilientImage';

interface CapabilitiesSectionProps {
  onSelectDiscipline: (disciplineOption: string) => void;
}

const FILTER_TABS: { id: CapabilityFilter; label: string }[] = [
  { id: 'all', label: 'All 9 Disciplines' },
  { id: 'construction', label: 'Construction Works (3)' },
  { id: 'power', label: 'Power & Solar BESS (3)' },
  { id: 'systems', label: 'Automation, Cooling & EV (3)' },
];

const VERIFIED_CREDENTIALS = [
  {
    icon: Award,
    label: 'CLASSIFICATION',
    value: 'Grade 5 EPC',
    detail: 'Civil & Electromechanical Contractor (Licensed Scope)',
  },
  {
    icon: ShieldCheck,
    label: 'MANAGEMENT SYSTEMS',
    value: 'ISO 9001 & 45001',
    detail: 'Aligned with ISO 9001 & ISO 45001 Frameworks',
  },
  {
    icon: CheckCircle2,
    label: 'SAFETY GOVERNANCE',
    value: 'Strict HSE & PTHA',
    detail: 'Daily Pre-Task Hazard Analysis · Zero LTI Target',
  },
  {
    icon: Zap,
    label: 'TELECOM & UTILITY SCOPE',
    value: 'Civil, Telecom & Power',
    detail: 'Tower Civil & Hybrid Power, Substations (incl. Sebeta 2) & Distribution',
  },
] as const;

export function CapabilitiesSection({ onSelectDiscipline }: CapabilitiesSectionProps) {
  const [filter, setFilter] = useState<CapabilityFilter>('all');

  const visibleCards =
    filter === 'all'
      ? CAPABILITIES_CONTENT.cards
      : CAPABILITIES_CONTENT.cards.filter((card) => card.filterGroup === filter);

  return (
    <section
      id="capabilities"
      className="bg-asher-navy-deep border-t border-white/10 py-14 lg:py-20"
    >
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        {/* Build / Power / Service / Protect 4-column bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
          {CAPABILITIES_CONTENT.actions.map((action, idx) => (
            <div
              key={action.id}
              className="bg-asher-card border border-asher-gold/25 rounded-lg p-4 sm:p-6"
            >
              <span className="font-mono text-xs font-semibold text-asher-gold tabular-nums">
                0{idx + 1}.
              </span>
              <h3 className="mt-1 font-display text-lg sm:text-xl font-extrabold text-white">
                {action.title}
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-slate-300 leading-snug">
                {action.subtitle}
              </p>
            </div>
          ))}
        </div>

        {/* Interactive segmented filter bar */}
        <div className="mt-12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm text-slate-300">
            Showing{' '}
            <span className="font-mono tabular-nums text-asher-gold font-semibold">
              {visibleCards.length}
            </span>{' '}
            of{' '}
            <span className="font-mono tabular-nums text-asher-gold font-semibold">
              {CAPABILITIES_CONTENT.cards.length}
            </span>{' '}
            infrastructure disciplines
          </p>
          <div
            role="tablist"
            aria-label="Filter capabilities"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-asher-card border border-white/10 rounded-lg"
          >
            {FILTER_TABS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`px-3.5 py-1.5 text-xs sm:text-sm font-semibold rounded-md transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-asher-gold ${
                    active
                      ? 'bg-asher-gold text-asher-navy'
                      : 'text-slate-200 hover:text-asher-gold'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Unified dark-navy cards with thin gold border & clean un-badged site photography */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 items-stretch">
          {visibleCards.map((card) => (
            <article
              key={card.id}
              className="group bg-asher-card border border-asher-gold/35 hover:border-asher-gold/75 rounded-xl overflow-hidden flex flex-col justify-between transition-colors duration-200 shadow-[0_12px_28px_rgba(3,10,20,0.42)]"
            >
              <div className="flex flex-col flex-1">
                {/* Clean edge-to-edge photograph (no redundant floating pill badge) */}
                <div className="aspect-[16/10] w-full overflow-hidden bg-asher-navy border-b border-asher-gold/20">
                  <ResilientImage
                    src={card.image}
                    alt={card.imageAlt}
                    fallbackLabel={card.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>

                {/* Unified dark navy content body with gold accents */}
                <div className="p-5 sm:p-6 flex flex-col flex-1">
                  <div className="font-mono text-[11px] font-bold tracking-[0.16em] text-asher-gold uppercase">
                    {card.tag}
                  </div>
                  <h3 className="mt-1.5 font-display text-lg sm:text-[1.18rem] font-extrabold tracking-tight text-white leading-snug">
                    {card.title}
                  </h3>
                  <div className="my-3.5 h-px bg-asher-gold/25 w-12" aria-hidden="true" />
                  <p className="text-sm text-slate-300 leading-relaxed flex-1">
                    {card.description}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5 sm:px-6 sm:pb-6 pt-1">
                <button
                  type="button"
                  onClick={() => onSelectDiscipline(card.disciplineOption)}
                  className="w-full inline-flex items-center justify-between gap-2 px-4 py-2.5 text-xs sm:text-[13px] font-bold text-asher-gold bg-asher-navy-deep/80 hover:bg-asher-gold hover:text-asher-navy border border-asher-gold/45 rounded-md transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-asher-gold"
                >
                  <span>{card.ctaLabel}</span>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Verified Enterprise Credentials & Compliance Strip */}
        <div className="mt-14 bg-asher-card/85 border border-asher-gold/30 rounded-xl p-5 sm:p-7">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-5 border-b border-white/10">
            <div>
              <p className="font-mono text-[11px] font-bold tracking-[0.18em] text-asher-gold uppercase">
                ENTERPRISE ASSURANCE
              </p>
              <h2 className="mt-1 font-display text-xl sm:text-2xl font-extrabold text-white">
                Verified Standing &amp; Delivery Standards
              </h2>
            </div>
            <p className="text-xs text-slate-400">
              Trade licences &amp; technical profile available upon tender request.
            </p>
          </div>
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {VERIFIED_CREDENTIALS.map((cred) => {
              const Icon = cred.icon;
              return (
                <div
                  key={cred.label}
                  className="flex items-start gap-3 rounded-lg bg-asher-navy-deep/65 border border-white/8 p-4"
                >
                  <div className="h-9 w-9 rounded-md bg-asher-gold/12 border border-asher-gold/35 text-asher-gold inline-flex items-center justify-center shrink-0">
                    <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] font-bold tracking-widest text-slate-400 uppercase">
                      {cred.label}
                    </div>
                    <div className="mt-0.5 font-display text-base font-extrabold text-white">
                      {cred.value}
                    </div>
                    <p className="mt-0.5 text-xs text-slate-300 leading-snug">
                      {cred.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Attributed executive statement quote */}
        <figure className="mt-12 pt-9 border-t border-white/10 max-w-2xl lg:max-w-3xl mx-auto text-center px-1">
          <blockquote className="font-display text-[1.2rem] sm:text-2xl lg:text-[1.8rem] font-bold text-asher-gold text-balance leading-[1.3] tracking-tight">
            “{CAPABILITIES_CONTENT.quote}”
          </blockquote>
          <figcaption className="mt-4 flex flex-col items-center gap-1">
            <span className="font-display text-sm font-bold tracking-wide text-white">
              — {CAPABILITIES_CONTENT.quoteAuthor}
            </span>{' '}
            <span className="font-mono text-[10.5px] sm:text-[11px] tracking-[0.13em] uppercase text-slate-300 leading-snug">
              {CAPABILITIES_CONTENT.quoteRole}
            </span>{' '}
            <span className="mt-0.5 inline-flex items-center font-mono text-[9.5px] sm:text-[10px] tracking-[0.16em] uppercase text-asher-gold/90 bg-asher-gold/10 border border-asher-gold/25 rounded-sm px-2.5 py-0.5">
              {CAPABILITIES_CONTENT.quoteBadge}
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
