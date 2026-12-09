export const SITE_ASSETS = {
  logo: '/assets/extracted/logo.png',
  heroEngineer: '/assets/extracted/hero_engineer.jpg',
  aboutWomanEngineer: '/assets/extracted/about_woman_engineer.jpg',
  capHvTower: '/assets/extracted/projects/transmission_tower_span.jpg',
  capSubstation: '/assets/extracted/projects/grid_substation_build.jpg',
  capRenewable: '/src/assets/images/hybrid_solar_bess_telecom_1796855883803.jpg',
  capAutomation: '/assets/extracted/projects/pcc_switchgear_lineup.jpg',
  capEvCharging: '/assets/extracted/projects/fleet_ev_charging_hub.jpg',
  capTelecomCivil: '/assets/extracted/projects/lattice_telecom_tower.jpg',
  capFacilities: '/assets/extracted/projects/commercial_cladding_envelope.jpg',
  capSiteAccess: '/assets/extracted/projects/highway_earthworks_cut_fill.jpg',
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
  taglineBanner: 'YOUR VISION, OUR HORIZON · SAFETY FIRST.',
  safetyPrefix: 'SAFETY FIRST:',
  mottoQuoted: '"Your Vision, Our Horizon"',
  copyrightLine: '"Your Vision, Our Horizon" – Nile Horizon General Trading PLC © 2026.',
  footerSummary:
    'Pioneering heavyweight logistics, structural civil engineering supply, and sovereign utility infrastructure across East Africa.',
  headquartersLabel: 'CORPORATE HEADQUARTERS',
  headquarters: 'New Ambo Rd, Melka Nono Sub City, Bero Woreda, Sheger City, 1000, Ethiopia',
  tradeRegistration: 'Trade Registration No: ET-MTC-2026-948271',
  email: 'contact@nilehorizongeneraltrading.com',
  careersEmail: 'careers@nilehorizongeneraltrading.com',
  emailSubtext: 'Mon–Fri: 8:30 AM – 5:30 PM · Sat: 9:00 AM – 12:30 PM EAT',
  googleMapsUrl: 'https://www.google.com/maps?cid=9717068628993637728',
  googleBusinessProfileUrl: 'https://g.page/r/CWD9QVFv9tmGEBI',
  googleMapsDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=Nile+Horizon+General+Trading+PLC&destination_place_id=ChIJE-UEqT6FSxYRYP1BUW_22YY',
  googleMapsEmbedUrl: 'https://www.google.com/maps?cid=9717068628993637728&output=embed',
  googleReviewUrl: 'https://g.page/r/CWD9QVFv9tmGEBI/review',
  phones: [
    { number: '+251 91 342 1883', href: 'tel:+251913421883', desk: 'EXECUTIVE & TENDER DESK' },
    { number: '+251 91 380 0644', href: 'tel:+251913800644', desk: 'OPERATIONS DESK' },
    { number: '+251 91 900 7225', href: 'tel:+251919007225', desk: 'PROJECTS & PROCUREMENT DESK' },
  ],
  complianceTitle: 'ZERO LOST-TIME INJURY TARGET',
  complianceSub: 'Aligned with ISO 9001 & ISO 45001 Management Frameworks',
  credentials: ['GRADE 5 LICENSED CONTRACTOR', 'COMMERCIAL & TIN REGISTERED'],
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
    'NILE HORIZON GENERAL TRADING PLC is a Grade 5 EPC contractor delivering civil construction and electromechanical works across Ethiopia. We build commercial and industrial structures, roads, bridges, structural steelwork, and water and drainage works alongside distribution and MV/HV power works, substation civil and electromechanical works, renewable energy, SCADA automation, and mechanical and HVAC systems.',
  primaryCta: 'EXPLORE OUR CAPABILITIES',
  secondaryCta: 'VIEW HSE STANDARDS',
  stats: [
    {
      id: 'epc-standing',
      value: 'Grade 5',
      title: 'Licensed Contractor',
      description: 'Civil construction and electromechanical delivery across Ethiopia within our licensed scope.',
      accent: 'blue' as const,
    },
    {
      id: 'incident-rate',
      value: '100%',
      title: 'Daily PTHA Compliance',
      description: 'Strict HSE compliance, pre-task hazard analysis, and permit-to-work governance on every site.',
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
    'Nile Horizon General Trading PLC is an Ethiopian Grade 5 civil construction and electromechanical contractor partnering with commercial developers, telecom operators, and public utility programmes. Backed by dedicated civil, structural, electrical, and mechanical engineers alongside vetted material supply chains, we execute building works, tower foundations, substation civil/EM packages, and authorised distribution installations safely, on schedule, and to spec.',
  ],
  cta: 'START A CONVERSATION',
  pillarsKicker: 'WHY CHOOSE US',
  pillarsHeadingLead: 'Core',
  pillarsHeadingAccent: 'Pillars',
  pillarsIntro:
    'Six engineering and governance disciplines that every Nile Horizon contract draws on — from initial site investigation through final handover.',
  pillars: [
    {
      number: '01',
      id: 'civil-telecom-infrastructure',
      title: 'Civil & Telecom Infrastructure',
      description:
        'Commercial structures, tower foundations, equipment shelters, and site civil works delivered from site establishment through handover under one accountable contract.',
      disciplineOption: 'Modern Construction & Structural Steelwork',
      accent: 'blue' as const,
    },
    {
      number: '02',
      id: 'structural-steelwork-roads',
      title: 'Structural Steelwork & Roads',
      description:
        'Heavy structural steel fabrication, lattice frame erection, civil grading, and reinforced industrial foundations executed to strict engineering tolerances.',
      disciplineOption: 'Modern Construction & Structural Steelwork',
      accent: 'gold' as const,
    },
    {
      number: '03',
      id: 'power-electromechanical-works',
      title: 'Power & Electromechanical Works',
      description:
        'Substation civil and EM works, distribution networks, backup power, switchgear rooms, HVAC, and SCADA integration delivered within our licensed scope.',
      disciplineOption: 'Power Line & Substation Civil / EM Works',
      accent: 'blue' as const,
    },
    {
      number: '04',
      id: 'high-grade-material-supply',
      title: 'High-Grade Material Supply',
      description:
        'Verified structural steel, cement, electrical, mechanical, and finishing supply chains bridging procurement directly to active project sites.',
      disciplineOption: 'High-Grade Material Supply & General Trading',
      accent: 'green' as const,
    },
    {
      number: '05',
      id: 'engineering-project-management',
      title: 'Engineering & Project Management',
      description:
        'Dedicated civil, electrical, and mechanical engineers coordinating schedules, QA/QC hold points, and site interfaces across every phase of execution.',
      disciplineOption: 'Multi-Disciplinary / Turnkey Project',
      accent: 'gold' as const,
    },
    {
      number: '06',
      id: 'safety-quality-schedule',
      title: 'Safety, Quality & Schedule',
      description:
        'Mandatory PTHA / JSA briefings, Permit-to-Work (PTW) controls, documented inspection logs, and zero-LTI site discipline keeping programmes on schedule.',
      disciplineOption: 'Multi-Disciplinary / Turnkey Project',
      accent: 'green' as const,
    },
  ],
} as const;

export type CapabilityFilter = 'all' | 'construction' | 'power' | 'systems';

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
  headlineLead: 'Enterprise, Telecom & Utility',
  headlineAccent: 'Infrastructure Services',
  intro:
    'Nile Horizon partners with telecom operators, commercial enterprises, and public utilities (including EEP and EEU programmes) across Ethiopia as a Grade 5 civil and electromechanical contractor—structured across all 9 engineering disciplines below.',
  quote:
    'Every structure we build and every system we wire is driven by uncompromising safety, technical excellence, and integrity.',
  quoteAuthor: 'Executive Management',
  quoteRole: 'Nile Horizon General Trading PLC',
  quoteBadge: 'Quality & Safety Commitment',
  actions: [
    { id: 'build', title: 'Build', subtitle: 'Deliver reliable site & civil infrastructure' },
    { id: 'power', title: 'Power', subtitle: 'Keep critical utility & telecom loads running' },
    { id: 'service', title: 'Service', subtitle: 'Maintain thermal, hybrid & electrical uptime' },
    { id: 'protect', title: 'Protect', subtitle: 'People, assets, and the environment' },
  ],
  cards: [
    {
      id: 'commercial-technical-facilities',
      filterGroup: 'construction',
      tag: 'DIVISION 1 · CONSTRUCTION WORKS',
      title: 'Commercial & Technical Facilities',
      description:
        'Data centre structural shells, switching centres, commercial multi-storey RC frames, heavy industrial slabs, and structural steelwork delivered within Grade 5 scope.',
      ctaLabel: 'Request Technical Scope / BOQ Review',
      disciplineOption: 'Modern Construction & Structural Steelwork',
      image: SITE_ASSETS.capFacilities,
      imageAlt: 'Commercial and technical building facade envelope and reinforced concrete frame',
    },
    {
      id: 'site-access-trenching-civil',
      filterGroup: 'construction',
      tag: 'DIVISION 1 · CONSTRUCTION WORKS',
      title: 'Site Access, Trenching & Civil Works',
      description:
        'Remote telecom site access roads, granular base and asphalt surfacing, reinforced storm drainage culverts, and fibre-optic trenching & HDPE duct banks.',
      ctaLabel: 'Request Technical Scope / BOQ Review',
      disciplineOption: 'Modern Construction & Structural Steelwork',
      image: SITE_ASSETS.capSiteAccess,
      imageAlt: 'Corridor grading, earthworks, and site access civil road preparation',
    },
    {
      id: 'telecom-towers-passive',
      filterGroup: 'construction',
      tag: 'DIVISION 1 · CONSTRUCTION WORKS',
      title: 'Telecom Towers & Passive Infrastructure',
      description:
        'Greenfield galvanised lattice towers, guyed masts, rooftop passive mounts, tower foundations, equipment shelters, earthing rings, and microwave RF integration.',
      ctaLabel: 'Submit Vendor Pre-Qualification Inquiry',
      disciplineOption: 'Telecom Infrastructure & Tower Works',
      image: SITE_ASSETS.capTelecomCivil,
      imageAlt: 'Galvanised lattice telecommunications tower and RF antenna array',
    },
    {
      id: 'hv-infrastructure',
      filterGroup: 'power',
      tag: 'DIVISION 2 · ELECTROMECHANICAL',
      title: 'Grid Connections & HV/MV Lines',
      description:
        'Dedicated enterprise power feeders, ring main units (RMUs), HV/MV corridor subcontracting works, industrial earthing/grounding, and live-line O&M support.',
      ctaLabel: 'Request Technical Scope / BOQ Review',
      disciplineOption: 'Distribution & MV/HV Power Works',
      image: SITE_ASSETS.capHvTower,
      imageAlt: 'High-voltage 400kV steel lattice transmission tower and overhead conductor span',
    },
    {
      id: 'substations',
      filterGroup: 'power',
      tag: 'DIVISION 2 · ELECTROMECHANICAL',
      title: 'Substations & Critical Power Systems',
      description:
        'Substation civil plinths, step-up and distribution transformer bays (400 kVA–50 MVA), prime/standby diesel generator synchronisation, and Automatic Transfer Switches (ATS).',
      ctaLabel: 'Request Technical Scope / BOQ Review',
      disciplineOption: 'Power Line & Substation Civil / EM Works',
      image: SITE_ASSETS.capSubstation,
      imageAlt: 'Heavy oil-immersed power transformer bay inside a utility substation',
    },
    {
      id: 'clean-generation',
      filterGroup: 'power',
      tag: 'DIVISION 2 · ELECTROMECHANICAL',
      title: 'Telecom Hybrid Solar & BESS',
      description:
        'Off-grid telecom hybrid power systems (Solar PV + Lithium BESS + rectifiers) and collector grid-tie packages engineered to slash diesel runtime on remote tower sites.',
      ctaLabel: 'Request Technical Scope / BOQ Review',
      disciplineOption: 'Renewable Energy & Green Grid Systems',
      image: SITE_ASSETS.capRenewable,
      imageAlt: 'Commercial hybrid solar photovoltaic array and lithium BESS container beside a telecom tower site',
    },
    {
      id: 'automation',
      filterGroup: 'systems',
      tag: 'DIVISION 2 · ELECTROMECHANICAL',
      title: 'SCADA, Switchgear & Site Telemetry',
      description:
        'LV/MV PCC switchgear lineups, PLC automation, automated ATS/BMS power transfer, smart power metering, relay protection racks, and remote site telemetry.',
      ctaLabel: 'Request Technical Scope / BOQ Review',
      disciplineOption: 'Switchgear, Building Automation & Control Panels',
      image: SITE_ASSETS.capAutomation,
      imageAlt: 'Industrial medium- and low-voltage PCC switchgear lineup room',
    },
    {
      id: 'mechanical-plants',
      filterGroup: 'systems',
      tag: 'DIVISION 2 · ELECTROMECHANICAL',
      title: 'Data Centre Cooling & Industrial HVAC',
      description:
        'Data centre precision CRAC/CRAH cooling, telecom equipment shelter thermal management, chilled-water plants, and commercial ductwork & AHU systems.',
      ctaLabel: 'Request Technical Scope / BOQ Review',
      disciplineOption: 'Commercial HVAC & Air Handling Solutions',
      image: SITE_ASSETS.capHvac,
      imageAlt: 'Commercial condenser units and precision cooling plant installation',
    },
    {
      id: 'fleet-mobility',
      filterGroup: 'systems',
      tag: 'DIVISION 2 · ELECTROMECHANICAL',
      title: 'DC Fast-Charging & Fleet Energy Hubs',
      description:
        'Turnkey DC fast-charging hubs (120 kW–360 kW), dedicated distribution transformer tie-ins, civil duct banks, protective bollards, and smart load management.',
      ctaLabel: 'Request Technical Scope / BOQ Review',
      disciplineOption: 'Renewable Energy & Green Grid Systems',
      image: SITE_ASSETS.capEvCharging,
      imageAlt: 'Commercial electric fleet DC fast-charging hub installation',
    },
  ] as CapabilityCard[],
} as const;

export const VALUES_CONTENT = {
  kicker: 'GUIDING PRINCIPLES',
  headlineLead: 'Our',
  headlineAccent: 'Values',
  intro:
    'At Nile Horizon, our work is driven by clear engineering values. They serve as our benchmark and guideline to ensure every project we undertake upholds the standards we believe in. We bring our best to our organisation every day, and our values reflect that commitment.',
  pillars: [
    {
      id: 'mission-first',
      tag: 'OPERATIONAL DISCIPLINE',
      title: 'MISSION FIRST',
      subtitle:
        'Every infrastructure contract demands execution fidelity, statutory compliance, and rigorous engineering stewardship.',
      footerLabel: 'PILLAR 01 / NILE GOVERNANCE',
      footerCta: 'ZERO DEVIATIONS',
      tone: 'blue' as const,
      items: [
        {
          title: 'INTEGRITY',
          description:
            'In everything we do, we hold ourselves to uncompromising ethical standards in tendering, materials sourcing, and contract delivery.',
        },
        {
          title: 'DISCIPLINE',
          description:
            'Execution with precision, efficiency, competence, and professionalism. From high-voltage wire stringing to critical mechanical installations.',
        },
        {
          title: 'TRANSPARENCY',
          description:
            'Sharing clear information to facilitate better communication. Open-book project milestones, documented site reporting, and transparent risk assessments.',
        },
      ],
    },
    {
      id: 'people-always',
      tag: 'HUMAN CENTRICITY',
      title: 'PEOPLE ALWAYS',
      subtitle:
        "Our craftspeople, field engineers, and partner communities form the core of Nile Horizon's operational success.",
      footerLabel: 'PILLAR 02 / NILE GOVERNANCE',
      footerCta: '100% PROTECTED WORKFORCE',
      tone: 'gold' as const,
      items: [
        {
          title: 'MUTUAL RESPECT AND TRUST',
          description:
            'Treating people with dignity and consideration and encouraging openness and cooperation across all organisational levels.',
        },
        {
          title: 'COMMITMENT TO SAFETY',
          description:
            'Zero injuries is always the goal. Non-negotiable stop-work authority granted to every single individual on every active jobsite.',
        },
        {
          title: 'TEAMWORK',
          description:
            'Working together to develop and apply our full potential to achieve exceptional results for our clients and partners.',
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
    label: 'HSE GOVERNANCE STANDARD',
    metricLabel: 'DAILY PRE-TASK HAZARD ANALYSIS (PTHA)',
    metric: '100%',
    caption: 'Strict HSE Compliance & Mandatory Stop-Work Authority',
    badge: 'GRADE 5 CONTRACTOR · ALIGNED WITH ISO 9001 & ISO 45001 FRAMEWORKS',
  },
  campaign: {
    label: 'HSE GOVERNANCE & FIELD PROTOCOLS',
    headlineLead: 'Proactive Risk Prevention',
    headlineAccent: 'On Every Site',
    warningTitle: 'ENGINEERED HAZARD & ENVIRONMENTAL CONTROLS',
    warningBody:
      'Disciplined hazard identification, formal Permit-to-Work (PTW) authorisation, site-wide stop-work authority, and environmental spill containment & compliant waste disposal (transformer oils, spent batteries, and site debris aligned with ISO 14001) protect crews and keep infrastructure schedules on track.',
    goalTitle: 'ZERO INJURIES IS ALWAYS THE GOAL',
    goalBody:
      'Every jobsite undergoes daily pre-task hazard analysis (PTHA), mandatory arc-flash inspections, certified tower climbing gear, double-lanyard fall arrest checks, high-angle harness checks & rescue plans, and lockout/tagout verification before work starts.',
  },
  steps: [
    {
      id: 'safety-first',
      title: '1. SAFETY FIRST',
      protocolName: 'Zero-Harm Site Standard',
      standardTag: 'Aligned with ISO 45001 · Field HSE',
      body: 'Structured field controls eliminate high-risk site hazards before work begins—enforcing Working at Height rescue readiness, electrical LOTO, environmental spill containment, and full stop-work authority.',
      cta: 'VIEW SAFETY PROTOCOL',
      checklist: [
        'Daily Pre-Task Hazard Analysis (PTHA) & toolbox talks logged prior to shift start',
        'Working at Height & Fall Arrest: certified tower climbing gear, double-lanyard checks, high-angle harnesses & rescue plans',
        'Formal Permit-to-Work (PTW), Lockout/Tagout (LOTO) & arc-flash PPE for MV/HV energisation',
        'Environmental spill containment & compliant disposal of transformer oils, batteries, and construction debris (aligned with ISO 14001)',
        'Non-negotiable stop-work authority empowering every worker on active sites',
      ],
      accent: 'gold' as const,
    },
    {
      id: 'quality-control',
      title: '2. QUALITY CONTROL',
      protocolName: 'Nile Horizon Quality Assurance Protocol',
      standardTag: 'Aligned with ISO 9001 · QA/QC',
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
    body: 'Integrating Working-at-Height controls, environmental spill containment & compliant waste disposal, QA/QC rigour, and schedule discipline reduces site risk while protecting capital budgets across Ethiopia.',
    cta: 'HSE GOVERNANCE SUMMARY',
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
  kicker: 'TECHNICAL COMPLIANCE',
  headlineLead: 'ENGINEERING CODES &',
  headlineAccent: 'STANDARDS WE FOLLOW',
  intro:
    'Our engineers execute civil construction, structural, electrical, mechanical, HVAC, and life-safety works in alignment with established Ethiopian and international technical codes.',
  items: [
    { code: 'IEC & IEEE', name: 'Electrical & Power Standards', tone: 'blue' as const },
    { code: 'EBCS', name: 'Ethiopian Building Code Standards', tone: 'gold' as const },
    { code: 'ASHRAE', name: 'HVAC & Mechanical Systems', tone: 'blue' as const },
    { code: 'NFPA', name: 'Fire & Life Safety Codes', tone: 'gold' as const },
    { code: 'ISO 9001', name: 'Quality Management Framework', tone: 'green' as const },
    { code: 'ISO 45001', name: 'Occupational Health & Safety', tone: 'gold' as const },
  ],
} as const;

export const COMMUNITY_CONTENT = {
  kicker: 'CORPORATE STEWARDSHIP',
  headlineLead: 'COMMUNITIES FOR A CAUSE:',
  headlineAccent: 'TOUCHING LIVES',
  headlineTail: 'BEYOND CONSTRUCTION',
  intro:
    "Nile Horizon General Trading PLC's core commitment to corporate responsibility is built on supporting the communities where we operate. Nile Horizon believes in active community involvement, supporting local outreach, workplace safety awareness, and technical development programmes across Ethiopia.",
  cards: [
    {
      id: 'stem',
      eyebrow: 'SKILLS DEVELOPMENT',
      title: 'YOUTH STEM & TECHNICAL APPRENTICESHIPS',
      body: 'Supporting and training young civil, electrical, and mechanical technicians through supervised field exposure, safety mentoring, and vocational career pathways across Ethiopia.',
      cta: 'PARTNER ON TRAINING',
      accent: 'blue' as const,
    },
    {
      id: 'disaster-relief',
      eyebrow: 'OPERATIONAL READINESS',
      title: 'RAPID GRID & UTILITY RESTORATION SUPPORT',
      body: 'Maintaining technical readiness to deploy distribution transformers, backup microgrids, and water pumping infrastructure when communities face weather or utility service disruptions.',
      cta: 'EMERGENCY SUPPORT DESK',
      accent: 'gold' as const,
    },
    {
      id: 'environment',
      eyebrow: 'SUSTAINABLE OPERATIONS',
      title: 'ENVIRONMENTAL STEWARDSHIP & GREEN INITIATIVES',
      body: 'Committed to responsible site management—protecting local watersheds along project corridors, minimising construction waste, and adopting eco-friendly work practices.',
      cta: 'LEARN MORE',
      accent: 'green' as const,
    },
  ],
} as const;

export const TENDER_PORTAL_CONTENT = {
  kicker: 'PROCUREMENT & TENDER PORTAL',
  headlineLead: 'PARTNER WITH NILE HORIZON FOR YOUR',
  headlineAccent: 'NEXT AMBITIOUS PROJECT',
  intro:
    'Engage our master estimating and project engineering divisions for sovereign utilities, commercial megaprojects, and multi-facility industrial modernisation.',
  primaryCta: 'REQUEST PROJECT CONSULTATION',
  secondaryCta: 'DOWNLOAD SAFETY & CAPABILITIES BROCHURE',
  formTitle: 'EXPEDITED INQUIRY',
  responseLabel: 'LEVEL 1 RESPONSE',
  disciplines: [
    'Distribution & MV/HV Power Works',
    'Power Line & Substation Civil / EM Works',
    'Telecom Infrastructure & Tower Works',
    'Switchgear, Building Automation & Control Panels',
    'Renewable Energy & Green Grid Systems',
    'Commercial HVAC & Air Handling Solutions',
    'Modern Construction & Structural Steelwork',
    'High-Grade Material Supply & General Trading',
    'Multi-Disciplinary / Turnkey Project',
    'Other / General Inquiry',
  ],
  submitCta: 'SUBMIT TO TECHNICAL DESK',
} as const;

export const CONTACT_SECTION_CONTENT = {
  kicker: 'CONTACT US',
  headlineLead: 'Reach the desk that',
  headlineAccent: 'delivers',
  intro:
    'Call, email or write to the Nile Horizon head office — our estimating and project engineering divisions respond to every inquiry, from a single service call to a multi-site capital programme.',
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
      body: 'Nile Horizon General Trading PLC is a commercially registered and TIN-verified Ethiopian Grade 5 contractor. All commercial contracts, utility subcontracting works, and material logistics adhere strictly to applicable Ethiopian statutory regulations and operate in alignment with ISO 9001 and ISO 45001 frameworks.',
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
