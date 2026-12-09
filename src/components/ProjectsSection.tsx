import { useState, useEffect, useRef, type TouchEvent } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Building2,
  Camera,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Fan,
  FileText,
  Globe,
  HardHat,
  Layers,
  Leaf,
  Phone,
  Plug,
  TrendingDown,
  Truck,
  X,
  Zap,
} from 'lucide-react';
import {
  DELIVERED_PROJECTS,
  EV_CAPABILITY_BRIEF,
  PROJECTS_PAGE_CONTENT,
  PROJECT_SECTORS,
  getProjectEvaluationSpecs,
  type ProjectItem,
  type ProjectSectorId,
} from '../data/projectsData';
import { SITE_ASSETS } from '../data/nileHorizonData';
import { ResilientImage } from './ResilientImage';

interface ProjectsSectionProps {
  mode: 'page' | 'preview';
  onRequestProposal: (discipline?: string, note?: string) => void;
  onGoToContact: () => void;
  onOpenFullPage?: () => void;
  onOpenCapabilities?: () => void;
  onOpenSafety?: () => void;
  onBackHome?: () => void;
}

function SectorIcon({ id, className }: { id: ProjectSectorId; className?: string }) {
  switch (id) {
    case 'all':
      return <Layers className={className} aria-hidden="true" />;
    case 'hv-transmission':
      return <Zap className={className} aria-hidden="true" />;
    case 'substations-transformers':
      return <Building2 className={className} aria-hidden="true" />;
    case 'automation-controls':
      return <Cpu className={className} aria-hidden="true" />;
    case 'renewable-energy':
      return <Leaf className={className} aria-hidden="true" />;
    case 'mechanical-hvac':
      return <Fan className={className} aria-hidden="true" />;
    case 'fleet-ev-charging':
      return <Plug className={className} aria-hidden="true" />;
    case 'construction-steelwork':
      return <HardHat className={className} aria-hidden="true" />;
    case 'road-civil-works':
      return <Truck className={className} aria-hidden="true" />;
    case 'tower-telecom-works':
      return <Globe className={className} aria-hidden="true" />;
  }
}

interface CaseStudyCardProps {
  project: ProjectItem;
  onOpenLightbox: (project: ProjectItem, photoIndex: number) => void;
  onRequestProposal: (discipline: string, note: string) => void;
}

function ProjectCaseStudyCard({
  project,
  onOpenLightbox,
  onRequestProposal,
}: CaseStudyCardProps) {
  const [photoIdx, setPhotoIdx] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const totalPhotos = project.photos.length;
  const activePhoto = project.photos[photoIdx] ?? project.photos[0];
  const evalSpecs = getProjectEvaluationSpecs(project);

  const prevPhoto = () => setPhotoIdx((i) => (i - 1 + totalPhotos) % totalPhotos);
  const nextPhoto = () => setPhotoIdx((i) => (i + 1) % totalPhotos);

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    if (totalPhotos <= 1) return;
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (totalPhotos <= 1 || touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 36) return;
    if (delta < 0) nextPhoto();
    else prevPhoto();
  };

  return (
    <article className="group bg-asher-card border border-asher-gold/35 hover:border-asher-gold/75 rounded-xl overflow-hidden flex flex-col justify-between transition-colors duration-200 shadow-[0_12px_28px_rgba(3,10,20,0.42)]">
      <div className="flex flex-col flex-1">
        {/* Swipeable Photo Stage */}
        <div
          className="relative w-full aspect-[16/10] overflow-hidden bg-asher-navy-deep border-b border-asher-gold/20 select-none"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <button
            type="button"
            onClick={() => onOpenLightbox(project, photoIdx)}
            aria-label={`Inspect photo ${photoIdx + 1} of ${totalPhotos} for ${project.title}`}
            className="block h-full w-full cursor-zoom-in focus-visible:outline-2 focus-visible:outline-asher-gold"
          >
            <ResilientImage
              src={activePhoto.src}
              alt={`${project.title} — ${activePhoto.caption}`}
              fallbackLabel={project.title}
              className={`h-full w-full object-cover transition-transform duration-300 ${
                activePhoto.imageClassName ?? 'group-hover:scale-[1.03]'
              }`}
            />
          </button>

          {/* Top-Left Status Badge */}
          <span
            className={`pointer-events-none absolute top-2 left-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-sm text-[9.5px] font-mono font-bold tracking-wider uppercase shadow-md backdrop-blur-sm border ${
              project.statusTone === 'green'
                ? 'bg-emerald-950/90 text-emerald-300 border-emerald-400/50'
                : 'bg-amber-950/90 text-asher-gold border-asher-gold/60'
            }`}
          >
            {project.statusTone === 'green' ? (
              <Check className="h-3 w-3 stroke-[3]" aria-hidden="true" />
            ) : (
              <Zap className="h-3 w-3" aria-hidden="true" />
            )}
            <span>{project.statusLabel}</span>
          </span>

          {/* Top-Right Photo Counter Badge for multi-photo case studies */}
          {totalPhotos > 1 && (
            <span className="pointer-events-none absolute top-2.5 right-2.5 inline-flex items-center gap-1 px-2 py-1 rounded-sm bg-[#091524]/88 border border-white/20 text-[10px] font-mono font-bold text-white tabular-nums shadow-md backdrop-blur-sm">
              <Camera className="h-3 w-3 text-asher-gold" aria-hidden="true" />
              <span>
                {photoIdx + 1}/{totalPhotos}
              </span>
            </span>
          )}

          {/* Prev / Next arrows for multi-photo swipeable slider */}
          {totalPhotos > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  prevPhoto();
                }}
                aria-label={`Previous photo of ${project.title}`}
                className="absolute left-2 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full bg-[#091524]/80 hover:bg-asher-gold text-white hover:text-asher-navy border border-white/25 inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  nextPhoto();
                }}
                aria-label={`Next photo of ${project.title}`}
                className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full bg-[#091524]/80 hover:bg-asher-gold text-white hover:text-asher-navy border border-white/25 inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </>
          )}

          {/* Bottom bar: Photo provenance clarity (Verified Field Photo vs Representative Visual) & slide dots */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#091524]/95 via-[#091524]/75 to-transparent px-3 pt-6 pb-2 flex items-center justify-between gap-2">
            {project.verifiedBadge ? (
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold tracking-wider uppercase text-emerald-300 truncate">
                <CheckCircle2 className="h-3 w-3 text-emerald-400 shrink-0" aria-hidden="true" />
                <span className="truncate">{project.verifiedBadge}</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 font-mono text-[9.5px] font-medium tracking-wider uppercase text-slate-300/95 truncate">
                <Camera className="h-3 w-3 text-asher-gold/80 shrink-0" aria-hidden="true" />
                <span className="truncate">{project.photoProvenance}</span>
              </span>
            )}

            {totalPhotos > 1 && (
              <div className="pointer-events-auto flex items-center gap-1 shrink-0">
                {project.photos.map((photo, idx) => (
                  <button
                    key={photo.src + idx}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setPhotoIdx(idx);
                    }}
                    aria-label={`Show photo ${idx + 1}: ${photo.caption}`}
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${
                      idx === photoIdx
                        ? 'w-4 bg-asher-gold'
                        : 'w-1.5 bg-white/45 hover:bg-white/80'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Card Body */}
        <div className="p-5 flex flex-col flex-1">
          <div className="font-mono text-[10.5px] font-bold tracking-[0.14em] text-asher-gold uppercase">
            {project.sectorBadge}
          </div>
          <h3 className="mt-1 font-display text-[1.08rem] sm:text-lg font-extrabold tracking-tight text-white leading-snug">
            {project.title}
          </h3>

          {/* 2x2 Engineering Spec & Evaluation Strip */}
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
                {evalSpecs.technicalCapacity}
              </div>
            </div>
            <div className="px-2.5 py-2 border-r border-white/10 min-w-0">
              <div className="font-mono text-[9px] font-bold tracking-wider uppercase text-slate-400">
                Delivery Role
              </div>
              <div className="mt-0.5 text-[11px] font-semibold text-slate-100 leading-snug break-words">
                {evalSpecs.executionRole}
              </div>
            </div>
            <div className="px-2.5 py-2 min-w-0">
              <div className="font-mono text-[9px] font-bold tracking-wider uppercase text-slate-400">
                QA &amp; Safety Record
              </div>
              <div className="mt-0.5 text-[11px] font-semibold text-emerald-300 leading-snug break-words">
                {evalSpecs.completionRecord}
              </div>
            </div>
          </div>

          {/* 3 Punchy Executive Bullet Points */}
          <ul className="mt-4 space-y-2 text-[13px] text-slate-300 leading-snug flex-1">
            {project.bullets.map((bullet) => (
              <li key={bullet.label} className="flex items-start gap-2">
                <span
                  aria-hidden="true"
                  className="mt-1.5 h-1.5 w-1.5 rounded-full bg-asher-gold shrink-0"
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

      {/* Footer CTA */}
      <div className="px-5 pb-5 pt-1">
        <button
          type="button"
          onClick={() => onRequestProposal(project.disciplineOption, project.title)}
          className="w-full inline-flex items-center justify-between gap-2 px-4 py-2.5 text-xs font-bold text-asher-gold bg-asher-navy-deep/85 hover:bg-asher-gold hover:text-asher-navy border border-asher-gold/45 rounded-md transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-asher-gold"
        >
          <span>Request Similar Scope</span>
          <ArrowRight
            className="h-3.5 w-3.5 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </button>
      </div>
    </article>
  );
}

export function ProjectsSection({
  mode,
  onRequestProposal,
  onGoToContact,
  onOpenFullPage,
  onOpenCapabilities,
  onOpenSafety,
  onBackHome,
}: ProjectsSectionProps) {
  const [activeSector, setActiveSector] = useState<ProjectSectorId>('all');
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [lightboxState, setLightboxState] = useState<{
    project: ProjectItem;
    photoIndex: number;
  } | null>(null);

  useEffect(() => {
    if (!lightboxState) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxState(null);
      } else if (e.key === 'ArrowRight' && lightboxState.project.photos.length > 1) {
        setLightboxState((prev) =>
          prev
            ? {
                ...prev,
                photoIndex: (prev.photoIndex + 1) % prev.project.photos.length,
              }
            : null
        );
      } else if (e.key === 'ArrowLeft' && lightboxState.project.photos.length > 1) {
        setLightboxState((prev) =>
          prev
            ? {
                ...prev,
                photoIndex:
                  (prev.photoIndex - 1 + prev.project.photos.length) %
                  prev.project.photos.length,
              }
            : null
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxState]);

  const constructionSectorIds: ProjectSectorId[] = [
    'construction-steelwork',
    'road-civil-works',
    'tower-telecom-works',
  ];

  // Featured flagship projects shown first when "All Works" is active
  const featuredProjects = DELIVERED_PROJECTS.filter((p) => p.featured).slice(0, 6);

  const orderedProjects = [...DELIVERED_PROJECTS].sort((a, b) => {
    const aIdx = PROJECT_SECTORS.findIndex((s) => s.id === a.sectorId);
    const bIdx = PROJECT_SECTORS.findIndex((s) => s.id === b.sectorId);
    return aIdx - bIdx;
  });

  const filteredProjects =
    activeSector === 'all'
      ? orderedProjects
      : orderedProjects.filter((p) => p.sectorId === activeSector);

  // Step 3: Default to 6 Featured Projects on "All Works" to stop scroll fatigue;
  // tapping any category tab instantly shows all projects in that discipline.
  const visibleProjects =
    activeSector !== 'all'
      ? filteredProjects
      : showAllProjects
        ? orderedProjects
        : featuredProjects;

  return (
    <div id="projects" className="bg-asher-navy text-white">
      {/* Full-page Hero */}
      {mode === 'page' && (
        <section className="relative min-h-[420px] lg:min-h-[490px] flex items-center overflow-hidden pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-18">
          <div className="absolute inset-0 grid grid-cols-1 md:grid-cols-2">
            <ResilientImage
              src="/assets/extracted/projects/multi_storey_slab_formwork.jpg"
              alt="Multi-storey civil building construction and formwork works"
              fallbackLabel="Construction Works"
              priority
              className="h-full w-full object-cover object-center"
            />
            <ResilientImage
              src={SITE_ASSETS.heroBackdrop}
              alt="High-voltage electrical substation infrastructure"
              fallbackLabel="Electromechanical Works"
              priority
              className="hidden md:block h-full w-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-[#0e5a8d]/84 via-[#1f6da3]/58 to-asher-navy"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#0e4e7c]/82 via-[#155b8d]/42 to-[#0e4e7c]/55"
            />
          </div>

          <div className="relative z-10 mx-auto w-full max-w-[1220px] px-5 sm:px-8">
            {onBackHome && (
              <button
                type="button"
                onClick={onBackHome}
                className="mb-5 inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-asher-gold hover:text-white transition-colors cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back to Home</span>
              </button>
            )}

            <div className="max-w-3xl">
              <p className="inline-flex items-center gap-2 font-display text-xs sm:text-sm font-bold tracking-widest text-asher-gold uppercase mb-2.5">
                <Layers className="h-4 w-4" aria-hidden="true" />
                <span>{PROJECTS_PAGE_CONTENT.kicker}</span>
              </p>
              <h1 className="font-display font-extrabold tracking-tight text-[clamp(2.2rem,5vw,3.8rem)] leading-[1.06]">
                <span className="text-white">{PROJECTS_PAGE_CONTENT.headlineLead}</span>{' '}
                <span className="text-asher-gold">{PROJECTS_PAGE_CONTENT.headlineAccent}</span>
              </h1>
              <div className="mt-4 h-[3px] w-24 bg-asher-gold" aria-hidden="true" />
              <p className="mt-5 text-base sm:text-lg text-white/92 leading-relaxed max-w-[58ch]">
                {PROJECTS_PAGE_CONTENT.description}
              </p>

              <div className="mt-7 flex flex-col sm:flex-row sm:items-center gap-3.5 max-w-md sm:max-w-none">
                <button
                  type="button"
                  onClick={() => onRequestProposal(undefined, 'Project Portfolio Proposal Request')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-asher-navy bg-asher-gold hover:bg-asher-gold-light rounded-md transition-colors cursor-pointer shadow-md whitespace-nowrap"
                >
                  <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{PROJECTS_PAGE_CONTENT.primaryCta}</span>
                </button>
                <button
                  type="button"
                  onClick={onGoToContact}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-asher-gold border-2 border-asher-gold bg-asher-navy/35 hover:bg-asher-gold hover:text-asher-navy rounded-md transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{PROJECTS_PAGE_CONTENT.secondaryCta}</span>
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Main Portfolio Band */}
      <section className="asher-blueprint-bg border-t border-white/10 py-14 lg:py-22">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          {/* Preview-mode header when shown inline on the Home page */}
          {mode === 'preview' && (
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
              <div className="max-w-3xl">
                <p className="inline-flex items-center gap-2 font-display text-xs sm:text-sm font-bold tracking-widest text-asher-gold uppercase mb-2">
                  <Layers className="h-4 w-4" aria-hidden="true" />
                  <span>{PROJECTS_PAGE_CONTENT.kicker}</span>
                </p>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.7rem] font-extrabold tracking-tight leading-[1.1]">
                  <span className="text-white">{PROJECTS_PAGE_CONTENT.headlineLead}</span>{' '}
                  <span className="text-asher-gold">{PROJECTS_PAGE_CONTENT.headlineAccent}</span>
                </h2>
                <div className="mt-4 h-[3px] w-24 bg-asher-gold" aria-hidden="true" />
                <p className="mt-5 text-base text-slate-200 leading-relaxed max-w-[64ch]">
                  {PROJECTS_PAGE_CONTENT.description}
                </p>
              </div>

              {onOpenFullPage && (
                <button
                  type="button"
                  onClick={onOpenFullPage}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-asher-navy bg-asher-gold hover:bg-asher-gold-light rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start lg:self-end"
                >
                  <span>EXPLORE ALL PROJECTS</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          )}

          {/* 3 Interactive Dark-Navy KPI Metric Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
            {PROJECTS_PAGE_CONTENT.stats.map((stat, idx) => {
              const handleStatClick = () => {
                if (idx === 0) {
                  setActiveSector('all');
                  setShowAllProjects(true);
                  requestAnimationFrame(() => {
                    document
                      .getElementById('projects-gallery')
                      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  });
                } else if (idx === 1) {
                  if (onOpenCapabilities) {
                    onOpenCapabilities();
                  } else {
                    document
                      .getElementById('project-categories')
                      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }
                } else if (onOpenSafety) {
                  onOpenSafety();
                }
              };

              return (
                <button
                  key={stat.label}
                  type="button"
                  onClick={handleStatClick}
                  className="group bg-asher-card hover:bg-asher-navy-deep border border-asher-gold/40 hover:border-asher-gold rounded-xl px-5 py-5 text-left w-full cursor-pointer transition-all duration-150 hover:-translate-y-0.5 active:scale-[0.99] shadow-[0_10px_24px_rgba(3,10,20,0.4)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-asher-gold"
                >
                  <div className="flex items-center gap-4 min-w-0 h-full">
                    <div className="h-11 w-11 rounded-md bg-asher-navy-deep border border-asher-gold/40 group-hover:border-asher-gold flex items-center justify-center shrink-0 transition-colors">
                      {idx === 0 ? (
                        <HardHat className="h-5 w-5 text-asher-gold" aria-hidden="true" />
                      ) : idx === 1 ? (
                        <Layers className="h-5 w-5 text-asher-gold" aria-hidden="true" />
                      ) : (
                        <TrendingDown className="h-5 w-5 text-asher-gold" aria-hidden="true" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <div className="font-mono text-3xl sm:text-4xl font-extrabold text-asher-gold tabular-nums leading-none">
                        {stat.value}
                      </div>
                      <div className="mt-1.5 text-xs sm:text-sm font-semibold text-slate-100 leading-snug">
                        {stat.label}
                      </div>
                      <div className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold tracking-wider uppercase text-asher-gold/90 group-hover:text-asher-gold">
                        <span>{stat.actionLabel}</span>
                        {idx === 0 ? (
                          <ArrowDown
                            className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5"
                            aria-hidden="true"
                          />
                        ) : (
                          <ArrowRight
                            className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        )}
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Instant-Filter Work Category Bar */}
          <div id="project-categories" className="mt-12 scroll-mt-28">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div>
                <p className="font-mono text-xs sm:text-sm font-bold tracking-widest text-asher-gold uppercase">
                  {activeSector === 'all'
                    ? showAllProjects
                      ? `ALL FLAGSHIP CASE STUDIES (${DELIVERED_PROJECTS.length})`
                      : `FEATURED FLAGSHIP PROJECTS (6 OF ${DELIVERED_PROJECTS.length})`
                    : (PROJECT_SECTORS.find((s) => s.id === activeSector)?.label ?? 'SELECTED CATEGORY')}
                </p>
                {activeSector === 'all' && !showAllProjects && (
                  <p className="mt-1 text-xs text-slate-300">
                    Swipe multi-photo cards to see project stages, or filter by engineering discipline.
                  </p>
                )}
              </div>
              {activeSector !== 'all' && (
                <button
                  type="button"
                  onClick={() => setActiveSector('all')}
                  className="text-xs font-semibold text-slate-300 hover:text-asher-gold underline underline-offset-4 cursor-pointer"
                >
                  Back to Featured
                </button>
              )}
            </div>

            <div
              role="tablist"
              aria-label="Filter projects by technical sector"
              className="space-y-4"
            >
              {[
                {
                  groupLabel: null as string | null,
                  sectors: PROJECT_SECTORS.filter((s) => s.id === 'all'),
                },
                {
                  groupLabel: 'Division 1 · Construction Works (3)',
                  sectors: PROJECT_SECTORS.filter((s) =>
                    constructionSectorIds.includes(s.id)
                  ),
                },
                {
                  groupLabel: 'Division 2 · Electromechanical Works (6)',
                  sectors: PROJECT_SECTORS.filter(
                    (s) => s.id !== 'all' && !constructionSectorIds.includes(s.id)
                  ),
                },
              ].map((group) => (
                <div key={group.groupLabel ?? 'all'}>
                  {group.groupLabel && (
                    <p className="text-[11px] font-bold tracking-widest uppercase text-asher-gold/90 mb-2">
                      {group.groupLabel}
                    </p>
                  )}
                  <div className="flex flex-wrap gap-2">
                    {group.sectors.map((sector) => {
                      const isActive = activeSector === sector.id;
                      return (
                        <button
                          key={sector.id}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          onClick={() => setActiveSector(sector.id)}
                          className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-bold rounded-md border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-asher-gold ${
                            isActive
                              ? 'bg-asher-gold text-asher-navy border-asher-gold shadow-md'
                              : 'bg-asher-card text-slate-100 border-white/15 hover:border-asher-gold/70 hover:text-asher-gold'
                          }`}
                        >
                          <SectorIcon
                            id={sector.id}
                            className={`h-4 w-4 shrink-0 ${
                              isActive ? 'text-asher-navy' : 'text-asher-gold'
                            }`}
                          />
                          <span className="whitespace-nowrap">{sector.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Executive Multi-Photo Case Study Cards Grid */}
          {visibleProjects.length > 0 ? (
            <div
              id="projects-gallery"
              className="mt-9 scroll-mt-28 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 items-stretch"
            >
              {visibleProjects.map((project) => (
                <ProjectCaseStudyCard
                  key={project.id}
                  project={project}
                  onOpenLightbox={(p, idx) =>
                    setLightboxState({ project: p, photoIndex: idx })
                  }
                  onRequestProposal={(discipline, note) =>
                    onRequestProposal(discipline, note)
                  }
                />
              ))}
            </div>
          ) : (
            <div
              id="projects-gallery"
              className="mt-9 scroll-mt-28 bg-asher-card border border-asher-gold/40 rounded-xl p-6 sm:p-9 max-w-3xl"
            >
              <div className="inline-flex items-center gap-2 font-mono text-[11px] font-bold tracking-[0.16em] text-asher-gold uppercase">
                <Plug className="h-4 w-4" aria-hidden="true" />
                <span>{EV_CAPABILITY_BRIEF.badge}</span>
              </div>
              <h3 className="mt-2 font-display text-2xl font-extrabold text-white leading-snug">
                {EV_CAPABILITY_BRIEF.title}
              </h3>
              <p className="mt-1.5 text-xs font-mono text-asher-gold/90">
                {EV_CAPABILITY_BRIEF.subtitle}
              </p>
              <p className="mt-4 text-sm sm:text-base text-slate-200 leading-relaxed">
                {EV_CAPABILITY_BRIEF.description}
              </p>
              <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-slate-200">
                {EV_CAPABILITY_BRIEF.scopes.map((scope) => (
                  <li key={scope} className="flex items-start gap-2">
                    <CheckCircle2
                      className="h-4 w-4 text-asher-gold mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{scope}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <button
                  type="button"
                  onClick={() =>
                    onRequestProposal(
                      EV_CAPABILITY_BRIEF.disciplineOption,
                      'EV Charging & Fleet Electrification Brief'
                    )
                  }
                  className="inline-flex items-center gap-2 px-5 py-3 text-xs sm:text-sm font-bold text-asher-navy bg-asher-gold hover:bg-asher-gold-light rounded-md transition-colors cursor-pointer"
                >
                  <span>Request EV Infrastructure Brief</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}

          {/* Expand / Collapse Controls (Stops Scroll Fatigue on both page & preview modes) */}
          {activeSector === 'all' && !showAllProjects && (
            <div className="mt-11 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => setShowAllProjects(true)}
                className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-bold text-asher-navy bg-asher-gold hover:bg-asher-gold-light rounded-md transition-colors cursor-pointer shadow-lg"
              >
                <span>View All Projects ({DELIVERED_PROJECTS.length})</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </button>
              {mode === 'preview' && onOpenFullPage && (
                <button
                  type="button"
                  onClick={onOpenFullPage}
                  className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-bold text-asher-gold border-2 border-asher-gold hover:bg-asher-gold hover:text-asher-navy rounded-md transition-colors cursor-pointer"
                >
                  <span>OPEN PROJECTS PAGE</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          )}

          {activeSector === 'all' && showAllProjects && (
            <div className="mt-10 flex justify-center">
              <button
                type="button"
                onClick={() => {
                  setShowAllProjects(false);
                  document
                    .getElementById('projects-gallery')
                    ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="px-6 py-2.5 text-xs font-bold tracking-wider uppercase text-asher-gold border border-asher-gold/60 hover:bg-asher-gold/10 rounded-md transition-colors cursor-pointer"
              >
                Show 6 Featured Projects
              </button>
            </div>
          )}

          {/* Bottom CTA Band */}
          <div className="mt-16 asher-gold-band rounded-xl p-8 sm:p-12 text-asher-navy shadow-2xl">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="max-w-2xl">
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-asher-navy">
                  {PROJECTS_PAGE_CONTENT.bottomCta.title}
                </h3>
                <p className="mt-3 text-base text-asher-navy/90 font-medium leading-relaxed">
                  {PROJECTS_PAGE_CONTENT.bottomCta.body}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onRequestProposal(undefined, 'Similar Project Scope Inquiry')}
                className="inline-flex items-center justify-center gap-2 px-7 py-4 text-sm font-bold text-asher-gold bg-asher-navy hover:bg-asher-navy-deep rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 shadow-lg"
              >
                <span>{PROJECTS_PAGE_CONTENT.bottomCta.cta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Multi-Photo Lightbox Modal */}
      {lightboxState && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-asher-navy-deep/92 backdrop-blur-xs"
          onClick={() => setLightboxState(null)}
        >
          <div
            className="bg-asher-card border border-asher-gold/50 rounded-xl max-w-3xl w-full overflow-hidden shadow-2xl max-h-[92vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 px-5 py-4 bg-asher-navy-deep border-b border-white/10">
              <div className="min-w-0">
                <div className="font-mono text-[11px] font-bold tracking-widest text-asher-gold uppercase">
                  {lightboxState.project.sectorBadge} · {lightboxState.project.location} ·{' '}
                  {lightboxState.project.scale}
                </div>
                <h4
                  id="lightbox-title"
                  className="mt-0.5 font-display text-lg font-extrabold text-white"
                >
                  {lightboxState.project.title}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setLightboxState(null)}
                aria-label="Close photo viewer"
                className="h-9 w-9 inline-flex items-center justify-center rounded-md text-slate-300 hover:text-white hover:bg-white/10 cursor-pointer shrink-0"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative bg-black flex items-center justify-center">
              <img
                src={lightboxState.project.photos[lightboxState.photoIndex]?.src}
                alt={lightboxState.project.photos[lightboxState.photoIndex]?.caption}
                className="w-full max-h-[55vh] object-contain mx-auto"
              />
              {lightboxState.project.photos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxState((prev) =>
                        prev
                          ? {
                              ...prev,
                              photoIndex:
                                (prev.photoIndex - 1 + prev.project.photos.length) %
                                prev.project.photos.length,
                            }
                          : null
                      )
                    }
                    aria-label="Previous gallery photo"
                    className="absolute left-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-asher-navy-deep/85 hover:bg-asher-gold text-white hover:text-asher-navy border border-white/25 inline-flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxState((prev) =>
                        prev
                          ? {
                              ...prev,
                              photoIndex:
                                (prev.photoIndex + 1) % prev.project.photos.length,
                            }
                          : null
                      )
                    }
                    aria-label="Next gallery photo"
                    className="absolute right-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-asher-navy-deep/85 hover:bg-asher-gold text-white hover:text-asher-navy border border-white/25 inline-flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            <div className="p-5 overflow-y-auto flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-2 min-w-0">
                <p className="font-mono text-[11px] font-bold text-asher-gold uppercase">
                  Photo {lightboxState.photoIndex + 1} of{' '}
                  {lightboxState.project.photos.length} —{' '}
                  {lightboxState.project.photos[lightboxState.photoIndex]?.caption}
                </p>
                <ul className="space-y-1 text-xs sm:text-sm text-slate-200">
                  {lightboxState.project.bullets.map((b) => (
                    <li key={b.label}>
                      <strong className="text-white">{b.label}:</strong> {b.text}
                    </li>
                  ))}
                </ul>
              </div>
              <button
                type="button"
                onClick={() => {
                  const p = lightboxState.project;
                  setLightboxState(null);
                  onRequestProposal(p.disciplineOption, p.title);
                }}
                className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 text-xs font-bold text-asher-navy bg-asher-gold hover:bg-asher-gold-light rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Inquire</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
