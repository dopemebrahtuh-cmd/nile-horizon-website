import { Download, ShieldCheck, X } from 'lucide-react';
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

  <h2>Safety Performance Index: -52% Lower Than National Industry Benchmark</h2>
  <p>${GOLDEN_TRIAD_CONTENT.intro}</p>
  <p><strong>${GOLDEN_TRIAD_CONTENT.campaign.goalTitle}</strong> ${GOLDEN_TRIAD_CONTENT.campaign.goalBody}</p>
  <p>${GOLDEN_TRIAD_CONTENT.synthesis.body}</p>

  <h2>Affiliations &amp; Accreditations</h2>
  <p>${AFFILIATIONS_CONTENT.items.map((a) => `${a.code} (${a.name})`).join(' · ')}</p>

  <hr />
  <div class="meta">
    <strong>${COMPANY_INFO.brandFull}</strong><br/>
    Corporate Headquarters: ${COMPANY_INFO.headquarters}<br/>
    ${COMPANY_INFO.tradeRegistration}<br/>
    Telephone: ${COMPANY_INFO.phones.map((p) => `${p.number} (${p.desk})`).join(' | ')}<br/>
    Email: ${COMPANY_INFO.email} — ${COMPANY_INFO.emailSubtext}<br/>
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

  const maxRate = 3.5;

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
              className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-white"
            >
              -52% Lower Incident Rate vs. National Benchmark
            </h3>
            <p className="mt-1 text-xs sm:text-sm text-slate-300">
              {GOLDEN_TRIAD_CONTENT.indexCard.badge}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close safety chart"
            className="h-9 w-9 inline-flex items-center justify-center rounded-lg text-slate-300 hover:text-white hover:bg-white/10 cursor-pointer shrink-0"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-300 mb-6">
            <span>Total Recordable Incident Rate (TRIR) per 200,000 work hours</span>
            <div className="flex items-center gap-4 font-medium">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-xs bg-slate-500" aria-hidden="true" />
                National Industry Benchmark
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-xs bg-asher-gold" aria-hidden="true" />
                Nile Horizon PLC
              </span>
            </div>
          </div>

          {/* Crisp tabular horizontal bar comparison */}
          <div className="space-y-4">
            {GOLDEN_TRIAD_CONTENT.chartYears.map((row) => {
              const natWidth = Math.round((row.national / maxRate) * 100);
              const nhWidth = Math.round((row.nileHorizon / maxRate) * 100);
              const diffPct = Math.round(((row.national - row.nileHorizon) / row.national) * 100);

              return (
                <div key={row.year} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-mono tabular-nums">
                    <span className="font-semibold text-white">{row.year}</span>
                    <span className="text-nile-green font-semibold">
                      -{diffPct}% below benchmark
                    </span>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-3">
                      <div className="h-3 flex-1 bg-asher-navy-deep rounded-xs overflow-hidden">
                        <div
                          className="h-full bg-slate-500"
                          style={{ width: `${natWidth}%` }}
                        />
                      </div>
                      <span className="w-10 text-right font-mono text-xs text-slate-400 tabular-nums">
                        {row.national.toFixed(2)}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="h-3 flex-1 bg-asher-navy-deep rounded-xs overflow-hidden">
                        <div
                          className="h-full bg-asher-gold"
                          style={{ width: `${nhWidth}%` }}
                        />
                      </div>
                      <span className="w-10 text-right font-mono text-xs font-semibold text-asher-gold tabular-nums">
                        {row.nileHorizon.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <p className="mt-6 pt-5 border-t border-white/10 text-xs sm:text-sm text-slate-300 leading-relaxed">
            {GOLDEN_TRIAD_CONTENT.campaign.goalBody}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={downloadCapabilitiesBrochure}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-bold text-asher-navy-deep bg-asher-gold hover:bg-asher-gold-light rounded-lg transition-colors cursor-pointer"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Safety &amp; Capabilities Brochure</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-sm font-semibold text-asher-gold border border-asher-gold/60 hover:bg-asher-gold/10 rounded-lg transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
