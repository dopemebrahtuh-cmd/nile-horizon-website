import { ArrowRight, Award, Briefcase, CheckCircle2, Mail, MapPin, ShieldCheck } from 'lucide-react';
import { COMPANY_INFO } from '../data/nileHorizonData';

interface CareersSectionProps {
  onApplyRole: (roleTitle: string) => void;
}

const JOB_DEPARTMENTS = [
  {
    id: 'civil-site-engineer',
    department: 'Construction Works',
    title: 'Site & Civil Engineers',
    location: 'Sheger City / Regional Sites, Ethiopia',
    type: 'Full-Time · Project-Based',
    summary:
      'Lead structural concrete, commercial building, road, bridge, and steelwork execution with strict adherence to technical drawings and schedule.',
    requirements: [
      'B.Sc. in Civil Engineering or Construction Technology & Management',
      'Hands-on field supervision experience on building, road, or civil sites',
      'Strong AutoCAD, quantity surveying, and site HSE documentation skills',
    ],
  },
  {
    id: 'electrical-hv-engineer',
    department: 'Electromechanical Works',
    title: 'Electrical & HV Project Engineers',
    location: 'Addis Ababa / National Corridors',
    type: 'Full-Time · Project-Based',
    summary:
      'Execute medium- and high-voltage transmission lines, substations, transformer installation, testing, and commissioning across utility corridors.',
    requirements: [
      'B.Sc. in Electrical Power Engineering or Electromechanical Engineering',
      'Experience with MV/HV lines, switchgear, protection relays, or substations',
      'Commitment to lockout/tagout and arc-flash safety procedures',
    ],
  },
  {
    id: 'mechanical-hvac-tech',
    department: 'Electromechanical Works',
    title: 'Mechanical, HVAC & Automation Technicians',
    location: 'Addis Ababa / Sheger City',
    type: 'Full-Time · Contract',
    summary:
      'Install, wire, maintain, and troubleshoot commercial HVAC chillers, control panels, SCADA/PLC systems, and solar grid-tie equipment.',
    requirements: [
      'Diploma / TVET Level IV+ in Mechanical, Electrical, or Industrial Automation',
      'Proven field experience in plant installation, testing, and maintenance',
      'Ability to read electrical/mechanical schematics and follow HSE rules',
    ],
  },
  {
    id: 'hse-officer',
    department: 'Safety & Quality',
    title: 'HSE & Quality Assurance Officers',
    location: 'Nationwide Field Projects',
    type: 'Full-Time',
    summary:
      'Champion our zero-injury HSE programme, conduct daily pre-task hazard analyses (PTHA), harness inspections, and ISO-aligned quality audits.',
    requirements: [
      'Degree or certified qualification in Occupational Health & Safety / Engineering',
      'Familiarity with ISO 9001 & ISO 45001 construction safety frameworks',
      'Strong leadership and stop-work authority communication skills',
    ],
  },
] as const;

const COMPLIANCE_SIGNALS = [
  'Grade 5 EPC Licensed',
  'Ethiopian Labour Law Compliant',
  'ISO 9001 & ISO 45001 Aligned',
  'Zero LTI Safety Commitment',
] as const;

export function CareersSection({ onApplyRole }: CareersSectionProps) {
  return (
    <section
      id="vacancy"
      className="asher-blueprint-bg border-t border-white/10 text-white pt-14 pb-24 sm:py-16 lg:py-22"
    >
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        {/* Intro Strip */}
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2 font-display text-xs sm:text-sm font-bold tracking-widest text-asher-gold uppercase mb-2">
            <Briefcase className="h-4 w-4" aria-hidden="true" />
            <span>VACANCY &amp; TALENT POOL</span>
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight text-balance">
            Build Ethiopia&apos;s Infrastructure{' '}
            <span className="text-asher-gold">With Nile Horizon</span>
          </h2>
          <div className="mt-4 h-[3px] w-24 bg-asher-gold" aria-hidden="true" />
          <p className="mt-5 text-base text-slate-200 leading-relaxed max-w-[64ch]">
            We continuously welcome applications from qualified civil engineers, electrical &amp;
            mechanical engineers, certified technicians, foremen, and HSE professionals for active
            and upcoming Grade 5 EPC projects across Ethiopia.
          </p>
        </div>

        {/* Role Cards Grid — unified dark-navy card with thin gold border */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {JOB_DEPARTMENTS.map((role) => (
            <article
              key={role.id}
              className="bg-asher-card border border-asher-gold/35 hover:border-asher-gold/75 rounded-xl p-5 sm:p-6 flex flex-col justify-between transition-colors shadow-[0_12px_28px_rgba(3,10,20,0.35)]"
            >
              <div className="flex flex-col flex-1">
                <div>
                  <div className="font-mono text-[11px] font-bold tracking-widest text-asher-gold uppercase">
                    {role.department}
                  </div>
                  <h3 className="mt-1.5 font-display text-xl sm:text-[1.35rem] font-extrabold tracking-tight text-white leading-snug">
                    {role.title}
                  </h3>
                  <div className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-slate-300">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-asher-gold shrink-0" aria-hidden="true" />
                      {role.location}
                    </span>
                    <span aria-hidden="true" className="text-asher-gold/60">
                      ·
                    </span>
                    <span>{role.type}</span>
                  </div>
                </div>

                <div className="my-4 h-px bg-asher-gold/25" aria-hidden="true" />

                <div className="flex-1">
                  <p className="text-sm text-slate-100 leading-relaxed">{role.summary}</p>
                  <ul className="mt-4 space-y-2.5 text-xs sm:text-sm text-slate-200">
                    {role.requirements.map((req) => (
                      <li key={req} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="h-4 w-4 text-asher-gold shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 grid grid-cols-2 sm:flex sm:flex-wrap sm:items-center sm:justify-end gap-2.5">
                <a
                  href={`mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
                    `Job Application — ${role.title}`
                  )}`}
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-xs font-bold tracking-wide uppercase text-asher-gold border border-asher-gold/55 hover:bg-asher-gold/12 rounded-md transition-colors whitespace-nowrap"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>EMAIL CV</span>
                </a>
                <button
                  type="button"
                  onClick={() => onApplyRole(`Job Application: ${role.title}`)}
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-xs font-bold tracking-wide uppercase text-asher-navy bg-asher-gold hover:bg-asher-gold-light rounded-md transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>APPLY ONLINE</span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* General CV Submission & Compliance Banner */}
        <div className="mt-12 bg-asher-card border border-asher-gold/40 rounded-xl p-6 sm:p-9 shadow-[0_14px_32px_rgba(3,10,20,0.4)]">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl min-w-0">
              <p className="inline-flex items-center gap-2 font-mono text-xs font-bold tracking-widest text-asher-gold uppercase">
                <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>EQUAL OPPORTUNITY &amp; SAFE WORKPLACE</span>
              </p>
              <h3 className="mt-2 font-display text-xl sm:text-2xl font-extrabold text-white">
                Don&apos;t see your exact position listed?
              </h3>
              <p className="mt-2 text-sm sm:text-base text-slate-200 leading-relaxed">
                Send your updated CV, certificates, and preferred role directly to our recruitment
                desk for consideration as new vacancies open:
              </p>
              <div className="mt-3">
                <a
                  href={`mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
                    'General Job Application — Nile Horizon'
                  )}`}
                  className="inline-flex items-center gap-2 max-w-full px-3.5 py-2 rounded-md bg-asher-navy-deep border border-asher-gold/40 text-asher-gold hover:text-white hover:border-asher-gold transition-colors font-mono text-[11px] min-[360px]:text-[12px] min-[400px]:text-[13px] sm:text-sm font-semibold whitespace-nowrap overflow-x-auto"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{COMPANY_INFO.email}</span>
                </a>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onApplyRole('General Vacancy / Career Inquiry')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold tracking-wide uppercase text-asher-navy bg-asher-gold hover:bg-asher-gold-light rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>SUBMIT APPLICATION</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>
          </div>

          {/* Verified Workplace & Compliance Strip */}
          <div className="mt-6 pt-5 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {COMPLIANCE_SIGNALS.map((signal) => (
              <div
                key={signal}
                className="flex items-center gap-2 text-xs font-medium text-slate-200"
              >
                <Award className="h-3.5 w-3.5 text-asher-gold shrink-0" aria-hidden="true" />
                <span>{signal}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
