import { useState } from 'react';
import { ArrowRight, ChevronDown, Mail, Phone } from 'lucide-react';
import { COMPANY_INFO } from '../data/nileHorizonData';
import type { PageId } from './Header';

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  actionLabel?: string;
  actionPage?: PageId;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'grade5-epc',
    question: 'What does Nile Horizon’s Grade 5 EPC classification mean?',
    answer:
      'Grade 5 confirms our licensed contractor standing under Ethiopian regulatory standards to execute building, civil, and electromechanical construction projects within our licensed scope. EPC stands for Engineering, Procurement, and Construction—meaning we provide single-point turnkey delivery from design coordination and sourcing through installation, testing, commissioning, and handover.',
    actionLabel: 'Explore Capabilities',
    actionPage: 'capabilities',
  },
  {
    id: 'services-scope',
    question: 'What construction and electromechanical works do you deliver?',
    answer:
      'We deliver building construction, heavy structural steelwork, road and civil works, drainage structures, and telecom towers. On the electromechanical side, we deliver electrical distribution networks, substation electromechanical installations, and specialised subcontracting support on major transmission corridors (up to 400kV), alongside renewable energy grid-tie systems, industrial automation and SCADA controls, commercial HVAC plant, and EV charging infrastructure.',
    actionLabel: 'View Our Projects',
    actionPage: 'projects',
  },
  {
    id: 'supply-vs-engineering',
    question: 'Is your focus equipment supply, engineering, or full contracting?',
    answer:
      'We integrate all three under one accountable roof. Depending on the tender or client specification, Nile Horizon operates as a turnkey EPC contractor within our Grade 5 scope, a specialised civil or electromechanical subcontractor on major programmes, or a reliable procurement and supply partner for industrial and utility-grade equipment.',
    actionLabel: 'View Supply & Procurement',
    actionPage: 'capabilities',
  },
  {
    id: 'safety-quality',
    question: 'How does Nile Horizon maintain its safety and quality record?',
    answer:
      'Every site operates under our zero-harm HSE programme, integrating Quality, Safety, and Schedule Accountability. Our HSE and quality management system is structured around ISO 9001 and ISO 45001 frameworks—combining daily pre-task hazard analyses, permit-to-work controls, and active engineering supervision to maintain a strong zero-incident focus across all active sites.',
    actionLabel: 'Safety & Quality Standards',
    actionPage: 'safety',
  },
  {
    id: 'industries',
    question: 'What industries and sectors does Nile Horizon support?',
    answer:
      'We serve both public-sector utilities and private commercial enterprises across major construction and electromechanical categories—including building and commercial developments, roads and civil infrastructure, power distribution and substation works, manufacturing plants, telecommunications, water works, fleet facilities, and renewable energy.',
    actionLabel: 'Browse Project Portfolio',
    actionPage: 'projects',
  },
  {
    id: 'geography-track-record',
    question: 'Where do you operate and what is your project experience?',
    answer:
      'Headquartered in Sheger City, Ethiopia (Melka Nono Sub City, Bero Woreda), Nile Horizon General Trading PLC has delivered numerous projects across Ethiopia, supporting critical utility corridors, industrial developments, and commercial facilities.',
    actionLabel: 'About Nile Horizon',
    actionPage: 'about',
  },
  {
    id: 'quote-process',
    question: 'How can I request a quote or submit a tender inquiry?',
    answer:
      'Use the Request an Engineering Consultation form at the bottom of any page, email our team directly at contact@nilehorizongeneraltrading.com, or call our Procurement Desk at +251 91 342 1883. Share your scope, location, and target timeline and our engineering team will respond promptly.',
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
  const items = limit ? FAQ_ITEMS.slice(0, limit) : FAQ_ITEMS;

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="bg-asher-navy-deep pt-14 pb-24 sm:py-16 lg:py-22 border-t border-white/8"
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
                <span>View All</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        )}

        {/* Stacked dark-navy FAQ accordion list */}
        <div className="rounded-xl overflow-hidden border border-asher-gold/25 shadow-[0_18px_40px_rgba(4,12,24,0.5)] divide-y divide-asher-navy-deep/90">
          {items.map((item) => {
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
                          page, or contact our Procurement Desk directly. Share your project scope,
                          location, and target timeline and our engineering team will respond
                          promptly.
                        </p>
                        <div className="flex flex-wrap items-center gap-2.5 pt-0.5">
                          <a
                            href={`mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
                              'Tender / Quote Inquiry — Nile Horizon'
                            )}`}
                            className="inline-flex items-center gap-1.5 sm:gap-2 max-w-full px-2.5 sm:px-3 py-1.5 rounded-md bg-asher-navy-deep border border-asher-gold/40 text-asher-gold hover:text-white hover:border-asher-gold transition-colors text-[10.5px] min-[380px]:text-[11.5px] sm:text-xs font-semibold whitespace-nowrap"
                          >
                            <Mail className="h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0" aria-hidden="true" />
                            <span>{COMPANY_INFO.email}</span>
                          </a>
                          <a
                            href="tel:+251913421883"
                            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-asher-navy-deep border border-asher-gold/40 text-asher-gold hover:text-white hover:border-asher-gold transition-colors font-mono text-xs font-semibold whitespace-nowrap"
                          >
                            <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>+251 91 342 1883</span>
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
                          <span>Request a Quote</span>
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
    </section>
  );
}
