import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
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
    question: 'What does Nile Horizon’s Grade 5 | EPC classification mean?',
    answer:
      'Grade 5 confirms our licensed contractor standing to execute mid-to-large scale civil, building, and electromechanical construction projects in compliance with national standards. EPC stands for Engineering, Procurement, and Construction—meaning we provide single-point turnkey delivery from design and sourcing through installation, testing, commissioning, and final handover.',
    actionLabel: 'Explore Capabilities',
    actionPage: 'capabilities',
  },
  {
    id: 'services-scope',
    question: 'What construction and electromechanical works do you deliver?',
    answer:
      'We deliver high-voltage transmission lines and substations (including 400kV corridors), renewable energy and grid-tie systems, industrial automation and SCADA controls, EV charging infrastructure, commercial HVAC plant, modern building construction, heavy structural steelwork, road and civil works, and telecom towers.',
    actionLabel: 'View Our Projects',
    actionPage: 'projects',
  },
  {
    id: 'supply-vs-engineering',
    question: 'Is your focus equipment supply, engineering, or full contracting?',
    answer:
      'We integrate all three under one accountable roof. Depending on the tender or client specification, Nile Horizon can operate as a full turnkey EPC contractor, a specialized electromechanical subcontractor, or a verified strategic procurement and supply partner for industrial and utility-grade equipment.',
  },
  {
    id: 'safety-quality',
    question: 'How does Nile Horizon maintain its safety and quality record?',
    answer:
      'Every site operates under our zero-harm HSE program and Golden Triad framework aligned with ISO 9001 and ISO 45001 standards. Through rigorous pre-task planning, accredited engineering oversight, and zero-incident accountability, we maintain an incident rate 52% below the national industry benchmark.',
    actionLabel: 'Safety & Quality Standards',
    actionPage: 'safety',
  },
  {
    id: 'industries',
    question: 'What industries and sectors does Nile Horizon support?',
    answer:
      'We serve both sovereign public-sector utilities and commercial enterprises across all major construction and electromechanical categories—including power generation and transmission, manufacturing and industrial plants, commercial real estate, water and civil infrastructure, telecommunications, transport and fleet works, and renewable energy.',
    actionLabel: 'Browse Project Portfolio',
    actionPage: 'projects',
  },
  {
    id: 'geography-track-record',
    question: 'Where do you operate and what is your project experience?',
    answer:
      'Headquartered in Sheger City, Ethiopia (Melka Nono Sub City, Bero Woreda), Nile Horizon General Trading PLC has delivered numerous projects across Ethiopia and East Africa, supporting critical utility corridors, industrial developments, and commercial facilities.',
    actionLabel: 'About Nile Horizon',
    actionPage: 'about',
  },
  {
    id: 'quote-process',
    question: 'How can I request a quote or submit a tender inquiry?',
    answer:
      'Use the Request a Callback form at the bottom of any page, email our team directly at contact@nilehorizongeneraltrading.com, or call our Procurement Desk at +251 913 421 883. Share your scope, location, and target timeline and our engineering team will respond promptly.',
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
      className="bg-asher-navy-deep py-16 lg:py-22 border-t border-white/8"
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
                className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-asher-gold hover:text-asher-gold-light transition-colors cursor-pointer"
              >
                <span>View All</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        )}

        {/* Exact Asher Power stacked dark-navy FAQ card list with subtle shadow seams */}
        <div className="rounded-lg overflow-hidden border border-white/6 shadow-[0_18px_40px_rgba(4,12,24,0.5)] divide-y divide-asher-navy-deep/90">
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
                  className="w-full px-5 sm:px-8 py-6 sm:py-7 text-left flex items-center justify-between gap-5 cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-asher-gold"
                >
                  <span className="font-display text-[15.5px] sm:text-[1.08rem] font-bold text-asher-gold leading-[1.42] pr-2">
                    {item.question}
                  </span>
                  <ArrowUpRight
                    className={`h-5 w-5 text-asher-gold shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-90' : ''
                    }`}
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div
                    id={`faq-panel-${item.id}`}
                    className="px-6 sm:px-8 pb-6 sm:pb-7 pt-0 border-t border-white/6"
                  >
                    <p className="pt-4 text-sm sm:text-[15px] text-slate-200 leading-relaxed max-w-[68ch]">
                      {item.answer}
                    </p>
                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      {item.actionPage && item.actionLabel && onNavigate && (
                        <button
                          type="button"
                          onClick={() => onNavigate(item.actionPage!)}
                          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-asher-gold hover:text-asher-gold-light transition-colors cursor-pointer"
                        >
                          <span>{item.actionLabel}</span>
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                      )}
                      {item.id === 'quote-process' && onRequestQuote && (
                        <button
                          type="button"
                          onClick={onRequestQuote}
                          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-asher-gold hover:text-asher-gold-light transition-colors cursor-pointer"
                        >
                          <span>Request a Quote</span>
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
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
