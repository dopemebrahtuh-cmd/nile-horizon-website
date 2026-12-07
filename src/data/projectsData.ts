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

export interface ProjectItem {
  id: string;
  sectorId: Exclude<ProjectSectorId, 'all'>;
  sectorBadge: string;
  subLabel: string;
  title: string;
  description: string;
  image: string;
  disciplineOption: string;
}

export const PROJECTS_PAGE_CONTENT = {
  kicker: 'PROJECT PORTFOLIO',
  headlineLead: 'OUR',
  headlineAccent: 'PROJECTS',
  description:
    'A selection of our extensive civil construction and electromechanical works delivered across Ethiopia — commercial buildings, roads, bridges, structural steelwork, and telecom towers alongside substations, high-voltage transmission corridors, renewable energy, control systems, and commercial HVAC plant.',
  primaryCta: 'REQUEST PROPOSAL',
  secondaryCta: 'CONTACT US',
  stats: [
    { value: 'Proven', label: 'Extensive Delivered Works', actionLabel: 'Browse Portfolio' },
    { value: 'Full', label: 'All Work Categories', actionLabel: 'View Specifications' },
    { value: '52%', label: 'Below Industry Incident Rate', actionLabel: 'Safety & Standards' },
  ],
  bottomCta: {
    title: 'Have a similar project in mind?',
    body: 'Send us the scope, timeline and jurisdiction — our estimating and project engineering divisions will come back with a delivery plan.',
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
  // SUBSTATIONS & TRANSFORMERS (4)
  {
    id: 'sebeta-2-substation',
    sectorId: 'substations-transformers',
    sectorBadge: 'SUBSTATIONS & TRANSFORMERS',
    subLabel: 'SUBSTATION · CIVIL & INSTALLATION',
    title: 'Sebeta 2 Substation Site Delivery',
    description:
      'Site establishment, civil foundations and installation of substation equipment for the Sebeta 2 grid injection point — delivered under a full HSE programme with zero lost-time injuries.',
    image: '/assets/extracted/projects/sebeta_2_substation.jpg',
    disciplineOption: 'Industrial & Commercial Power Construction',
  },
  {
    id: 'grid-substation-build',
    sectorId: 'substations-transformers',
    sectorBadge: 'SUBSTATIONS & TRANSFORMERS',
    subLabel: 'TURNKEY SUBSTATION BUILD',
    title: 'Grid Substation Build & Transformer Commissioning',
    description:
      'Turnkey substation build-out: transformer foundations, busbar erection, protection relay panels and load-bank commissioning of the step-up unit feeding the southern distribution grid.',
    image: '/assets/extracted/projects/grid_substation_build.jpg',
    disciplineOption: 'Industrial & Commercial Power Construction',
  },
  {
    id: 'distribution-transformer',
    sectorId: 'substations-transformers',
    sectorBadge: 'SUBSTATIONS & TRANSFORMERS',
    subLabel: '400 KVA GROUND-MOUNTED UNIT',
    title: 'Distribution Transformer Installation & Commissioning',
    description:
      'Installation and commissioning of a 400 kVA ground-mounted distribution transformer with switchgear, earthing grid bonding and protection testing before energisation.',
    image: '/assets/extracted/projects/distribution_transformer.jpg',
    disciplineOption: 'Industrial & Commercial Power Construction',
  },
  {
    id: 'surge-protection-insulator',
    sectorId: 'substations-transformers',
    sectorBadge: 'SUBSTATIONS & TRANSFORMERS',
    subLabel: 'HV EQUIPMENT INSTALLATION',
    title: 'Substation Surge Protection & Insulator Bank',
    description:
      'Installation and torque verification of surge arrester and insulator banks across the substation bus structure, including phase-to-phase clearances and continuity checks.',
    image: '/assets/extracted/projects/surge_protection_insulator.jpg',
    disciplineOption: 'Industrial & Commercial Power Construction',
  },

  // HV & TRANSMISSION (4)
  {
    id: '400kv-transmission-corridor',
    sectorId: 'hv-transmission',
    sectorBadge: 'HV & TRANSMISSION',
    subLabel: 'OVERHEAD TRANSMISSION LINE',
    title: '400kV National Transmission Corridor',
    description:
      'Overhead transmission corridor construction — pylon foundations, steel tower assembly, conductor stringing and energisation readiness testing across the national grid spine.',
    image: '/assets/extracted/projects/400kv_transmission_corridor.jpg',
    disciplineOption: 'High-Voltage Transmission & Grid Engineering',
  },
  {
    id: 'hv-pylon-erection',
    sectorId: 'hv-transmission',
    sectorBadge: 'HV & TRANSMISSION',
    subLabel: 'LINE CONSTRUCTION',
    title: 'High Voltage Pylon Erection & Conductor Stringing',
    description:
      'Erection of steel lattice pylons and mechanised conductor stringing with sagging and tensioning surveys, tension/shear measurements and photographic line inspection records.',
    image: '/assets/extracted/projects/hv_pylon_erection.jpg',
    disciplineOption: 'High-Voltage Transmission & Grid Engineering',
  },
  {
    id: 'insulator-string-assembly',
    sectorId: 'hv-transmission',
    sectorBadge: 'HV & TRANSMISSION',
    subLabel: 'LINE HARDWARE & TENSIONING',
    title: 'Insulator String Assembly & Tensioning',
    description:
      'Assembly, cleaning and pin-and-clevis inspection of suspension insulator strings, followed by tension band fitting and the full mechanical test before line energisation.',
    image: '/assets/extracted/projects/insulator_string_assembly.jpg',
    disciplineOption: 'High-Voltage Transmission & Grid Engineering',
  },
  {
    id: 'live-line-maintenance',
    sectorId: 'hv-transmission',
    sectorBadge: 'HV & TRANSMISSION',
    subLabel: 'LIVE-LINE SERVICING',
    title: 'Live-Line Overhead Maintenance & Emergency Response',
    description:
      'Live-line overhead servicing from insulated bucket trucks — hardware replacement, clamp inspection and storm-damage emergency response with no network interruption.',
    image: '/assets/extracted/projects/live_line_maintenance.jpg',
    disciplineOption: 'High-Voltage Transmission & Grid Engineering',
  },

  // AUTOMATION & CONTROLS (2)
  {
    id: 'pcc-switchgear-lineup',
    sectorId: 'automation-controls',
    sectorBadge: 'AUTOMATION & CONTROLS',
    subLabel: 'MV/LV SWITCHGEAR',
    title: 'Main Power Control Centre Switchgear Line-up',
    description:
      'Assembly, wiring and testing of the main power control centre switchgear line-up — protection relays, mimic panels and interlocking verified under a staged commissioning plan.',
    image: '/assets/extracted/projects/pcc_switchgear_lineup.jpg',
    disciplineOption: 'Automation, Control Systems & SCADA',
  },
  {
    id: 'lv-distribution-board',
    sectorId: 'automation-controls',
    sectorBadge: 'AUTOMATION & CONTROLS',
    subLabel: 'LV DISTRIBUTION',
    title: 'Low Voltage Distribution Board Modernisation',
    description:
      'Replacement and re-certification of legacy low voltage distribution boards with modern MCB/RCBO assemblies, labelled circuits, surge protection and as-built documentation.',
    image: '/assets/extracted/projects/lv_distribution_board.jpg',
    disciplineOption: 'Automation, Control Systems & SCADA',
  },

  // RENEWABLE ENERGY (2)
  {
    id: 'hybrid-solar-smart-grid',
    sectorId: 'renewable-energy',
    sectorBadge: 'RENEWABLE ENERGY',
    subLabel: 'RENEWABLE GENERATION',
    title: 'Hybrid Solar & Smart Grid Integration',
    description:
      'Multi-megawatt solar photovoltaic generation with smart-grid integration, inverters, string monitoring and grid-parallel protection coordination with the utility dispatch.',
    image: '/assets/extracted/projects/hybrid_solar_smart_grid.jpg',
    disciplineOption: 'Renewable Energy & Clean Infrastructure',
  },
  {
    id: 'wind-farm-interconnection',
    sectorId: 'renewable-energy',
    sectorBadge: 'RENEWABLE ENERGY',
    subLabel: 'GRID INTERCONNECTION',
    title: 'Wind Farm Interconnection & Grid Tie',
    description:
      'Interconnection works for a utility-scale wind farm — collector cabling, step-up transformer bays, protection coordination and the grid tie energisation sequence.',
    image: '/assets/extracted/projects/wind_farm_interconnection.jpg',
    disciplineOption: 'Renewable Energy & Clean Infrastructure',
  },

  // MECHANICAL & HVAC (3)
  {
    id: 'commercial-hvac-plant',
    sectorId: 'mechanical-hvac',
    sectorBadge: 'MECHANICAL & HVAC',
    subLabel: 'CENTRAL PLANT HVAC',
    title: 'Commercial HVAC Plant & Cooling Water Installation',
    description:
      'Central plant mechanical installation — condenser banks, chilled and cooling water pipework, pump sets and balancing for a commercial building serving a bank of air handling units.',
    image: '/assets/extracted/projects/commercial_hvac_plant.jpg',
    disciplineOption: 'Mechanical Systems & Commercial HVAC',
  },
  {
    id: 'split-system-hvac',
    sectorId: 'mechanical-hvac',
    sectorBadge: 'MECHANICAL & HVAC',
    subLabel: 'SPLIT SYSTEM DEPLOYMENT',
    title: 'Multi-Site Split System HVAC Deployment',
    description:
      'Roll-out of split system air conditioning across multiple commercial sites — unit mounting, refrigerant charging, pipework routing and handover with commissioning records.',
    image: '/assets/extracted/projects/split_system_hvac.jpg',
    disciplineOption: 'Mechanical Systems & Commercial HVAC',
  },
  {
    id: 'rooftop-mechanical-plant',
    sectorId: 'mechanical-hvac',
    sectorBadge: 'MECHANICAL & HVAC',
    subLabel: 'MECHANICAL PLANT INSTALLATION',
    title: 'Rooftop Mechanical Plant & Ductwork Fabrication',
    description:
      'Rooftop mechanical plant installation with on-site ductwork fabrication — unit positioning, vibration isolation, airtight sealing and air balancing across the whole floor plate.',
    image: '/assets/extracted/projects/rooftop_mechanical_plant.jpg',
    disciplineOption: 'Mechanical Systems & Commercial HVAC',
  },

  // FLEET & EV CHARGING (2)
  {
    id: 'fleet-ev-charging-hub',
    sectorId: 'fleet-ev-charging',
    sectorBadge: 'FLEET & EV CHARGING',
    subLabel: 'EV CHARGING INFRASTRUCTURE',
    title: 'Fleet Electrification Charging Hub',
    description:
      'Fleet electrification hub delivery — DC fast-charging distribution, load management, metering and the civil works, trenching and cable pulls behind each charger.',
    image: '/assets/extracted/projects/fleet_ev_charging_hub.jpg',
    disciplineOption: 'EV Charging & Fleet Electrification',
  },
  {
    id: 'ev-charging-bay-marking',
    sectorId: 'fleet-ev-charging',
    sectorBadge: 'FLEET & EV CHARGING',
    subLabel: 'TRAFFIC & WAYFINDING',
    title: 'EV Charging Bay Marking & Traffic Layout',
    description:
      'Site wayfinding and traffic layout for public charging bays — surface marking, bay numbering, accessible clearances and signage aligned with the national EV roll-out programme.',
    image: '/assets/extracted/projects/ev_charging_bay_marking.jpg',
    disciplineOption: 'EV Charging & Fleet Electrification',
  },

  // CONSTRUCTION & STEELWORK (8)
  {
    id: 'high-rise-structural-frame',
    sectorId: 'construction-steelwork',
    sectorBadge: 'CONSTRUCTION & STEELWORK',
    subLabel: 'CONCRETE FRAME & CRANE OPERATIONS',
    title: 'High-Rise Structural Frame & Crane Erection',
    description:
      'Cast-in-place frame for a multi-storey commercial complex — slab cycles, column and beam reinforcement, crane erection and a documented pour schedule delivered to programme.',
    image: '/assets/extracted/projects/high_rise_structural_frame.jpg',
    disciplineOption: 'Industrial & Commercial Power Construction',
  },
  {
    id: 'rc-core-formwork',
    sectorId: 'construction-steelwork',
    sectorBadge: 'CONSTRUCTION & STEELWORK',
    subLabel: 'REINFORCED CONCRETE & FORMWORK',
    title: 'Reinforced Concrete Core & Formwork Works',
    description:
      'Reinforced concrete core construction — column cages, formwork striking cycles, concrete placement and cube testing for every lift on the tower structure.',
    image: '/assets/extracted/projects/rc_core_formwork.jpg',
    disciplineOption: 'Industrial & Commercial Power Construction',
  },
  {
    id: 'multi-storey-slab-formwork',
    sectorId: 'construction-steelwork',
    sectorBadge: 'CONSTRUCTION & STEELWORK',
    subLabel: 'SCAFFOLD & TEMPORARY WORKS',
    title: 'Multi-Storey Slab Formwork & Propping',
    description:
      'Proprietary formwork and propping for suspended slabs — design, installation, striking cycles and load transfer engineered for the floor-to-floor programme.',
    image: '/assets/extracted/projects/multi_storey_slab_formwork.jpg',
    disciplineOption: 'Industrial & Commercial Power Construction',
  },
  {
    id: 'commercial-cladding-envelope',
    sectorId: 'construction-steelwork',
    sectorBadge: 'CONSTRUCTION & STEELWORK',
    subLabel: 'FAÇADE & ENVELOPE',
    title: 'Commercial Complex Cladding & Envelope',
    description:
      'Envelope works for a commercial complex — cladding panels, glazing interfaces, rainwater disposal and airtightness checks handed over to the fit-out contractor.',
    image: '/assets/extracted/projects/commercial_cladding_envelope.jpg',
    disciplineOption: 'Industrial & Commercial Power Construction',
  },
  {
    id: 'foundation-rebar-mat',
    sectorId: 'construction-steelwork',
    sectorBadge: 'CONSTRUCTION & STEELWORK',
    subLabel: 'SUBSTRUCTURE & FOUNDATIONS',
    title: 'Foundation Rebar Mat & Ground Slab',
    description:
      'Substructure package — excavation support, blinding, reinforcement mat fixing and the ground slab pour for an industrial warehouse footprint.',
    image: '/assets/extracted/projects/foundation_rebar_mat.jpg',
    disciplineOption: 'Industrial & Commercial Power Construction',
  },
  {
    id: 'slab-levelling-finishing',
    sectorId: 'construction-steelwork',
    sectorBadge: 'CONSTRUCTION & STEELWORK',
    subLabel: 'SLAB & SCREED FINISHING',
    title: 'Slab Levelling & Concrete Finishing',
    description:
      'Power-floating and screeding of suspended slabs, laser level survey, joint sealing and surface tolerance checks against the specified floor flatness.',
    image: '/assets/extracted/projects/slab_levelling_finishing.jpg',
    disciplineOption: 'Industrial & Commercial Power Construction',
  },
  {
    id: 'site-supervision-qaqc',
    sectorId: 'construction-steelwork',
    sectorBadge: 'CONSTRUCTION & STEELWORK',
    subLabel: 'SUPERVISION & QA/QC',
    title: 'Site Supervision & Quality Inspection',
    description:
      'Resident engineering and QA/QC — inspection requests, hold points, material test reviews and site instructions keeping the build to the approved drawings.',
    image: '/assets/extracted/projects/site_supervision_qaqc.jpg',
    disciplineOption: 'Industrial & Commercial Power Construction',
  },
  {
    id: 'structural-steel-fixing',
    sectorId: 'construction-steelwork',
    sectorBadge: 'CONSTRUCTION & STEELWORK',
    subLabel: 'STEEL FIXING & REINFORCEMENT',
    title: 'Structural Steel Fixing & Rebar Tying',
    description:
      'Steel fixing crews placing and tying reinforcement to the bar bending schedule, with pre-pour inspections and cover control before each concrete pour.',
    image: '/assets/extracted/projects/structural_steel_fixing.jpg',
    disciplineOption: 'Industrial & Commercial Power Construction',
  },

  // ROAD & CIVIL WORKS (9)
  {
    id: 'bulk-earthworks-handling',
    sectorId: 'road-civil-works',
    sectorBadge: 'ROAD & CIVIL WORKS',
    subLabel: 'EARTHWORKS & FILL',
    title: 'Bulk Earthworks & Material Handling',
    description:
      'Bulk excavation, haulage and placement for a ring-road alignment — cut-and-fill balancing, spoil management and daily compaction records.',
    image: '/assets/extracted/projects/bulk_earthworks_handling.jpg',
    disciplineOption: 'Industrial & Commercial Power Construction',
  },
  {
    id: 'subgrade-preparation-grading',
    sectorId: 'road-civil-works',
    sectorBadge: 'ROAD & CIVIL WORKS',
    subLabel: 'GRADING & SUBGRADE',
    title: 'Subgrade Preparation & Grading',
    description:
      'Subgrade preparation with motor graders — trimming to design levels, proof rolling and correction of soft spots before the granular base is laid.',
    image: '/assets/extracted/projects/subgrade_preparation_grading.jpg',
    disciplineOption: 'Industrial & Commercial Power Construction',
  },
  {
    id: 'box-culvert-drainage',
    sectorId: 'road-civil-works',
    sectorBadge: 'ROAD & CIVIL WORKS',
    subLabel: 'DRAINAGE & CULVERTS',
    title: 'Box Culvert & Drainage Construction',
    description:
      'Storm-water drainage — box culvert excavation, base and wall reinforcement, cast-in-place concrete and the backfilling that closes out the drainage run.',
    image: '/assets/extracted/projects/box_culvert_drainage.jpg',
    disciplineOption: 'Industrial & Commercial Power Construction',
  },
  {
    id: 'asphalt-surfacing-compaction',
    sectorId: 'road-civil-works',
    sectorBadge: 'ROAD & CIVIL WORKS',
    subLabel: 'BITUMINOUS SURFACING',
    title: 'Asphalt Surfacing & Compaction',
    description:
      'Bituminous surfacing — asphalt mix production and transport, paver laying, roller compaction, temperature logging and core testing on every lift.',
    image: '/assets/extracted/projects/asphalt_surfacing_compaction.jpg',
    disciplineOption: 'Industrial & Commercial Power Construction',
  },
  {
    id: 'urban-road-completion',
    sectorId: 'road-civil-works',
    sectorBadge: 'ROAD & CIVIL WORKS',
    subLabel: 'URBAN ROADS & STREET FURNITURE',
    title: 'Urban Road Completion, Kerbs & Lighting',
    description:
      'Urban road completion — kerb and footpath works, drainage inlets, street lighting and signage handed over ready for traffic.',
    image: '/assets/extracted/projects/urban_road_completion.jpg',
    disciplineOption: 'Industrial & Commercial Power Construction',
  },
  {
    id: 'base-course-compaction',
    sectorId: 'road-civil-works',
    sectorBadge: 'ROAD & CIVIL WORKS',
    subLabel: 'PAVEMENT LAYERS',
    title: 'Base Course Compaction & Paving',
    description:
      'Granular base course — material spreading, water conditioning, tandem roller compaction and field density testing before the wearing course is laid.',
    image: '/assets/extracted/projects/base_course_compaction.jpg',
    disciplineOption: 'Industrial & Commercial Power Construction',
  },
  {
    id: 'borrow-pit-aggregate',
    sectorId: 'road-civil-works',
    sectorBadge: 'ROAD & CIVIL WORKS',
    subLabel: 'QUARRY & AGGREGATE SUPPLY',
    title: 'Borrow Pit & Aggregate Supply',
    description:
      'Borrow pit development and aggregate supply — extraction, screening, stockpile management and haulage feeding the pavement layers on schedule.',
    image: '/assets/extracted/projects/borrow_pit_aggregate.jpg',
    disciplineOption: 'Industrial & Commercial Power Construction',
  },
  {
    id: 'highway-earthworks-cut-fill',
    sectorId: 'road-civil-works',
    sectorBadge: 'ROAD & CIVIL WORKS',
    subLabel: 'HIGHWAY EARTHWORKS',
    title: 'Highway Earthworks & Cut-and-Fill',
    description:
      'Highway earthworks — cut-and-fill to the designed longitudinal profile, side slopes, benching and the haul plan that kept the corridor moving.',
    image: '/assets/extracted/projects/highway_earthworks_cut_fill.jpg',
    disciplineOption: 'Industrial & Commercial Power Construction',
  },
  {
    id: 'culvert-headwalls-reinf',
    sectorId: 'road-civil-works',
    sectorBadge: 'ROAD & CIVIL WORKS',
    subLabel: 'CULVERT STRUCTURES',
    title: 'Culvert Headwalls & Reinforcement',
    description:
      'Culvert structures — headwall and wingwall formwork, reinforcement tying and concrete pours for the crossings along the eastern corridor.',
    image: '/assets/extracted/projects/culvert_headwalls_reinf.jpg',
    disciplineOption: 'Industrial & Commercial Power Construction',
  },

  // TOWER & TELECOM WORKS (5)
  {
    id: 'lattice-telecom-tower',
    sectorId: 'tower-telecom-works',
    sectorBadge: 'TOWER & TELECOM WORKS',
    subLabel: 'TOWER SUPPLY & ERECTION',
    title: 'Lattice Telecom Tower & Panel Antenna Array',
    description:
      'Galvanised lattice tower supply and erection with the sector antenna array, climbing ladder, earthing and cable entry — installed and handed over ready for RF integration.',
    image: '/assets/extracted/projects/lattice_telecom_tower.jpg',
    disciplineOption: 'High-Voltage Transmission & Grid Engineering',
  },
  {
    id: 'microwave-relay-mast',
    sectorId: 'tower-telecom-works',
    sectorBadge: 'TOWER & TELECOM WORKS',
    subLabel: 'MICROWAVE BACKHAUL',
    title: 'Microwave Relay Mast & Sector Antenna Mounting',
    description:
      'Backhaul infrastructure — mast assembly, microwave dish alignment on the sector mounts, feeder routing and line-of-sight survey sign-off.',
    image: '/assets/extracted/projects/microwave_relay_mast.jpg',
    disciplineOption: 'High-Voltage Transmission & Grid Engineering',
  },
  {
    id: 'parabolic-dish-relay',
    sectorId: 'tower-telecom-works',
    sectorBadge: 'TOWER & TELECOM WORKS',
    subLabel: 'RELAY & DISH INSTALLATION',
    title: 'Parabolic Dish Relay Tower Installation',
    description:
      'Large-dish relay installation — tower steel erection, dish mounting, fine alignment and the structural checks that keep a parabolic reflector on target.',
    image: '/assets/extracted/projects/parabolic_dish_relay.jpg',
    disciplineOption: 'High-Voltage Transmission & Grid Engineering',
  },
  {
    id: 'guyed-mast-commissioning',
    sectorId: 'tower-telecom-works',
    sectorBadge: 'TOWER & TELECOM WORKS',
    subLabel: 'MAST COMMISSIONING',
    title: 'Guyed Mast & Antenna Frame Commissioning',
    description:
      'Guyed mast and antenna frame commissioning — guy tensioning, anchor block checks, aircraft warning marking and the documentation the operator signs off.',
    image: '/assets/extracted/projects/guyed_mast_commissioning.jpg',
    disciplineOption: 'High-Voltage Transmission & Grid Engineering',
  },
  {
    id: 'transmission-tower-span',
    sectorId: 'tower-telecom-works',
    sectorBadge: 'TOWER & TELECOM WORKS',
    subLabel: 'TOWER SPANS & EARTHING',
    title: 'Transmission Tower Span Erection',
    description:
      'Tower span erection — steel section assembly and bolting, span stringing, earthing grid continuity and the torque records for every connection.',
    image: '/assets/extracted/projects/transmission_tower_span.jpg',
    disciplineOption: 'High-Voltage Transmission & Grid Engineering',
  },
];
