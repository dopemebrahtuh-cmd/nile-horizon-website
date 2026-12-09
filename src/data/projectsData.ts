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

export interface ProjectItem {
  id: string;
  featured?: boolean;
  sectorId: Exclude<ProjectSectorId, 'all'>;
  sectorBadge: string;
  title: string;
  statusLabel: 'HANDED OVER' | 'COMPLETED & ENERGISED' | 'COMPLETED' | 'ONGOING O&M';
  statusTone: 'green' | 'amber';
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
    'Flagship civil construction and electromechanical works delivered across Ethiopia — grouped into multi-photo case studies with verified scope, QA/QC standards, and safety outcomes.',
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
  { id: 'all', label: 'All Works', disciplineOption: 'Industrial & Commercial Power Construction' },
  // 1. Construction Works
  {
    id: 'construction-steelwork',
    label: 'Construction & Steelwork',
    disciplineOption: 'Industrial & Commercial Power Construction',
  },
  {
    id: 'road-civil-works',
    label: 'Road & Civil Works',
    disciplineOption: 'Industrial & Commercial Power Construction',
  },
  {
    id: 'tower-telecom-works',
    label: 'Tower & Telecom Works',
    disciplineOption: 'High-Voltage Transmission & Grid Engineering',
  },
  // 2. Electromechanical Works
  {
    id: 'hv-transmission',
    label: 'HV & Transmission',
    disciplineOption: 'High-Voltage Transmission & Grid Engineering',
  },
  {
    id: 'substations-transformers',
    label: 'Substations & Transformers',
    disciplineOption: 'Industrial & Commercial Power Construction',
  },
  {
    id: 'automation-controls',
    label: 'Automation & Controls',
    disciplineOption: 'Automation, Control Systems & SCADA',
  },
  {
    id: 'renewable-energy',
    label: 'Renewable Energy',
    disciplineOption: 'Renewable Energy & Clean Infrastructure',
  },
  {
    id: 'mechanical-hvac',
    label: 'Mechanical & HVAC',
    disciplineOption: 'Mechanical Systems & Commercial HVAC',
  },
  {
    id: 'fleet-ev-charging',
    label: 'Fleet & EV Charging',
    disciplineOption: 'EV Charging & Fleet Electrification',
  },
];

export const DELIVERED_PROJECTS: ProjectItem[] = [
  // =========================================================================
  // 1. CONSTRUCTION & STEELWORK (3 Consolidated Multi-Photo Case Studies)
  // =========================================================================
  {
    id: 'high-rise-commercial-tower',
    featured: true,
    sectorId: 'construction-steelwork',
    sectorBadge: 'CONSTRUCTION & STEELWORK',
    title: 'High-Rise Commercial Tower Construction',
    statusLabel: 'HANDED OVER',
    statusTone: 'green',
    location: 'Addis Ababa',
    scale: 'Multi-Storey RC',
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
        text: 'Cast-in-place RC frame, core lifts, timber/composite slab shoring, crane erection, and façade cladding.',
      },
      {
        label: 'QA/QC',
        text: 'Cube crushing tests, striking cycle logs, and airtightness checks signed off prior to fit-out.',
      },
      {
        label: 'Safety',
        text: 'Delivered on programme with Zero Lost-Time Injuries (LTI) under strict PPE compliance.',
      },
    ],
    disciplineOption: 'Industrial & Commercial Power Construction',
  },
  {
    id: 'heavy-rc-foundations',
    sectorId: 'construction-steelwork',
    sectorBadge: 'CONSTRUCTION & STEELWORK',
    title: 'Heavy Reinforced Concrete Foundations & Rebar',
    statusLabel: 'COMPLETED',
    statusTone: 'green',
    location: 'Sheger / Oromia',
    scale: 'Industrial Slab',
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
        text: 'Excavation support, blinding, heavy rebar mat tying, and industrial warehouse ground-slab pours.',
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
    disciplineOption: 'Industrial & Commercial Power Construction',
  },
  {
    id: 'site-supervision-qaqc',
    sectorId: 'construction-steelwork',
    sectorBadge: 'CONSTRUCTION & STEELWORK',
    title: 'QA/QC & Site Engineering Supervision',
    statusLabel: 'COMPLETED',
    statusTone: 'green',
    location: 'Addis / Oromia',
    scale: 'ISO 9001 QA/QC',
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
        text: 'Resident engineering oversight, inspection requests (RFI), and approved-drawing compliance.',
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
    disciplineOption: 'Industrial & Commercial Power Construction',
  },

  // =========================================================================
  // 2. ROAD & CIVIL WORKS (4 Consolidated Multi-Photo Case Studies)
  // =========================================================================
  {
    id: 'highway-corridor-earthworks',
    featured: true,
    sectorId: 'road-civil-works',
    sectorBadge: 'ROAD & CIVIL WORKS',
    title: 'Highway Corridor Earthworks & Grading',
    statusLabel: 'COMPLETED',
    statusTone: 'green',
    location: 'Oromia Corridor',
    scale: 'Highway Grading',
    clientSector: 'Road Authority',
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
        text: 'Mass excavation, cut-and-fill haulage, motor-grader alignment, and vibratory subgrade proof rolling.',
      },
      {
        label: 'QA/QC',
        text: 'Longitudinal profile trimming, cross-fall formation, moisture conditioning, and density tests.',
      },
      {
        label: 'Result',
        text: 'Subgrade cleared and signed off for granular pavement layers on schedule.',
      },
    ],
    disciplineOption: 'Industrial & Commercial Power Construction',
  },
  {
    id: 'asphalt-paving-base-course',
    sectorId: 'road-civil-works',
    sectorBadge: 'ROAD & CIVIL WORKS',
    title: 'Asphalt Paving & Base Course Execution',
    statusLabel: 'HANDED OVER',
    statusTone: 'green',
    location: 'Ethiopia',
    scale: 'Pavement & HMA',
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
        text: 'Granular base spreading, water conditioning, bituminous mix laying, and tandem roller compaction.',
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
    disciplineOption: 'Industrial & Commercial Power Construction',
  },
  {
    id: 'box-culvert-drainage',
    sectorId: 'road-civil-works',
    sectorBadge: 'ROAD & CIVIL WORKS',
    title: 'Reinforced Box Culverts & Drainage Structures',
    statusLabel: 'COMPLETED',
    statusTone: 'green',
    location: 'Ethiopia',
    scale: 'Storm Drainage',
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
        text: 'Culvert trench excavation, reinforced steel cage placement, cast-in-place pours, and backfilling.',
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
    disciplineOption: 'Industrial & Commercial Power Construction',
  },
  {
    id: 'borrow-pit-aggregate',
    sectorId: 'road-civil-works',
    sectorBadge: 'ROAD & CIVIL WORKS',
    title: 'Quarry, Borrow Pit & Aggregate Supply',
    statusLabel: 'COMPLETED',
    statusTone: 'green',
    location: 'Oromia, Ethiopia',
    scale: 'Bulk Aggregate',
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
        text: 'Borrow pit development, material extraction, screening, stockpile control, and haulage.',
      },
      {
        label: 'QA/QC',
        text: 'Gradation and compaction suitability verified to keep pavement layers running continuously.',
      },
      {
        label: 'Result',
        text: 'Zero supply bottlenecks across active sub-base and base-course fronts.',
      },
    ],
    disciplineOption: 'Industrial & Commercial Power Construction',
  },

  // =========================================================================
  // 3. TOWER & TELECOM WORKS (2 Consolidated Flagship Cards)
  // =========================================================================
  {
    id: 'lattice-telecom-tower',
    featured: true,
    sectorId: 'tower-telecom-works',
    sectorBadge: 'TOWER & TELECOM WORKS',
    title: 'Greenfield Lattice Telecom Tower Erection',
    statusLabel: 'HANDED OVER',
    statusTone: 'green',
    location: 'Ethiopia',
    scale: 'Lattice Tower',
    clientSector: 'Telecom',
    photos: [
      {
        src: '/assets/extracted/projects/lattice_telecom_tower.jpg',
        caption: 'Galvanised lattice tower & panel antenna array',
      },
    ],
    bullets: [
      {
        label: 'Scope',
        text: 'Galvanised lattice tower supply, erection, sector antenna arrays, ladders, and cable entries.',
      },
      {
        label: 'Standards',
        text: 'Full earthing ring continuity, verticality plumb checks, and bolt torque certification.',
      },
      {
        label: 'Result',
        text: 'Handed over ready for operator RF integration with zero punch-list safety items.',
      },
    ],
    disciplineOption: 'High-Voltage Transmission & Grid Engineering',
  },
  {
    id: 'guyed-mast-microwave-backhaul',
    sectorId: 'tower-telecom-works',
    sectorBadge: 'TOWER & TELECOM WORKS',
    title: 'Guyed Mast & Microwave Backhaul Integration',
    statusLabel: 'HANDED OVER',
    statusTone: 'green',
    location: 'Ethiopia',
    scale: 'RF Backhaul',
    clientSector: 'Telecom',
    photos: [
      {
        src: '/assets/extracted/projects/microwave_relay_mast.jpg',
        caption: 'Microwave dish alignment & sector antenna mounting',
      },
      {
        src: '/assets/extracted/projects/guyed_mast_commissioning.jpg',
        caption: 'Galvanised guyed mast structural erection',
        imageClassName: 'object-[44%_10%] scale-[1.7] origin-[44%_8%] group-hover:scale-[1.75]',
      },
    ],
    bullets: [
      {
        label: 'Scope',
        text: 'Guyed mast assembly, guy tensioning, microwave dish mounting, and feeder cable routing.',
      },
      {
        label: 'QA/QC',
        text: 'Anchor block inspections, aviation warning markings, and line-of-sight survey sign-off.',
      },
      {
        label: 'Result',
        text: 'Commissioned backhaul links accepted with complete operator handover documentation.',
      },
    ],
    disciplineOption: 'High-Voltage Transmission & Grid Engineering',
  },

  // =========================================================================
  // 4. SUBSTATIONS & TRANSFORMERS (3 Flagship Cards — Sebeta 2 Featured)
  // =========================================================================
  {
    id: 'sebeta-2-substation',
    featured: true,
    sectorId: 'substations-transformers',
    sectorBadge: 'SUBSTATIONS & TRANSFORMERS',
    title: 'Sebeta 2 Substation — Civil & Electromechanical Subcontracting',
    statusLabel: 'COMPLETED & ENERGISED',
    statusTone: 'green',
    location: 'Sebeta, Oromia',
    scale: 'HV Grid Subcontract',
    clientSector: 'National Utility',
    verifiedBadge: 'Sebeta 2 Substation · Zero LTI',
    photos: [
      {
        src: '/assets/aistudio/IMG_20261209_161833_acbb980e.jpg',
        caption: 'Sebeta 2 full-PPE substation & line execution crew with safety gear',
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
        text: 'Site establishment, transformer plinths, civil foundations, earthing grid, and bus hardware.',
      },
      {
        label: 'Standards',
        text: 'Delivered to national utility technical specifications, clearance checks, and testing protocols.',
      },
      {
        label: 'Result',
        text: 'Passed all pre-commissioning hold points on schedule with Zero Lost-Time Injuries.',
      },
    ],
    disciplineOption: 'Industrial & Commercial Power Construction',
  },
  {
    id: 'grid-substation-build',
    featured: true,
    sectorId: 'substations-transformers',
    sectorBadge: 'SUBSTATIONS & TRANSFORMERS',
    title: 'Grid Substation Build & Transformer Commissioning',
    statusLabel: 'HANDED OVER',
    statusTone: 'green',
    location: 'Southern Grid',
    scale: 'Turnkey HV Bay',
    clientSector: 'National Utility',
    photos: [
      {
        src: '/assets/extracted/projects/grid_substation_build.jpg',
        caption: 'Heavy oil-immersed power transformer installation',
      },
    ],
    bullets: [
      {
        label: 'Scope',
        text: 'Transformer foundations, busbar erection, protection relay panels, and primary bay tie-in.',
      },
      {
        label: 'QA/QC',
        text: 'Oil dielectric testing, turns-ratio checks, and load-bank commissioning prior to handover.',
      },
      {
        label: 'Result',
        text: 'Step-up substation unit energised feeding the regional southern distribution grid.',
      },
    ],
    disciplineOption: 'Industrial & Commercial Power Construction',
  },
  {
    id: 'distribution-transformer',
    sectorId: 'substations-transformers',
    sectorBadge: 'SUBSTATIONS & TRANSFORMERS',
    title: '400 kVA Distribution Transformer Commissioning',
    statusLabel: 'HANDED OVER',
    statusTone: 'green',
    location: 'Addis / Oromia',
    scale: '400 kVA Unit',
    clientSector: 'Industrial',
    photos: [
      {
        src: '/assets/extracted/projects/distribution_transformer.jpg',
        caption: '400 kVA ground-mounted distribution transformer',
      },
    ],
    bullets: [
      {
        label: 'Scope',
        text: 'Ground-mounted 400 kVA transformer plinth rigging, MV/LV switchgear termination, and cabling.',
      },
      {
        label: 'QA/QC',
        text: 'Earthing grid bonding, insulation resistance testing, and protection relay verification.',
      },
      {
        label: 'Result',
        text: 'Energised safely on first test with certified commissioning dossier.',
      },
    ],
    disciplineOption: 'Industrial & Commercial Power Construction',
  },

  // =========================================================================
  // 5. HV & TRANSMISSION (4 Flagship Cards — includes Transmission Tower Span)
  // =========================================================================
  {
    id: '400kv-transmission-corridor',
    featured: true,
    sectorId: 'hv-transmission',
    sectorBadge: 'HV & TRANSMISSION',
    title: '400kV Transmission Corridor — Subcontracting Works',
    statusLabel: 'COMPLETED & ENERGISED',
    statusTone: 'green',
    location: 'National Spine',
    scale: 'Up to 400 kV Support',
    clientSector: 'National Utility',
    photos: [
      {
        src: '/assets/extracted/projects/400kv_transmission_corridor.jpg',
        caption: '400kV overhead transmission line corridor',
      },
      {
        src: '/assets/extracted/projects/transmission_tower_span.jpg',
        caption: 'Steel lattice tower span assembly & earthing',
      },
    ],
    bullets: [
      {
        label: 'Scope',
        text: 'Pylon foundations, steel lattice tower span erection, conductor stringing, and earthing grids.',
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
    disciplineOption: 'High-Voltage Transmission & Grid Engineering',
  },
  {
    id: 'hv-pylon-erection',
    sectorId: 'hv-transmission',
    sectorBadge: 'HV & TRANSMISSION',
    title: 'High-Voltage Pylon Erection & Stringing',
    statusLabel: 'COMPLETED',
    statusTone: 'green',
    location: 'Ethiopia',
    scale: 'HV Lattice Line',
    clientSector: 'National Utility',
    photos: [
      {
        src: '/assets/extracted/projects/hv_pylon_erection.jpg',
        caption: 'Steel lattice pylons & overhead conductors',
      },
    ],
    bullets: [
      {
        label: 'Scope',
        text: 'Steel lattice pylon assembly and mechanised overhead conductor stringing across line sections.',
      },
      {
        label: 'QA/QC',
        text: 'Sagging and tensioning surveys, shear checks, and photographic line-inspection records.',
      },
      {
        label: 'Result',
        text: 'Line geometry verified within utility design tolerances prior to hand-back.',
      },
    ],
    disciplineOption: 'High-Voltage Transmission & Grid Engineering',
  },
  {
    id: 'insulator-string-assembly',
    sectorId: 'hv-transmission',
    sectorBadge: 'HV & TRANSMISSION',
    title: 'Insulator String Assembly & Tensioning',
    statusLabel: 'COMPLETED',
    statusTone: 'green',
    location: 'Ethiopia',
    scale: 'HV Line Hardware',
    clientSector: 'National Utility',
    photos: [
      {
        src: '/assets/extracted/projects/insulator_string_assembly.jpg',
        caption: 'Suspension insulator strings & tower hardware',
      },
    ],
    bullets: [
      {
        label: 'Scope',
        text: 'Suspension insulator string assembly, cleaning, pin-and-clevis fitting, and dead-end clamps.',
      },
      {
        label: 'QA/QC',
        text: 'Tension band alignment and full mechanical proof testing prior to line energisation.',
      },
      {
        label: 'Result',
        text: 'Zero flashover defects recorded during initial grid energisation tests.',
      },
    ],
    disciplineOption: 'High-Voltage Transmission & Grid Engineering',
  },
  {
    id: 'live-line-maintenance',
    sectorId: 'hv-transmission',
    sectorBadge: 'HV & TRANSMISSION',
    title: 'Live-Line Overhead Maintenance & Emergency Response',
    statusLabel: 'ONGOING O&M',
    statusTone: 'amber',
    location: 'Addis / Oromia',
    scale: '24/7 Live-Line',
    clientSector: 'Utility O&M',
    photos: [
      {
        src: '/assets/extracted/projects/live_line_maintenance.jpg',
        caption: 'Insulated bucket-truck live-line servicing',
      },
    ],
    bullets: [
      {
        label: 'Scope',
        text: 'Energised overhead servicing from insulated bucket trucks, clamp checks, and storm repair.',
      },
      {
        label: 'Standards',
        text: 'Dielectric-tested booms, hot-stick procedures, and live-line clearance protocols.',
      },
      {
        label: 'Result',
        text: 'Critical feeder maintenance executed with zero unplanned network outage.',
      },
    ],
    disciplineOption: 'High-Voltage Transmission & Grid Engineering',
  },

  // =========================================================================
  // 6. AUTOMATION & CONTROLS (1 Verified Sharp Card)
  // =========================================================================
  {
    id: 'lv-distribution-board',
    sectorId: 'automation-controls',
    sectorBadge: 'AUTOMATION & CONTROLS',
    title: 'Low-Voltage Distribution Board Modernisation',
    statusLabel: 'HANDED OVER',
    statusTone: 'green',
    location: 'Addis Ababa',
    scale: 'LV Panel Upgrade',
    clientSector: 'Commercial',
    photos: [
      {
        src: '/assets/extracted/projects/lv_distribution_board.jpg',
        caption: 'Modernised MCB/RCBO DIN-rail distribution assembly',
        imageClassName: 'brightness-[0.94] contrast-[1.06] saturate-[0.86] group-hover:scale-[1.03]',
      },
    ],
    bullets: [
      {
        label: 'Scope',
        text: 'Legacy distribution board replacement with modern MCB/RCBO assemblies and surge protection.',
      },
      {
        label: 'QA/QC',
        text: 'Circuit labelling, earth-loop impedance tests, and complete as-built panel schedules.',
      },
      {
        label: 'Result',
        text: 'Improved fault discrimination and full electrical re-certification.',
      },
    ],
    disciplineOption: 'Automation, Control Systems & SCADA',
  },

  // =========================================================================
  // 7. RENEWABLE ENERGY (1 Real Grid-Tie Substation Card)
  // =========================================================================
  {
    id: 'renewable-grid-tie',
    sectorId: 'renewable-energy',
    sectorBadge: 'RENEWABLE ENERGY',
    title: 'Renewable Energy Substation & Grid Tie',
    statusLabel: 'COMPLETED',
    statusTone: 'green',
    location: 'Oromia, Ethiopia',
    scale: 'Utility Grid Tie',
    clientSector: 'Clean Energy',
    photos: [
      {
        src: '/assets/extracted/projects/grid_substation_build.jpg',
        caption: 'Step-up transformer bay & collector interconnection',
      },
    ],
    bullets: [
      {
        label: 'Scope',
        text: 'Collector cabling, step-up transformer bay civil/EM installation, and grid interconnection.',
      },
      {
        label: 'Standards',
        text: 'Protection coordination aligned with national utility grid-code synchronising rules.',
      },
      {
        label: 'Result',
        text: 'Interconnection bay tested and cleared for safe parallel generation dispatch.',
      },
    ],
    disciplineOption: 'Renewable Energy & Clean Infrastructure',
  },

  // =========================================================================
  // 8. MECHANICAL & HVAC (2 Verified Sharp Cards)
  // =========================================================================
  {
    id: 'rooftop-mechanical-plant',
    sectorId: 'mechanical-hvac',
    sectorBadge: 'MECHANICAL & HVAC',
    title: 'Rooftop Mechanical Plant & Ductwork Fabrication',
    statusLabel: 'HANDED OVER',
    statusTone: 'green',
    location: 'Addis Ababa',
    scale: 'Rooftop AHU/Duct',
    clientSector: 'Commercial',
    photos: [
      {
        src: '/assets/extracted/projects/rooftop_mechanical_plant.jpg',
        caption: 'On-site rooftop ductwork fabrication & insulation',
      },
    ],
    bullets: [
      {
        label: 'Scope',
        text: 'Rooftop condenser bank placement, on-site sheet-metal ductwork fabrication, and insulation.',
      },
      {
        label: 'QA/QC',
        text: 'Vibration isolation, airtight duct sealing, and full floor-plate air-flow balancing.',
      },
      {
        label: 'Result',
        text: 'Commissioned to design cooling loads with documented O&M manuals.',
      },
    ],
    disciplineOption: 'Mechanical Systems & Commercial HVAC',
  },
  {
    id: 'split-system-hvac',
    sectorId: 'mechanical-hvac',
    sectorBadge: 'MECHANICAL & HVAC',
    title: 'Multi-Site Split System HVAC Deployment',
    statusLabel: 'HANDED OVER',
    statusTone: 'green',
    location: 'Addis / Sheger',
    scale: 'Multi-Site Roll-Out',
    clientSector: 'Commercial',
    photos: [
      {
        src: '/assets/extracted/projects/split_system_hvac.jpg',
        caption: 'Bracket-mounted commercial outdoor HVAC units',
      },
    ],
    bullets: [
      {
        label: 'Scope',
        text: 'Multi-site split-system AC roll-out — structural bracket mounting, piping, and condensate drains.',
      },
      {
        label: 'QA/QC',
        text: 'Pressure leak testing, vacuum evacuation, refrigerant charging, and delta-T checks.',
      },
      {
        label: 'Result',
        text: 'Clean architectural alignment handed over with individual unit commissioning logs.',
      },
    ],
    disciplineOption: 'Mechanical Systems & Commercial HVAC',
  },
];

export interface ProjectEvaluationSpec {
  authorityOrClient: string;
  technicalCapacity: string;
  standardsCompliance: string;
  completionRecord: string;
}

const PROJECT_EVALUATION_DETAILS: Record<string, ProjectEvaluationSpec> = {
  'sebeta-2-substation': {
    authorityOrClient: 'National Utility Programme',
    technicalCapacity: 'HV Substation Civil & EM Bay',
    standardsCompliance: 'Utility Grid Spec · ISO 45001',
    completionRecord: 'Pre-Commissioning Signed · Zero LTI',
  },
  '400kv-transmission-corridor': {
    authorityOrClient: 'National Transmission Spine',
    technicalCapacity: 'Up to 400 kV Lattice Corridor',
    standardsCompliance: 'IEC & IEEE · Full Fall-Arrest PTW',
    completionRecord: 'Span Continuity & Torque Logged',
  },
  'grid-substation-build': {
    authorityOrClient: 'Regional Utility Grid',
    technicalCapacity: 'Step-Up HV Transformer Bay',
    standardsCompliance: 'IEC Power Standards · FAT / SAT',
    completionRecord: 'Oil Dielectric & Load-Bank Verified',
  },
  'distribution-transformer': {
    authorityOrClient: 'Industrial Power Client',
    technicalCapacity: '400 kVA Ground-Mounted Unit',
    standardsCompliance: 'IEC · Megger & Earth Grid',
    completionRecord: 'Energised on First Test · Dossier Issued',
  },
  'hv-pylon-erection': {
    authorityOrClient: 'National Utility Grid',
    technicalCapacity: 'HV Steel Lattice Pylon Line',
    standardsCompliance: 'Utility Design Tolerance & Survey',
    completionRecord: 'Line Geometry Cleared for Energisation',
  },
  'insulator-string-assembly': {
    authorityOrClient: 'National Utility Grid',
    technicalCapacity: 'HV Suspension & Dead-End Strings',
    standardsCompliance: 'Mechanical Proof & Tension Spec',
    completionRecord: 'Zero Flashover Defects Recorded',
  },
  'live-line-maintenance': {
    authorityOrClient: 'Utility O&M Programme',
    technicalCapacity: 'Energised Feeder Servicing',
    standardsCompliance: 'Dielectric Boom & Hot-Stick Spec',
    completionRecord: 'Zero Unplanned Network Outages',
  },
  'high-rise-commercial-tower': {
    authorityOrClient: 'Commercial Development',
    technicalCapacity: 'Multi-Storey RC & Curtain Wall',
    standardsCompliance: 'EBCS Structural · ISO 9001 QA/QC',
    completionRecord: 'Cube Crushing Verified · Zero LTI',
  },
  'heavy-rc-foundations': {
    authorityOrClient: 'Industrial Facility',
    technicalCapacity: 'Heavy Rebar & Industrial Slab',
    standardsCompliance: 'Bar Bending & Pre-Pour Cover Spec',
    completionRecord: 'All Pour Cycles Audited & Handed Over',
  },
  'site-supervision-qaqc': {
    authorityOrClient: 'Commercial & Civil Programme',
    technicalCapacity: 'Resident QA/QC Hold Points',
    standardsCompliance: 'ISO 9001 · Approved Drawings',
    completionRecord: 'Full Handover Dossiers Signed Off',
  },
  'highway-corridor-earthworks': {
    authorityOrClient: 'Road Authority Corridor',
    technicalCapacity: 'Mass Cut/Fill & Subgrade Grading',
    standardsCompliance: 'Density & Moisture Conditioning Spec',
    completionRecord: 'Cleared for Granular Pavement Layers',
  },
  'asphalt-paving-base-course': {
    authorityOrClient: 'Road Authority Corridor',
    technicalCapacity: 'Granular Base & HMA Surfacing',
    standardsCompliance: 'Field Density & Mix Temp Logging',
    completionRecord: 'Handed Over With Core Test Verification',
  },
  'box-culvert-drainage': {
    authorityOrClient: 'Public Works Infrastructure',
    technicalCapacity: 'Reinforced Storm Box Culverts',
    standardsCompliance: 'Invert Level & Watertight Joint Spec',
    completionRecord: 'Completed Under Full Trench Safety',
  },
  'borrow-pit-aggregate': {
    authorityOrClient: 'Regional Civil Supply',
    technicalCapacity: 'Bulk Screened Road Aggregate',
    standardsCompliance: 'Gradation & Compaction Suitability',
    completionRecord: 'Continuous Supply Across Paving Fronts',
  },
  'lattice-telecom-tower': {
    authorityOrClient: 'Telecom Network Operator',
    technicalCapacity: 'Greenfield Galvanised Lattice Mast',
    standardsCompliance: 'Verticality Plumb & Earth Ring Continuity',
    completionRecord: 'RF-Ready Handover · Zero Punch Items',
  },
  'guyed-mast-microwave-backhaul': {
    authorityOrClient: 'Telecom Network Operator',
    technicalCapacity: 'Guyed Mast & RF Backhaul',
    standardsCompliance: 'Anchor Tension & Line-of-Sight Spec',
    completionRecord: 'Backhaul Links Accepted & Documented',
  },
  'lv-distribution-board': {
    authorityOrClient: 'Commercial Facility',
    technicalCapacity: 'MCB / RCBO & Surge LV Panel',
    standardsCompliance: 'IEC · Earth-Loop Impedance Tested',
    completionRecord: 'Full Panel Schedules Re-Certified',
  },
  'renewable-grid-tie': {
    authorityOrClient: 'Clean Energy Generation',
    technicalCapacity: 'Collector & Step-Up Tie-In Bay',
    standardsCompliance: 'National Grid Synchronising Code',
    completionRecord: 'Cleared for Parallel Dispatch',
  },
  'rooftop-mechanical-plant': {
    authorityOrClient: 'Commercial Building Plant',
    technicalCapacity: 'Rooftop AHU & Duct Fabrication',
    standardsCompliance: 'ASHRAE · Airflow & Seal Testing',
    completionRecord: 'Balanced to Design Cooling Loads',
  },
  'split-system-hvac': {
    authorityOrClient: 'Multi-Site Commercial Facilities',
    technicalCapacity: 'Commercial Split-System Roll-Out',
    standardsCompliance: 'Pressure Leak & Delta-T Tested',
    completionRecord: 'Individual Unit Commissioning Logged',
  },
};

export function getProjectEvaluationSpecs(project: ProjectItem): ProjectEvaluationSpec {
  return (
    PROJECT_EVALUATION_DETAILS[project.id] ?? {
      authorityOrClient: project.clientSector,
      technicalCapacity: project.scale,
      standardsCompliance: 'ISO 9001 & ISO 45001 Standards',
      completionRecord: project.statusLabel,
    }
  );
}

export const EV_CAPABILITY_BRIEF = {
  badge: 'FLEET & EV CHARGING',
  title: 'National EV Roll-Out & Charging Infrastructure',
  subtitle: 'Site photo archive updating — verified engineering brief available upon request.',
  description:
    'Aligned with Ethiopia’s national electric vehicle transition, we deliver turnkey DC fast-charging hubs for commercial fleets, transit depots, and public charging corridors — covering transformer upgrades, electrical distribution boards, load management, civil trenching, protective bollards, wheel stops, and bay signage.',
  scopes: [
    'DC fast-charging distribution & dedicated transformer tie-in',
    'Civil trenching, cable pulling, duct banks & earthing grids',
    'Protective bollards, wheel stops, bay striping & safety signage',
    'Smart load balancing, metering & utility handover records',
  ],
  disciplineOption: 'EV Charging & Fleet Electrification',
} as const;
