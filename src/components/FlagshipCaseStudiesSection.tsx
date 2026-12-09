import { ArrowRight, Check, CheckCircle2, Layers, ShieldCheck } from 'lucide-react';
import {
  DELIVERED_PROJECTS,
  getProjectEvaluationSpecs,
} from '../data/projectsData';
import { ResilientImage } from './ResilientImage';

const FLAGSHIP_IDS = [
  'sebeta-2-substation',
  '400kv-transmission-corridor',
  'high-rise-commercial-tower',
] as const;

const FLAGSHIP_DISCIPLINES: Record<string, string> = {
  'sebeta-2-substation': 'Power Line & Substation Civil / EM Works',
  '400kv-transmission-corridor': 'Distribution & MV/HV Power Works',
  'high-rise-commercial-tower': 'Modern Construction & Structural Steelwork',
};


interface FlagshipCaseStudiesSectionProps {
  onOpenProjects: () => void;
  onRequestProposal: (discipline?: string, note?: string) => void;
}

export function FlagshipCaseStudiesSection({
  onOpenProjects,
  onRequestProposal,
}: FlagshipCaseStudiesSectionProps) {
  const caseStudies = FLAGSHIP_IDS.map((id) =>
    DELIVERED_PROJECTS.find((p) => p.id === id)
  ).filter((p): p is (typeof DELIVERED_PROJECTS)[number] => Boolean(p));

  return (
    <section
      id="case-studies"
      aria-labelledby="case-studies-heading"
      className="bg-asher-navy border-b border-white/10 py-10 sm:py-14 lg:py-16"
    >
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.16em] text-asher-gold uppercase mb-2">
              <Layers className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Executed Portfolio &amp; Case Studies</span>
            </p>
            <h2
              id="case-studies-heading"
              className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white text-balance"
            >
              Proven Delivery Across{' '}
              <span className="text-asher-gold">Power &amp; Civil Infrastructure</span>
            </h2>
            <p className="mt-2.5 text-sm sm:text-[15px] text-slate-200/90 leading-relaxed">
              Verified Grade 5 EPC and utility infrastructure deliverables with field QA/QC testing,
              approved handover dossiers, and zero lost-time injury performance.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenProjects}
            className="self-start lg:self-end inline-flex items-center gap-2 px-5 py-3 text-xs sm:text-sm font-bold text-asher-navy bg-asher-gold hover:bg-asher-gold-light rounded-md transition-colors cursor-pointer whitespace-nowrap shadow-md"
          >
            <span>Explore Full Project Portfolio</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </button>
        </div>

        <div className="mb-3 flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-slate-400 md:hidden">
          <span>Swipe cards horizontally</span>
          <span className="text-asher-gold">01 — 0{caseStudies.length} →</span>
        </div>

        <div className="flex md:grid md:grid-cols-3 gap-4 md:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory pb-3 md:pb-0 -mx-5 px-5 md:mx-0 md:px-0 items-stretch">
          {caseStudies.map((project) => {
            const leadPhoto = project.photos[0];
            const specs = getProjectEvaluationSpecs(project);

            return (
              <article
                key={project.id}
                className="group shrink-0 w-[86vw] max-w-[350px] md:w-auto md:max-w-none snap-start rounded-xl bg-asher-card border border-asher-gold/30 hover:border-asher-gold/75 overflow-hidden flex flex-col justify-between transition-colors shadow-[0_14px_32px_rgba(3,10,20,0.42)]"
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
                          Standards
                        </div>
                        <div className="mt-0.5 text-[11px] font-semibold text-slate-100 leading-snug break-words">
                          {specs.standardsCompliance}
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
                    onClick={() =>
                      onRequestProposal(
                        FLAGSHIP_DISCIPLINES[project.id] ?? project.disciplineOption,
                        project.title
                      )
                    }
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
