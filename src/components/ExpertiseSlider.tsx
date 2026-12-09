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
    shortTab: '01 · Civil Works',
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
    targetPage: 'projects',
  },
  {
    id: 'electromechanical-power-support',
    shortTab: '02 · Electromech',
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
    ctaLabel: 'View Power Capabilities',
    image: '/assets/extracted/projects/grid_substation_build.jpg',
    alt: 'High-voltage substation power transformer bay and outdoor switchgear installation',
    targetPage: 'capabilities',
  },
  {
    id: 'projects-telecom-hse',
    shortTab: '03 · Projects & HSE',
    group: 'FLAGSHIP WORKS & HSE',
    title: 'Telecom Towers, Flagship Sites & Quality',
    description:
      'Field-proven subcontracting and civil delivery executed to ISO 9001 & ISO 45001 standards, with completion documentation available for tender review.',
    bullets: [
      'Sebeta 2 Substation Subcontracting',
      'HV Corridor Support (up to 400kV)',
      'Multi-Storey RC & Steel Frames',
      'Lattice Telecom Towers & Masts',
      'Strict HSE Compliance & Daily PTHA',
    ],
    ctaLabel: 'View Project Portfolio',
    secondaryCta: { label: 'HSE Standards', page: 'safety' },
    image: '/assets/extracted/cap_automation.jpg',
    alt: 'Electrical automation, instrumentation, and SCADA control systems',
    targetPage: 'projects',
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
      className="asher-blueprint-bg border-y border-white/10 py-8 sm:py-12 lg:py-14"
    >
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        {/* Quick category switcher tabs */}
        <div
          role="tablist"
          aria-label="Core capability categories"
          className="mb-4 flex flex-wrap items-center gap-1.5 sm:gap-2"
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
                className={`px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-md font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-normal sm:tracking-wider whitespace-nowrap border transition-colors cursor-pointer ${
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

        <div className="rounded-2xl overflow-hidden bg-asher-card border border-asher-gold/35 shadow-[0_20px_46px_rgba(3,10,20,0.52)] grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Crisp photo frame (top on mobile, right on desktop) */}
          <div className="relative lg:col-span-6 lg:order-2 bg-[#0a1626] flex items-center justify-center overflow-hidden aspect-[16/10] lg:aspect-auto lg:min-h-[400px]">
            {SLIDES.map((slide, index) => (
              <div
                key={slide.id}
                aria-hidden={index !== activeIndex}
                className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ease-out ${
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

            {/* Left/right arrows over photo edges */}
            <button
              type="button"
              onClick={() => {
                prevSlide();
                setPaused(true);
              }}
              aria-label="Previous expertise slide"
              className="absolute left-2.5 top-1/2 -translate-y-1/2 z-10 h-9 w-9 rounded-full bg-asher-navy-deep/85 border border-white/20 hover:border-asher-gold text-white hover:text-asher-gold inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-4.5 w-4.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => {
                nextSlide();
                setPaused(true);
              }}
              aria-label="Next expertise slide"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 z-10 h-9 w-9 rounded-full bg-asher-navy-deep/85 border border-white/20 hover:border-asher-gold text-white hover:text-asher-gold inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="h-4.5 w-4.5" aria-hidden="true" />
            </button>

            <span className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded bg-asher-navy-deep/85 border border-asher-gold/40 font-mono text-[11px] font-semibold tracking-wider text-asher-gold">
              {String(activeIndex + 1).padStart(2, '0')} / {String(SLIDES.length).padStart(2, '0')}
            </span>
          </div>

          {/* Merged checklist bullets, title & CTA (bottom on mobile, left on desktop) */}
          <div className="lg:col-span-6 lg:order-1 p-5 sm:p-7 lg:p-9 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11px] font-semibold tracking-widest uppercase">
                <span className="text-asher-gold underline underline-offset-4 decoration-2 decoration-asher-gold">
                  WE ARE EXPERTS IN
                </span>
                <span aria-hidden="true" className="text-white/30">
                  ·
                </span>
                <span className="text-slate-300/85">{activeSlide.group}</span>
              </div>

              <h2 className="mt-2.5 font-display text-xl sm:text-2xl lg:text-[1.85rem] font-extrabold text-white tracking-tight leading-[1.16] text-balance">
                {activeSlide.title}
              </h2>

              <p className="mt-2.5 text-sm text-slate-200/90 leading-relaxed">
                {activeSlide.description}
              </p>

              {/* Merged capability checklist */}
              <ul className="mt-4 rounded-lg bg-asher-navy-deep/75 border border-white/10 p-3.5 sm:p-4 space-y-2 text-[13px] sm:text-sm font-semibold text-white">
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

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/10">
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => onNavigate(activeSlide.targetPage)}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs sm:text-sm font-bold tracking-wide uppercase text-asher-navy-deep bg-asher-gold hover:bg-asher-gold-light rounded-md transition-colors cursor-pointer shadow-md"
                >
                  <span>{activeSlide.ctaLabel}</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={2.4} aria-hidden="true" />
                </button>
                {activeSlide.secondaryCta && (
                  <button
                    type="button"
                    onClick={() => onNavigate(activeSlide.secondaryCta!.page)}
                    className="inline-flex items-center gap-1 px-3.5 py-2.5 text-xs font-bold uppercase tracking-wide text-asher-gold border border-asher-gold/55 hover:bg-asher-gold/10 rounded-md transition-colors cursor-pointer"
                  >
                    <span>{activeSlide.secondaryCta.label}</span>
                  </button>
                )}
              </div>

              <div className="flex items-center gap-1.5" aria-hidden="true">
                {SLIDES.map((slide, index) => (
                  <span
                    key={slide.id}
                    className={`h-2 rounded-full border transition-all ${
                      index === activeIndex
                        ? 'bg-asher-gold border-asher-gold w-6'
                        : 'bg-transparent border-white/50 w-2'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
