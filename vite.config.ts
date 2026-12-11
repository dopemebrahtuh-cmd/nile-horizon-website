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
  const navLinks = [
    {label: 'About Us', href: '/about-us'},
    {label: 'Services', href: '/products-and-services'},
    {label: 'Projects', href: '/projects'},
    {label: 'Current Vacancies', href: '/vacancy'},
    {label: 'Safety & Quality', href: '/safety'},
    {label: 'Values & Impact', href: '/values'},
    {label: 'FAQ', href: '/faq'},
    {label: 'Contact Us', href: '/contact-us'},
  ];

  const navHtml = navLinks
    .map(
      (link) =>
        `<a href="${link.href}" style="color:#DDA032;margin-right:16px;text-decoration:none;font-weight:600;">${escapeHtml(link.label)}</a>`
    )
    .join('');

  const listHtml = route.highlights
    .map((item) => `<li style="margin-bottom:8px;">${escapeHtml(item)}</li>`)
    .join('');

  return `<div style="min-height:100vh;min-height:100svh;background:#0B192C;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;padding:24px;font-family:system-ui,-apple-system,sans-serif;">
  <img src="/assets/extracted/logo.png" alt="Nile Horizon General Trading PLC" style="width:68px;height:68px;object-fit:contain;filter:drop-shadow(0 4px 16px rgba(0,0,0,0.45));" />
  <div style="width:28px;height:28px;border-radius:9999px;border:2.5px solid rgba(221,160,50,0.22);border-top-color:#DDA032;animation:nhSpin 0.8s linear infinite;"></div>
  <style>@keyframes nhSpin{to{transform:rotate(360deg)}}</style>
  <div style="position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0;">
    <header>
      <a href="/">NILE HORIZON GENERAL TRADING PLC</a>
      <nav aria-label="Primary navigation">${navHtml}</nav>
    </header>
    <main>
      <h1>${escapeHtml(route.h1)}</h1>
      <p>${escapeHtml(route.lead)}</p>
      <ul>${listHtml}</ul>
    </main>
    <footer>
      <nav aria-label="Footer navigation">${navHtml}</nav>
      <p>Nile Horizon General Trading PLC · New Ambo Rd, Melka Nono Sub City, Bero Woreda, Sheger City, 1000, Ethiopia · contact@nilehorizongeneraltrading.com</p>
    </footer>
  </div>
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
    const ldTag = `    <script type="application/ld+json">${JSON.stringify(breadcrumbLd)}</script>\n  </head>`;
    html = html.replace('</head>', ldTag);
  }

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
