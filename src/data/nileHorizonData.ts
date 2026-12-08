export const SITE_ASSETS = {
  logo: '/assets/extracted/logo.png',
  heroEngineer: '/assets/extracted/hero_engineer.jpg',
  aboutWomanEngineer: '/assets/extracted/about_woman_engineer.jpg',
  capHvTower: '/assets/extracted/projects/400kv_transmission_corridor.jpg',
  capSubstation: '/assets/extracted/projects/grid_substation_build.jpg',
  capRenewable: '/assets/extracted/projects/surge_protection_insulator.jpg',
  capAutomation: '/assets/extracted/projects/lv_distribution_board.jpg',
  capEvCharging: '/assets/extracted/projects/distribution_transformer.jpg',
  capHvac: '/assets/extracted/projects/split_system_hvac.jpg',
  valuesHardhat: '/assets/extracted/values_hardhat.jpg',
  safetyEngineer: '/assets/extracted/safety_engineer.jpg',
  communitySkyline: '/assets/extracted/community_skyline.jpg',
  // Subtle hero atmosphere backdrop from earlier generation kept optional
  heroBackdrop: '/src/assets/images/hero_industrial_power_1796499143180.jpg',
} as const;

export const COMPANY_INFO = {
  brandShort: 'NILE HORIZON',
  brandFull: 'NILE HORIZON GENERAL TRADING PLC',
  brandTitleCase: 'Nile Horizon General Trading PLC',
  taglineBanner: 'YOUR VISION, OUR HORIZON. . SAFETY FIRST.',
  safetyPrefix: 'SAFETY FIRST:',
  mottoQuoted: '"Your Vision, Our Horizon"',
  copyrightLine: '"Your Vision, Our Horizon" – Nile Horizon General Trading PLC © 2026.',
  footerSummary:
    'Pioneering heavyweight logistics, structural civil engineering supply, and sovereign utility infrastructure across East Africa.',
  headquartersLabel: 'CORPORATE HEADQUARTERS',
  headquarters: 'Sheger City, Melka Nono Sub City, Bero Woreda, Ethiopia',
  tradeRegistration: 'Trade Registration No: ET-MTC-2026-948271',
  email: 'contact@nilehorizongeneraltrading.com',
  emailSubtext: '24/7 Operations & Emergency Dispatch',
  phones: [
    { number: '+251 91 342 1883', href: 'tel:+251913421883', desk: 'PROCUREMENT DESK' },
    { number: '+251 91 380 0644', href: 'tel:+251913800644', desk: 'OPERATIONS DESK' },
    { number: '+251 71 342 1883', href: 'tel:+251713421883', desk: 'PROJECTS DESK' },
  ],
  complianceTitle: 'ZERO LOST-TIME INJURY TARGET',
  complianceSub: 'ISO 45001 & ISO 14001 Compliant Operations Grid',
  credentials: ['GRADE 1 INDUSTRIAL GENERAL TRADING', 'VERIFIED STATE PARTNER'],
  sovereignReliability: {
    title: 'SOVEREIGN RELIABILITY',
    body: 'Fully licensed for pan-African cross-border strategic material transit and industrial equipment procurement.',
    cta: '24/7 DISPATCH CONTROL',
  },
} as const;

export const HERO_CONTENT = {
  headlineLead: 'A Leader in',
  headlineAccent: 'Construction & Electromechanical',
  headlineTail: 'Works, Industrial Infrastructure, and Energy Services',
  description:
    'NILE HORIZON GENERAL TRADING PLC is a Grade 5 EPC contractor delivering civil construction and electromechanical works across Ethiopia. We build commercial and industrial structures, roads, bridges, structural steelwork, and water and drainage works alongside high-voltage transmission lines, substations, renewable energy, SCADA automation, and mechanical and HVAC systems.',
  primaryCta: 'EXPLORE OUR CAPABILITIES',
  secondaryCta: 'VIEW SAFETY CHART',
  stats: [
    {
      id: 'epc-standing',
      value: 'Grade 5',
      title: 'EPC Contractor',
      description: 'Licensed turnkey civil construction and electromechanical delivery across Ethiopia.',
      accent: 'blue' as const,
    },
    {
      id: 'incident-rate',
      value: '52%',
      title: 'Lower Incident Rate',
      description: 'Consistently below nationwide industrial benchmark standards.',
      accent: 'gold' as const,
    },
    {
      id: 'zero-injuries',
      value: 'Zero Injuries Commitment',
      title: 'Target: Continuous Zero Lost-Time',
      description: 'NATIONAL FOOTPRINT',
      accent: 'green' as const,
    },
  ],
} as const;

export const ABOUT_CONTENT = {
  kicker: 'ABOUT NILE HORIZON',
  headlineLead: 'Building Ethiopia’s Future with',
  headlineAccent: 'Precision and Strength.',
  paragraphs: [
    'Nile Horizon General Trading PLC is a trusted partner in modern construction, structural steelwork, and industrial development. Backed by a dedicated team of engineers, project managers, and industry specialists, we bridge the gap between high-grade material supply and world-class project execution. Whether developing commercial complexes or heavy industrial facilities, we are committed to delivering projects on time, within budget, and to the highest standards of safety and quality.',
    'At Nile Horizon General Trading PLC, we deliver end-to-end construction, industrial infrastructure, and general trading solutions. Combining modern engineering, strict safety standards, and reliable supply chains, we turn ambitious blueprints into lasting landmarks.',
  ],
  cta: 'START A CONVERSATION',
  pillarsKicker: 'WHY CHOOSE US',
  pillarsHeadingLead: 'Core',
  pillarsHeadingAccent: 'Pillars',
  pillarsIntro:
    'Six disciplines that every Nile Horizon contract draws on — from the first site investigation through to final handover.',
  pillars: [
    {
      number: '01',
      id: 'modern-construction',
      title: 'Modern Construction',
      description:
        'Commercial complexes and mixed-use developments delivered end-to-end — site establishment, substructure, superstructure and handover under one accountable contract.',
      accent: 'blue' as const,
    },
    {
      number: '02',
      id: 'structural-steelwork',
      title: 'Structural Steelwork',
      description:
        'Heavy structural steel fabrication, erection and bolted/welded connection for industrial plants, warehouses and multi-story frames.',
      accent: 'gold' as const,
    },
    {
      number: '03',
      id: 'industrial-development',
      title: 'Industrial Development',
      description:
        'Heavy industrial facilities, utility buildings and process infrastructure engineered for demanding duty and built to the highest safety standard.',
      accent: 'blue' as const,
    },
    {
      number: '04',
      id: 'high-grade-material-supply',
      title: 'High-Grade Material Supply',
      description:
        'Verified steel, cement, mechanical and finishing material supply chains that bridge the gap between procurement and site delivery.',
      accent: 'green' as const,
    },
    {
      number: '05',
      id: 'engineering-project-management',
      title: 'Engineering & Project Management',
      description:
        'A dedicated team of engineers, project managers and industry specialists planning, coordinating and controlling every phase of the build.',
      accent: 'gold' as const,
    },
    {
      number: '06',
      id: 'safety-quality-schedule',
      title: 'Safety, Quality & Schedule',
      description:
        'Zero-injury programs, open-book quality control and schedules completed on time and within budget — the standard every project is measured against.',
      accent: 'green' as const,
    },
  ],
} as const;

export type CapabilityFilter = 'all' | 'power' | 'clean' | 'systems';

export interface CapabilityCard {
  id: string;
  filterGroup: Exclude<CapabilityFilter, 'all'>;
  tag: string;
  title: string;
  description: string;
  ctaLabel: string;
  disciplineOption: string;
  image: string;
  imageAlt: string;
}

export const CAPABILITIES_CONTENT = {
  kicker: 'COMPREHENSIVE CAPABILITIES',
  headlineLead: 'Sovereign & Enterprise',
  headlineAccent: 'Infrastructure Services',
  intro:
    'Nile Horizon partners with commercial enterprises and public utilities across Ethiopia as a Grade 5 EPC contractor. We build, power, service, and protect critical infrastructure—from civil structures and high-voltage substations to industrial automation and HVAC.',
  quote:
    'Every structure we build and every system we wire is driven by uncompromising safety, technical excellence, and integrity.',
  quoteAuthor: 'Leul Mebrahtu',
  quoteRole: 'Chief Executive Officer · Quality & Safety Commitment',
  actions: [
    { id: 'build', title: 'Build', subtitle: 'Deliver reliable infrastructure' },
    { id: 'power', title: 'Power', subtitle: 'Keep critical systems running' },
    { id: 'service', title: 'Service', subtitle: 'Maintain for long-term performance' },
    { id: 'protect', title: 'Protect', subtitle: 'People, assets, and the environment' },
  ],
  cards: [
    {
      id: 'hv-infrastructure',
      filterGroup: 'power',
      tag: 'HV INFRASTRUCTURE',
      title: 'Electrical & High Voltage Infrastructure',
      description:
        'Turnkey overhead transmission corridors, pylon grid erection, live-line maintenance, and heavy industrial distribution spanning regional interconnections.',
      ctaLabel: 'Request HV Grid Proposal',
      disciplineOption: 'Electrical Grid & High Voltage',
      image: SITE_ASSETS.capHvTower,
      imageAlt: 'High-voltage 400kV steel transmission tower corridor at sunset',
    },
    {
      id: 'substations',
      filterGroup: 'power',
      tag: 'SUBSTATIONS',
      title: 'Mechanical, Transformers & Substation Power',
      description:
        'Civil substation bases, heavy oil-immersed step-up step-down transformer integration, busbar installations, and thermal testing under load.',
      ctaLabel: 'Request Substation Proposal',
      disciplineOption: 'Mechanical, Transformers & Substation Power',
      image: SITE_ASSETS.capSubstation,
      imageAlt: 'Heavy oil-immersed power transformer inside a utility substation',
    },
    {
      id: 'clean-generation',
      filterGroup: 'clean',
      tag: 'CLEAN GENERATION',
      title: 'Renewable Energy & Green Grid Systems',
      description:
        'Multi-megawatt solar photovoltaic farms, wind turbine interconnection corridors, and hybrid battery energy storage solutions (BESS).',
      ctaLabel: 'Request Renewables Proposal',
      disciplineOption: 'Renewable Energy & Green Grid Systems',
      image: SITE_ASSETS.capRenewable,
      imageAlt: 'Utility wind turbines interconnected with overhead transmission lines',
    },
    {
      id: 'automation',
      filterGroup: 'systems',
      tag: 'AUTOMATION',
      title: 'Switchgear, Building Automation & Control Panels',
      description:
        'Low-to-medium voltage switchgear rooms, programmable logic controllers (PLCs), relay racks, and automated facility supervisory telemetry.',
      ctaLabel: 'Request Automation Proposal',
      disciplineOption: 'Switchgear, Building Automation & Control Panels',
      image: SITE_ASSETS.capAutomation,
      imageAlt: 'Industrial medium- and low-voltage PCC switchgear lineup room',
    },
    {
      id: 'fleet-mobility',
      filterGroup: 'clean',
      tag: 'FLEET MOBILITY',
      title: 'Modern Fleet EV Charging & Energy Hubs',
      description:
        'High-capacity DC fast-charging distribution networks, public sector bus transit electrification hubs, and automated load balancing depots.',
      ctaLabel: 'Request EV Hub Proposal',
      disciplineOption: 'Modern Fleet EV Charging & Energy Hubs',
      image: SITE_ASSETS.capEvCharging,
      imageAlt: 'Electric vehicle connected to a commercial DC fast-charging station',
    },
    {
      id: 'mechanical-plants',
      filterGroup: 'systems',
      tag: 'MECHANICAL PLANTS',
      title: 'Commercial HVAC & Air Handling Solutions',
      description:
        'Chilled-water central plants, precision hospital clean-room air conditioning, high-volume rooftop units, and building management integration.',
      ctaLabel: 'Request HVAC Proposal',
      disciplineOption: 'Commercial HVAC & Air Handling Solutions',
      image: SITE_ASSETS.capHvac,
      imageAlt: 'Commercial Carrier HVAC condenser unit and stainless chilled-water plant installation',
    },
  ] as CapabilityCard[],
} as const;

export const VALUES_CONTENT = {
  kicker: 'GUIDING PRINCIPLES',
  headlineLead: 'Our',
  headlineAccent: 'Values',
  intro:
    "Here at NILE HORIZON GENERAL TRADING PLC, we're driven by values. We use them as a metric, a guideline, a way to ensure that each activity we engage in is aligned with the principles we believe in. We bring our best to our organization everyday, and our values speak to that commitment.",
  pillars: [
    {
      id: 'mission-first',
      tag: 'OPERATIONAL DISCIPLINE',
      title: 'MISSION FIRST',
      subtitle:
        'Every infrastructure contract demands absolute execution fidelity, statutory compliance, and rigorous engineering stewardship.',
      footerLabel: 'PILLAR 01 / NILE GOVERNANCE',
      footerCta: 'ZERO DEVIATIONS',
      tone: 'blue' as const,
      items: [
        {
          title: 'INTEGRITY',
          description:
            'In everything we do. We hold ourselves to uncompromising ethical metrics in government tendering, materials sourcing, and contract delivery.',
        },
        {
          title: 'DISCIPLINE',
          description:
            'Execution with precision, efficiency, competence and professionalism. From high-voltage wire stringing to critical mechanical installations.',
        },
        {
          title: 'TRANSPARENCY',
          description:
            'Sharing information to facilitate better communication. Open-book project milestones, telemetry sharing, and transparent risk assessments.',
        },
      ],
    },
    {
      id: 'people-always',
      tag: 'HUMAN CENTRICITY',
      title: 'PEOPLE ALWAYS',
      subtitle:
        "Our craftspeople, field engineers, and partner communities form the indestructible core of Nile Horizon's operational success.",
      footerLabel: 'PILLAR 02 / NILE GOVERNANCE',
      footerCta: '100% PROTECTED WORKFORCE',
      tone: 'gold' as const,
      items: [
        {
          title: 'MUTUAL RESPECT AND TRUST',
          description:
            'Treating people with dignity and consideration and encouraging openness and cooperation across all organizational levels.',
        },
        {
          title: 'COMMITMENT TO SAFETY',
          description:
            'Zero injuries is always the goal. Non-negotiable stop-work authority granted to every single individual on every active jobsite.',
        },
        {
          title: 'TEAMWORK',
          description:
            'Working together to develop and unleash our full potential to achieve exceptional results for our customers and shareholders.',
        },
      ],
    },
  ],
} as const;

export const GOLDEN_TRIAD_CONTENT = {
  kicker: 'THE GOLDEN TRIAD',
  headline: 'SAFETY, QUALITY & PRODUCTIVITY INTEGRATED',
  intro:
    'Nile Horizon General Trading PLC integrates safety, quality, and productivity across every construction and electromechanical project in Ethiopia. As a Grade 5 EPC contractor, maintaining an injury-free work environment is a non-negotiable operational standard.',
  indexCard: {
    label: 'SAFETY PERFORMANCE INDEX',
    metricLabel: 'TOTAL RECORDABLE INCIDENT RATE (TRIR)',
    metric: '-52%',
    caption: '52% Lower Incident Rate Than National Industry Benchmark',
    badge: 'GRADE 5 EPC · ISO 9001 & ISO 45001 ALIGNED · MINISTRY OF URBAN & INFRASTRUCTURE COMPLIANT',
  },
  campaign: {
    label: 'HSE GOVERNANCE & FIELD PROTOCOLS',
    headlineLead: 'Proactive Risk Prevention',
    headlineAccent: 'On Every Site',
    warningTitle: 'ENGINEERED HAZARD CONTROLS & ZERO DOWNTIME',
    warningBody:
      'Disciplined hazard identification, formal permit-to-work authorisation, and site-wide stop-work authority protect crews, safeguard client assets, and keep critical infrastructure schedules on track without costly safety stand-downs.',
    goalTitle: 'ZERO INJURIES IS ALWAYS THE GOAL',
    goalBody:
      'Every jobsite undergoes daily pre-task hazard analysis (PTHA), mandatory arc-flash inspections, high-angle harness checks, and lockout/tagout verification before energised power or mechanical tooling activates.',
  },
  steps: [
    {
      id: 'safety-first',
      title: '1. SAFETY FIRST',
      protocolName: 'Zero-Harm Site Standard',
      standardTag: 'ISO 45001 Aligned · Field HSE',
      body: 'Structured field controls eliminate inherent site risks before work begins. Every crew operates under our internal Zero-Harm Site Standard with daily hazard briefings, mandatory PPE enforcement, and full stop-work authority.',
      cta: 'VIEW SAFETY PROTOCOL',
      checklist: [
        'Daily Pre-Task Hazard Analysis (PTHA) & toolbox talks logged prior to shift start',
        'Formal Permit-to-Work (PTW) & Lockout/Tagout (LOTO) for MV/HV energisation',
        'Mandatory arc-flash PPE, insulated tooling, and fall-arrest harness inspections',
        'Non-negotiable stop-work authority empowering every worker on active sites',
      ],
      accent: 'gold' as const,
    },
    {
      id: 'quality-control',
      title: '2. QUALITY CONTROL',
      protocolName: 'Nile Horizon Quality Assurance Protocol',
      standardTag: 'ISO 9001 Aligned · QA/QC',
      body: 'Standardised inspection and test plans govern every civil pour, road layer, and electrical termination. Our Nile Horizon Quality Assurance Protocol verifies materials, supplier certifications, and commissioning records prior to client handover.',
      cta: 'VIEW QA/QC PROTOCOL',
      checklist: [
        'Incoming material verification, mill certificates, and approved vendor traceability',
        'Concrete cube crushing, compaction density, and rebar inspection hold points',
        'Factory & Site Acceptance Testing (FAT/SAT), insulation & relay protection tests',
        'Complete as-built drawings and commissioning dossiers compiled for handover',
      ],
      accent: 'blue' as const,
    },
    {
      id: 'true-productivity',
      title: '3. TRUE PRODUCTIVITY',
      protocolName: 'Site Execution & Logistics Framework',
      standardTag: 'Grade 5 EPC · Schedule Control',
      body: 'True productivity never relies on shortcuts—it comes from disciplined pre-planning, material readiness, certified crews with calibrated equipment, and active site supervision so projects finish safely and on schedule.',
      cta: 'VIEW PLANNING FRAMEWORK',
      checklist: [
        'Integrated work-breakdown scheduling across civil and electromechanical trades',
        'Early procurement lead-time tracking and staged site logistics coordination',
        'Preventive fleet maintenance and certified operator deployment on every corridor',
        'Weekly executive progress tracking covering milestones, QA status, and HSE KPIs',
      ],
      accent: 'green' as const,
    },
  ],
  synthesis: {
    label: 'INTEGRATED EPC VALUE',
    body: 'Integrating safety, quality, and schedule discipline reduces site risk and rework while protecting capital budgets. Nile Horizon delivers reliable construction and electromechanical projects engineered for long-term operational performance across Ethiopia.',
    cta: 'VIEW SAFETY BENCHMARK',
  },
  chartYears: [
    { year: '2022', national: 3.1, nileHorizon: 1.72 },
    { year: '2023', national: 3.0, nileHorizon: 1.56 },
    { year: '2024', national: 2.9, nileHorizon: 1.44 },
    { year: '2025', national: 2.85, nileHorizon: 1.38 },
    { year: '2026', national: 2.8, nileHorizon: 1.34 },
  ],
} as const;

export const AFFILIATIONS_CONTENT = {
  kicker: 'INSTITUTIONAL RECOGNITION',
  headlineLead: 'AFFILIATION & PROFESSIONAL',
  headlineAccent: 'ACCREDITATIONS',
  intro:
    'Nile Horizon General Trading PLC aligns its engineering delivery with leading construction, mechanical, electrical, HVAC, life safety, and energy service standards.',
  items: [
    { code: 'IEEE', name: 'Power & Energy', tone: 'blue' as const },
    { code: 'NECA', name: 'National Electrical Contractors', tone: 'gold' as const },
    { code: 'ASHRAE', name: 'HVAC & Refrigeration', tone: 'blue' as const },
    { code: 'NFPA', name: 'Fire Protection', tone: 'gold' as const },
    { code: 'USGBC', name: 'LEED Certified Grid', tone: 'green' as const },
    { code: 'ISO', name: '9001 / 45001', tone: 'gold' as const },
  ],
} as const;

export const COMMUNITY_CONTENT = {
  kicker: 'CORPORATE STEWARDSHIP',
  headlineLead: 'COMMUNITIES FOR A CAUSE:',
  headlineAccent: 'TOUCHING LIVES',
  headlineTail: 'BEYOND CONSTRUCTION',
  intro:
    "NILE HORIZON GENERAL TRADING PLC's long history of corporate responsibility is built on a commitment to touch the lives of people in meaningful ways. In the communities in which we work, NILE HORIZON GENERAL TRADING PLC companies believe in getting involved. You'll find our employees engaging in a variety of charitable causes, community outreach programs, and other philanthropic activities in their local markets.",
  cards: [
    {
      id: 'stem',
      metric: '2,400+',
      title: 'YOUTH STEM & TRADES APPRENTICESHIPS',
      body: 'Funding electrical lineman academies, high-voltage technical labs, and mechanical vocational apprenticeships that prepare regional talent for well-compensated industrial careers.',
      cta: 'SPONSORED LINEMAN ACADEMIES',
      accent: 'blue' as const,
    },
    {
      id: 'disaster-relief',
      metric: '100+',
      title: 'LOCAL DISASTER RELIEF & ENERGY RESILIENCE',
      body: 'Emergency rapid deployment of utility transformers, mobile microgrids, and humanitarian drinking water pumping infrastructure following climate and weather emergencies.',
      cta: 'CRITICAL EMERGENCY GRID RESPONSE',
      accent: 'gold' as const,
    },
    {
      id: 'environment',
      metric: '50,000+',
      title: 'ENVIRONMENTAL STEWARDSHIP & URBAN GREENING',
      body: 'Aggressive carbon offset restoration, native watershed protection along major transmission right-of-ways, and over 50,000 cumulative employee volunteer hours.',
      cta: 'ACTIVE VOLUNTEER COMMUNITY HOURS',
      accent: 'green' as const,
    },
  ],
} as const;

export const TENDER_PORTAL_CONTENT = {
  kicker: 'PROCUREMENT & TENDER PORTAL',
  headlineLead: 'PARTNER WITH NILE HORIZON FOR YOUR',
  headlineAccent: 'NEXT AMBITIOUS PROJECT',
  intro:
    'Engage our master estimating and project engineering divisions for sovereign utilities, commercial megaprojects, and multi-facility industrial modernization.',
  primaryCta: 'REQUEST PROJECT CONSULTATION',
  secondaryCta: 'DOWNLOAD SAFETY & CAPABILITIES BROCHURE',
  formTitle: 'EXPEDITED INQUIRY',
  responseLabel: 'LEVEL 1 RESPONSE',
  disciplines: [
    'Electrical Grid & High Voltage',
    'Mechanical, Transformers & Substation Power',
    'Renewable Energy & Green Grid Systems',
    'Switchgear, Building Automation & Control Panels',
    'Modern Fleet EV Charging & Energy Hubs',
    'Commercial HVAC & Air Handling Solutions',
    'Modern Construction & Structural Steelwork',
    'High-Grade Material Supply & General Trading',
  ],
  submitCta: 'SUBMIT TO TECHNICAL DESK',
} as const;

export const CONTACT_SECTION_CONTENT = {
  kicker: 'CONTACT US',
  headlineLead: 'Reach the desk that',
  headlineAccent: 'delivers',
  intro:
    'Call, email or write to the Nile Horizon head office — our estimating and project engineering divisions respond to every inquiry, from a single service call to a multi-site capital program.',
} as const;

export const FOOTER_NAV = {
  enterpriseTitle: 'ENTERPRISE',
  enterpriseLinks: [
    { label: 'About Nile Horizon', href: '#about' },
    { label: 'Core Values & Governance', href: '#values' },
    { label: 'Strategic Consortiums', href: '#affiliations' },
    { label: 'QHSE Standards', href: '#safety' },
  ],
  operationsTitle: 'OPERATIONS',
  operationsLinks: [
    { label: 'Delivered Projects', href: '#projects' },
    { label: 'Capacity & Productivity', href: '#productivity' },
    { label: 'Community & ESG Impact', href: '#community' },
    { label: 'Tenders & Proposals', href: '#tenders' },
    { label: 'Supply Chain Verification', href: '#pillars' },
  ],
  legalLinks: [
    {
      id: 'legal',
      label: 'Legal & Compliance',
      title: 'Legal & Compliance',
      body: 'Nile Horizon General Trading PLC operates under Ethiopian Trade Registration No: ET-MTC-2026-948271 and holds Grade 1 Industrial General Trading status. All commercial contracts, sovereign utility tenders, and cross-border material logistics adhere strictly to applicable national statutes, ISO 9001, ISO 45001, and ISO 14001 compliance grids.',
    },
    {
      id: 'anti-bribery',
      label: 'Anti-Bribery Policy',
      title: 'Anti-Bribery & Ethical Tendering Policy',
      body: 'In accordance with our Integrity pillar, Nile Horizon General Trading PLC maintains a zero-tolerance policy toward bribery, facilitation payments, bid rigging, and undisclosed conflicts of interest across government tendering, materials sourcing, and subcontract delivery. Open-book project milestones and transparent risk assessments apply to every contract.',
    },
    {
      id: 'ethics',
      label: 'Ethics Hotline',
      title: 'Confidential Ethics & Stop-Work Hotline',
      body: 'Every employee, subcontractor, supplier, and client representative holds non-negotiable stop-work authority and confidential access to our governance desk. Report safety hazards, compliance concerns, or ethical matters 24/7 via contact@nilehorizongeneraltrading.com or directly through our Operations Desk at +251913800644.',
    },
  ],
} as const;
