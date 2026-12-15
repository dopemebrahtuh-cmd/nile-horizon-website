import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

type SubpageIconName =
  | 'building'
  | 'zap'
  | 'layers'
  | 'shield'
  | 'briefcase'
  | 'compass'
  | 'help'
  | 'phone';

interface SeoRouteMeta {
  file: string;
  path: string;
  label: string;
  title: string;
  description: string;
  h1: string;
  lead: string;
  kicker?: string;
  icon?: SubpageIconName;
  titleLead?: string;
  titleAccent?: string;
  invertTitleColors?: boolean;
  primaryCtaLabel?: string;
  secondaryCtaLabel?: string;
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
    kicker: 'ABOUT NILE HORIZON',
    icon: 'building',
    titleLead: 'A Leader in Construction & Electromechanical',
    titleAccent: 'Works, Industrial Infrastructure, and Energy Services',
    h1: 'A Leader in Construction & Electromechanical Works, Industrial Infrastructure, and Energy Services',
    lead: 'NILE HORIZON GENERAL TRADING PLC is a Grade 5 EPC contractor delivering civil construction and electromechanical works across Ethiopia. We build commercial and industrial structures, roads, bridges, structural steelwork, and water and drainage works alongside distribution and MV/HV power works, substation civil and electromechanical works, renewable energy, SCADA automation, and mechanical and HVAC systems.',
    primaryCtaLabel: 'REQUEST PROPOSAL',
    secondaryCtaLabel: 'VIEW PROJECTS',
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
    kicker: 'PRODUCTS & SERVICES',
    icon: 'zap',
    titleLead: 'Enterprise, Telecom & Utility',
    titleAccent: 'Infrastructure Services',
    h1: 'Enterprise, Telecom & Utility Infrastructure Services',
    lead: 'Nile Horizon partners with telecom operators, commercial enterprises, and public utilities (including EEP and EEU programmes) across Ethiopia as a Grade 5 civil and electromechanical contractor—structured across all 9 engineering disciplines below.',
    primaryCtaLabel: 'REQUEST PROPOSAL',
    secondaryCtaLabel: 'OUR PROJECTS',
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
    kicker: 'EXECUTIVE PROJECT PORTFOLIO',
    icon: 'layers',
    titleLead: 'OUR',
    titleAccent: 'PROJECTS',
    invertTitleColors: true,
    h1: 'OUR PROJECTS',
    lead: 'Delivered construction and electromechanical works across Ethiopia — structured across our 9 Engineering Disciplines with transparent prime/subcontracting roles, engineering capacity specs, and verified HSE outcomes.',
    primaryCtaLabel: 'REQUEST PROPOSAL',
    secondaryCtaLabel: 'CONTACT US',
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
    kicker: 'THE GOLDEN TRIAD',
    icon: 'shield',
    titleLead: 'SAFETY, QUALITY & PRODUCTIVITY INTEGRATED',
    h1: 'SAFETY, QUALITY & PRODUCTIVITY INTEGRATED',
    lead: 'Nile Horizon General Trading PLC integrates safety, quality, and productivity across every construction and electromechanical project in Ethiopia. As a Grade 5 EPC contractor, maintaining an injury-free work environment is a non-negotiable operational standard.',
    primaryCtaLabel: 'VIEW SAFETY CHART',
    secondaryCtaLabel: 'REQUEST PROPOSAL',
    highlights: [
      'Continuous Zero Lost-Time Injury culture across civil and energised electrical sites',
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
    kicker: 'VACANCY & CAREERS',
    icon: 'briefcase',
    titleLead: 'Current',
    titleAccent: 'Vacancies',
    h1: 'Current Vacancies',
    lead: 'Join our Grade 5 EPC engineering, civil construction, electromechanical, and HSE teams delivering vital infrastructure projects across Ethiopia.',
    primaryCtaLabel: 'APPLY ONLINE',
    secondaryCtaLabel: 'ABOUT US',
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
    kicker: 'CAREERS & JOBS',
    icon: 'briefcase',
    titleLead: 'Open',
    titleAccent: 'Jobs & Roles',
    h1: 'Open Jobs & Roles',
    lead: 'Join our Grade 5 EPC engineering, civil construction, electromechanical, and HSE teams delivering vital infrastructure projects across Ethiopia.',
    primaryCtaLabel: 'APPLY ONLINE',
    secondaryCtaLabel: 'ABOUT US',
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
    kicker: 'MISSION FIRST & GOVERNANCE',
    icon: 'compass',
    titleLead: 'Our',
    titleAccent: 'Guiding Principles',
    h1: 'Our Guiding Principles',
    lead: 'Six enterprise commitments that guide every Nile Horizon civil construction, telecom infrastructure, and electromechanical engineering project—uniting ethical transparency, SLA discipline, zero-harm HSE, workforce dignity, and client/OEM alignment.',
    primaryCtaLabel: 'REQUEST PROPOSAL',
    secondaryCtaLabel: 'VIEW SAFETY CHART',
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
    kicker: 'FREQUENTLY ASKED QUESTIONS',
    icon: 'help',
    titleLead: 'Answers About Our',
    titleAccent: 'Services & EPC Delivery',
    h1: 'Answers About Our Services & EPC Delivery',
    lead: 'Clear information on Nile Horizon’s Grade 5 EPC classification, construction and electromechanical capabilities, safety standards, and tender process.',
    primaryCtaLabel: 'REQUEST PROPOSAL',
    secondaryCtaLabel: 'VIEW PROJECTS',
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
    kicker: 'CONTACT US',
    icon: 'phone',
    titleLead: 'Speak With Our',
    titleAccent: 'Technical Desk',
    h1: 'Speak With Our Technical Desk',
    lead: 'Reach Nile Horizon General Trading PLC in Sheger City, Ethiopia for project proposals, tenders, civil construction, and electromechanical inquiries.',
    primaryCtaLabel: 'REQUEST A CALLBACK',
    secondaryCtaLabel: 'VIEW PROJECTS',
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

function getSubpageIconSvg(icon?: SubpageIconName): string {
  switch (icon) {
    case 'building':
      return '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-4 w-4" aria-hidden="true"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/></svg>';
    case 'zap':
      return '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-4 w-4" aria-hidden="true"><path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/></svg>';
    case 'layers':
      return '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-4 w-4" aria-hidden="true"><path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/></svg>';
    case 'shield':
      return '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-4 w-4" aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>';
    case 'briefcase':
      return '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-4 w-4" aria-hidden="true"><path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/></svg>';
    case 'compass':
      return '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-4 w-4" aria-hidden="true"><path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"/><circle cx="12" cy="12" r="10"/></svg>';
    case 'help':
      return '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-4 w-4" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/></svg>';
    case 'phone':
      return '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-4 w-4" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>';
    default:
      return '';
  }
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

  const highlightsHtml = route.highlights
    .map((item) => `<li>${escapeHtml(item)}</li>`)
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
  <ul>${highlightsHtml}</ul>
  <nav aria-label="Footer navigation">${srLinksHtml}</nav>
  <p>Nile Horizon General Trading PLC · New Ambo Rd, Melka Nono Sub City, Bero Woreda, Sheger City, 1000, Ethiopia · contact@nilehorizongeneraltrading.com</p>
</footer>`;

  const chatWidgetHtml = `<div aria-hidden="true" class="fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] right-2.5 sm:bottom-6 sm:right-6 z-30 flex flex-col items-end">
  <span class="relative h-8 w-8 sm:h-10 sm:w-10 rounded-full bg-asher-gold text-asher-navy-deep border-2 border-asher-navy-deep ring-1 ring-white/30 shadow-[0_8px_22px_rgba(2,8,18,0.65)] inline-flex items-center justify-center opacity-85">
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>
  </span>
</div>`;

  if (route.path === '/') {
    return `<div class="min-h-screen bg-asher-navy text-white flex flex-col">
  ${headerHtml}
  <main class="flex-1 bg-asher-navy text-white">
    <section class="relative min-h-[540px] sm:min-h-[580px] lg:min-h-[620px] flex items-center overflow-hidden pt-24 pb-10 sm:pt-28 sm:pb-12 lg:pt-28 lg:pb-14">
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
            Engineering, Construction &amp; Electromechanical Contracting
          </p>
          <p class="mt-2.5 text-[1rem] sm:text-lg text-white/92 leading-[1.5] max-w-[44ch] font-light drop-shadow-[0_1px_6px_rgba(6,24,44,0.35)]">
            Building durable structures and reliable electromechanical systems, delivered safely and on schedule.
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

  const arrowLeftSvg =
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-4 w-4" aria-hidden="true"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>';
  const arrowRightSvg =
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-4 w-4" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>';
  const kickerIconSvg = getSubpageIconSvg(route.icon);
  const kickerText = route.kicker || route.label;
  const titleLead = route.titleLead || route.h1;
  const titleAccent = route.titleAccent || '';

  if (route.path === '/projects') {
    const fileTextSvg =
      '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-4 w-4 shrink-0" aria-hidden="true"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/></svg>';
    const phoneBtnSvg =
      '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-4 w-4 shrink-0" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>';

    return `<div class="min-h-screen bg-asher-navy text-white flex flex-col">
  ${headerHtml}
  <main class="flex-1 bg-asher-navy text-white">
    <section class="relative min-h-[420px] lg:min-h-[490px] flex items-center overflow-hidden pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-18">
      <div class="absolute inset-0 grid grid-cols-1 md:grid-cols-2">
        <img src="/assets/extracted/projects/multi_storey_slab_formwork.jpg" alt="Multi-storey civil building construction and formwork works" class="h-full w-full object-cover object-center" />
        <img src="/src/assets/images/hero_industrial_power_1796499143180.jpg" alt="High-voltage electrical substation infrastructure" class="hidden md:block h-full w-full object-cover object-center" />
        <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-[#0e5a8d]/84 via-[#1f6da3]/58 to-asher-navy"></div>
        <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-r from-[#0e4e7c]/82 via-[#155b8d]/42 to-[#0e4e7c]/55"></div>
      </div>
      <div class="relative z-10 mx-auto w-full max-w-[1220px] px-5 sm:px-8">
        <a href="/" class="mb-5 inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-asher-gold hover:text-white transition-colors">
          ${arrowLeftSvg}
          <span>Back to Home</span>
        </a>
        <div class="max-w-3xl">
          <p class="inline-flex items-center gap-2 font-display text-xs sm:text-sm font-bold tracking-widest text-asher-gold uppercase mb-2.5">
            ${kickerIconSvg}
            <span>${escapeHtml(kickerText)}</span>
          </p>
          <h1 class="font-display font-extrabold tracking-tight text-[clamp(2.2rem,5vw,3.8rem)] leading-[1.06]">
            <span class="text-white">${escapeHtml(titleLead)}</span>${titleAccent ? ` <span class="text-asher-gold">${escapeHtml(titleAccent)}</span>` : ''}
          </h1>
          <div class="mt-4 h-[3px] w-24 bg-asher-gold" aria-hidden="true"></div>
          <p class="mt-5 text-base sm:text-lg text-white/92 leading-relaxed max-w-[58ch]">${escapeHtml(route.lead)}</p>
          <div class="mt-7 flex flex-col sm:flex-row sm:items-center gap-3.5 max-w-md sm:max-w-none">
            <a href="/contact-us" class="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-asher-navy bg-asher-gold hover:bg-asher-gold-light rounded-md transition-colors shadow-md whitespace-nowrap">
              ${fileTextSvg}
              <span>${escapeHtml(route.primaryCtaLabel || 'REQUEST PROPOSAL')}</span>
            </a>
            <a href="/contact-us" class="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-asher-gold border-2 border-asher-gold bg-asher-navy/35 hover:bg-asher-gold hover:text-asher-navy rounded-md transition-colors whitespace-nowrap">
              ${phoneBtnSvg}
              <span>${escapeHtml(route.secondaryCtaLabel || 'CONTACT US')}</span>
            </a>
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
    <section class="relative min-h-[370px] lg:min-h-[440px] flex items-center overflow-hidden pt-[100px] pb-11 sm:pt-28 sm:pb-14 lg:pt-32 lg:pb-16 bg-asher-navy text-white">
      <div class="absolute inset-0">
        <img src="/src/assets/images/hero_industrial_power_1796499143180.jpg" alt="${escapeHtml(titleLead)}" class="h-full w-full object-cover object-center" />
        <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-[#0e5a8d]/88 via-[#1f6da3]/62 to-asher-navy"></div>
        <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-r from-[#0e4e7c]/85 via-[#155b8d]/45 to-transparent"></div>
      </div>
      <div class="relative z-10 mx-auto w-full max-w-[1220px] px-5 sm:px-8">
        <a href="/" class="mb-5 inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-asher-gold hover:text-white transition-colors">
          ${arrowLeftSvg}
          <span>Back to Home</span>
        </a>
        <div class="max-w-3xl">
          <p class="inline-flex items-center gap-2 font-display text-xs sm:text-sm font-bold tracking-widest text-asher-gold uppercase mb-2.5">
            ${kickerIconSvg}
            <span>${escapeHtml(kickerText)}</span>
          </p>
          <h1 class="font-display font-extrabold tracking-tight text-[clamp(1.78rem,6.4vw,3.45rem)] leading-[1.08] text-balance break-words">
            <span class="text-asher-gold">${escapeHtml(titleLead)}</span>${titleAccent ? ` <span class="text-white">${escapeHtml(titleAccent)}</span>` : ''}
          </h1>
          <div class="mt-4 h-[3px] w-24 bg-asher-gold" aria-hidden="true"></div>
          <p class="mt-5 text-base sm:text-lg text-white/92 leading-relaxed max-w-[60ch]">${escapeHtml(route.lead)}</p>
          <div class="mt-7 flex flex-col sm:flex-row sm:items-center gap-3.5 max-w-[280px] sm:max-w-none">
            <a href="/contact-us" class="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-asher-navy bg-asher-gold hover:bg-asher-gold-light rounded-md transition-colors shadow-md whitespace-nowrap">
              <span>${escapeHtml(route.primaryCtaLabel || 'REQUEST PROPOSAL')}</span>
              ${arrowRightSvg}
            </a>
            <a href="${route.secondaryCtaLabel === 'ABOUT US' ? '/about-us' : '/projects'}" class="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-asher-gold border-2 border-asher-gold bg-asher-navy/30 hover:bg-asher-gold hover:text-asher-navy rounded-md transition-colors whitespace-nowrap">
              <span>${escapeHtml(route.secondaryCtaLabel || 'CONTACT US')}</span>
            </a>
          </div>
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
