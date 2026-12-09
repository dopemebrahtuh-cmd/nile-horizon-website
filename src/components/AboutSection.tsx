import { ArrowUpRight, Award, Building2, FileCheck2, ShieldCheck } from 'lucide-react';
import { ABOUT_CONTENT, COMPANY_INFO } from '../data/nileHorizonData';
import { ResilientImage } from './ResilientImage';

interface AboutSectionProps {
  onStartConversation: (discipline?: string, note?: string) => void;
}

const VERIFIED_CREDENTIALS = [
  {
    icon: Award,
    label: 'CLASSIFICATION',
    value: 'Grade 5 EPC',
    detail:
      'Licensed Ethiopian Grade 5 construction & electromechanical contractor executing works within statutory contract thresholds.',
  },
  {
    icon: ShieldCheck,
    label: 'MANAGEMENT SYSTEMS',
    value: 'ISO 9001 & 45001',
    detail:
      'Operations managed in strict alignment with ISO 9001 quality and ISO 45001 occupational health & safety frameworks.',
  },
  {
    icon: FileCheck2,
    label: 'SAFETY GOVERNANCE',
    value: 'Strict HSE & PTHA',
    detail:
      'Mandatory PTHA / JSA, Permit-to-Work (PTW) controls, PPE compliance, and a zero-LTI safety culture across all sites.',
  },
  {
    icon: Building2,
    label: 'KEY DELIVERABLES',
    value: 'Civil, Telecom & EM',
    detail:
      'Commercial structures, tower foundations, roadworks, substation civil/EM works, distribution networks, and authorised installations.',
  },
] as const;

export function AboutSection({ onStartConversation }: AboutSectionProps) {
  return (
    <>
      {/* Dark-navy editorial band aligned with the site-wide navy & gold theme */}
      <section
        id="about"
        className="bg-asher-navy-deep text-white py-16 lg:py-24 border-b border-white/10 overflow-hidden"
      >
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Authentic field project photography */}
            <div className="lg:col-span-5 space-y-5">
              <figure className="rounded-xl overflow-hidden border border-asher-gold/25 shadow-[0_18px_38px_-18px_rgba(0,0,0,0.55)] bg-asher-card">
                <ResilientImage
                  src="/assets/extracted/projects/site_supervision_qaqc.jpg"
                  alt="On-site civil engineering supervision and quality control inspection in Ethiopia"
                  fallbackLabel="Site Supervision & QA/QC"
                  className="w-full aspect-[16/10] object-cover"
                />
                <figcaption className="px-4 py-2.5 bg-asher-navy border-t border-white/10 text-[11px] font-mono uppercase tracking-wider text-slate-200 flex items-center justify-between gap-2">
                  <span>Field QA/QC &amp; Site Supervision</span>
                  <span className="text-asher-gold">Ethiopia</span>
                </figcaption>
              </figure>

              <figure className="rounded-xl overflow-hidden border border-asher-gold/25 shadow-[0_18px_38px_-18px_rgba(0,0,0,0.55)] bg-asher-card">
                <ResilientImage
                  src="/assets/aistudio/IMG_20261209_161833_acbb980e.jpg"
                  alt="Sebeta 2 electrical grid substation full-PPE crew with safety rules banner, full-body harness, insulated operating rods, and field rescue gear"
                  fallbackLabel="Sebeta 2 Substation Works"
                  className="w-full aspect-[16/10] object-cover object-[center_42%]"
                />
                <figcaption className="px-4 py-2.5 bg-asher-navy border-t border-white/10 text-[11px] font-mono uppercase tracking-wider text-slate-200 flex items-center justify-between gap-2">
                  <span>Sebeta 2 Grid Substation</span>
                  <span className="text-asher-gold">HV Power</span>
                </figcaption>
              </figure>
            </div>

            {/* Clean executive narrative */}
            <div className="lg:col-span-7">
              <div className="h-[3px] w-16 bg-asher-gold mb-4" aria-hidden="true" />
              <h2 className="font-display text-2xl sm:text-4xl lg:text-[2.5rem] font-extrabold tracking-tight text-white text-balance leading-[1.14]">
                {ABOUT_CONTENT.headlineLead}{' '}
                <span className="text-asher-gold">{ABOUT_CONTENT.headlineAccent}</span>
              </h2>

              <div className="mt-6 space-y-4 text-[15.5px] sm:text-[1.05rem] text-slate-200 leading-[1.72]">
                {ABOUT_CONTENT.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              {/* Clean typographic motto block with hairline top/bottom framing */}
              <blockquote className="mt-8 py-3.5 border-y border-asher-gold/30">
                <p className="font-display text-xl sm:text-2xl font-extrabold text-asher-gold leading-tight">
                  {COMPANY_INFO.mottoQuoted}
                </p>
              </blockquote>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onStartConversation(undefined, 'Executive Inquiry — About Us')}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-asher-navy-deep bg-asher-gold hover:bg-asher-gold-light rounded-md shadow-md transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-asher-gold"
                >
                  <span>{ABOUT_CONTENT.cta}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dedicated Credentials & Qualifications Band */}
      <section
        aria-labelledby="credentials-heading"
        className="bg-asher-navy py-14 lg:py-18 border-b border-white/10"
      >
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-9">
            <div>
              <p className="font-mono text-xs font-semibold tracking-[0.16em] text-asher-gold uppercase mb-2">
                VERIFIED STANDING &amp; GOVERNANCE
              </p>
              <h2
                id="credentials-heading"
                className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white"
              >
                Credentials &amp; Track Record
              </h2>
            </div>
            <button
              type="button"
              onClick={() =>
                onStartConversation(
                  undefined,
                  'Official Licences, TIN & Company Profile Request'
                )
              }
              className="self-start md:self-auto inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-asher-gold border border-asher-gold/55 hover:bg-asher-gold hover:text-asher-navy-deep rounded-md transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Request Official Licences &amp; Profile</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {VERIFIED_CREDENTIALS.map((cred) => {
              const Icon = cred.icon;
              return (
                <div
                  key={cred.label}
                  className="bg-asher-card border border-white/10 rounded-xl p-5 sm:p-6 flex flex-col justify-between"
                >
                  <div>
                    <span className="h-10 w-10 rounded-lg bg-asher-gold/12 border border-asher-gold/30 inline-flex items-center justify-center mb-4">
                      <Icon className="h-5 w-5 text-asher-gold" strokeWidth={2} aria-hidden="true" />
                    </span>
                    <p className="font-mono text-[10.5px] font-semibold tracking-widest uppercase text-slate-400">
                      {cred.label}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-extrabold text-asher-gold">
                      {cred.value}
                    </h3>
                    <p className="mt-2 text-xs sm:text-[13.5px] text-slate-200/90 leading-relaxed">
                      {cred.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Core Pillars — interactive cards routing straight into scoped tender consultation */}
      <section id="pillars" className="bg-asher-navy-deep py-16 lg:py-24">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="font-display text-xs sm:text-sm font-bold tracking-widest text-white/75 uppercase mb-2">
              {ABOUT_CONTENT.pillarsKicker}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-asher-gold uppercase">
              {ABOUT_CONTENT.pillarsHeadingLead} {ABOUT_CONTENT.pillarsHeadingAccent}
            </h2>
            <p className="mt-3 text-base text-slate-200 leading-relaxed">
              {ABOUT_CONTENT.pillarsIntro}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 items-stretch">
            {ABOUT_CONTENT.pillars.map((pillar) => (
              <button
                key={pillar.id}
                type="button"
                onClick={() => onStartConversation(pillar.disciplineOption, pillar.title)}
                className="group text-left bg-asher-card hover:bg-asher-card-hover border border-white/10 hover:border-asher-gold/55 rounded-lg p-6 sm:p-7 flex flex-col justify-between transition-colors shadow-lg cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-asher-gold"
              >
                <div className="w-full">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="font-mono text-xs font-bold text-slate-400 tabular-nums">
                        {pillar.number}.
                      </span>
                      <h3 className="mt-1 font-display text-xl font-bold tracking-tight text-asher-gold group-hover:text-asher-gold-light leading-snug transition-colors">
                        {pillar.title}
                      </h3>
                    </div>
                    <ArrowUpRight
                      className="h-5 w-5 text-asher-gold shrink-0 mt-1 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={1.9}
                      aria-hidden="true"
                    />
                  </div>
                  <div className="my-4 h-px bg-white/10" aria-hidden="true" />
                  <p className="text-sm sm:text-[15px] text-slate-100 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
                <span className="mt-5 pt-3 border-t border-white/8 inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-asher-gold/90 group-hover:text-asher-gold">
                  <span>Inquire on this scope</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
