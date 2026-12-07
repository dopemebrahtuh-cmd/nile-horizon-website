import { useState, useEffect } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowUpRight,
  Building2,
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
  PROJECTS_PAGE_CONTENT,
  PROJECT_SECTORS,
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
  const [showAllInPreview, setShowAllInPreview] = useState(false);
  const [lightboxProject, setLightboxProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!lightboxProject) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxProject(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxProject]);

  const constructionSectorIds: ProjectSectorId[] = [
    'construction-steelwork',
    'road-civil-works',
    'tower-telecom-works',
  ];

  const orderedProjects = [...DELIVERED_PROJECTS].sort((a, b) => {
    const aIdx = PROJECT_SECTORS.findIndex((s) => s.id === a.sectorId);
    const bIdx = PROJECT_SECTORS.findIndex((s) => s.id === b.sectorId);
    return aIdx - bIdx;
  });

  const filteredProjects =
    activeSector === 'all'
      ? orderedProjects
      : orderedProjects.filter((p) => p.sectorId === activeSector);

  const visibleProjects =
    mode === 'page' || showAllInPreview || activeSector !== 'all'
      ? filteredProjects
      : filteredProjects.slice(0, 6);


  return (
    <div id="projects" className="bg-asher-navy text-white">
      {/* Subpage Hero matching Asher Power's blue-tinted full-bleed subpage header */}
      {mode === 'page' && (
        <section className="relative min-h-[480px] lg:min-h-[540px] flex items-center overflow-hidden pt-28 pb-16 lg:pt-32 lg:pb-20">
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
                className="mb-6 inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-asher-gold hover:text-white transition-colors cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back to Home</span>
              </button>
            )}

            <div className="max-w-3xl">
              <p className="inline-flex items-center gap-2 font-display text-xs sm:text-sm font-bold tracking-widest text-asher-gold uppercase mb-3">
                <Layers className="h-4 w-4" aria-hidden="true" />
                <span>{PROJECTS_PAGE_CONTENT.kicker}</span>
              </p>
              <h1 className="font-display font-extrabold tracking-tight text-[clamp(2.5rem,5vw,4rem)] leading-[1.06]">
                <span className="text-white">{PROJECTS_PAGE_CONTENT.headlineLead}</span>{' '}
                <span className="text-asher-gold">{PROJECTS_PAGE_CONTENT.headlineAccent}</span>
              </h1>
              <div className="mt-4 h-[3px] w-24 bg-asher-gold" aria-hidden="true" />
              <p className="mt-6 text-base sm:text-lg text-white/92 leading-relaxed max-w-[60ch]">
                {PROJECTS_PAGE_CONTENT.description}
              </p>

              {/* Asher Power solid gold + outlined gold CTAs */}
              <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5 max-w-md sm:max-w-none">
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

      {/* Main Portfolio Band on Asher Power dark blueprint grid */}
      <section className="asher-blueprint-bg border-t border-white/10 py-16 lg:py-24">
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
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          )}

          {/* 3 Interactive Gold-Framed KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-6">
            {PROJECTS_PAGE_CONTENT.stats.map((stat, idx) => {
              const handleStatClick = () => {
                if (idx === 0) {
                  setActiveSector('all');
                  if (mode === 'preview') setShowAllInPreview(true);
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
                  className="group asher-gold-frame rounded-xl p-3.5 sm:p-4 text-left w-full cursor-pointer transition-transform duration-150 hover:-translate-y-0.5 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-asher-gold"
                >
                  <div className="bg-asher-card group-hover:bg-asher-navy-deep transition-colors rounded-lg px-5 py-5 flex items-center justify-between gap-3 border border-white/10 group-hover:border-asher-gold/50 h-full">
                    <div className="flex items-center gap-4 min-w-0">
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
                        <div className="mt-1.5 text-xs sm:text-sm font-semibold text-slate-200 leading-snug">
                          {stat.label}
                        </div>
                        <div className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold tracking-wider uppercase text-asher-gold/90 group-hover:text-asher-gold">
                          <span>{stat.actionLabel}</span>
                          {idx === 0 ? (
                            <ArrowDown className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
                          ) : (
                            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Work Category Filter Bar (Asher Power rectangular gold/navy buttons) */}
          <div id="project-categories" className="mt-12 scroll-mt-28">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <p className="font-mono text-xs sm:text-sm font-bold tracking-widest text-asher-gold uppercase">
                {activeSector === 'all'
                  ? 'ALL WORK CATEGORIES'
                  : (PROJECT_SECTORS.find((s) => s.id === activeSector)?.label ?? 'SELECTED CATEGORY')}
              </p>
              {activeSector !== 'all' && (
                <button
                  type="button"
                  onClick={() => setActiveSector('all')}
                  className="text-xs font-semibold text-slate-300 hover:text-asher-gold underline underline-offset-4 cursor-pointer"
                >
                  Reset filter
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
                  groupLabel: 'Construction Works',
                  sectors: PROJECT_SECTORS.filter((s) =>
                    constructionSectorIds.includes(s.id)
                  ),
                },
                {
                  groupLabel: 'Electromechanical Works',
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
                  <div className="flex flex-wrap gap-2.5">
                    {group.sectors.map((sector) => {
                      const isActive = activeSector === sector.id;
                      return (
                        <button
                          key={sector.id}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          onClick={() => setActiveSector(sector.id)}
                          className={`inline-flex items-center gap-2 px-3.5 py-2.5 text-xs sm:text-sm font-bold rounded-md border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-asher-gold ${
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

          {/* Project Cards Grid — Asher Power signature gold-framed outer cards + deep navy inset descriptions */}
          <div id="projects-gallery" className="mt-10 scroll-mt-28 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 items-stretch">
            {visibleProjects.map((project) => (
              <article
                key={project.id}
                className="group asher-gold-frame rounded-xl p-4 sm:p-5 flex flex-col justify-between"
              >
                <div className="flex flex-col flex-1">
                  <div className="text-center px-1">
                    <div className="font-mono text-[11px] font-bold tracking-widest text-asher-navy/80 uppercase">
                      {project.sectorBadge}
                    </div>
                    <h3 className="mt-1 font-display text-lg font-extrabold tracking-tight text-asher-navy leading-snug">
                      {project.title}
                    </h3>
                  </div>

                  <div
                    className="my-3 h-px bg-asher-gold-rule/60"
                    aria-hidden="true"
                  />

                  {/* Clickable real extracted project photograph */}
                  <button
                    type="button"
                    onClick={() => setLightboxProject(project)}
                    aria-label={`View larger photo of ${project.title}`}
                    className="block w-full aspect-[16/9] rounded-lg overflow-hidden bg-asher-navy-deep mb-3.5 cursor-zoom-in focus-visible:outline-2 focus-visible:outline-asher-navy"
                  >
                    <ResilientImage
                      src={project.image}
                      alt={project.title}
                      fallbackLabel={project.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </button>

                  {/* Deep navy inset box with gold sub-label & verbatim description */}
                  <div className="flex-1 bg-asher-card rounded-lg p-5 text-white border border-white/10">
                    <div className="font-mono text-[11px] font-bold tracking-wider text-asher-gold uppercase mb-2">
                      {project.subLabel}
                    </div>
                    <p className="text-sm text-slate-100 leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex justify-end">
                  <button
                    type="button"
                    onClick={() =>
                      onRequestProposal(project.disciplineOption, project.title)
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-asher-gold bg-asher-card hover:bg-asher-navy-deep rounded-md transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-asher-navy"
                  >
                    <span>Request Similar Scope</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* Preview-mode expand / open full portfolio controls */}
          {mode === 'preview' && activeSector === 'all' && !showAllInPreview && (
            <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => setShowAllInPreview(true)}
                className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-bold text-asher-navy bg-asher-gold hover:bg-asher-gold-light rounded-md transition-colors cursor-pointer shadow-lg"
              >
                <span>SHOW ALL DELIVERED WORKS</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
              {onOpenFullPage && (
                <button
                  type="button"
                  onClick={onOpenFullPage}
                  className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-bold text-asher-gold border-2 border-asher-gold hover:bg-asher-gold hover:text-asher-navy rounded-md transition-colors cursor-pointer"
                >
                  <span>OPEN PROJECTS PAGE</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          )}

          {mode === 'preview' && activeSector === 'all' && showAllInPreview && (
            <div className="mt-10 flex justify-center">
              <button
                type="button"
                onClick={() => setShowAllInPreview(false)}
                className="px-6 py-2.5 text-xs font-bold tracking-wider uppercase text-asher-gold border border-asher-gold/60 hover:bg-asher-gold/10 rounded-md transition-colors cursor-pointer"
              >
                Show Compact Preview
              </button>
            </div>
          )}

          {/* Verbatim Bottom CTA Card ("Have a similar project in mind?") */}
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
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal for full-size photo inspection */}
      {lightboxProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-asher-navy-deep/90 backdrop-blur-xs"
          onClick={() => setLightboxProject(null)}
        >
          <div
            className="bg-asher-card border border-asher-gold/50 rounded-xl max-w-3xl w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 px-5 py-4 bg-asher-navy-deep border-b border-white/10">
              <div>
                <div className="font-mono text-[11px] font-bold tracking-widest text-asher-gold uppercase">
                  {lightboxProject.sectorBadge} · {lightboxProject.subLabel}
                </div>
                <h4
                  id="lightbox-title"
                  className="mt-0.5 font-display text-lg font-extrabold text-white"
                >
                  {lightboxProject.title}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setLightboxProject(null)}
                aria-label="Close photo viewer"
                className="h-9 w-9 inline-flex items-center justify-center rounded-md text-slate-300 hover:text-white hover:bg-white/10 cursor-pointer shrink-0"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="bg-black">
              <img
                src={lightboxProject.image}
                alt={lightboxProject.title}
                className="w-full max-h-[65vh] object-contain mx-auto"
              />
            </div>
            <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-sm text-slate-200 leading-relaxed">
                {lightboxProject.description}
              </p>
              <button
                type="button"
                onClick={() => {
                  const p = lightboxProject;
                  setLightboxProject(null);
                  onRequestProposal(p.disciplineOption, p.title);
                }}
                className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 text-xs font-bold text-asher-navy bg-asher-gold hover:bg-asher-gold-light rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Inquire</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
