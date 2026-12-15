import { CheckCircle2, Download, ShieldCheck, X } from 'lucide-react';
import {
  ABOUT_CONTENT,
  AFFILIATIONS_CONTENT,
  CAPABILITIES_CONTENT,
  COMPANY_INFO,
  GOLDEN_TRIAD_CONTENT,
  HERO_CONTENT,
} from '../data/nileHorizonData';

interface SafetyChartModalProps {
  open: boolean;
  onClose: () => void;
}

export function downloadCapabilitiesBrochure() {
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<title>Nile Horizon General Trading PLC — Safety & Capabilities Brochure</title>
<style>
  body { font-family: Arial, sans-serif; color: #0f172a; margin: 40px; line-height: 1.6; }
  h1, h2, h3 { color: #081120; }
  .banner { background: #081120; color: #fff; padding: 28px 32px; border-radius: 6px; }
  .banner h1 { color: #fff; margin: 0 0 8px; font-size: 26px; }
  .accent { color: #f0ab1d; font-weight: bold; font-size: 13px; letter-spacing: 0.06em; }
  .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin: 16px 0 24px; }
  .card { border: 1px solid #cbd5e1; padding: 14px 16px; border-radius: 6px; }
  .meta { font-size: 13px; color: #334155; }
  hr { border: 0; border-top: 1px solid #cbd5e1; margin: 28px 0; }
</style>
</head>
<body>
  <div class="banner">
    <div class="accent">${COMPANY_INFO.taglineBanner}</div>
    <h1>${COMPANY_INFO.brandFull}</h1>
    <p style="margin:0;color:#cbd5e1;">${HERO_CONTENT.description}</p>
  </div>

  <h2>About Nile Horizon — ${ABOUT_CONTENT.headlineLead} ${ABOUT_CONTENT.headlineAccent}</h2>
  ${ABOUT_CONTENT.paragraphs.map((p) => `<p>${p}</p>`).join('')}

  <h2>Core Pillars</h2>
  <div class="grid">
    ${ABOUT_CONTENT.pillars
      .map(
        (p) =>
          `<div class="card"><strong>${p.number}. ${p.title}</strong><p class="meta">${p.description}</p></div>`
      )
      .join('')}
  </div>

  <h2>Sovereign &amp; Enterprise Infrastructure Services</h2>
  <div class="grid">
    ${CAPABILITIES_CONTENT.cards
      .map(
        (c) =>
          `<div class="card"><div class="meta"><strong>${c.tag}</strong></div><strong>${c.title}</strong><p class="meta">${c.description}</p></div>`
      )
      .join('')}
  </div>

  <h2>HSE Governance &amp; Quality Standards (Aligned with ISO 9001, ISO 45001 &amp; ISO 14001)</h2>
  <p>${GOLDEN_TRIAD_CONTENT.intro}</p>
  <p><strong>${GOLDEN_TRIAD_CONTENT.campaign.goalTitle}</strong> ${GOLDEN_TRIAD_CONTENT.campaign.goalBody}</p>
  <p>${GOLDEN_TRIAD_CONTENT.synthesis.body}</p>

  <h2>Affiliations &amp; Accreditations</h2>
  <p>${AFFILIATIONS_CONTENT.items.map((a) => `${a.code} (${a.name})`).join(' · ')}</p>

  <hr />
  <div class="meta">
    <strong>${COMPANY_INFO.brandFull}</strong><br/>
    Corporate Headquarters: ${COMPANY_INFO.headquarters}<br/>
    Desks: ${COMPANY_INFO.phones.map((p) => `${p.desk}: ${p.email} | ${p.number}`).join(' · ')}<br/>
    ${COMPANY_INFO.ceoDeskLabel}: ${COMPANY_INFO.email} | ${COMPANY_INFO.ceoPhone} — ${COMPANY_INFO.emailSubtext}<br/>
    ${COMPANY_INFO.complianceTitle} · ${COMPANY_INFO.complianceSub}<br/>
    ${COMPANY_INFO.credentials.join(' · ')}<br/><br/>
    ${COMPANY_INFO.copyrightLine}
  </div>
</body>
</html>`;

  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Nile-Horizon-Safety-and-Capabilities-Brochure-2026.html';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function SafetyChartModal({ open, onClose }: SafetyChartModalProps) {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="safety-chart-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-asher-navy-deep/85 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="bg-asher-card border border-asher-gold/45 rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl text-white"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 sm:p-7 bg-asher-navy-deep text-white flex items-start justify-between gap-4 rounded-t-xl border-b border-white/10">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold text-asher-gold tracking-wider uppercase">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>{GOLDEN_TRIAD_CONTENT.indexCard.label}</span>
            </div>
            <h3
              id="safety-chart-title"
              className="mt-1.5 font-display text-xl sm:text-2xl font-extrabold tracking-tight text-white"
            >
              Strict HSE Compliance &amp; Daily PTHA Framework
            </h3>
            <p className="mt-1 text-xs sm:text-sm text-slate-300">
              {GOLDEN_TRIAD_CONTENT.indexCard.badge}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close HSE summary"
            className="h-9 w-9 inline-flex items-center justify-center rounded-lg text-slate-300 hover:text-white hover:bg-white/10 cursor-pointer shrink-0"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 sm:p-7 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {GOLDEN_TRIAD_CONTENT.steps.map((step) => (
              <div
                key={step.id}
                className="rounded-lg bg-asher-navy-deep/80 border border-white/10 p-4 space-y-2.5 sm:last:col-span-2"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-3">
                  <h4 className="font-display text-xs font-extrabold uppercase tracking-wider text-asher-gold">
                    {step.protocolName}
                  </h4>
                  <span className="font-mono text-[10px] sm:text-[10.5px] font-medium text-slate-300 uppercase shrink-0">
                    {step.standardTag}
                  </span>
                </div>
                <ul className="space-y-1.5 text-xs text-slate-200 leading-relaxed">
                  {step.checklist.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2
                        className="h-3.5 w-3.5 text-asher-gold mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <p className="text-[11px] font-mono text-slate-300 leading-relaxed">
            Note: Project-specific HSE dossiers, subcontract references, and completion certificates are furnished directly during formal tender pre-qualification.
          </p>

          <p className="pt-4 border-t border-white/10 text-xs sm:text-sm text-slate-200 leading-relaxed">
            Download our HSE &amp; Capabilities profile for pre-qualification and tender documentation.
          </p>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <button
              type="button"
              onClick={downloadCapabilitiesBrochure}
              className="min-h-[44px] w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-bold text-asher-navy-deep bg-asher-gold hover:bg-asher-gold-light rounded-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Download Safety Brochure</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] w-full sm:w-auto inline-flex items-center justify-center px-5 py-2.5 text-xs sm:text-sm font-semibold text-asher-gold border border-asher-gold/60 hover:bg-asher-gold/10 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
