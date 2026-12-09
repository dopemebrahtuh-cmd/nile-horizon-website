import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Camera,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import {
  DELIVERED_PROJECTS,
  getProjectEvaluationSpecs,
} from '../data/projectsData';
import { ResilientImage } from './ResilientImage';

type ShowcaseCategory = 'all' | 'power-grid' | 'civil-roads' | 'telecom-mep';

interface FlagshipSpec {
  id: string;
  category: Exclude<ShowcaseCategory, 'all'>;
  discipline: string;
}

const FLAGSHIP_SPECS: readonly FlagshipSpec[] = [
  {
    id: 'sebeta-2-substation',
    category: 'power-grid',
    discipline: 'Power Line & Substation Civil / EM Works',
  },
  {
    id: '400kv-transmission-corridor',
    category: 'power-grid',
    discipline: 'Distribution & MV/HV Power Works',
  },
  {
    id: 'high-rise-commercial-tower',
    category: 'civil-roads',
    discipline: 'Modern Construction & Structural Steelwork',
  },
  {
    id: 'highway-corridor-earthworks',
    category: 'civil-roads',
    discipline: 'Modern Construction & Structural Steelwork',
  },
  {
    id: 'box-culvert-drainage',
    category: 'civil-roads',
    discipline: 'Modern Construction & Structural Steelwork',
  },
  {
    id: 'lattice-telecom-tower',
    category: 'telecom-mep',
    discipline: 'Telecom Infrastructure & Tower Works',
  },
  {
    id: 'lv-distribution-board',
    category: 'telecom-mep',
    discipline: 'Switchgear, Building Automation & Control Panels',
  },
  {
    id: 'rooftop-mechanical-plant',
    category: 'telecom-mep',
    discipline: 'Commercial HVAC & Air Handling Solutions',
  },
  {
    id: 'renewable-grid-tie',
    category: 'power-grid',
    discipline: 'Renewable Energy & Green Grid Systems',
  },
] as const;

const SHOWCASE_TABS: { id: ShowcaseCategory; label: string; count: number }[] = [
  { id: 'all', label: 'All Work Scopes', count: FLAGSHIP_SPECS.length },
  { id: 'power-grid', label: 'Power & Energy', count: 3 },
  { id: 'civil-roads', label: 'Civil, Roads & Structural', count: 3 },
  { id: 'telecom-mep', label: 'Telecom, HVAC & Controls', count: 3 },
];

const AUTO_SWIPE_INTERVAL_MS = 2500;

interface FlagshipCaseStudiesSectionProps {
  onOpenProjects: () => void;
  onRequestProposal: (discipline?: string, note?: string) => void;
}

export function FlagshipCaseStudiesSection({
  onOpenProjects,
  onRequestProposal,
}: FlagshipCaseStudiesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ShowcaseCategory>('all');
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);
  const resumeTimerRef = useRef<number | null>(null);

  const visibleItems = FLAGSHIP_SPECS.filter(
    (spec) => activeCategory === 'all' || spec.category === activeCategory
  )
    .map((spec) => {
      const project = DELIVERED_PROJECTS.find((p) => p.id === spec.id);
      return project ? { project, discipline: spec.discipline } : null;
    })
    .filter(
      (entry): entry is { project: (typeof DELIVERED_PROJECTS)[number]; discipline: string } =>
        Boolean(entry)
    );

  const handleCategoryChange = (category: ShowcaseCategory) => {
    setActiveCategory(category);
    setActiveIndex(0);
    if (trackRef.current) {
      trackRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
  };

  const handleTrackScroll = () => {
    const el = trackRef.current;
    if (!el || visibleItems.length <= 1) return;
    const firstCard = el.firstElementChild as HTMLElement | null;
    const gap = 20;
    const step = firstCard ? firstCard.offsetWidth + gap : el.clientWidth * 0.85;
    if (step <= 0) return;
    const nextIdx = Math.min(
      visibleItems.length - 1,
      Math.max(0, Math.round(el.scrollLeft / step))
    );
    setActiveIndex(nextIdx);
  };

  const scrollByCard = useCallback((direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el || visibleItems.length <= 1) return;
    const firstCard = el.firstElementChild as HTMLElement | null;
    const step = firstCard ? firstCard.offsetWidth + 20 : 340;
    const maxScrollLeft = Math.max(0, el.scrollWidth - el.clientWidth);

    if (direction === 1) {
      if (el.scrollLeft >= maxScrollLeft - 12) {
        el.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        el.scrollTo({
          left: Math.min(maxScrollLeft, el.scrollLeft + step),
          behavior: 'smooth',
        });
      }
    } else {
      if (el.scrollLeft <= 12) {
        el.scrollTo({ left: maxScrollLeft, behavior: 'smooth' });
      } else {
        el.scrollTo({
          left: Math.max(0, el.scrollLeft - step),
          behavior: 'smooth',
        });
      }
    }
  }, [visibleItems.length]);

  const pauseTemporarily = useCallback((ms = 4000) => {
    setIsPaused(true);
    if (resumeTimerRef.current !== null) {
      window.clearTimeout(resumeTimerRef.current);
    }
    resumeTimerRef.current = window.setTimeout(() => {
      setIsPaused(false);
    }, ms);
  }, []);

  useEffect(() => {
    return () => {
      if (resumeTimerRef.current !== null) {
        window.clearTimeout(resumeTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (isPaused || visibleItems.length <= 1) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      scrollByCard(1);
    }, AUTO_SWIPE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [isPaused, scrollByCard, visibleItems.length]);

  const formatNum = (n: number) => String(n).padStart(2, '0');

  return (
    <section
      id="case-studies"
      aria-labelledby="case-studies-heading"
      className="bg-asher-navy border-b border-white/10 py-10 sm:py-14 lg:py-16"
    >
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-6">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.16em] text-asher-gold uppercase mb-2">
              <Layers className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Executed Portfolio &amp; Work Scopes</span>
            </p>
            <h2
              id="case-studies-heading"
              className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white text-balance"
            >
              Proven Delivery Across{' '}
              <span className="text-asher-gold">Power, Civil &amp; MEP Infrastructure</span>
            </h2>
            <p className="mt-2.5 text-sm sm:text-[15px] text-slate-200/90 leading-relaxed">
              Verified Grade 5 EPC deliverables spanning HV substations, transmission spans, roadworks,
              civil structures, telecom towers, HVAC, and switchgear commissioning.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenProjects}
            className="self-start lg:self-end inline-flex items-center gap-2 px-5 py-3 text-xs sm:text-sm font-bold text-asher-navy bg-asher-gold hover:bg-asher-gold-light rounded-md transition-colors cursor-pointer whitespace-nowrap shadow-md shrink-0"
          >
            <span>Explore Full Project Portfolio</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </button>
        </div>

        {/* Category Filter Tabs + Horizontal Navigation Strip */}
        <div className="mb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label="Filter showcase by work scope"
            className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 -mx-5 px-5 sm:mx-0 sm:px-0"
          >
            {SHOWCASE_TABS.map((tab) => {
              const selected = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => handleCategoryChange(tab.id)}
                  className={`px-3 py-2 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 tabular-nums border ${
                    selected
                      ? 'bg-asher-gold text-asher-navy-deep border-asher-gold font-bold'
                      : 'bg-asher-card/80 text-slate-200 border-white/15 hover:border-asher-gold/55 hover:text-white'
                  }`}
                >
                  {tab.label} ({tab.count})
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-3 text-[11px] font-mono uppercase tracking-wider text-slate-400 shrink-0">
            <span className="md:hidden">Swipe cards horizontally</span>
            <span className="text-asher-gold tabular-nums">
              {formatNum(activeIndex + 1)} — {formatNum(visibleItems.length)}
            </span>
            <div className="inline-flex items-center gap-1.5">
              <button
                type="button"
                aria-label="Previous project card"
                onClick={() => {
                  pauseTemporarily();
                  scrollByCard(-1);
                }}
                disabled={visibleItems.length <= 1}
                className="h-8 w-8 rounded-md bg-asher-card border border-white/18 hover:border-asher-gold text-white hover:text-asher-gold disabled:opacity-40 disabled:pointer-events-none inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Next project card"
                onClick={() => {
                  pauseTemporarily();
                  scrollByCard(1);
                }}
                disabled={visibleItems.length <= 1}
                className="h-8 w-8 rounded-md bg-asher-card border border-white/18 hover:border-asher-gold text-white hover:text-asher-gold disabled:opacity-40 disabled:pointer-events-none inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal Swipeable / Scrollable Card Track */}
        <div
          ref={trackRef}
          onScroll={handleTrackScroll}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => pauseTemporarily(3500)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={() => setIsPaused(false)}
          className="flex gap-4 md:gap-6 overflow-x-auto snap-x snap-mandatory pb-3 -mx-5 px-5 sm:mx-0 sm:px-0 items-stretch scroll-smooth"
        >
          {visibleItems.map(({ project, discipline }) => {
            const leadPhoto = project.photos[0];
            const specs = getProjectEvaluationSpecs(project);

            return (
              <article
                key={project.id}
                className="group shrink-0 w-[86vw] max-w-[350px] md:w-[calc((100%-1.5rem)/2)] md:max-w-none lg:w-[calc((100%-3rem)/3)] snap-start rounded-xl bg-asher-card border border-asher-gold/30 hover:border-asher-gold/75 overflow-hidden flex flex-col justify-between transition-colors shadow-[0_14px_32px_rgba(3,10,20,0.42)]"
              >
                <div className="flex flex-col flex-1">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-asher-navy-deep border-b border-asher-gold/20">
                    <ResilientImage
                      src={leadPhoto.src}
                      alt={`${project.title} — ${leadPhoto.caption}`}
                      fallbackLabel={project.title}
                      className={`h-full w-full object-cover transition-transform duration-300 ${
                        leadPhoto.imageClassName ?? 'group-hover:scale-[1.03]'
                      }`}
                    />
                    <span className="pointer-events-none absolute top-2 left-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-sm text-[9.5px] font-mono font-bold tracking-wider uppercase bg-emerald-950/90 text-emerald-300 border border-emerald-400/50 shadow-md backdrop-blur-sm">
                      <Check className="h-3 w-3 stroke-[3]" aria-hidden="true" />
                      <span>{project.statusLabel}</span>
                    </span>
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#091524]/95 via-[#091524]/70 to-transparent px-3 pt-5 pb-2 flex items-center gap-2">
                      {project.verifiedBadge ? (
                        <span className="inline-flex items-center gap-1.5 font-mono text-[9.5px] font-bold tracking-wider uppercase text-emerald-300 truncate">
                          <CheckCircle2 className="h-3 w-3 text-emerald-400 shrink-0" aria-hidden="true" />
                          <span className="truncate">{project.verifiedBadge}</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 font-mono text-[9px] font-medium tracking-wider uppercase text-slate-300/95 truncate">
                          <Camera className="h-3 w-3 text-asher-gold/80 shrink-0" aria-hidden="true" />
                          <span className="truncate">{project.photoProvenance}</span>
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="p-5 flex flex-col flex-1">
                    <div className="font-mono text-[10.5px] font-bold tracking-[0.14em] text-asher-gold uppercase">
                      {project.sectorBadge}
                    </div>
                    <h3 className="mt-1 font-display text-lg font-extrabold text-white tracking-tight leading-snug">
                      {project.title}
                    </h3>

                    <div className="mt-3.5 grid grid-cols-2 rounded-md bg-asher-navy-deep/90 border border-white/10 text-left overflow-hidden">
                      <div className="px-2.5 py-2 border-r border-b border-white/10 min-w-0">
                        <div className="font-mono text-[9px] font-bold tracking-wider uppercase text-slate-400">
                          Location
                        </div>
                        <div className="mt-0.5 text-[11px] font-semibold text-white leading-snug break-words">
                          {project.location}
                        </div>
                      </div>
                      <div className="px-2.5 py-2 border-b border-white/10 min-w-0">
                        <div className="font-mono text-[9px] font-bold tracking-wider uppercase text-slate-400">
                          Capacity / Spec
                        </div>
                        <div className="mt-0.5 text-[11px] font-semibold text-asher-gold leading-snug break-words">
                          {specs.technicalCapacity}
                        </div>
                      </div>
                      <div className="px-2.5 py-2 border-r border-white/10 min-w-0">
                        <div className="font-mono text-[9px] font-bold tracking-wider uppercase text-slate-400">
                          Delivery Role
                        </div>
                        <div className="mt-0.5 text-[11px] font-semibold text-slate-100 leading-snug break-words">
                          {specs.executionRole}
                        </div>
                      </div>
                      <div className="px-2.5 py-2 min-w-0">
                        <div className="font-mono text-[9px] font-bold tracking-wider uppercase text-slate-400">
                          Outcome
                        </div>
                        <div className="mt-0.5 text-[11px] font-semibold text-emerald-300 leading-snug break-words">
                          {specs.completionRecord}
                        </div>
                      </div>
                    </div>

                    <ul className="mt-4 space-y-2 text-[13px] text-slate-200/95 leading-snug flex-1">
                      {project.bullets.slice(0, 2).map((bullet) => (
                        <li key={bullet.label} className="flex items-start gap-2">
                          <CheckCircle2
                            className="h-3.5 w-3.5 text-asher-gold mt-0.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>
                            <strong className="font-semibold text-white">{bullet.label}:</strong>{' '}
                            {bullet.text}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-1">
                  <button
                    type="button"
                    onClick={() => onRequestProposal(discipline, project.title)}
                    className="w-full inline-flex items-center justify-between gap-2 px-4 py-2.5 text-xs font-bold text-asher-gold bg-asher-navy-deep/85 hover:bg-asher-gold hover:text-asher-navy border border-asher-gold/45 rounded-md transition-colors cursor-pointer"
                  >
                    <span>Request Similar Scope</span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-300">
          <span className="inline-flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-asher-gold shrink-0" aria-hidden="true" />
            <span>
              Technical credentials, handover certificates, and client references available upon tender request.
            </span>
          </span>
        </div>
      </div>
    </section>
  );
}
