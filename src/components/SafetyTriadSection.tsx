import { useState, useEffect } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Download,
  ShieldCheck,
  X,
} from 'lucide-react';
import { GOLDEN_TRIAD_CONTENT } from '../data/nileHorizonData';
import { ResilientImage } from './ResilientImage';
import { downloadCapabilitiesBrochure } from './SafetyChartModal';

interface SafetyTriadSectionProps {
  onOpenSafetyChart: () => void;
  onSelectProtocol: (protocolTitle: string) => void;
}

type TriadStep = (typeof GOLDEN_TRIAD_CONTENT.steps)[number];

export function SafetyTriadSection({
  onOpenSafetyChart,
  onSelectProtocol,
}: SafetyTriadSectionProps) {
  const [activeStep, setActiveStep] = useState<TriadStep | null>(null);

  useEffect(() => {
    if (!activeStep) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveStep(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeStep]);

  return (
    <section id="safety" className="bg-asher-navy-deep text-white border-t border-white/10">
      {/* Centered -52% Safety Performance Index Card (unified dark-navy + thin gold border) */}
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8 py-14 lg:py-18">
        <div className="max-w-xl mx-auto">
          <div className="bg-asher-card border border-asher-gold/45 rounded-xl p-6 sm:p-8 text-center shadow-[0_14px_34px_rgba(3,10,20,0.45)]">
            <p className="inline-flex items-center justify-center gap-2 font-mono text-[11px] sm:text-xs font-bold tracking-widest text-asher-gold uppercase">
              <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{GOLDEN_TRIAD_CONTENT.indexCard.label}</span>
            </p>
            <div className="my-4 h-px bg-asher-gold/25" aria-hidden="true" />
            <p className="font-mono text-[11px] font-semibold tracking-widest text-slate-300 uppercase">
              {GOLDEN_TRIAD_CONTENT.indexCard.metricLabel}
            </p>
            <div className="mt-2.5 flex items-center justify-center gap-3">
              <span className="inline-flex items-center justify-center h-11 w-11 rounded-md bg-asher-gold/15 border border-asher-gold/30 text-asher-gold">
                <ShieldCheck className="h-6 w-6" aria-hidden="true" />
              </span>
              <span className="font-mono text-5xl sm:text-6xl font-bold text-asher-gold tabular-nums tracking-tight">
                {GOLDEN_TRIAD_CONTENT.indexCard.metric}
              </span>
            </div>
            <p className="mt-3 text-sm sm:text-base font-medium text-white">
              {GOLDEN_TRIAD_CONTENT.indexCard.caption}
            </p>
            <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-center gap-2 text-[11px] sm:text-xs font-semibold text-slate-200 leading-relaxed">
              <Award className="h-4 w-4 text-asher-gold shrink-0" aria-hidden="true" />
              <span>{GOLDEN_TRIAD_CONTENT.indexCard.badge}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Executive HSE Governance & Real Site Inspection Band */}
      <div className="bg-[#0d1f36] border-y border-asher-gold/25 text-white py-14 lg:py-20">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-xl border border-asher-gold/35 bg-asher-navy shadow-[0_14px_34px_rgba(3,10,20,0.5)]">
                <ResilientImage
                  src="/assets/extracted/projects/site_supervision_qaqc.jpg"
                  alt="Nile Horizon site engineers wearing hard hats and high-visibility vests conducting a structural safety inspection"
                  fallbackLabel="Field HSE Inspection"
                  className="w-full aspect-[16/10] object-cover object-top"
                />
                <div className="px-4 py-2.5 bg-asher-navy-deep/90 border-t border-white/10 flex items-center justify-between gap-2 text-[11px] font-mono text-slate-200">
                  <span className="text-asher-gold font-semibold uppercase tracking-wider">
                    Field HSE Inspection
                  </span>
                  <span className="text-slate-300">Zero-Harm Standard</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-bold tracking-widest text-asher-gold uppercase mb-3">
                <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{GOLDEN_TRIAD_CONTENT.campaign.label}</span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white leading-tight text-balance">
                {GOLDEN_TRIAD_CONTENT.campaign.headlineLead}{' '}
                <span className="text-asher-gold">
                  {GOLDEN_TRIAD_CONTENT.campaign.headlineAccent}
                </span>
              </h3>

              <div className="mt-4 h-[2px] w-20 bg-asher-gold/85" aria-hidden="true" />

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="bg-asher-card border border-asher-gold/30 text-white rounded-xl p-5 sm:p-6 shadow-md">
                  <h4 className="font-display text-xs sm:text-sm font-extrabold text-asher-gold tracking-wide uppercase">
                    {GOLDEN_TRIAD_CONTENT.campaign.warningTitle}
                  </h4>
                  <p className="mt-2.5 text-sm text-slate-200 leading-relaxed">
                    {GOLDEN_TRIAD_CONTENT.campaign.warningBody}
                  </p>
                </div>

                <div className="bg-asher-navy border border-white/12 text-white rounded-xl p-5 sm:p-6 shadow-md">
                  <h4 className="font-display text-xs sm:text-sm font-extrabold text-asher-gold tracking-wide uppercase">
                    {GOLDEN_TRIAD_CONTENT.campaign.goalTitle}
                  </h4>
                  <p className="mt-2.5 text-sm text-slate-200 leading-relaxed">
                    {GOLDEN_TRIAD_CONTENT.campaign.goalBody}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 1. SAFETY FIRST | 2. QUALITY CONTROL | 3. TRUE PRODUCTIVITY — Unified dark-navy cards */}
      <div id="productivity" className="asher-blueprint-bg pt-16 pb-24 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {GOLDEN_TRIAD_CONTENT.steps.map((step) => (
              <article
                key={step.id}
                className="bg-asher-card border border-asher-gold/35 hover:border-asher-gold/75 rounded-xl p-6 flex flex-col justify-between transition-colors shadow-[0_12px_28px_rgba(3,10,20,0.35)]"
              >
                <div className="flex flex-col flex-1">
                  <p className="font-mono text-[11px] font-bold tracking-widest text-asher-gold uppercase">
                    {step.standardTag}
                  </p>
                  <h3 className="mt-1.5 font-display text-lg sm:text-xl font-extrabold text-white tracking-wide uppercase">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-asher-gold/90">
                    {step.protocolName}
                  </p>
                  <div className="my-4 h-px bg-asher-gold/25" aria-hidden="true" />
                  <p className="flex-1 text-sm sm:text-[15px] text-slate-200 leading-relaxed">
                    {step.body}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setActiveStep(step)}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold tracking-wide uppercase text-asher-gold border border-asher-gold/55 hover:bg-asher-gold hover:text-asher-navy rounded-md transition-colors cursor-pointer"
                  >
                    <span>{step.cta}</span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* Integrated EPC Value Strip */}
          <div className="mt-12 bg-asher-card border border-asher-gold/40 rounded-xl p-6 sm:p-9 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-[0_14px_32px_rgba(3,10,20,0.4)]">
            <div className="max-w-3xl">
              <p className="font-mono text-xs font-bold text-asher-gold tracking-widest uppercase">
                {GOLDEN_TRIAD_CONTENT.synthesis.label}
              </p>
              <p className="mt-2.5 text-sm sm:text-base text-slate-200 leading-relaxed">
                {GOLDEN_TRIAD_CONTENT.synthesis.body}
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenSafetyChart}
              className="w-full lg:w-auto inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-3 sm:py-3.5 text-xs sm:text-sm font-bold tracking-wide uppercase text-asher-navy bg-asher-gold hover:bg-asher-gold-light rounded-md transition-colors cursor-pointer text-center sm:whitespace-nowrap shrink-0"
            >
              <span>{GOLDEN_TRIAD_CONTENT.synthesis.cta}</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Interactive Protocol Detail Modal */}
      {activeStep && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="protocol-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-asher-navy-deep/85 backdrop-blur-xs"
          onClick={() => setActiveStep(null)}
        >
          <div
            className="bg-asher-card border border-asher-gold/45 rounded-xl max-w-xl w-full max-h-[88vh] overflow-y-auto shadow-2xl text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-5 sm:p-6 bg-asher-navy-deep border-b border-white/10 flex items-start justify-between gap-4 rounded-t-xl">
              <div>
                <p className="font-mono text-[11px] font-bold tracking-widest text-asher-gold uppercase">
                  {activeStep.standardTag}
                </p>
                <h3
                  id="protocol-modal-title"
                  className="mt-1 font-display text-xl sm:text-2xl font-extrabold text-white"
                >
                  {activeStep.protocolName}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveStep(null)}
                aria-label="Close protocol details"
                className="h-9 w-9 inline-flex items-center justify-center rounded-md border border-white/15 text-slate-300 hover:text-white hover:bg-white/10 cursor-pointer shrink-0"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-5 sm:p-6">
              <p className="text-sm sm:text-[15px] text-slate-200 leading-relaxed">
                {activeStep.body}
              </p>

              <div className="mt-5 pt-4 border-t border-white/10">
                <p className="font-mono text-[11px] font-bold tracking-widest text-asher-gold uppercase mb-3">
                  Key Field Controls &amp; Deliverables
                </p>
                <ul className="space-y-2.5 text-sm text-slate-100">
                  {activeStep.checklist.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="h-4 w-4 text-asher-gold shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={downloadCapabilitiesBrochure}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold tracking-wide uppercase text-asher-gold border border-asher-gold/55 hover:bg-asher-gold/12 rounded-md transition-colors cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>DOWNLOAD HSE BROCHURE</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const topic = `HSE / QA Documentation Request: ${activeStep.protocolName}`;
                    setActiveStep(null);
                    onSelectProtocol(topic);
                  }}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold tracking-wide uppercase text-asher-navy bg-asher-gold hover:bg-asher-gold-light rounded-md transition-colors cursor-pointer"
                >
                  <span>REQUEST DOCUMENTATION</span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
