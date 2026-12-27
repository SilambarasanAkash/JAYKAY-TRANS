import serviceWasteImg from '../assets/images/service-waste.jpg';
import fleetTaurus1Img from '../assets/images/fleet-taurus-1.jpg';
import fleetTaurus2Img from '../assets/images/fleet-taurus-2.jpg';
import workforceTeamImg from '../assets/images/workforce-team.jpg';

export const SERVICES_LIST = [
  {
    id: 'solid-waste-management',
    number: '01',
    title: 'Solid Waste Management',
    shortTitle: 'Solid Waste Management',
    iconName: 'Recycle',
    image: serviceWasteImg,
    imageAlt: 'Clean urban solid waste collection containers along a tree-lined street',
    description:
      'Responsible waste collection, municipal garbage clearance and bulk waste transportation support.',
    highlights: [
      'Solid waste collection.',
      'Municipal garbage clearance support.',
      'Bulk waste removal.',
      'Sanitation operations support.',
    ],
    modalDetails: {
      overview:
        'JAYKAY TRANS delivers structured solid waste collection and municipal clearance operations designed to keep urban zones, civic corridors, and institutional campuses clean and hygienic.',
      scopeItems: [
        'Solid waste collection and transportation from designated zones.',
        'Municipal garbage clearance support aligned with local schedules.',
        'Bulk waste removal from designated collection points.',
        'Support for continuous waste management and sanitation operations.',
      ],
      operationalFocus:
        'Executed with responsible handling practices, cleanliness at work sites, and direct coordination with clients and concerned authorities.',
    },
  },
  {
    id: 'garbage-removal-transportation',
    number: '02',
    title: 'Garbage Removal & Transportation',
    shortTitle: 'Garbage Removal & Transportation',
    iconName: 'Truck',
    image: fleetTaurus1Img,
    imagePosition: 'object-[50%_72%]',
    imageAlt: 'JAYKAY TRANS heavy-duty multi-axle Taurus Lorry used for bulk garbage transportation',
    description:
      'Heavy-duty Taurus Lorry operations for bulk garbage removal and transportation assignments.',
    highlights: [
      'Taurus Lorry operations.',
      'Bulk garbage transportation.',
      'Municipal waste movement.',
      'Designated collection and disposal coordination.',
    ],
    modalDetails: {
      overview:
        'Using company-owned heavy-duty Taurus Lorries, JAYKAY TRANS handles high-capacity municipal garbage clearance and bulk waste haulage from collection sites to designated disposal facilities.',
      scopeItems: [
        'Heavy-duty Taurus Lorry operations for bulk garbage removal.',
        'Transportation of collected municipal waste with reliable scheduling.',
        'Vehicle support for large-scale garbage clearance assignments.',
        'Coordination for designated collection and disposal locations.',
      ],
      operationalFocus:
        'Backed by company-owned multi-axle tipper fleet capacity and adherence to applicable municipal and transport requirements.',
    },
  },
  {
    id: 'manpower-supply',
    number: '03',
    title: 'Manpower Supply',
    shortTitle: 'Manpower Supply',
    iconName: 'Users',
    image: workforceTeamImg,
    imageAlt: 'JAYKAY TRANS uniformed sanitation and operational manpower team',
    description:
      'Dedicated manpower services supporting institutional, public-sector and operational requirements.',
    highlights: [
      'Workforce deployment.',
      'Operational manpower support.',
      'Site coordination.',
      'Institutional workforce requirements.',
    ],
    modalDetails: {
      overview:
        'Our manpower division deploys uniformed, dependable field teams across institutional campuses, transport hubs, production facilities, and municipal service areas based on assignment requirements.',
      scopeItems: [
        'Structured workforce deployment matched to site schedules.',
        'Operational manpower support for day-to-day sanitation and facility upkeep.',
        'On-site supervision and coordination with client operations teams.',
        'Proven deployment across dairy, port, railway, and municipal locations.',
      ],
      operationalFocus:
        'Focused on responsible workforce deployment, consistent coordination with concerned teams, and completing assigned work to expected standards.',
    },
  },
];

export const EXPERIENCE_LOCATIONS = [
  {
    id: 'aavin-dairy',
    title: 'Aavin Dairy Production Centre, Chennai',
    sector: 'Institutional Production Facility',
    location: 'Chennai, Tamil Nadu',
    description:
      'Manpower supply and operational support assignments at a major dairy production campus requiring strict site hygiene and disciplined coordination.',
    iconName: 'Factory',
  },
  {
    id: 'chennai-port',
    title: 'Chennai Port',
    sector: 'Maritime & Logistics Infrastructure',
    location: 'Chennai, Tamil Nadu',
    description:
      'Service and workforce deployment supporting high-activity port premises through structured supervision and dependable field execution.',
    iconName: 'Anchor',
  },
  {
    id: 'railway-chennai',
    title: 'Southern Railway – Chennai Central',
    sector: 'Major Railway Terminal',
    location: 'Chennai, Tamil Nadu',
    description:
      'Manpower supply and sanitation support assignments at one of South India’s busiest rail transit locations.',
    iconName: 'TrainFront',
  },
  {
    id: 'railway-trichy',
    title: 'Southern Railway – Tiruchirappalli (Trichy) Central',
    sector: 'Regional Railway Hub',
    location: 'Tiruchirappalli, Tamil Nadu',
    description:
      'Regional railway operations manpower support delivered according to assignment schedules and site requirements.',
    iconName: 'Milestone',
  },
  {
    id: 'gcc-municipalities',
    title: 'Greater Chennai Corporation and Municipalities',
    sector: 'Civic & Municipal Operations',
    location: 'Chennai & Surrounding Municipalities',
    description:
      'Solid waste clearance, Taurus Lorry transportation, and sanitation workforce assignments carried out according to project requirements.',
    iconName: 'Building2',
  },
];

export const FLEET_GALLERY = [
  {
    id: 'taurus-multi-axle',
    title: 'Heavy-Duty Multi-Axle Taurus Tipper',
    caption:
      'High-capacity multi-axle tipper engineered for bulk solid waste removal and continuous municipal haulage operations.',
    tag: 'Company-Owned Heavy Tipper',
    specs: ['Multi-axle bulk payload configuration', 'Municipal & large-scale clearance ready'],
    image: fleetTaurus1Img,
    alt: 'JAYKAY TRANS company-owned multi-axle heavy-duty Taurus tipper lorry in white cab finish',
  },
  {
    id: 'taurus-jaykay-branded',
    title: 'JAYKAY TRANS Taurus Lorry (TN 28 AK 8314)',
    caption:
      'Dedicated JAYKAY TRANS heavy-duty Taurus Lorry supporting bulk garbage movement and designated disposal site coordination across Chennai.',
    tag: 'Bulk Waste Transport Unit',
    specs: ['Dedicated JK TRANS branded fleet asset', 'Built for heavy urban sanitation routes'],
    image: fleetTaurus2Img,
    alt: 'Yellow JAYKAY TRANS Taurus Lorry registration TN 28 AK 8314 used for garbage transportation',
  },
];
