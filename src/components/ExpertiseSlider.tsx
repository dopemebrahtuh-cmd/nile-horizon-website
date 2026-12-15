import { useState, useEffect, useCallback, useRef, type TouchEvent } from 'react';
import { ArrowUpRight, Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { ResilientImage } from './ResilientImage';
import type { PageId } from './Header';

interface ExpertiseSlide {
  id: string;
  shortTab: string;
  group: string;
  title: string;
  description: string;
  bullets: string[];
  ctaLabel: string;
  secondaryCta?: { label: string; page: PageId };
  image: string;
  alt: string;
  targetPage: PageId;
}

const SLIDES: ExpertiseSlide[] = [
  {
    id: 'civil-commercial-construction',
    shortTab: '01 Civil',
    group: 'CONSTRUCTION WORKS',
    title: 'Buildings, Roads, Bridges & Civil Works',
    description:
      'Reinforced concrete structures, urban asphalt roads, box culverts, and heavy steelwork delivered within our licensed Grade 5 scope.',
    bullets: [
      'Building & Commercial Construction',
      'Road & Highway Construction',
      'Bridge & Culvert Structures',
      'Structural Steelwork & Industrial',
      'Water, Drainage & Civil Works',
    ],
    ctaLabel: 'View Civil Capabilities',
    image: '/assets/extracted/projects/multi_storey_slab_formwork.jpg',
    alt: 'Multi-storey commercial building slab formwork and structural construction',
    targetPage: 'capabilities',
  },
  {
    id: 'electromechanical-power-support',
    shortTab: '02 Electromech',
    group: 'ELECTROMECHANICAL WORKS',
    title: 'Distribution, Substation & Grid Systems',
    description:
      'Distribution networks, MV/HV power works on utility corridors (including EEP & EEU programmes), renewable tie-ins, and HVAC plant.',
    bullets: [
      'Distribution & MV/HV Power Works',
      'Power Line & Substation Civil / EM Works',
      'Renewable Energy & Grid Tie',
      'Automation & SCADA Controls',
      'EV Charging & HVAC Plant',
    ],
    ctaLabel: 'View Electromechanical Capabilities',
    image: '/assets/extracted/projects/grid_substation_build.jpg',
    alt: 'High-voltage substation power transformer bay and outdoor switchgear installation',
    targetPage: 'capabilities',
  },
  {
    id: 'projects-telecom-automation',
    shortTab: '03 Telecom',
    group: 'TELECOM & AUTOMATION',
    title: 'Telecom Towers, Power Systems & Automation',
    description:
      'Passive telecom infrastructure, lattice tower erection, LV/MV switchgear panels, and SCADA telemetry engineered for carrier and utility networks.',
    bullets: [
      'Lattice Telecom Towers & Guyed Masts',
      'Fibre Trenching & Shelter Civil Works',
      'Switchgear, SCADA & Site Telemetry',
      'High-Voltage Substation Civil & Electromechanical Works',
      'Rectifier, DC Power & Hybrid Backup Systems',
    ],
    ctaLabel: 'View Telecom Capabilities',
    image: '/assets/extracted/projects/lattice_telecom_tower.jpg',
    alt: 'Galvanised lattice telecommunications tower and RF antenna array installed in Ethiopia',
    targetPage: 'capabilities',
  },
];

interface ExpertiseSliderProps {
  onNavigate: (page: PageId) => void;
}

export function ExpertiseSlider({ onNavigate }: ExpertiseSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const nextSlide = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = window.setTimeout(nextSlide, 5500);
    return () => window.clearTimeout(timer);
  }, [paused, activeIndex, nextSlide]);

  const handleTouchStart = (e: TouchEvent<HTMLElement>) => {
    touchStartX.current = e.touches[0].clientX;
    setPaused(true);
  };

  const handleTouchEnd = (e: TouchEvent<HTMLElement>) => {
    if (touchStartX.current !== null) {
      const delta = e.changedTouches[0].clientX - touchStartX.current;
      if (delta > 45) prevSlide();
      else if (delta < -45) nextSlide();
    }
    touchStartX.current = null;
    setPaused(false);
  };

  const handleTouchCancel = () => {
    touchStartX.current = null;
    setPaused(false);
  };

  const activeSlide = SLIDES[activeIndex];

  return (
    <section
      aria-label="Core engineering expertise showcase"
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse') setPaused(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === 'mouse') setPaused(false);
      }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={handleTouchCancel}
      className="asher-blueprint-bg border-y border-white/10 py-5 sm:py-8 lg:py-10"
    >
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        {/* Single-row category switcher tabs + desktop arrow navigation */}
        <div className="mb-3 flex items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label="Core capability categories"
            className="flex items-center gap-1.5 sm:inline-flex sm:gap-2 w-full sm:w-auto"
          >
            {SLIDES.map((slide, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveIndex(index);
                    setPaused(true);
                  }}
                  className={`flex-auto sm:flex-none px-2 min-[380px]:px-3 sm:px-4 py-2 rounded-md font-display text-[11px] min-[390px]:text-xs font-bold tracking-normal whitespace-nowrap text-center border transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-asher-gold text-asher-navy-deep border-asher-gold shadow-sm'
                      : 'bg-asher-card/85 text-slate-200 border-white/12 hover:border-asher-gold/60 hover:text-asher-gold'
                  }`}
                >
                  {slide.shortTab}
                </button>
              );
            })}
          </div>

          <div className="hidden sm:inline-flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              aria-label="Previous capability slide"
              onClick={() => {
                prevSlide();
                setPaused(true);
              }}
              className="h-8 w-8 rounded-md bg-asher-card border border-white/18 hover:border-asher-gold text-white hover:text-asher-gold inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Next capability slide"
              onClick={() => {
                nextSlide();
                setPaused(true);
              }}
              className="h-8 w-8 rounded-md bg-asher-card border border-white/18 hover:border-asher-gold text-white hover:text-asher-gold inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="rounded-2xl overflow-hidden bg-asher-card border border-asher-gold/35 shadow-[0_20px_46px_rgba(3,10,20,0.52)] grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Locked-height photo stage (identical dimensions across all tabs) */}
          <div className="relative lg:col-span-6 lg:order-2 bg-[#0a1626] overflow-hidden h-[215px] sm:h-[280px] lg:h-[465px]">
            {SLIDES.map((slide, index) => (
              <div
                key={slide.id}
                aria-hidden={index !== activeIndex}
                className={`absolute inset-0 transition-opacity duration-300 ease-out ${
                  index === activeIndex ? 'opacity-100' : 'opacity-0 pointer-events-none'
                }`}
              >
                <ResilientImage
                  src={slide.image}
                  alt={slide.alt}
                  fallbackLabel={slide.title}
                  className="h-full w-full object-cover object-center"
                />
              </div>
            ))}

            <span className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded bg-asher-navy-deep/90 border border-asher-gold/55 font-mono text-xs font-bold tracking-wider text-asher-gold shadow-sm">
              {String(activeIndex + 1).padStart(2, '0')} / {String(SLIDES.length).padStart(2, '0')}
            </span>
          </div>

          {/* Merged checklist bullets, title & CTA (bottom on mobile, left on desktop) */}
          <div className="lg:col-span-6 lg:order-1 p-5 sm:p-7 lg:p-8 lg:min-h-[465px] flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs font-bold tracking-[0.14em] uppercase">
                <span className="text-asher-gold underline underline-offset-4 decoration-2 decoration-asher-gold">
                  WE ARE EXPERTS IN
                </span>
                <span aria-hidden="true" className="text-white/40">
                  ·
                </span>
                <span className="text-slate-200">{activeSlide.group}</span>
              </div>

              <h2 className="mt-2.5 font-display text-xl sm:text-2xl lg:text-[1.8rem] font-extrabold text-white tracking-tight leading-[1.16] text-balance">
                {activeSlide.title}
              </h2>

              <p className="mt-2 text-sm text-slate-200/95 leading-relaxed">
                {activeSlide.description}
              </p>

              {/* Merged capability checklist */}
              <ul className="mt-3.5 rounded-lg bg-asher-navy-deep/75 border border-white/10 p-3.5 sm:p-4 space-y-1.5 text-[13px] sm:text-sm font-semibold text-white">
                {activeSlide.bullets.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check
                      className="h-4 w-4 text-asher-gold mt-0.5 shrink-0"
                      strokeWidth={2.8}
                      aria-hidden="true"
                    />
                    <span className="leading-snug">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 pt-4 border-t border-white/10">
              <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 w-full">
                <button
                  type="button"
                  onClick={() => onNavigate(activeSlide.targetPage)}
                  className="min-h-[44px] w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-2.5 text-[13.5px] sm:text-sm font-bold text-asher-navy-deep bg-asher-gold hover:bg-asher-gold-light rounded-md transition-colors cursor-pointer shadow-md whitespace-nowrap"
                >
                  <span>{activeSlide.ctaLabel}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={2.4} aria-hidden="true" />
                </button>
                {activeSlide.secondaryCta && (
                  <button
                    type="button"
                    onClick={() => onNavigate(activeSlide.secondaryCta!.page)}
                    className="min-h-[44px] w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-2.5 text-[13.5px] sm:text-sm font-bold text-asher-gold border border-asher-gold/65 hover:bg-asher-gold/10 rounded-md transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>{activeSlide.secondaryCta.label}</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
