import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  CAPABILITIES_CONTENT,
  type CapabilityFilter,
} from '../data/nileHorizonData';
import { ResilientImage } from './ResilientImage';

interface CapabilitiesSectionProps {
  onSelectDiscipline: (disciplineOption: string) => void;
}

const FILTER_TABS: { id: CapabilityFilter; label: string }[] = [
  { id: 'all', label: 'All Services' },
  { id: 'power', label: 'HV & Substations' },
  { id: 'clean', label: 'Clean Energy & EV' },
  { id: 'systems', label: 'Automation & HVAC' },
];

export function CapabilitiesSection({ onSelectDiscipline }: CapabilitiesSectionProps) {
  const [filter, setFilter] = useState<CapabilityFilter>('all');

  const visibleCards =
    filter === 'all'
      ? CAPABILITIES_CONTENT.cards
      : CAPABILITIES_CONTENT.cards.filter((card) => card.filterGroup === filter);

  return (
    <section
      id="capabilities"
      className="bg-asher-navy-deep border-t border-white/10 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        {/* Heading & Intro */}
        <div className="max-w-3xl">
          <p className="font-display text-xs sm:text-sm font-bold tracking-widest text-white/75 uppercase mb-2">
            {CAPABILITIES_CONTENT.kicker}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold tracking-tight text-asher-gold text-balance leading-[1.12]">
            {CAPABILITIES_CONTENT.headlineLead} {CAPABILITIES_CONTENT.headlineAccent}
          </h2>
          <p className="mt-5 text-base text-slate-200 leading-relaxed max-w-[66ch]">
            {CAPABILITIES_CONTENT.intro}
          </p>
        </div>

        {/* Asher Power signature Build / Power / Service / Protect 4-column bar */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CAPABILITIES_CONTENT.actions.map((action, idx) => (
            <div
              key={action.id}
              className="bg-asher-card border border-asher-gold/30 rounded-lg p-5 sm:p-6"
            >
              <span className="font-mono text-xs font-semibold text-asher-gold tabular-nums">
                0{idx + 1}.
              </span>
              <h3 className="mt-1.5 font-display text-xl font-extrabold text-white">
                {action.title}
              </h3>
              <p className="mt-1 text-sm text-slate-300">{action.subtitle}</p>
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

        {/* All 6 Real Capability Photo Cards in Asher Power Gold-Framed Card Style */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 items-stretch">
          {visibleCards.map((card) => (
            <article
              key={card.id}
              className="group asher-gold-frame rounded-xl p-4 sm:p-5 flex flex-col justify-between"
            >
              <div className="flex flex-col flex-1">
                <div className="text-center px-1">
                  <div className="font-mono text-[11px] font-bold tracking-widest text-asher-navy/75">
                    {card.tag}
                  </div>
                  <h3 className="mt-1 font-display text-lg font-extrabold tracking-tight text-asher-navy uppercase leading-snug">
                    {card.title}
                  </h3>
                </div>

                <div className="my-3 h-px bg-asher-gold-rule/60" aria-hidden="true" />

                {/* Real extracted photograph */}
                <div className="aspect-[16/10] w-full rounded-lg overflow-hidden bg-asher-navy mb-3.5">
                  <ResilientImage
                    src={card.image}
                    alt={card.imageAlt}
                    fallbackLabel={card.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>

                {/* Deep midnight navy inset text panel */}
                <div className="flex-1 bg-asher-card rounded-lg p-5 text-white">
                  <p className="text-sm text-slate-100 leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex justify-end">
                <button
                  type="button"
                  onClick={() => onSelectDiscipline(card.disciplineOption)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-bold text-asher-gold bg-asher-card hover:bg-asher-navy-deep rounded-md transition-colors cursor-pointer text-right focus-visible:outline-2 focus-visible:outline-asher-navy"
                >
                  <span>{card.ctaLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Centered Asher Power signature gold statement quote */}
        <div className="mt-16 pt-12 border-t border-white/10 max-w-3xl mx-auto text-center">
          <div
            aria-hidden="true"
            className="font-display text-5xl font-extrabold text-asher-card select-none leading-none mb-2"
          >
            ”
          </div>
          <blockquote className="font-display text-2xl sm:text-3xl font-bold text-asher-gold text-balance leading-snug">
            “{CAPABILITIES_CONTENT.quote}”
          </blockquote>
        </div>
      </div>
    </section>
  );
}
