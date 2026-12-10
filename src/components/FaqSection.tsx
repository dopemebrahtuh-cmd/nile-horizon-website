import { useState } from 'react';
import { ArrowRight, ChevronDown, Mail, Phone } from 'lucide-react';
import { COMPANY_INFO } from '../data/nileHorizonData';
import type { PageId } from './Header';

export type FaqCategoryId =
  | 'licensing-scope'
  | 'hse-quality'
  | 'tenders-mobilisation';

export interface FaqCategoryMeta {
  id: FaqCategoryId;
  title: string;
}

export const FAQ_CATEGORIES: readonly FaqCategoryMeta[] = [
  { id: 'licensing-scope', title: '1. Licensing & Technical Scope' },
  { id: 'hse-quality', title: '2. HSE Governance & Quality Assurance' },
  { id: 'tenders-mobilisation', title: '3. Tenders, Compliance & Mobilisation' },
] as const;

export interface FaqItem {
  id: string;
  category: FaqCategoryId;
  featuredOnHome?: boolean;
  question: string;
  answer: string;
  actionLabel?: string;
  actionPage?: PageId;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'grade5-epc',
    category: 'licensing-scope',
    featuredOnHome: true,
    question: 'What does Nile Horizon’s Grade 5 EPC classification mean?',
    answer:
      'Grade 5 confirms our licensed contractor standing under Ethiopian regulatory standards to execute civil construction, technical facilities, and electromechanical projects within our licensed scope. EPC stands for Engineering, Procurement, and Construction—meaning we provide single-point turnkey delivery from design coordination and OEM sourcing through installation, QA/QC testing, commissioning, and handover.',
    actionLabel: 'Explore Services',
    actionPage: 'capabilities',
  },
  {
    id: 'services-scope',
    category: 'licensing-scope',
    featuredOnHome: true,
    question: 'What construction and electromechanical works do you deliver?',
    answer:
      'We deliver technical facilities, structural steelwork, site access roads, storm drainage culverts, fibre-optic ducting, and passive telecom infrastructure (greenfield lattice towers, guyed masts, equipment shelters, and RF integration). On the electromechanical side, we execute grid connections and HV/MV lines, substations (up to 132/230/400kV civil/EM subcontracting), telecom hybrid solar/BESS power, SCADA and PCC switchgear automation, data centre precision cooling and industrial HVAC, and DC fast-charging hubs.',
    actionLabel: 'View Our Projects',
    actionPage: 'projects',
  },
  {
    id: 'supply-vs-engineering',
    category: 'licensing-scope',
    question: 'Is your focus equipment supply, engineering, or full contracting?',
    answer:
      'We integrate all three under one accountable roof. Depending on your tender or vendor onboarding model, Nile Horizon operates as a turnkey EPC contractor within our Grade 5 scope, a specialist civil, telecom passive, or electromechanical subcontractor on national programmes, or an OEM-backed supply & procurement partner.',
    actionLabel: 'View Supply & Services',
    actionPage: 'capabilities',
  },
  {
    id: 'industries',
    category: 'licensing-scope',
    question: 'What industries and sectors does Nile Horizon support?',
    answer:
      'We support Telecommunications & Data Centres at the forefront—alongside National Power Utilities (EEP / EEU), Commercial & Industrial Manufacturing, Fuel & Fleet Energy Depots, Water & Drainage Infrastructure, and Renewable Microgrid Developments across Ethiopia.',
    actionLabel: 'Browse Project Portfolio',
    actionPage: 'projects',
  },
  {
    id: 'safety-quality',
    category: 'hse-quality',
    featuredOnHome: true,
    question: 'How does Nile Horizon maintain its safety and quality record?',
    answer:
      'Every active site operates under our zero-harm Golden Triad programme—combining daily Pre-Task Hazard Analysis (PTHA), formal Permit-to-Work (PTW) and electrical Lockout/Tagout (LOTO) controls, Working-at-Height fall-arrest & rescue protocols, environmental spill containment, and unconditional Stop-Work Authority. Management systems operate in alignment with ISO 9001, ISO 45001, and ISO 14001 frameworks.',
    actionLabel: 'Safety & HSE Governance',
    actionPage: 'safety',
  },
  {
    id: 'oem-warranty',
    category: 'hse-quality',
    question: 'Do you supply OEM-certified equipment and provide post-handover commissioning warranties?',
    answer:
      'Yes. Through our Supply & Procurement division, we source genuine, factory-tested switchgear, transformers, rectifiers, LiFePO4 battery systems, precision cooling units, and passive telecom materials from verified OEM partners. Every installation undergoes formal QA/QC testing (FAT/SAT), commissioning sign-off, and full defects-liability warranty coverage.',
    actionLabel: 'Compliance & Technical Standards',
    actionPage: 'values',
  },
  {
    id: 'statutory-compliance',
    category: 'tenders-mobilisation',
    featuredOnHome: true,
    question: 'Is Nile Horizon compliant with Ethiopian statutory, tax, and vendor due-diligence requirements?',
    answer:
      'Yes. Nile Horizon General Trading PLC maintains full statutory compliance, including an active Grade 5 Construction & Electromechanical Licence, renewed Commercial Registration, TIN, VAT registration, and Tax Clearance certificates. Complete pre-qualification documentation is available immediately upon RFP or vendor onboarding request.',
    actionLabel: 'Our Values & Governance',
    actionPage: 'values',
  },
  {
    id: 'mobilisation-sla',
    category: 'tenders-mobilisation',
    question: 'What are your mobilisation timelines and Service Level Agreement (SLA) capabilities?',
    answer:
      'Operating from our headquarters in Sheger City with rapid-deployment field teams across Addis Ababa and regional corridors, we support both scheduled rollout programmes and urgent corrective maintenance. Specific mobilisation schedules, spare-parts staging, and SLA response windows are tailored to client operational requirements, with 24/7 emergency field escalation for active SLA & utility clients.',
    actionLabel: 'About Nile Horizon',
    actionPage: 'about',
  },
  {
    id: 'geography-track-record',
    category: 'tenders-mobilisation',
    question: 'Where do you operate and what is your project experience?',
    answer:
      'Headquartered in Sheger City, Ethiopia (Melka Nono Sub City, Bero Woreda), Nile Horizon General Trading PLC deploys multi-disciplinary field teams across Addis Ababa, Oromia, and major regional infrastructure corridors—supporting national utilities, telecom operators, commercial developers, and industrial complexes.',
    actionLabel: 'About Nile Horizon',
    actionPage: 'about',
  },
  {
    id: 'quote-process',
    category: 'tenders-mobilisation',
    featuredOnHome: true,
    question: 'How can I request a tender consultation or submit an RFP / BOQ package?',
    answer:
      'Use the Request an Engineering Consultation form below, email RFP packages or BOQs directly to tenders@nilehorizongeneraltrading.com (or general inquiries to contact@nilehorizongeneraltrading.com), or call our Tender & Bid Management Desk at +251 92 034 3596.',
  },
];

interface FaqSectionProps {
  limit?: number;
  showHeading?: boolean;
  onNavigate?: (page: PageId) => void;
  onRequestQuote?: () => void;
}

export function FaqSection({
  limit,
  showHeading = true,
  onNavigate,
  onRequestQuote,
}: FaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(null);

  const items = limit
    ? (() => {
        const featured = FAQ_ITEMS.filter((item) => item.featuredOnHome);
        if (featured.length >= limit) return featured.slice(0, limit);
        const rest = FAQ_ITEMS.filter((item) => !item.featuredOnHome);
        return [...featured, ...rest].slice(0, limit);
      })()
    : FAQ_ITEMS;

  const groupedCategories = FAQ_CATEGORIES.map((category) => ({
    ...category,
    items: items.filter((item) => item.category === category.id),
  })).filter((group) => group.items.length > 0);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="bg-asher-navy-deep py-10 sm:py-14 lg:py-16 border-t border-white/8"
    >
      <div className="mx-auto max-w-[920px] px-5 sm:px-8">
        {showHeading && (
          <div className="flex items-end justify-between gap-4 mb-8">
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-asher-gold uppercase">
              FAQ
            </h2>
            {limit && onNavigate && (
              <button
                type="button"
                onClick={() => onNavigate('faq')}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-asher-gold hover:text-asher-gold-light transition-colors cursor-pointer"
              >
                <span>View All ({FAQ_ITEMS.length})</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        )}

        {/* Categorised dark-navy FAQ accordions */}
        <div className="space-y-8">
          {groupedCategories.map((group) => (
            <div key={group.id}>
              <h3 className="mb-3 font-mono text-xs sm:text-[13px] font-bold tracking-[0.14em] text-asher-gold uppercase">
                {group.title}
              </h3>

              <div className="rounded-xl overflow-hidden border border-asher-gold/25 shadow-[0_18px_40px_rgba(4,12,24,0.5)] divide-y divide-asher-navy-deep/90">
                {group.items.map((item) => {
                  const isOpen = openId === item.id;
                  return (
                    <div
                      key={item.id}
                      className="bg-asher-card transition-colors duration-150 hover:bg-asher-card-hover"
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`faq-panel-${item.id}`}
                        onClick={() => toggle(item.id)}
                        className="w-full px-5 sm:px-8 py-5 sm:py-6 text-left flex items-center justify-between gap-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-asher-gold"
                      >
                        <span className="font-display text-[15.5px] sm:text-[1.08rem] font-bold text-asher-gold leading-[1.42] pr-2">
                          {item.question}
                        </span>
                        <ChevronDown
                          className={`h-5 w-5 text-asher-gold shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          strokeWidth={2.2}
                          aria-hidden="true"
                        />
                      </button>

                      {isOpen && (
                        <div
                          id={`faq-panel-${item.id}`}
                          className="px-5 sm:px-8 pb-6 sm:pb-7 pt-0 border-t border-white/8"
                        >
                          {item.id === 'quote-process' ? (
                            <div className="pt-4 text-sm sm:text-[15px] text-slate-200 leading-relaxed max-w-[68ch] space-y-3">
                              <p>
                                Use the Request an Engineering Consultation form at the bottom of any
                                page, submit RFP / BOQ packages directly to our Estimating Desk, or
                                call our Tender &amp; Bid Management Desk.
                              </p>
                              <div className="flex flex-wrap items-center gap-2.5 pt-0.5">
                                <a
                                  href={`mailto:${COMPANY_INFO.tendersEmail}?subject=${encodeURIComponent(
                                    'RFP / Tender & BOQ Submission — Nile Horizon'
                                  )}`}
                                  className="inline-flex items-center gap-1.5 sm:gap-2 max-w-full px-2.5 sm:px-3 py-1.5 rounded-md bg-asher-navy-deep border border-asher-gold/40 text-asher-gold hover:text-white hover:border-asher-gold transition-colors text-[10.5px] min-[380px]:text-[11.5px] sm:text-xs font-semibold whitespace-nowrap"
                                >
                                  <Mail className="h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0" aria-hidden="true" />
                                  <span>{COMPANY_INFO.tendersEmail}</span>
                                </a>
                                <a
                                  href={`mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
                                    'Engineering Consultation Inquiry — Nile Horizon'
                                  )}`}
                                  className="inline-flex items-center gap-1.5 sm:gap-2 max-w-full px-2.5 sm:px-3 py-1.5 rounded-md bg-asher-navy-deep border border-asher-gold/40 text-asher-gold hover:text-white hover:border-asher-gold transition-colors text-[10.5px] min-[380px]:text-[11.5px] sm:text-xs font-semibold whitespace-nowrap"
                                >
                                  <Mail className="h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0" aria-hidden="true" />
                                  <span>{COMPANY_INFO.email}</span>
                                </a>
                                <a
                                  href="tel:+251920343596"
                                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-asher-navy-deep border border-asher-gold/40 text-asher-gold hover:text-white hover:border-asher-gold transition-colors font-mono text-xs font-semibold whitespace-nowrap"
                                >
                                  <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                                  <span>+251 92 034 3596</span>
                                </a>
                              </div>
                            </div>
                          ) : (
                            <p className="pt-4 text-sm sm:text-[15px] text-slate-200 leading-relaxed max-w-[68ch]">
                              {item.answer}
                            </p>
                          )}

                          <div className="mt-4 flex flex-wrap items-center gap-4">
                            {item.actionPage && item.actionLabel && onNavigate && (
                              <button
                                type="button"
                                onClick={() => onNavigate(item.actionPage!)}
                                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-asher-gold hover:text-asher-gold-light transition-colors cursor-pointer"
                              >
                                <span>{item.actionLabel}</span>
                                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                              </button>
                            )}
                            {item.id === 'quote-process' && onRequestQuote && (
                              <button
                                type="button"
                                onClick={onRequestQuote}
                                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-asher-gold hover:text-asher-gold-light transition-colors cursor-pointer"
                              >
                                <span>Submit Tender / Inquiry</span>
                                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                              </button>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
