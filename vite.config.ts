import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

interface SeoRouteMeta {
  file: string;
  path: string;
  label: string;
  title: string;
  description: string;
  h1: string;
  lead: string;
  highlights: string[];
}

const BASE_URL = 'https://www.nilehorizongeneraltrading.com';

const SEO_ROUTES: SeoRouteMeta[] = [
  {
    file: 'index.html',
    path: '/',
    label: 'Home',
    title: 'Nile Horizon General Trading PLC — Your Vision, Our Horizon',
    description:
      'Nile Horizon General Trading PLC is a Grade 5 EPC contractor in Ethiopia delivering building, road, bridge construction and electromechanical power works.',
    h1: 'Nile Horizon General Trading PLC — Your Vision, Our Horizon',
    lead: 'Grade 5 EPC contractor headquartered in Sheger City, Ethiopia delivering civil construction, structural steelwork, roads, distribution and MV/HV power works, substations, renewable energy, SCADA automation, and HVAC systems.',
    highlights: [
      'Commercial & Technical Facilities, Roads & Bridges, and Telecom Towers',
      'Grid Connections (HV/MV), Substations, Solar & BESS, SCADA & HVAC Systems',
      'Zero-Harm HSE Governance aligned with ISO 9001, ISO 45001 & ISO 14001',
    ],
  },
  {
    file: 'about-us.html',
    path: '/about-us',
    label: 'About Us',
    title: 'About Us | Nile Horizon General Trading PLC',
    description:
      'Learn about Nile Horizon General Trading PLC — Grade 5 EPC contractor in Sheger City, Ethiopia specialising in construction and electromechanical works.',
    h1: 'About Nile Horizon General Trading PLC',
    lead: 'Ethiopian Grade 5 civil construction and electromechanical engineering contractor partnering with commercial developers, telecom operators, and public utility programmes across Addis Ababa, Sheger City, and regional corridors.',
    highlights: [
      'Six core engineering pillars spanning civil structures, steelwork, power systems, and HSE',
      'Integrated EPC delivery from feasibility and site investigation to SAT commissioning',
      'Headquartered at New Ambo Rd, Melka Nono Sub City, Bero Woreda, Sheger City',
    ],
  },
  {
    file: 'products-and-services.html',
    path: '/products-and-services',
    label: 'Services',
    title: 'Services | Nile Horizon General Trading PLC',
    description:
      'Explore Nile Horizon civil construction and electromechanical services: buildings, roads, bridges, distribution & MV/HV power works, substations, renewable energy, SCADA, and HVAC.',
    h1: 'Construction & Electromechanical Services',
    lead: 'Nine multidisciplinary civil and electromechanical engineering disciplines executed by licensed engineers, rigging specialists, and vetted OEM supply partners.',
    highlights: [
      'Civil Works: Commercial & Technical Facilities, Site Access & Earthworks, Telecom Towers',
      'Power & Energy: HV/MV Transmission, Substations & Critical Power, Hybrid Solar & BESS',
      'Industrial Systems: SCADA & Switchgear Telemetry, Data Centre HVAC, EV Fast-Charging Hubs',
    ],
  },
  {
    file: 'projects.html',
    path: '/projects',
    label: 'Projects',
    title: 'Projects | Nile Horizon General Trading PLC',
    description:
      'Browse delivered civil construction and electromechanical infrastructure projects across Ethiopia by Nile Horizon General Trading PLC.',
    h1: 'Infrastructure & Engineering Projects',
    lead: 'Explore Nile Horizon civil construction, telecom infrastructure, power utility, substation, and industrial HVAC projects delivered across Ethiopia.',
    highlights: [
      'Substations & Critical Power Systems including Sebeta 2 high-voltage upgrades',
      'National grid distribution lines, steel lattice telecom towers, and site civil works',
      'Hybrid solar & battery storage deployments and precision industrial cooling',
    ],
  },
  {
    file: 'safety.html',
    path: '/safety',
    label: 'Safety & Quality',
    title: 'Safety & Quality | Nile Horizon General Trading PLC',
    description:
      'Discover our Zero-Harm Site Standard HSE programme aligned with ISO 9001 & ISO 45001 frameworks, mandatory daily PTHA, and Permit-to-Work controls.',
    h1: 'Zero-Harm HSE Governance & Quality Assurance',
    lead: 'Safety is our foundational commitment under the Golden Triad of Safety, Quality & Productivity, backed by 100% daily Pre-Task Hazard Analysis and Permit-to-Work controls.',
    highlights: [
      'Continuous Zero Lost-Time Injury culture across civil and energized electrical sites',
      'Aligned with ISO 9001 Quality, ISO 45001 OH&S, and ISO 14001 Environmental standards',
      'TIA-222 & ITU-T engineering quality supervision and formal FAT/SAT commissioning logs',
    ],
  },
  {
    file: 'vacancy.html',
    path: '/vacancy',
    label: 'Current Vacancies',
    title: 'Current Vacancies | Nile Horizon General Trading PLC',
    description:
      'Explore current vacancies and career opportunities for civil engineers, electrical engineers, technicians, and HSE officers at Nile Horizon in Ethiopia.',
    h1: 'Current Vacancies & Engineering Careers',
    lead: 'Join Nile Horizon General Trading PLC’s civil construction, electromechanical engineering, site supervision, and HSE teams building vital infrastructure across Ethiopia.',
    highlights: [
      'Opportunities for Civil, Structural, Electrical & Electromechanical Engineers',
      'Field Technicians, SCADA Automation Specialists & HSE Officers',
      'Equal-opportunity engineering environment based in Sheger City & project sites',
    ],
  },
  {
    file: 'jobs.html',
    path: '/jobs',
    label: 'Jobs',
    title: 'Jobs | Nile Horizon General Trading PLC',
    description:
      'Apply for open engineering, field technician, construction supervision, and safety jobs with Nile Horizon General Trading PLC in Ethiopia.',
    h1: 'Open Jobs & Technical Roles',
    lead: 'View active job openings across construction management, power systems engineering, telecom rollout, and workplace health & safety.',
    highlights: [
      'Direct application portal and technical desk review',
      'Competitive project roles in Addis Ababa, Sheger City, and regional corridors',
    ],
  },
  {
    file: 'values.html',
    path: '/values',
    label: 'Values & Impact',
    title: 'Values & Impact | Nile Horizon General Trading PLC',
    description:
      'Our guiding principles, governance standards, industry affiliations, and community impact across Ethiopia.',
    h1: 'Mission, Guiding Principles & ESG Impact',
    lead: 'Six enterprise governance pillars uniting engineering precision, open-book QA/QC accountability, zero-harm safety, environmental stewardship, and local workforce empowerment.',
    highlights: [
      'Mission-First delivery with transparent BOQ, QA/QC, and milestone reporting',
      'ISO 14001-aligned site environmental protection & hybrid renewable adoption',
      'Long-term community impact and Ethiopian technical capacity development',
    ],
  },
  {
    file: 'faq.html',
    path: '/faq',
    label: 'FAQ',
    title: 'FAQ | Nile Horizon General Trading PLC',
    description:
      'Frequently asked questions about Grade 5 EPC standing, construction and electromechanical services, safety standards, and requesting a quote.',
    h1: 'Frequently Asked Questions',
    lead: 'Answers regarding our Grade 5 EPC licensing, turnkey construction and electromechanical capabilities, statutory compliance, HSE controls, and tender submission process.',
    highlights: [
      'Licensing, TIN, VAT & statutory vendor pre-qualification readiness',
      'Mobilisation timelines, SLA response windows & OEM equipment warranties',
      'How to submit RFPs, BOQs, and technical drawings to tenders@nilehorizongeneraltrading.com',
    ],
  },
  {
    file: 'contact-us.html',
    path: '/contact-us',
    label: 'Contact Us',
    title: 'Contact Us | Nile Horizon General Trading PLC',
    description:
      'Request an engineering consultation or contact Nile Horizon General Trading PLC desks in Sheger City, Ethiopia via tenders@, info@, procurement@, or contact@nilehorizongeneraltrading.com.',
    h1: 'Contact Nile Horizon General Trading PLC',
    lead: 'Reach our Tender & Bid Management, Operations, Projects & Procurement, or Corporate General desks in Sheger City, Ethiopia.',
    highlights: [
      'Tender & Bid Management Desk: tenders@nilehorizongeneraltrading.com | +251 92 034 3596',
      'Operations Desk: info@nilehorizongeneraltrading.com | +251 91 380 0644',
      'Projects & Procurement Desk: procurement@nilehorizongeneraltrading.com | +251 91 900 7225',
      'Corporate & General: contact@nilehorizongeneraltrading.com | +251 91 342 1883',
    ],
  },
];

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildFallbackBody(route: SeoRouteMeta): string {
  const desktopLinks = [
    {label: 'About Us', href: '/about-us'},
    {label: 'Services', href: '/products-and-services'},
    {label: 'Projects', href: '/projects'},
    {label: 'Careers', href: '/vacancy'},
    {label: 'Safety', href: '/safety'},
    {label: 'FAQ', href: '/faq'},
  ];

  const allNavLinks = [
    {label: 'About Us', href: '/about-us'},
    {label: 'Services', href: '/products-and-services'},
    {label: 'Projects', href: '/projects'},
    {label: 'Current Vacancies', href: '/vacancy'},
    {label: 'Safety & Quality', href: '/safety'},
    {label: 'Values & Impact', href: '/values'},
    {label: 'FAQ', href: '/faq'},
    {label: 'Contact Us', href: '/contact-us'},
  ];

  const desktopNavHtml = desktopLinks
    .map(
      (link) =>
        `<a href="${link.href}" class="py-1 underline-offset-8 decoration-2 decoration-asher-gold transition-colors duration-150 whitespace-nowrap shrink-0 hover:text-asher-gold hover:underline">${escapeHtml(link.label)}</a>`
    )
    .join('');

  const srLinksHtml = allNavLinks
    .map((link) => `<a href="${link.href}">${escapeHtml(link.label)}</a>`)
    .join('');

  const headerHtml = `<header class="fixed top-0 inset-x-0 z-50 transition-all duration-200 border-b bg-[#091c34]/95 backdrop-blur-md border-white/10">
  <div class="mx-auto max-w-[1220px] px-5 sm:px-8 flex items-center justify-between gap-4 sm:gap-6 h-[62px] sm:h-[66px]">
    <a href="/" class="inline-flex items-center gap-3 sm:gap-3.5 text-left whitespace-nowrap shrink-0">
      <img src="/assets/extracted/logo.png" alt="Nile Horizon logo" class="h-[28px] w-auto sm:h-[32px] object-contain shrink-0 drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)]" />
      <span class="inline-flex flex-col items-start justify-center leading-none">
        <span class="font-display text-[15.5px] sm:text-[17px] font-extrabold tracking-[0.04em] text-white leading-none whitespace-nowrap">NILE HORIZON</span>
        <span class="mt-1 font-display text-[8px] sm:text-[8.5px] font-semibold tracking-[0.16em] sm:tracking-[0.18em] text-asher-gold uppercase leading-none whitespace-nowrap">GENERAL TRADING PLC</span>
      </span>
    </a>
    <nav aria-label="Primary navigation" class="hidden lg:flex items-center gap-7 text-sm font-semibold text-white/92">${desktopNavHtml}</nav>
    <div class="flex items-center shrink-0">
      <a href="/contact-us" class="hidden lg:inline-flex items-center justify-center px-5 py-2 text-sm font-bold text-asher-gold border-2 border-asher-gold rounded-md whitespace-nowrap shrink-0">Submit Tender / Inquiry</a>
      <span aria-hidden="true" class="lg:hidden inline-flex items-center justify-center h-10 w-10 -mr-1.5 rounded-md text-asher-gold">
        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
      </span>
    </div>
  </div>
</header>`;

  const srFooterHtml = `<footer style="position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0;">
  <nav aria-label="Footer navigation">${srLinksHtml}</nav>
  <p>Nile Horizon General Trading PLC · New Ambo Rd, Melka Nono Sub City, Bero Woreda, Sheger City, 1000, Ethiopia · contact@nilehorizongeneraltrading.com</p>
</footer>`;

  const chatWidgetHtml = `<div aria-hidden="true" class="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-4 sm:bottom-7 sm:right-7 z-40 flex flex-col items-end">
  <span class="relative h-9 w-9 sm:h-11 sm:w-11 rounded-full bg-asher-gold text-asher-navy-deep border-2 border-asher-navy-deep ring-1 ring-white/35 shadow-[0_10px_28px_rgba(2,8,18,0.75)] inline-flex items-center justify-center opacity-95">
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>
  </span>
</div>`;

  if (route.path === '/') {
    return `<div class="min-h-screen bg-asher-navy text-white flex flex-col">
  ${headerHtml}
  <main class="flex-1 bg-asher-navy text-white">
    <section class="relative min-h-[100svh] lg:min-h-[max(680px,100svh)] flex items-center overflow-hidden pt-24 pb-12 lg:pt-28 lg:pb-16">
      <div class="absolute inset-0">
        <img src="/src/assets/images/hero_industrial_power_1796499143180.jpg" alt="Electrical substation and power infrastructure illuminated at dusk" class="h-full w-full object-cover object-right sm:object-center brightness-110 contrast-105" />
        <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-[#071f36]/96 via-[#0c3d66]/76 to-[#0c2136]/62"></div>
        <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-r from-[#061b30]/88 via-[#0c3a62]/54 to-transparent"></div>
      </div>
      <div class="relative z-10 mx-auto w-full max-w-[1220px] px-6 sm:px-8">
        <div class="max-w-[700px]">
          <h1 class="font-display font-extrabold tracking-tight leading-[1.06] drop-shadow-[0_3px_14px_rgba(4,14,28,0.5)]">
            <span class="block text-asher-gold text-[clamp(2.2rem,4.8vw,3.85rem)]">Your Vision,</span>
            <span class="block text-white text-[clamp(2.55rem,5.6vw,4.5rem)] leading-[1.03] mt-0.5">Our Horizon</span>
          </h1>
          <p class="mt-3.5 font-display text-sm sm:text-base font-semibold tracking-wide text-asher-gold/95 uppercase drop-shadow-[0_1px_4px_rgba(6,24,44,0.45)]">
            Engineering, Construction &amp; Electromechanical Contracting.
          </p>
          <p class="mt-2.5 text-[1rem] sm:text-lg text-white/92 leading-[1.5] max-w-[44ch] font-light drop-shadow-[0_1px_6px_rgba(6,24,44,0.35)]">
            Building durable structures and reliable electromechanical systems—delivered safely and on schedule.
          </p>
          <div class="mt-6 sm:mt-7 flex flex-col sm:flex-row sm:items-center gap-3 max-w-[290px] sm:max-w-none">
            <a href="/contact-us" class="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-[14.5px] font-bold text-asher-navy-deep bg-asher-gold hover:bg-asher-gold-light rounded-md transition-colors shadow-[0_10px_24px_rgba(3,12,24,0.35)] whitespace-nowrap">
              <span>Request a Tender / Proposal</span>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>
            </a>
            <div class="flex items-center gap-2.5 w-full sm:w-auto">
              <a href="mailto:contact@nilehorizongeneraltrading.com" class="flex-1 sm:flex-none h-[48px] inline-flex items-center justify-center px-6 text-[14.5px] font-medium text-white border border-white/45 bg-asher-navy/30 rounded-md backdrop-blur-[2px]">
                Email Us
              </a>
              <a href="tel:+251913421883" aria-label="Call Nile Horizon Corporate Office" class="h-[48px] w-[48px] shrink-0 rounded-md border border-white/45 bg-asher-navy/30 text-asher-gold inline-flex items-center justify-center backdrop-blur-[2px]">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              </a>
            </div>
          </div>
          <div aria-label="Company credentials" class="mt-6 pt-3.5 border-t border-white/18 inline-flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-mono uppercase tracking-[0.12em] text-white/85 select-none">
            <span class="inline-flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="h-3.5 w-3.5 text-asher-gold shrink-0" aria-hidden="true"><path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"/><circle cx="12" cy="8" r="6"/></svg>
              <span>GRADE 5 · EPC</span>
            </span>
            <span aria-hidden="true" class="h-3 w-px bg-white/30"></span>
            <span class="inline-flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="h-3.5 w-3.5 text-asher-gold shrink-0" aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>
              <span>Safety First</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  </main>
  ${chatWidgetHtml}
  ${srFooterHtml}
</div>`;
  }

  return `<div class="min-h-screen bg-asher-navy text-white flex flex-col">
  ${headerHtml}
  <main class="flex-1 bg-asher-navy text-white">
    <section class="relative min-h-[100svh] flex items-center overflow-hidden pt-[100px] pb-11 sm:pt-28 sm:pb-14 lg:pt-32 lg:pb-16 bg-asher-navy text-white">
      <div class="absolute inset-0">
        <img src="/src/assets/images/hero_industrial_power_1796499143180.jpg" alt="${escapeHtml(route.label)}" class="h-full w-full object-cover object-center" />
        <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-[#0e5a8d]/88 via-[#1f6da3]/62 to-asher-navy"></div>
        <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-r from-[#0e4e7c]/85 via-[#155b8d]/45 to-transparent"></div>
      </div>
      <div class="relative z-10 mx-auto w-full max-w-[1220px] px-5 sm:px-8">
        <a href="/" class="mb-5 inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-asher-gold hover:text-white transition-colors">
          <span>Back to Home</span>
        </a>
        <div class="max-w-3xl">
          <p class="inline-flex items-center gap-2 font-display text-xs sm:text-sm font-bold tracking-widest text-asher-gold uppercase mb-2.5">${escapeHtml(route.label)}</p>
          <h1 class="font-display font-extrabold tracking-tight text-[clamp(1.78rem,6.4vw,3.45rem)] leading-[1.08] text-balance break-words text-white">${escapeHtml(route.h1)}</h1>
          <div class="mt-4 h-[3px] w-24 bg-asher-gold" aria-hidden="true"></div>
          <p class="mt-5 text-base sm:text-lg text-white/92 leading-relaxed max-w-[60ch]">${escapeHtml(route.lead)}</p>
        </div>
      </div>
    </section>
  </main>
  ${chatWidgetHtml}
  ${srFooterHtml}
</div>`;
}

function buildRouteHtml(baseHtml: string, route: SeoRouteMeta): string {
  const canonicalUrl = route.path === '/' ? `${BASE_URL}/` : `${BASE_URL}${route.path}`;
  let html = baseHtml;

  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(route.title)}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
    `<meta name="description" content="${escapeHtml(route.description)}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
    `<link rel="canonical" href="${canonicalUrl}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:url" content="${canonicalUrl}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:title" content="${escapeHtml(route.title)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:description" content="${escapeHtml(route.description)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:title" content="${escapeHtml(route.title)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:description" content="${escapeHtml(route.description)}" />`
  );

  const preloadTags = [
    '<link rel="preload" as="image" href="/assets/extracted/logo.png" />',
    '<link rel="preload" as="image" href="/src/assets/images/hero_industrial_power_1796499143180.jpg" />',
  ];

  if (route.path !== '/') {
    const breadcrumbLd = {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: route.title,
      description: route.description,
      url: canonicalUrl,
      isPartOf: {
        '@type': 'WebSite',
        name: 'Nile Horizon General Trading PLC',
        url: `${BASE_URL}/`,
      },
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${BASE_URL}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: route.label,
            item: canonicalUrl,
          },
        ],
      },
    };
    preloadTags.push(
      `<script type="application/ld+json">${JSON.stringify(breadcrumbLd)}</script>`
    );
  }

  html = html.replace('</head>', `    ${preloadTags.join('\n    ')}\n  </head>`);

  html = html.replace(
    '<div id="root"></div>',
    `<div id="root">${buildFallbackBody(route)}</div>`
  );
  return html;
}

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs still resolve,
      // and writes crawlable static HTML snapshots per route for Google Sitelinks.
      {
        name: 'copy-unbundled-src-assets-and-prerender-seo',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }

          const distIndexPath = path.resolve(distDir, 'index.html');
          if (fs.existsSync(distIndexPath)) {
            const baseHtml = fs.readFileSync(distIndexPath, 'utf8');
            for (const route of SEO_ROUTES) {
              const rendered = buildRouteHtml(baseHtml, route);
              fs.writeFileSync(path.resolve(distDir, route.file), rendered, 'utf8');
            }
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
