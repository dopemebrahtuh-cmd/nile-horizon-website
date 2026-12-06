import { useEffect } from 'react';
import { ArrowUpRight, Award, HardHat, PackageCheck, PencilRuler, X } from 'lucide-react';

interface Grade5EpcModalProps {
  open: boolean;
  onClose: () => void;
  onViewProjects: () => void;
  onRequestQuote: () => void;
}

const EPC_PILLARS = [
  {
    letter: 'E',
    title: 'Engineering',
    description: 'Detailed civil, structural, electrical, and mechanical design, load studies, and technical drawings.',
    Icon: PencilRuler,
  },
  {
    letter: 'P',
    title: 'Procurement',
    description: 'Verified sourcing, supply, quality inspection, and logistics for specialized materials and industrial equipment.',
    Icon: PackageCheck,
  },
  {
    letter: 'C',
    title: 'Construction',
    description: 'Turnkey site execution, installation, testing, commissioning, and final handover—safely and on schedule.',
    Icon: HardHat,
  },
];

export function Grade5EpcModal({
  open,
  onClose,
  onViewProjects,
  onRequestQuote,
}: Grade5EpcModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="grade5-epc-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-asher-navy-deep/85 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="bg-asher-card border border-asher-gold/45 rounded-xl max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl text-white"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 sm:p-7 bg-asher-navy-deep text-white flex items-start justify-between gap-4 rounded-t-xl border-b border-white/10">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold text-asher-gold tracking-wider uppercase">
              <Award className="h-4 w-4" aria-hidden="true" />
              <span>Licensed Classification &amp; Delivery Model</span>
            </div>
            <h3
              id="grade5-epc-title"
              className="mt-1.5 font-display text-2xl sm:text-[1.65rem] font-extrabold tracking-tight text-white flex items-center gap-2.5"
            >
              <span>GRADE 5</span>
              <span aria-hidden="true" className="h-5 w-[2px] bg-asher-gold/75" />
              <span className="text-asher-gold">EPC</span>
            </h3>
            <p className="mt-1 text-xs sm:text-sm text-slate-300">
              Nile Horizon General Trading PLC — End-to-end accountability under one contract.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Grade 5 EPC details"
            className="h-9 w-9 inline-flex items-center justify-center rounded-lg text-slate-300 hover:text-white hover:bg-white/10 cursor-pointer shrink-0"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 sm:p-7 space-y-5">
          <div className="rounded-lg bg-asher-navy-deep/70 border border-white/10 p-4 sm:p-5 space-y-3">
            <div>
              <div className="text-xs font-bold tracking-wider uppercase text-asher-gold">
                Grade 5 Contractor
              </div>
              <p className="mt-1 text-sm text-slate-200 leading-relaxed">
                Licensed and certified to deliver civil, building, and electromechanical construction projects meeting national regulatory, quality, and safety requirements.
              </p>
            </div>
            <div className="h-px bg-white/10" aria-hidden="true" />
            <div>
              <div className="text-xs font-bold tracking-wider uppercase text-asher-gold">
                EPC Turnkey Delivery
              </div>
              <p className="mt-1 text-sm text-slate-200 leading-relaxed">
                Single-point responsibility covering <strong>Engineering</strong>, <strong>Procurement</strong>, and <strong>Construction</strong>—giving clients predictable cost, unified coordination, and ready-to-operate handover.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {EPC_PILLARS.map(({ letter, title, description, Icon }) => (
              <div
                key={title}
                className="rounded-lg bg-asher-navy/80 border border-asher-gold/25 p-4 flex flex-col gap-2"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-lg font-extrabold text-asher-gold">
                    {letter}
                  </span>
                  <Icon className="h-4 w-4 text-asher-gold/85" aria-hidden="true" />
                </div>
                <div className="font-display text-sm font-bold text-white">{title}</div>
                <p className="text-xs text-slate-300 leading-relaxed">{description}</p>
              </div>
            ))}
          </div>

          <div className="pt-2 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onViewProjects();
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-bold text-asher-navy-deep bg-asher-gold hover:bg-asher-gold-light rounded-lg transition-colors cursor-pointer"
              >
                <span>View Delivered Projects</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onRequestQuote();
                }}
                className="px-4 py-2.5 text-xs sm:text-sm font-semibold text-asher-gold border border-asher-gold/65 hover:bg-asher-gold/10 rounded-lg transition-colors cursor-pointer"
              >
                Request a Quote
              </button>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-2.5 text-xs sm:text-sm font-medium text-slate-300 hover:text-white cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
