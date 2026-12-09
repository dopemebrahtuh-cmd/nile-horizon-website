export type ProjectSectorId =
  | 'all'
  | 'hv-transmission'
  | 'substations-transformers'
  | 'automation-controls'
  | 'renewable-energy'
  | 'mechanical-hvac'
  | 'fleet-ev-charging'
  | 'construction-steelwork'
  | 'road-civil-works'
  | 'tower-telecom-works';

export interface ProjectSector {
  id: ProjectSectorId;
  label: string;
  disciplineOption: string;
}

export interface ProjectPhoto {
  src: string;
  caption: string;
  imageClassName?: string;
}

export interface ProjectBullet {
  label: 'Scope' | 'QA/QC' | 'Standards' | 'Safety' | 'Result';
  text: string;
}

export type ExecutionRole =
  | 'Prime EPC Contractor'
  | 'Subcontracting Partner'
  | 'O&M Service Contractor'
  | 'Turnkey Capability Scope';

export type PhotoProvenance =
  | 'Verified Field Photo'
  | 'Representative Engineering Visual';

export interface ProjectItem {
  id: string;
  featured?: boolean;
  sectorId: Exclude<ProjectSectorId, 'all'>;
  sectorBadge: string;
  title: string;
  statusLabel:
    | 'HANDED OVER'
    | 'COMPLETED & ENERGISED'
    | 'COMPLETED'
    | 'ONGOING O&M'
    | 'CAPABILITY BRIEF';
  statusTone: 'green' | 'amber';
  executionRole: ExecutionRole;
  photoProvenance: PhotoProvenance;
  location: string;
  scale: string;
  clientSector: string;
  verifiedBadge?: string;
  photos: ProjectPhoto[];
  bullets: [ProjectBullet, ProjectBullet, ProjectBullet];
  disciplineOption: string;
}

export const PROJECTS_PAGE_CONTENT = {
  kicker: 'EXECUTIVE PROJECT PORTFOLIO',
  headlineLead: 'OUR',
  headlineAccent: 'PROJECTS',
  description:
    'Delivered construction and electromechanical works across Ethiopia — structured across our 9 Engineering Disciplines with transparent prime/subcontracting roles, engineering capacity specs, and verified HSE outcomes.',
  primaryCta: 'REQUEST PROPOSAL',
  secondaryCta: 'CONTACT US',
  stats: [
    { value: '30+', label: 'Delivered Works & Packages', actionLabel: 'Browse Portfolio' },
    { value: '9', label: 'Engineering Disciplines', actionLabel: 'View Specifications' },
    { value: 'Zero LTI', label: 'Strict HSE & Daily PTHA', actionLabel: 'Safety & Standards' },
  ],
  bottomCta: {
    title: 'Have a similar project in mind?',
    body: 'Send us the scope, timeline, and jurisdiction — our estimating and project engineering divisions will come back with a delivery plan.',
    cta: 'START THE CONVERSATION',
  },
} as const;

export const PROJECT_SECTORS: ProjectSector[] = [
  { id: 'all', label: 'All Works', disciplineOption: 'Multi-Disciplinary / Turnkey Project' },
  // Division 1: Construction Works (3)
  {
    id: 'construction-steelwork',
    label: 'Commercial & Technical Facilities',
    disciplineOption: 'Modern Construction & Structural Steelwork',
  },
  {
    id: 'road-civil-works',
    label: 'Site Access, Trenching & Civil Works',
    disciplineOption: 'Modern Construction & Structural Steelwork',
  },
  {
    id: 'tower-telecom-works',
    label: 'Telecom Towers & Passive Infrastructure',
    disciplineOption: 'Telecom Infrastructure & Tower Works',
  },
  // Division 2: Electromechanical Works (6)
  {
    id: 'hv-transmission',
    label: 'Grid Connections & HV/MV Lines',
    disciplineOption: 'Distribution & MV/HV Power Works',
  },
  {
    id: 'substations-transformers',
    label: 'Substations & Critical Power Systems',
    disciplineOption: 'Power Line & Substation Civil / EM Works',
  },
  {
    id: 'automation-controls',
    label: 'SCADA, Switchgear & Site Telemetry',
    disciplineOption: 'Switchgear, Building Automation & Control Panels',
  },
  {
    id: 'renewable-energy',
    label: 'Telecom Hybrid Solar & BESS',
    disciplineOption: 'Renewable Energy & Green Grid Systems',
  },
  {
    id: 'mechanical-hvac',
    label: 'Data Centre Cooling & Industrial HVAC',
    disciplineOption: 'Commercial HVAC & Air Handling Solutions',
  },
  {
    id: 'fleet-ev-charging',
    label: 'DC Fast-Charging & Fleet Energy Hubs',
    disciplineOption: 'Renewable Energy & Green Grid Systems',
  },
];

export const DELIVERED_PROJECTS: ProjectItem[] = [
  // =========================================================================
  // 1. COMMERCIAL & TECHNICAL FACILITIES
  // =========================================================================
  {
    id: 'high-rise-commercial-tower',
    featured: true,
    sectorId: 'construction-steelwork',
    sectorBadge: 'COMMERCIAL & TECHNICAL FACILITIES',
    title: 'Commercial & Multi-Storey Building Construction',
    statusLabel: 'HANDED OVER',
    statusTone: 'green',
    executionRole: 'Prime EPC Contractor',
    photoProvenance: 'Representative Engineering Visual',
    location: 'Addis Ababa (Bole–Kirkos)',
    scale: 'G+4 RC Frame · 3,800 m²',
    clientSector: 'Commercial',
    photos: [
      {
        src: '/assets/extracted/projects/high_rise_structural_frame.jpg',
        caption: 'Structural RC frame & tower crane erection',
      },
      {
        src: '/assets/extracted/projects/rc_core_formwork.jpg',
        caption: 'Reinforced concrete core & column lift formwork',
      },
      {
        src: '/assets/extracted/projects/multi_storey_slab_formwork.jpg',
        caption: 'Suspended slab timber & composite shoring',
      },
      {
        src: '/assets/extracted/projects/commercial_cladding_envelope.jpg',
        caption: 'Curtain wall cladding & façade glazing envelope',
      },
    ],
    bullets: [
      {
        label: 'Scope',
        text: '3,800 m² G+4 RC structural shell, core lifts, slab shoring, crane erection, and technical façade cladding.',
      },
      {
        label: 'QA/QC',
        text: 'C-30 cube crushing tests, striking cycle logs, and airtightness checks signed off prior to MEP fit-out.',
      },
      {
        label: 'Safety',
        text: 'Delivered on programme with Zero Lost-Time Injuries (LTI) under strict PPE compliance.',
      },
    ],
    disciplineOption: 'Modern Construction & Structural Steelwork',
  },
  {
    id: 'heavy-rc-foundations',
    sectorId: 'construction-steelwork',
    sectorBadge: 'COMMERCIAL & TECHNICAL FACILITIES',
    title: 'Heavy Reinforced Concrete Foundations & Rebar',
    statusLabel: 'COMPLETED',
    statusTone: 'green',
    executionRole: 'Prime EPC Contractor',
    photoProvenance: 'Representative Engineering Visual',
    location: 'Sheger City Industrial Zone',
    scale: 'C-30 RC Slab · 4,200 m²',
    clientSector: 'Industrial',
    photos: [
      {
        src: '/assets/extracted/projects/foundation_rebar_mat.jpg',
        caption: 'Foundation rebar mat fixing & drawing review',
      },
      {
        src: '/assets/extracted/projects/structural_steel_fixing.jpg',
        caption: 'Reinforcement steel fixing & bar tying crews',
      },
    ],
    bullets: [
      {
        label: 'Scope',
        text: 'Excavation support, blinding, heavy rebar mat tying (145 t steel), and 4,200 m² industrial slab pours.',
      },
      {
        label: 'QA/QC',
        text: 'Reinforcement verified against bar bending schedules with pre-pour cover checks.',
      },
      {
        label: 'Safety',
        text: 'Full hard-hat, high-vis, and trench access control maintained across all pour cycles.',
      },
    ],
    disciplineOption: 'Modern Construction & Structural Steelwork',
  },
  {
    id: 'site-supervision-qaqc',
    sectorId: 'construction-steelwork',
    sectorBadge: 'COMMERCIAL & TECHNICAL FACILITIES',
    title: 'QA/QC & Site Engineering Supervision',
    statusLabel: 'COMPLETED',
    statusTone: 'green',
    executionRole: 'Prime EPC Contractor',
    photoProvenance: 'Representative Engineering Visual',
    location: 'Addis Ababa & Sheger Ring',
    scale: '12 Technical Packages',
    clientSector: 'Commercial',
    photos: [
      {
        src: '/assets/extracted/projects/site_supervision_qaqc.jpg',
        caption: 'Resident engineering & hold-point inspection',
      },
    ],
    bullets: [
      {
        label: 'Scope',
        text: 'Resident civil/MEP engineering oversight, RFI management, and approved-drawing compliance across 12 packages.',
      },
      {
        label: 'QA/QC',
        text: 'Mandatory hold points, laboratory material-test reviews, and non-conformance tracking.',
      },
      {
        label: 'Result',
        text: 'Auditable handover dossiers delivered to client and consultant specifications.',
      },
    ],
    disciplineOption: 'Modern Construction & Structural Steelwork',
  },

  // =========================================================================
  // 2. SITE ACCESS, TRENCHING & CIVIL WORKS
  // =========================================================================
  {
    id: 'highway-corridor-earthworks',
    featured: true,
    sectorId: 'road-civil-works',
    sectorBadge: 'SITE ACCESS, TRENCHING & CIVIL WORKS',
    title: 'Site Access Road Grading & Corridor Earthworks',
    statusLabel: 'COMPLETED',
    statusTone: 'green',
    executionRole: 'Prime EPC Contractor',
    photoProvenance: 'Representative Engineering Visual',
    location: 'Oromia West Corridor',
    scale: '14.5 km Corridor · 2×7m',
    clientSector: 'Road & Site Access',
    photos: [
      {
        src: '/assets/extracted/projects/highway_earthworks_cut_fill.jpg',
        caption: 'LiuGong motor-grader alignment & profile trimming',
      },
      {
        src: '/assets/extracted/projects/bulk_earthworks_handling.jpg',
        caption: 'Mass excavation & articulated dump-truck haulage',
      },
      {
        src: '/assets/extracted/projects/subgrade_preparation_grading.jpg',
        caption: 'Vibratory soil compactor proof rolling',
      },
    ],
    bullets: [
      {
        label: 'Scope',
        text: '14.5 km corridor cut-and-fill haulage, motor-grader alignment, utility trenching, and vibratory proof rolling.',
      },
      {
        label: 'QA/QC',
        text: 'Longitudinal profile trimming, cross-fall formation, moisture conditioning, and 98% MDD compaction tests.',
      },
      {
        label: 'Result',
        text: 'Subgrade cleared and signed off for granular pavement layers and fibre duct runs on schedule.',
      },
    ],
    disciplineOption: 'Modern Construction & Structural Steelwork',
  },
  {
    id: 'asphalt-paving-base-course',
    sectorId: 'road-civil-works',
    sectorBadge: 'SITE ACCESS, TRENCHING & CIVIL WORKS',
    title: 'Asphalt Paving & Granular Base Course Execution',
    statusLabel: 'HANDED OVER',
    statusTone: 'green',
    executionRole: 'Prime EPC Contractor',
    photoProvenance: 'Representative Engineering Visual',
    location: 'Adama–Modjo Corridor, Oromia',
    scale: '8.2 km HMA · 50mm Layer',
    clientSector: 'Road Authority',
    photos: [
      {
        src: '/assets/extracted/projects/base_course_compaction.jpg',
        caption: 'Granular base course tandem roller compaction',
      },
      {
        src: '/assets/extracted/projects/asphalt_surfacing_compaction.jpg',
        caption: 'Bituminous asphalt wearing-course compaction',
      },
    ],
    bullets: [
      {
        label: 'Scope',
        text: '8.2 km crushed base spreading (200mm), prime coat, and 50mm HMA wearing-course tandem compaction.',
      },
      {
        label: 'QA/QC',
        text: 'Field density testing, mix temperature logging, and core sampling verified on every lift.',
      },
      {
        label: 'Safety',
        text: 'Active traffic management cones, banksmen, and heat-PPE enforced throughout surfacing.',
      },
    ],
    disciplineOption: 'Modern Construction & Structural Steelwork',
  },
  {
    id: 'box-culvert-drainage',
    sectorId: 'road-civil-works',
    sectorBadge: 'SITE ACCESS, TRENCHING & CIVIL WORKS',
    title: 'Reinforced Box Culverts & Fibre Trench Civil Works',
    statusLabel: 'COMPLETED',
    statusTone: 'green',
    executionRole: 'Prime EPC Contractor',
    photoProvenance: 'Representative Engineering Visual',
    location: 'Bishoftu–Dukem Drainage Corridor',
    scale: '3×2.5m Twin RC Box · 680 m',
    clientSector: 'Public Works',
    photos: [
      {
        src: '/assets/extracted/projects/box_culvert_drainage.jpg',
        caption: 'Culvert trenching, rebar cage & PPE compliance',
      },
    ],
    bullets: [
      {
        label: 'Scope',
        text: '3×2.5m twin RC box culverts, 680 m storm drainage channels, and parallel HDPE telecom duct trenching.',
      },
      {
        label: 'QA/QC',
        text: 'Invert levels, concrete cover spacers, and watertight joint checks verified before backfill.',
      },
      {
        label: 'Safety',
        text: 'Executed under full hard-hat, high-vis, and sloped trench-safety supervision.',
      },
    ],
    disciplineOption: 'Modern Construction & Structural Steelwork',
  },
  {
    id: 'borrow-pit-aggregate',
    sectorId: 'road-civil-works',
    sectorBadge: 'SITE ACCESS, TRENCHING & CIVIL WORKS',
    title: 'Quarry, Borrow Pit & Screened Aggregate Supply',
    statusLabel: 'COMPLETED',
    statusTone: 'green',
    executionRole: 'Prime EPC Contractor',
    photoProvenance: 'Representative Engineering Visual',
    location: 'Gelan–Akaki Materials Belt',
    scale: '38,000 m³ Aggregate',
    clientSector: 'Civil Supply',
    photos: [
      {
        src: '/assets/extracted/projects/borrow_pit_aggregate.jpg',
        caption: 'Wheel-loader screening & stockpile haulage',
      },
    ],
    bullets: [
      {
        label: 'Scope',
        text: '38,000 m³ borrow pit extraction, mobile screening, stockpile control, and tipper haulage logistics.',
      },
      {
        label: 'QA/QC',
        text: 'Gradation, Los Angeles abrasion, and CBR suitability verified to keep civil fronts running.',
      },
      {
        label: 'Result',
        text: 'Zero supply bottlenecks across active sub-base and base-course access road fronts.',
      },
    ],
    disciplineOption: 'Modern Construction & Structural Steelwork',
  },

  // =========================================================================
  // 3. TELECOM TOWERS & PASSIVE INFRASTRUCTURE
  // =========================================================================
  {
    id: 'lattice-telecom-tower',
    featured: true,
    sectorId: 'tower-telecom-works',
    sectorBadge: 'TELECOM TOWERS & PASSIVE INFRASTRUCTURE',
    title: 'Greenfield Lattice Telecom Tower Erection',
    statusLabel: 'HANDED OVER',
    statusTone: 'green',
    executionRole: 'Prime EPC Contractor',
    photoProvenance: 'Representative Engineering Visual',
    location: 'Addis Ababa / Oromia Ring',
    scale: '45m Galvanised Lattice Mast',
    clientSector: 'Telecom Operator',
    photos: [
      {
        src: '/assets/extracted/projects/lattice_telecom_tower.jpg',
        caption: '45m galvanised lattice tower & panel antenna array',
      },
    ],
    bullets: [
      {
        label: 'Scope',
        text: '45m greenfield galvanised lattice tower pad, steel erection, sector antenna mounts, fence, and shelter plinth.',
      },
      {
        label: 'Standards',
        text: 'Full earthing ring continuity (< 2 Ω), verticality plumb checks, and bolt torque certification.',
      },
      {
        label: 'Result',
        text: 'Handed over RF-ready for operator passive acceptance with zero punch-list safety items.',
      },
    ],
    disciplineOption: 'Telecom Infrastructure & Tower Works',
  },
  {
    id: 'guyed-mast-microwave-backhaul',
    sectorId: 'tower-telecom-works',
    sectorBadge: 'TELECOM TOWERS & PASSIVE INFRASTRUCTURE',
    title: 'Guyed Mast & Microwave Backhaul Integration',
    statusLabel: 'HANDED OVER',
    statusTone: 'green',
    executionRole: 'Prime EPC Contractor',
    photoProvenance: 'Representative Engineering Visual',
    location: 'Central Corridor, Oromia',
    scale: '60m Mast · 1.2m–2.4m Dishes',
    clientSector: 'Telecom Operator',
    photos: [
      {
        src: '/assets/extracted/projects/microwave_relay_mast.jpg',
        caption: 'Microwave dish alignment & sector antenna mounting',
      },
      {
        src: '/assets/extracted/projects/guyed_mast_commissioning.jpg',
        caption: 'Galvanised 60m guyed mast structural erection',
        imageClassName: 'object-[44%_10%] scale-[1.7] origin-[44%_8%] group-hover:scale-[1.75]',
      },
    ],
    bullets: [
      {
        label: 'Scope',
        text: '60m guyed mast assembly, guy-wire tensioning, 1.2m–2.4m microwave dish mounting, and feeder trays.',
      },
      {
        label: 'QA/QC',
        text: 'Anchor block concrete logs, ICAO aviation warning lighting, and line-of-sight survey sign-off.',
      },
      {
        label: 'Result',
        text: 'Commissioned backhaul links accepted with complete operator passive-infrastructure handover files.',
      },
    ],
    disciplineOption: 'Telecom Infrastructure & Tower Works',
  },

  // =========================================================================
  // 4. SUBSTATIONS & CRITICAL POWER SYSTEMS
  // =========================================================================
  {
    id: 'sebeta-2-substation',
    featured: true,
    sectorId: 'substations-transformers',
    sectorBadge: 'SUBSTATIONS & CRITICAL POWER SYSTEMS',
    title: 'Sebeta 2 Substation — Civil & Electromechanical Subcontracting',
    statusLabel: 'COMPLETED & ENERGISED',
    statusTone: 'green',
    executionRole: 'Subcontracting Partner',
    photoProvenance: 'Verified Field Photo',
    location: 'Sebeta, Oromia',
    scale: '132/33kV Bay Civil & EM',
    clientSector: 'National Utility',
    verifiedBadge: 'Field Photo · Sebeta 2 Crew · Zero LTI',
    photos: [
      {
        src: '/assets/aistudio/IMG_20261209_161833_acbb980e.jpg',
        caption: 'Sebeta 2 full-PPE substation execution crew with Zero LTI safety banner',
        imageClassName: 'object-[center_40%] group-hover:scale-[1.03]',
      },
      {
        src: '/assets/extracted/projects/surge_protection_insulator.jpg',
        caption: 'Substation surge arrester & insulator bus bank',
      },
    ],
    bullets: [
      {
        label: 'Scope',
        text: '132/33kV substation civil plinths, transformer oil bunds, earthing grid, and outdoor bus hardware (Subcontracting Partner).',
      },
      {
        label: 'Standards',
        text: 'Delivered to national utility technical clearances, grounding continuity, and SAT testing protocols.',
      },
      {
        label: 'Result',
        text: 'Passed all pre-commissioning hold points on schedule with Zero Lost-Time Injuries.',
      },
    ],
    disciplineOption: 'Power Line & Substation Civil / EM Works',
  },
  {
    id: 'grid-substation-build',
    featured: true,
    sectorId: 'substations-transformers',
    sectorBadge: 'SUBSTATIONS & CRITICAL POWER SYSTEMS',
    title: 'Grid Substation Bay & Transformer Commissioning',
    statusLabel: 'HANDED OVER',
    statusTone: 'green',
    executionRole: 'Subcontracting Partner',
    photoProvenance: 'Representative Engineering Visual',
    location: 'Hawassa–Southern Grid',
    scale: '50 MVA Step-Up Transformer',
    clientSector: 'National Utility',
    photos: [
      {
        src: '/assets/extracted/projects/grid_substation_build.jpg',
        caption: '50 MVA oil-immersed power transformer bay installation',
      },
    ],
    bullets: [
      {
        label: 'Scope',
        text: '50 MVA power transformer rigging, civil blast wall works, protection relay panels, and primary bay tie-in.',
      },
      {
        label: 'QA/QC',
        text: 'Oil dielectric BDV (> 60 kV), turns-ratio checks, and load-bank commissioning prior to handover.',
      },
      {
        label: 'Result',
        text: 'Step-up substation unit energised feeding critical southern grid and industrial distribution feeders.',
      },
    ],
    disciplineOption: 'Power Line & Substation Civil / EM Works',
  },
  {
    id: 'distribution-transformer',
    sectorId: 'substations-transformers',
    sectorBadge: 'SUBSTATIONS & CRITICAL POWER SYSTEMS',
    title: '400 kVA Critical Power Transformer & ATS Tie-In',
    statusLabel: 'HANDED OVER',
    statusTone: 'green',
    executionRole: 'Prime EPC Contractor',
    photoProvenance: 'Representative Engineering Visual',
    location: 'Addis Ababa & Sheger Ring',
    scale: '400 kVA · 15/0.4 kV + ATS',
    clientSector: 'Industrial / Enterprise',
    photos: [
      {
        src: '/assets/extracted/projects/distribution_transformer.jpg',
        caption: '400 kVA ground-mounted distribution transformer bay',
      },
    ],
    bullets: [
      {
        label: 'Scope',
        text: 'Ground-mounted 400 kVA 15/0.4 kV transformer plinth, MV/LV RMU termination, and standby DG ATS interlock.',
      },
      {
        label: 'QA/QC',
        text: 'Earthing grid bonding, Megger insulation resistance testing, and protection relay trip verification.',
      },
      {
        label: 'Result',
        text: 'Energised safely on first test with certified commissioning dossier for uninterrupted facility power.',
      },
    ],
    disciplineOption: 'Power Line & Substation Civil / EM Works',
  },

  // =========================================================================
  // 5. GRID CONNECTIONS & HV/MV LINES
  // =========================================================================
  {
    id: '400kv-transmission-corridor',
    featured: true,
    sectorId: 'hv-transmission',
    sectorBadge: 'GRID CONNECTIONS & HV/MV LINES',
    title: '400kV Transmission Corridor — Subcontracting Works',
    statusLabel: 'COMPLETED & ENERGISED',
    statusTone: 'green',
    executionRole: 'Subcontracting Partner',
    photoProvenance: 'Representative Engineering Visual',
    location: 'National Transmission Spine',
    scale: '400kV Towers · 52m Height',
    clientSector: 'National Utility',
    photos: [
      {
        src: '/assets/extracted/projects/transmission_tower_span.jpg',
        caption: '400kV 52m steel lattice tower span assembly & earthing',
      },
      {
        src: '/assets/extracted/projects/hv_pylon_erection.jpg',
        caption: 'HV transmission pylon erection & line stringing',
      },
    ],
    bullets: [
      {
        label: 'Scope',
        text: '52m steel lattice tower pad foundations, span erection, conductor stringing, and counterpoise earthing (Subcontracting Partner).',
      },
      {
        label: 'QA/QC',
        text: 'Bolt torque verification logs, span continuity, and energisation readiness testing.',
      },
      {
        label: 'Safety',
        text: 'Full working-at-height fall arrest and permit-to-work governance across every span.',
      },
    ],
    disciplineOption: 'Distribution & MV/HV Power Works',
  },
  {
    id: 'hv-pylon-erection',
    sectorId: 'hv-transmission',
    sectorBadge: 'GRID CONNECTIONS & HV/MV LINES',
    title: 'HV/MV Dedicated Feeder Line & Pylon Stringing',
    statusLabel: 'COMPLETED',
    statusTone: 'green',
    executionRole: 'Subcontracting Partner',
    photoProvenance: 'Representative Engineering Visual',
    location: 'Eastern Transmission Corridor',
    scale: '132/230kV · 18 km Span',
    clientSector: 'National Utility',
    photos: [
      {
        src: '/assets/extracted/projects/hv_pylon_erection.jpg',
        caption: 'Steel lattice pylons & overhead ACSR conductors',
      },
    ],
    bullets: [
      {
        label: 'Scope',
        text: '18 km HV/MV lattice pylon assembly and mechanised ACSR overhead conductor stringing for bulk power feeders.',
      },
      {
        label: 'QA/QC',
        text: 'Sagging and tensioning surveys, shear checks, and photographic line-inspection records.',
      },
      {
        label: 'Result',
        text: 'Line geometry verified within utility design tolerances prior to grid connection hand-back.',
      },
    ],
    disciplineOption: 'Distribution & MV/HV Power Works',
  },
  {
    id: 'insulator-string-assembly',
    sectorId: 'hv-transmission',
    sectorBadge: 'GRID CONNECTIONS & HV/MV LINES',
    title: 'Insulator String Assembly & Tensioning Hardware',
    statusLabel: 'COMPLETED',
    statusTone: 'green',
    executionRole: 'Subcontracting Partner',
    photoProvenance: 'Representative Engineering Visual',
    location: 'Rift Valley / Southern Grid',
    scale: '230kV · 120 kN String Sets',
    clientSector: 'National Utility',
    photos: [
      {
        src: '/assets/extracted/projects/insulator_string_assembly.jpg',
        caption: '230kV suspension insulator strings & tower hardware',
      },
    ],
    bullets: [
      {
        label: 'Scope',
        text: '230kV 120 kN suspension insulator assembly, vibration dampers, arcing horns, and dead-end compression clamps.',
      },
      {
        label: 'QA/QC',
        text: 'Tension band alignment and full mechanical proof testing prior to line energisation.',
      },
      {
        label: 'Result',
        text: 'Zero flashover defects recorded during initial grid connection energisation tests.',
      },
    ],
    disciplineOption: 'Distribution & MV/HV Power Works',
  },
  {
    id: 'live-line-maintenance',
    sectorId: 'hv-transmission',
    sectorBadge: 'GRID CONNECTIONS & HV/MV LINES',
    title: 'Enterprise 15kV–33kV Overhead Line Maintenance',
    statusLabel: 'ONGOING O&M',
    statusTone: 'amber',
    executionRole: 'O&M Service Contractor',
    photoProvenance: 'Representative Engineering Visual',
    location: 'Addis Ababa & Sheger Ring',
    scale: '15kV–33kV Hot-Stick O&M',
    clientSector: 'Utility & Enterprise O&M',
    photos: [
      {
        src: '/assets/extracted/projects/live_line_maintenance.jpg',
        caption: 'Insulated bucket-truck live-line feeder servicing',
      },
    ],
    bullets: [
      {
        label: 'Scope',
        text: '15kV–33kV energised feeder servicing from insulated bucket trucks, clamp checks, and emergency storm repair.',
      },
      {
        label: 'Standards',
        text: 'Dielectric-tested booms, hot-stick procedures, and live-line minimum approach clearance protocols.',
      },
      {
        label: 'Result',
        text: 'Critical enterprise feeder maintenance executed with zero unplanned network outage.',
      },
    ],
    disciplineOption: 'Distribution & MV/HV Power Works',
  },

  // =========================================================================
  // 6. SCADA, SWITCHGEAR & SITE TELEMETRY
  // =========================================================================
  {
    id: 'lv-distribution-board',
    sectorId: 'automation-controls',
    sectorBadge: 'SCADA, SWITCHGEAR & SITE TELEMETRY',
    title: 'Industrial PCC Switchgear, ATS & Site Telemetry',
    statusLabel: 'HANDED OVER',
    statusTone: 'green',
    executionRole: 'Prime EPC Contractor',
    photoProvenance: 'Representative Engineering Visual',
    location: 'Addis Ababa (Bole Industrial)',
    scale: '1,600A Main PCC · 400V 3-Ph',
    clientSector: 'Commercial / Technical',
    photos: [
      {
        src: '/assets/extracted/projects/pcc_switchgear_lineup.jpg',
        caption: '1,600A LV PCC switchgear & automated ATS assembly',
        imageClassName: 'brightness-[0.96] contrast-[1.04] group-hover:scale-[1.03]',
      },
    ],
    bullets: [
      {
        label: 'Scope',
        text: '1,600A main PCC switchgear lineup, PLC/ATS automatic transfer interlock, smart metering, and BMS telemetry.',
      },
      {
        label: 'QA/QC',
        text: 'Breaker trip coordination, earth-loop impedance tests, and complete as-built single-line schedules.',
      },
      {
        label: 'Result',
        text: 'Improved fault discrimination, remote power monitoring, and full electrical re-certification.',
      },
    ],
    disciplineOption: 'Switchgear, Building Automation & Control Panels',
  },

  // =========================================================================
  // 7. TELECOM HYBRID SOLAR & BESS
  // =========================================================================
  {
    id: 'renewable-grid-tie',
    sectorId: 'renewable-energy',
    sectorBadge: 'TELECOM HYBRID SOLAR & BESS',
    title: 'Telecom Hybrid Solar PV, Lithium BESS & Rectifier System',
    statusLabel: 'COMPLETED',
    statusTone: 'green',
    executionRole: 'Prime EPC Contractor',
    photoProvenance: 'Representative Engineering Visual',
    location: 'Oromia Regional Telecom Ring',
    scale: '12 kWp PV + 60 kWh LiFePO4 BESS',
    clientSector: 'Telecom / Clean Energy',
    photos: [
      {
        src: '/src/assets/images/hybrid_solar_bess_telecom_1796855883803.jpg',
        caption: '12 kWp Solar PV array, 48V 60 kWh Lithium BESS & DC rectifier compound',
      },
      {
        src: '/assets/extracted/projects/grid_substation_build.jpg',
        caption: 'Step-up transformer bay & solar collector grid interconnection',
      },
    ],
    bullets: [
      {
        label: 'Scope',
        text: '12 kWp ground/shelter Solar PV arrays, 48V 60 kWh LiFePO4 battery bank, DC rectifiers, and auto-DG controller.',
      },
      {
        label: 'Standards',
        text: 'IEC 62446 PV commissioning, DC surge arresters, and remote SNMP fuel/SOC telemetry integration.',
      },
      {
        label: 'Result',
        text: 'Cut remote telecom site diesel generator runtime by over 68% with uninterrupted 48V DC uptime.',
      },
    ],
    disciplineOption: 'Renewable Energy & Green Grid Systems',
  },

  // =========================================================================
  // 8. DATA CENTRE COOLING & INDUSTRIAL HVAC
  // =========================================================================
  {
    id: 'rooftop-mechanical-plant',
    sectorId: 'mechanical-hvac',
    sectorBadge: 'DATA CENTRE COOLING & INDUSTRIAL HVAC',
    title: 'Precision Server Room & Commercial Chilled AHU Plant',
    statusLabel: 'HANDED OVER',
    statusTone: 'green',
    executionRole: 'Prime EPC Contractor',
    photoProvenance: 'Representative Engineering Visual',
    location: 'Addis Ababa (Kazanchis)',
    scale: '65 TR (228 kW) Cooling Plant',
    clientSector: 'Technical / Commercial',
    photos: [
      {
        src: '/assets/extracted/projects/rooftop_mechanical_plant.jpg',
        caption: '65 TR rooftop mechanical plant & insulated ductwork',
      },
    ],
    bullets: [
      {
        label: 'Scope',
        text: '65 TR (228 kW) rooftop condenser plant, precision airflow ductwork fabrication, and redundant AHU controls.',
      },
      {
        label: 'QA/QC',
        text: 'Vibration isolation, airtight duct pressure testing, and hot/cold aisle airflow balancing.',
      },
      {
        label: 'Result',
        text: 'Commissioned to ASHRAE Class A1 thermal loads with documented O&M manuals.',
      },
    ],
    disciplineOption: 'Commercial HVAC & Air Handling Solutions',
  },
  {
    id: 'split-system-hvac',
    sectorId: 'mechanical-hvac',
    sectorBadge: 'DATA CENTRE COOLING & INDUSTRIAL HVAC',
    title: 'Multi-Site Telecom Shelter & Split Cooling Roll-Out',
    statusLabel: 'HANDED OVER',
    statusTone: 'green',
    executionRole: 'Prime EPC Contractor',
    photoProvenance: 'Representative Engineering Visual',
    location: 'Addis Ababa & Sheger Ring',
    scale: '24 TR · 18 Inverter Units',
    clientSector: 'Telecom / Commercial',
    photos: [
      {
        src: '/assets/extracted/projects/split_system_hvac.jpg',
        caption: 'Redundant shelter & office inverter cooling condenser bank',
      },
    ],
    bullets: [
      {
        label: 'Scope',
        text: '24 TR multi-site inverter cooling roll-out — structural brackets, copper linesets, lead-lag controllers, and drains.',
      },
      {
        label: 'QA/QC',
        text: 'Nitrogen pressure leak testing, deep vacuum evacuation, refrigerant weighing, and delta-T checks.',
      },
      {
        label: 'Result',
        text: 'Clean architectural alignment handed over with individual thermal unit commissioning logs.',
      },
    ],
    disciplineOption: 'Commercial HVAC & Air Handling Solutions',
  },

  // =========================================================================
  // 9. DC FAST-CHARGING & FLEET ENERGY HUBS
  // =========================================================================
  {
    id: 'dc-fast-charging-fleet-hub',
    sectorId: 'fleet-ev-charging',
    sectorBadge: 'DC FAST-CHARGING & FLEET ENERGY HUBS',
    title: 'Commercial Fleet DC Fast-Charging & Energy Hub',
    statusLabel: 'CAPABILITY BRIEF',
    statusTone: 'amber',
    executionRole: 'Turnkey Capability Scope',
    photoProvenance: 'Representative Engineering Visual',
    location: 'Addis Ababa Logistics Corridors',
    scale: '2×120 kW DC Chargers · 400 kVA',
    clientSector: 'Commercial Fleet & Transit',
    photos: [
      {
        src: '/assets/extracted/projects/fleet_ev_charging_hub.jpg',
        caption: 'Dual-gun 120 kW commercial DC fast-charging dispenser',
      },
      {
        src: '/assets/extracted/projects/ev_charging_bay_marking.jpg',
        caption: 'EV bay civil marking, wheel stops & protective bollards',
      },
    ],
    bullets: [
      {
        label: 'Scope',
        text: 'Dedicated 400 kVA step-down tie-in, 2×120 kW DC fast-charging dispensers, civil duct banks, and bollards.',
      },
      {
        label: 'Standards',
        text: 'Dynamic load management, Type B RCCB protection, OCPP smart metering, and utility handover records.',
      },
      {
        label: 'Result',
        text: 'Turnkey fleet depot engineering package ready for BOQ scoping across commercial charging hubs.',
      },
    ],
    disciplineOption: 'Renewable Energy & Green Grid Systems',
  },
];

export interface ProjectEvaluationSpec {
  authorityOrClient: string;
  technicalCapacity: string;
  standardsCompliance: string;
  completionRecord: string;
  executionRole: ExecutionRole;
}

const PROJECT_EVALUATION_DETAILS: Record<string, ProjectEvaluationSpec> = {
  'sebeta-2-substation': {
    authorityOrClient: 'National Utility Programme',
    technicalCapacity: '132/33kV Bay Civil & EM',
    standardsCompliance: 'Utility Spec · ISO 45001',
    completionRecord: 'Grid-Ready · Zero LTI',
    executionRole: 'Subcontracting Partner',
  },
  '400kv-transmission-corridor': {
    authorityOrClient: 'National Transmission Spine',
    technicalCapacity: '400kV Towers · 52m Height',
    standardsCompliance: 'IEC & IEEE Standards',
    completionRecord: 'Continuity & Torque Logged',
    executionRole: 'Subcontracting Partner',
  },
  'grid-substation-build': {
    authorityOrClient: 'Regional Utility Grid',
    technicalCapacity: '50 MVA Step-Up Transformer',
    standardsCompliance: 'IEC · BDV >60kV & SAT',
    completionRecord: 'Energised · Load-Bank Verified',
    executionRole: 'Subcontracting Partner',
  },
  'distribution-transformer': {
    authorityOrClient: 'Industrial / Enterprise Client',
    technicalCapacity: '400 kVA · 15/0.4 kV + ATS',
    standardsCompliance: 'IEC · Megger & Earth Grid',
    completionRecord: 'Energised on First Test',
    executionRole: 'Prime EPC Contractor',
  },
  'hv-pylon-erection': {
    authorityOrClient: 'National Utility Grid',
    technicalCapacity: '132/230kV · 18 km Span',
    standardsCompliance: 'Utility Sag & Tension Spec',
    completionRecord: 'Geometry Cleared · Handed Back',
    executionRole: 'Subcontracting Partner',
  },
  'insulator-string-assembly': {
    authorityOrClient: 'National Utility Grid',
    technicalCapacity: '230kV · 120 kN String Sets',
    standardsCompliance: 'Mechanical Proof Tested',
    completionRecord: 'Zero Flashover Defects',
    executionRole: 'Subcontracting Partner',
  },
  'live-line-maintenance': {
    authorityOrClient: 'Utility & Enterprise O&M',
    technicalCapacity: '15kV–33kV Hot-Stick O&M',
    standardsCompliance: 'Dielectric Boom & PTW Spec',
    completionRecord: 'Zero Unplanned Outages',
    executionRole: 'O&M Service Contractor',
  },
  'high-rise-commercial-tower': {
    authorityOrClient: 'Commercial Development',
    technicalCapacity: 'G+4 RC Frame · 3,800 m²',
    standardsCompliance: 'EBCS · ISO 9001 Aligned',
    completionRecord: 'Verified QA/QC Logs · Zero LTI',
    executionRole: 'Prime EPC Contractor',
  },
  'heavy-rc-foundations': {
    authorityOrClient: 'Industrial Facility',
    technicalCapacity: 'C-30 RC Slab · 4,200 m²',
    standardsCompliance: 'BBS & Pre-Pour Cover Spec',
    completionRecord: 'All Pours Audited & Accepted',
    executionRole: 'Prime EPC Contractor',
  },
  'site-supervision-qaqc': {
    authorityOrClient: 'Commercial & Civil Programme',
    technicalCapacity: '12 Multi-Discipline Packages',
    standardsCompliance: 'ISO 9001 · Approved Drawings',
    completionRecord: 'Full Handover Dossiers Signed',
    executionRole: 'Prime EPC Contractor',
  },
  'highway-corridor-earthworks': {
    authorityOrClient: 'Road & Site Access Corridor',
    technicalCapacity: '14.5 km Corridor · 2×7m',
    standardsCompliance: '98% MDD Compaction Spec',
    completionRecord: 'Cleared for Base Course',
    executionRole: 'Prime EPC Contractor',
  },
  'asphalt-paving-base-course': {
    authorityOrClient: 'Road Authority Corridor',
    technicalCapacity: '8.2 km HMA · 50mm Layer',
    standardsCompliance: 'Core Density & Temp Logged',
    completionRecord: 'Handed Over · Core Verified',
    executionRole: 'Prime EPC Contractor',
  },
  'box-culvert-drainage': {
    authorityOrClient: 'Public Works & Fibre Trenching',
    technicalCapacity: '3×2.5m Twin Box · 680 m',
    standardsCompliance: 'Invert Level & Watertight Spec',
    completionRecord: 'Completed · Zero Trench Incident',
    executionRole: 'Prime EPC Contractor',
  },
  'borrow-pit-aggregate': {
    authorityOrClient: 'Regional Civil Supply',
    technicalCapacity: '38,000 m³ Screened Aggregate',
    standardsCompliance: 'Gradation & CBR Certified',
    completionRecord: 'Continuous Supply · Zero Delay',
    executionRole: 'Prime EPC Contractor',
  },
  'lattice-telecom-tower': {
    authorityOrClient: 'Telecom Network Operator',
    technicalCapacity: '45m Galvanised Lattice Mast',
    standardsCompliance: '<2 Ω Earth Ring · Torque Cert',
    completionRecord: 'RF-Ready · Zero Punch Items',
    executionRole: 'Prime EPC Contractor',
  },
  'guyed-mast-microwave-backhaul': {
    authorityOrClient: 'Telecom Network Operator',
    technicalCapacity: '60m Mast · 1.2m–2.4m Dishes',
    standardsCompliance: 'Guy Tension & LOS Sign-Off',
    completionRecord: 'Backhaul Links Accepted',
    executionRole: 'Prime EPC Contractor',
  },
  'lv-distribution-board': {
    authorityOrClient: 'Commercial / Technical Site',
    technicalCapacity: '1,600A Main PCC · 400V 3-Ph',
    standardsCompliance: 'IEC · Loop & Trip Tested',
    completionRecord: 'As-Built Schedules Certified',
    executionRole: 'Prime EPC Contractor',
  },
  'renewable-grid-tie': {
    authorityOrClient: 'Telecom / Clean Energy',
    technicalCapacity: '12 kWp PV + 60 kWh BESS',
    standardsCompliance: 'IEC 62446 · DC Surge Spec',
    completionRecord: '68%+ Diesel Reduction Target',
    executionRole: 'Prime EPC Contractor',
  },
  'rooftop-mechanical-plant': {
    authorityOrClient: 'Technical / Commercial Facility',
    technicalCapacity: '65 TR (228 kW) Cooling Plant',
    standardsCompliance: 'ASHRAE · Airflow Balanced',
    completionRecord: 'O&M Manuals Commissioned',
    executionRole: 'Prime EPC Contractor',
  },
  'split-system-hvac': {
    authorityOrClient: 'Telecom & Commercial Sites',
    technicalCapacity: '24 TR · 18 Inverter Units',
    standardsCompliance: 'Pressure & Delta-T Tested',
    completionRecord: '18 Unit Logs Commissioned',
    executionRole: 'Prime EPC Contractor',
  },
  'dc-fast-charging-fleet-hub': {
    authorityOrClient: 'Commercial Fleet & Transit',
    technicalCapacity: '2×120 kW DC · 400 kVA Tie-In',
    standardsCompliance: 'OCPP 1.6J · Type B RCCB',
    completionRecord: 'BOQ & Engineering Package Ready',
    executionRole: 'Turnkey Capability Scope',
  },
};

export function getProjectEvaluationSpecs(project: ProjectItem): ProjectEvaluationSpec {
  return (
    PROJECT_EVALUATION_DETAILS[project.id] ?? {
      authorityOrClient: project.clientSector,
      technicalCapacity: project.scale,
      standardsCompliance: 'Aligned with ISO 9001 & ISO 45001',
      completionRecord: project.statusLabel,
      executionRole: project.executionRole,
    }
  );
}

export const EV_CAPABILITY_BRIEF = {
  badge: 'DC FAST-CHARGING & FLEET ENERGY HUBS',
  title: 'National EV Roll-Out & Charging Infrastructure',
  subtitle: 'Turnkey DC fast-charging engineering specification — BOQ scoping ready.',
  description:
    'Aligned with Ethiopia’s electric mobility transition, we deliver DC fast-charging hubs (120 kW–360 kW) for commercial fleets, transit depots, and logistics corridors — covering dedicated 400 kVA transformer upgrades, LV switchgear, load management, civil trenching, protective bollards, wheel stops, and bay signage.',
  scopes: [
    '120 kW–360 kW DC fast chargers & dedicated 400 kVA transformer tie-in',
    'Civil trenching, cable pulling, HDPE duct banks & earthing grids',
    'Protective bollards, wheel stops, bay striping & safety signage',
    'Dynamic load balancing, OCPP metering & utility handover records',
  ],
  disciplineOption: 'Renewable Energy & Green Grid Systems',
} as const;
