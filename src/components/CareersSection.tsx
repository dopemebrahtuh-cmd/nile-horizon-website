import { ArrowRight, Award, Briefcase, CheckCircle2, Mail, MapPin, ShieldCheck } from 'lucide-react';
import { COMPANY_INFO } from '../data/nileHorizonData';

interface CareersSectionProps {
  onApplyRole: (roleTitle: string) => void;
}

const JOB_DEPARTMENTS = [
  {
    id: 'critical-power-telecom-electrical',
    department: 'CRITICAL POWER & GRID',
    title: 'Critical Power & Telecom Electrical Engineers',
    location: 'Addis Ababa / National Corridors',
    type: 'Full-Time · Project-Based',
    summary:
      'Engineer and commission MV/LV substations, automatic transfer switches (ATS), earthing grids, standby generators, and telecom hybrid solar/Lithium BESS & rectifier power systems.',
    requirements: [
      'B.Sc. in Electrical Power Engineering or Electromechanical Engineering',
      'Hands-on MV/LV substation, ATS, rectifier, Lithium BESS, and earthing experience',
      'Strict adherence to Lockout/Tagout (LOTO) and arc-flash safety procedures',
    ],
  },
  {
    id: 'civil-telecom-infrastructure',
    department: 'CIVIL & PASSIVE INFRASTRUCTURE',
    title: 'Civil & Telecom Infrastructure Engineers',
    location: 'Sheger City / Regional Telecom Rings',
    type: 'Full-Time · Project-Based',
    summary:
      'Deliver greenfield telecom tower foundations, rooftop steel reinforcement, technical equipment shelters, site access grading, and fibre-optic trenching & HDPE ducting.',
    requirements: [
      'B.Sc. in Civil Engineering or Construction Technology & Management',
      'Field supervision experience across tower pads, shelters, fibre ducting & RC structures',
      'Strong AutoCAD, bar bending verification, quantity surveying, and site HSE control',
    ],
  },
  {
    id: 'certified-tower-riggers',
    department: 'TELECOM ROLLOUT & RIGGING',
    title: 'Certified Tower Riggers & Working-at-Height Technicians',
    location: 'Addis Ababa / Regional Roll-Out Sites',
    type: 'Full-Time · Certified Crew',
    summary:
      'Execute galvanised lattice & guyed mast assembly, sector/microwave dish mounting, feeder routing, and RF passive handover under zero-tolerance climbing safety rules.',
    requirements: [
      'Valid Working-at-Height & Tower Rescue Training certification (mandatory)',
      'Proven experience in lattice/guyed mast erection, dish alignment & torque logs',
      'Double-lanyard fall-arrest, gin-pole rigging, and rescue kit inspection competence',
    ],
  },
  {
    id: 'precision-cooling-hvac-bms',
    department: 'THERMAL & BUILDING SYSTEMS',
    title: 'Precision Cooling, HVAC & BMS Technicians',
    location: 'Addis Ababa / Sheger City',
    type: 'Full-Time · Contract',
    summary:
      'Install and maintain data centre precision cooling (CRAC/CRAH), telecom shelter thermal units, chilled-water plants, and SCADA/PLC & ATS/BMS remote telemetry.',
    requirements: [
      'Diploma / TVET Level IV+ in Refrigeration, HVAC, or Industrial Automation',
      'Field experience in server room precision cooling, chillers, and BMS/SCADA telemetry',
      'Proficiency in refrigerant recovery, airflow balancing, and control wiring schematics',
    ],
  },
  {
    id: 'hse-wah-qaqc-officer',
    department: 'HSE & QUALITY ASSURANCE',
    title: 'HSE, Working-at-Height & QA/QC Officers',
    location: 'Nationwide Field Projects',
    type: 'Full-Time',
    summary:
      'Enforce telecom and EPC site safety, Permit-to-Work (PTW) governance, Working-at-Height rescue readiness, arc-flash compliance, and ISO 9001/45001 aligned quality audits.',
    requirements: [
      'Degree or accredited certification in Occupational Health & Safety / Engineering',
      'Working-at-Height audit, PTW system, PTHA, and arc-flash inspection experience',
      'ISO 9001 & ISO 45001 framework auditing and non-negotiable stop-work leadership',
    ],
  },
  {
    id: 'project-controls-tender-engineer',
    department: 'PROJECT CONTROLS & TENDERING',
    title: 'Project Controls, QA/QC & Tender Engineers',
    location: 'Sheger City HQ / Addis Ababa',
    type: 'Full-Time',
    summary:
      'Lead enterprise BOQ take-offs, commercial bid pricing, baseline schedule tracking, RFI logs, and auditable handover dossiers to keep utility and telecom contracts on track.',
    requirements: [
      'B.Sc. in Civil, Electrical, or Construction Management with tendering background',
      'Strong MS Project / Primavera P6 scheduling, BOQ estimation & FIDIC contract skills',
      'Experience compiling ISO-aligned QA/QC hold-point logs and client handover packs',
    ],
  },
] as const;

const COMPLIANCE_SIGNALS = [
  'Grade 5 EPC Licensed',
  'Ethiopian Labour Law Compliant',
  'ISO 9001 & 45001 Aligned',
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
            We continuously welcome applications from telecom civil &amp; critical power engineers,
            certified tower riggers, precision cooling specialists, project controls &amp; tender
            engineers, and Working-at-Height HSE officers for active Grade 5 EPC programmes.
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
                  href={`mailto:${COMPANY_INFO.careersEmail}?subject=${encodeURIComponent(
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
                  href={`mailto:${COMPANY_INFO.careersEmail}?subject=${encodeURIComponent(
                    'General Job Application — Nile Horizon'
                  )}`}
                  className="inline-flex items-center gap-1.5 sm:gap-2 max-w-full px-2.5 sm:px-3.5 py-2 rounded-md bg-asher-navy-deep border border-asher-gold/40 text-asher-gold hover:text-white hover:border-asher-gold transition-colors text-[10.5px] min-[380px]:text-[11.5px] sm:text-sm font-semibold whitespace-nowrap"
                >
                  <Mail className="h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0" aria-hidden="true" />
                  <span>{COMPANY_INFO.careersEmail}</span>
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
