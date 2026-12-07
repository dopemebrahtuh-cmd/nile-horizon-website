import { useState, useEffect, useCallback, useRef, type TouchEvent } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { ResilientImage } from './ResilientImage';
import type { PageId } from './Header';

interface ExpertiseSlide {
  id: string;
  group: 'CONSTRUCTION WORKS' | 'ELECTROMECHANICAL WORKS';
  title: string;
  description: string;
  image: string;
  alt: string;
  targetPage: PageId;
}

const SLIDES: ExpertiseSlide[] = [
  {
    id: 'building-construction',
    group: 'CONSTRUCTION WORKS',
    title: 'Building & Commercial Construction',
    description:
      'Turnkey reinforced concrete structures, multi-storey frames, commercial envelopes, and industrial steelwork engineered to lasting quality standards.',
    image: '/assets/extracted/projects/multi_storey_slab_formwork.jpg',
    alt: 'Multi-storey commercial building slab formwork and structural construction',
    targetPage: 'projects',
  },
  {
    id: 'road-bridge-civil',
    group: 'CONSTRUCTION WORKS',
    title: 'Road, Bridge & Civil Infrastructure',
    description:
      'Urban roads, highways, asphalt surfacing, box culverts, bridges, drainage systems, and bulk earthworks built safely and on schedule.',
    image: '/assets/extracted/projects/urban_road_completion.jpg',
    alt: 'Completed urban asphalt road and civil drainage infrastructure',
    targetPage: 'projects',
  },
  {
    id: 'transmission-distribution',
    group: 'ELECTROMECHANICAL WORKS',
    title: 'Transmission & Distribution Construction',
    description:
      'High-voltage and medium-voltage transmission corridors, pylon erection, line stringing, and street lighting networks powering communities.',
    image: '/assets/extracted/cap_hv_tower.jpg',
    alt: 'High-voltage electrical transmission tower and overhead lines',
    targetPage: 'projects',
  },
  {
    id: 'substations-transformers',
    group: 'ELECTROMECHANICAL WORKS',
    title: 'Substations & Transformer Systems',
    description:
      'Grid substation builds, power transformer installation, testing, commissioning, and surge protection across utility networks.',
    image: '/assets/extracted/projects/sebeta_2_substation.jpg',
    alt: 'Sebeta 2 electrical substation equipment and transformers',
    targetPage: 'projects',
  },
  {
    id: 'solar-renewable',
    group: 'ELECTROMECHANICAL WORKS',
    title: 'Solar & Renewable Energy Systems',
    description:
      'Dedicated solar design, installation, hybrid smart-grid integration, and clean energy infrastructure built for long-term reliability.',
    image: '/assets/extracted/cap_renewable.jpg',
    alt: 'Solar and renewable energy power installation',
    targetPage: 'projects',
  },
  {
    id: 'low-current-automation',
    group: 'ELECTROMECHANICAL WORKS',
    title: 'Low-Current, Automation & HVAC Systems',
    description:
      'Expert switchgear lineups, SCADA controls, low-current building systems, EV charging hubs, and commercial HVAC plant engineering.',
    image: '/assets/extracted/cap_automation.jpg',
    alt: 'Electrical automation, instrumentation, and SCADA control systems',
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
    const timer = window.setInterval(nextSlide, 5500);
    return () => window.clearInterval(timer);
  }, [paused, nextSlide]);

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

  const activeSlide = SLIDES[activeIndex];

  return (
    <section
      aria-label="Core engineering expertise showcase"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="bg-asher-navy-deep border-y border-white/10 py-14 sm:py-18 lg:py-20"
    >
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        <div className="rounded-2xl overflow-hidden bg-asher-card border border-asher-gold/30 shadow-[0_24px_54px_rgba(3,10,20,0.55)] grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Un-zoomed crisp photo frame (top on mobile, right on desktop) */}
          <div className="relative lg:col-span-7 lg:order-2 bg-[#0a1626] flex items-center justify-center overflow-hidden aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:min-h-[420px]">
            {SLIDES.map((slide, index) => (
              <div
                key={slide.id}
                aria-hidden={index !== activeIndex}
                className={`absolute inset-0 flex items-center justify-center transition-opacity duration-500 ease-out ${
                  index === activeIndex ? 'opacity-100' : 'opacity-0 pointer-events-none'
                }`}
              >
                <ResilientImage
                  src={slide.image}
                  alt={slide.alt}
                  fallbackLabel={slide.title}
                  className="h-full w-full object-contain bg-[#0a1626]"
                />
              </div>
            ))}

            {/* Subtle left/right arrows over photo edges */}
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous expertise slide"
              className="absolute left-3 top-1/2 -translate-y-1/2 z-10 h-10 w-10 rounded-full bg-asher-navy-deep/80 border border-white/20 hover:border-asher-gold text-white hover:text-asher-gold inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next expertise slide"
              className="absolute right-3 top-1/2 -translate-y-1/2 z-10 h-10 w-10 rounded-full bg-asher-navy-deep/80 border border-white/20 hover:border-asher-gold text-white hover:text-asher-gold inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>

            <span className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded bg-asher-navy-deep/85 border border-asher-gold/40 font-mono text-[11px] font-semibold tracking-wider text-asher-gold">
              {String(activeIndex + 1).padStart(2, '0')} / {String(SLIDES.length).padStart(2, '0')}
            </span>
          </div>

          {/* Text & LEARN MORE CTA (bottom on mobile, left on desktop) */}
          <div className="lg:col-span-5 lg:order-1 p-7 sm:p-10 lg:p-11 flex flex-col justify-between">
            <div>
              <p className="font-mono text-xs font-semibold tracking-widest uppercase text-asher-gold underline underline-offset-4 decoration-2 decoration-asher-gold">
                WE ARE EXPERTS IN
              </p>
              <p className="mt-3 font-mono text-[11px] font-medium tracking-widest uppercase text-slate-300/80">
                {activeSlide.group}
              </p>

              <h2 className="mt-3 font-display text-2xl sm:text-3xl lg:text-[2.1rem] font-extrabold text-white tracking-tight leading-[1.14] text-balance">
                {activeSlide.title}
              </h2>

              <p className="mt-4 text-sm sm:text-base text-slate-200/90 leading-relaxed font-light">
                {activeSlide.description}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-white/10">
              <button
                type="button"
                onClick={() => onNavigate(activeSlide.targetPage)}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-bold tracking-wider uppercase text-asher-navy-deep bg-asher-gold hover:bg-asher-gold-light rounded-md transition-colors cursor-pointer shadow-md"
              >
                <span>Learn More</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={2.4} aria-hidden="true" />
              </button>

              <div className="flex items-center gap-2" role="tablist" aria-label="Choose a slide">
                {SLIDES.map((slide, index) => {
                  const isActive = index === activeIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Slide ${index + 1}: ${slide.title}`}
                      onClick={() => setActiveIndex(index)}
                      className={`h-2.5 w-2.5 rounded-full border transition-all cursor-pointer ${
                        isActive
                          ? 'bg-asher-gold border-asher-gold w-6'
                          : 'bg-transparent border-white/60 hover:border-asher-gold'
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
