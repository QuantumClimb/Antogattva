export const NGO_CONFIG = {
  name: 'ANTOGATTVA Foundation',
  shortName: 'ANTOGATTVA',
  logoUrl: '/assets/aistudio/agf_logo.png',
  tagline: 'For Good and For All — Empowering Rural India',
  heroSubtitle:
    'Guided by सर्वे भवन्तु सुखिनः (May all be happy), we work side-by-side with rural families, artisans, women collectives, and veterans to turn grassroots potential into lasting dignity.',
  impactStat: '2,40,000+ Lives Impacted Across India',
  impactSummary:
    'Across 14 states and 380+ villages, our community-led programmes unite nutrition, education, sustainable livelihoods, ecological stewardship, and veteran welfare into one enduring circle of self-reliance.',
  whatsappNumber: '919876543210',
  email: 'contact@antogattvafoundation.org',
  phone: '+91 11 4286 7410',
  address: '42 Institutional Area, Lodhi Road, New Delhi – 110003, India',
  reg80G: 'AAATA4928K202180G',
  reg12A: 'AAATA4928K202112A',
  csrReg: 'CSR00018492',
};

export const IMAGES = {
  hero: '/src/assets/images/hero_community_impact_1795766257366.jpg',
  mission: '/src/assets/images/field_education_learning_1795766259832.jpg',
  ethos: '/src/assets/images/ethos_community_collaboration_1795766260232.jpg',
  newsletter: '/src/assets/images/indian_landscape_fields_1795766260878.jpg',
  leaders: {
    founderMale: '/src/assets/images/leader_founder_male_1795766263457.jpg',
    trusteeFemale: '/src/assets/images/leader_trustee_female_1795766263580.jpg',
    veteranMentor: '/src/assets/images/leader_veteran_mentor_1795766264918.jpg',
    programLead: '/src/assets/images/leader_program_lead_1795766266132.jpg',
  },
  products: {
    khadiScarf: '/src/assets/images/product_khadi_scarf_1795766266578.jpg',
    indigoStole: '/src/assets/images/product_indigo_stole_1795766267797.jpg',
    forestHoney: '/src/assets/images/product_forest_honey_1795766268364.jpg',
    organicMillet: '/src/assets/images/product_organic_millet_1795766269544.jpg',
    ayurvedicInfusion: '/src/assets/images/product_ayurvedic_infusion_1795766270796.jpg',
    wellnessOil: '/src/assets/images/product_wellness_oil_1795766271974.jpg',
    terracottaLamp: '/src/assets/images/product_terracotta_lamp_1795766287966.jpg',
    dokraBrass: '/src/assets/images/product_dokra_brass_1795766273912.jpg',
  },
};

export interface ObjectiveItem {
  id: string;
  number: number;
  title: string;
  description: string;
  impactHighlight: string;
  iconName:
    | 'HeartPulse'
    | 'BookOpen'
    | 'Scale'
    | 'Leaf'
    | 'Landmark'
    | 'ShieldCheck'
    | 'Trophy'
    | 'Briefcase'
    | 'Sprout'
    | 'Flower2'
    | 'HandHeart';
  accentColor: string;
  row: 'top' | 'bottom';
}

export const CORE_OBJECTIVES: ObjectiveItem[] = [
  {
    id: 'health-hunger',
    number: 1,
    title: 'Health & Hunger',
    description:
      'Eradicating hunger, poverty and malnutrition through preventive healthcare, sanitation, and community health infrastructure.',
    impactHighlight: '48,500+ nutritious meals served monthly and 32 rural primary health outreach camps.',
    iconName: 'HeartPulse',
    accentColor: '#EA6A54',
    row: 'top',
  },
  {
    id: 'education-livelihood',
    number: 2,
    title: 'Education & Livelihood',
    description:
      'Promoting education, vocational skilling, and livelihood enhancement — especially for children, women, the elderly, and the differently abled.',
    impactHighlight: '19,200+ students enrolled in bridge classrooms and 6,400+ adults certified in vocational trades.',
    iconName: 'BookOpen',
    accentColor: '#49B675',
    row: 'top',
  },
  {
    id: 'equality-care',
    number: 3,
    title: 'Equality & Care',
    description:
      'Empowering women, supporting orphans and senior citizens, and reducing inequalities faced by socially and economically marginalised communities.',
    impactHighlight: '140+ women-led self-help collectives and 18 community eldercare & child protection homes supported.',
    iconName: 'Scale',
    accentColor: '#D97736',
    row: 'top',
  },
  {
    id: 'environment-sustainability',
    number: 4,
    title: 'Environment & Sustainability',
    description:
      'Advancing renewable energy, ecological balance, agroforestry, and the conservation of natural resources, soil, air, and water.',
    impactHighlight: '1,15,000+ native saplings planted and 64 village watersheds rejuvenated with solar micro-grids.',
    iconName: 'Leaf',
    accentColor: '#2E9E6B',
    row: 'top',
  },
  {
    id: 'heritage-culture',
    number: 5,
    title: 'Heritage & Culture',
    description:
      'Preserving India’s national heritage, traditional arts, handicrafts, historical sites, and promoting access to knowledge through public libraries.',
    impactHighlight: '24 rural reading libraries opened and 850+ master craftspeople connected to fair-trade markets.',
    iconName: 'Landmark',
    accentColor: '#C85A44',
    row: 'top',
  },
  {
    id: 'veterans-families',
    number: 6,
    title: 'Veterans & Their Families',
    description:
      'Serving the welfare of Armed Forces veterans, CAPF and CPMF veterans, war widows, and their dependents.',
    impactHighlight: '1,650+ Veer Nari households and ex-servicemen families assisted with education grants and transition careers.',
    iconName: 'ShieldCheck',
    accentColor: '#3B7A8C',
    row: 'top',
  },
  {
    id: 'sports',
    number: 7,
    title: 'Sports',
    description:
      'Nurturing rural, national, Olympic, and Paralympic sports talent across India.',
    impactHighlight: '420+ grassroots athletes supported with coaching, nutrition, and adaptive Paralympic equipment.',
    iconName: 'Trophy',
    accentColor: '#E07A47',
    row: 'bottom',
  },
  {
    id: 'employment-generation',
    number: 8,
    title: 'Employment Generation',
    description:
      'Creating meaningful employment opportunities for the underserved — women, widows, the elderly, and veterans.',
    impactHighlight: '3,800+ dignified micro-enterprise livelihoods generated across textiles, food processing, and services.',
    iconName: 'Briefcase',
    accentColor: '#49B675',
    row: 'bottom',
  },
  {
    id: 'rural-community',
    number: 9,
    title: 'Rural & Community Development',
    description:
      'Driving rural development, slum area improvement, and the advancement of Sustainable Development Goals (SDGs).',
    impactHighlight: '380+ gram panchayats and urban settlements partnered on clean water, sanitation, and civic infrastructure.',
    iconName: 'Sprout',
    accentColor: '#3D8C6E',
    row: 'bottom',
  },
  {
    id: 'traditional-medicine',
    number: 10,
    title: 'Traditional Medicine & Wellness',
    description:
      'Promoting Ayurveda, Yoga, and India’s traditional systems of medicine, strengthening awareness and deepening cultural connection to indigenous health practices.',
    impactHighlight: '52 community Yoga & Ayurveda wellness centres serving preventive holistic care in underserved districts.',
    iconName: 'Flower2',
    accentColor: '#5B9A59',
    row: 'bottom',
  },
  {
    id: 'human-rights-security',
    number: 11,
    title: 'Human Rights & Security',
    description:
      'Advancing human development, protecting human rights, and ensuring dignity and security for all.',
    impactHighlight: '9,400+ citizens assisted through legal literacy clinics, identity documentation drives, and safety networks.',
    iconName: 'HandHeart',
    accentColor: '#EA6A54',
    row: 'bottom',
  },
];

export interface StoryMilestone {
  year: string;
  subtitle: string;
  heading: string;
  body: string;
  quote: string;
  attribution: string;
}

export const FOUNDER_MILESTONES: StoryMilestone[] = [
  {
    year: '2014',
    subtitle: 'The Beginning',
    heading: 'Listening Before Building',
    body: 'ANTOGATTVA Foundation began with a simple evening learning circle and mobile nutrition kitchen in three drought-prone blocks of Vidarbha and Bundelkhand. Rather than bringing top-down charity, our founders spent the first year living alongside village elders, teachers, and mothers to understand what truly endures.',
    quote: 'Dignity is never donated from afar; it grows when communities hold the tools to shape their own tomorrow.',
    attribution: 'Arvind Menon, Co-Founder & Managing Trustee',
  },
  {
    year: '2017',
    subtitle: 'Livelihoods & Heritage',
    heading: 'Weaving Artisan Collectives Into Markets',
    body: 'Recognising that schooling and healthcare flourish when household incomes are steady, we launched our first 25 women-led Khadi, terracotta, and natural millet cooperatives—eliminating middlemen and returning fair value straight to rural craftspeople and smallholder farmers.',
    quote: 'When a woman artisan earns with pride, an entire generation of daughters stays in school.',
    attribution: 'Meera Deshmukh, Co-Founder & Director of Programmes',
  },
  {
    year: '2020',
    subtitle: 'Standing With Veterans & Rural India',
    heading: 'Expanding to Eleven Interconnected Pillars',
    body: 'During nationwide relief efforts, retired Armed Forces and CAPF veterans stepped forward to coordinate last-mile logistics across remote districts. Their partnership inspired our dedicated Veterans & Their Families welfare charter alongside rural sports academies and Ayurveda wellness centres.',
    quote: 'Service does not end when the uniform is folded—it deepens when we stand beside every citizen in need.',
    attribution: 'Col. Rajeshwar Singh (Retd.), Chief Mentor – Veterans Welfare',
  },
  {
    year: '2025 & Beyond',
    subtitle: 'Our Vision Ahead',
    heading: 'Self-Reliant Gram Swaraj for the Next Decade',
    body: 'Today, over 2,40,000 lives across 14 Indian states are part of the ANTOGATTVA journey. Our next five-year roadmap deepens watershed conservation, solar-powered village libraries, Paralympic grassroots scouting, and transparent 100% traceable impact reporting.',
    quote: 'True scale is measured not by how long a village needs us, but by how soon it thrives independently.',
    attribution: 'ANTOGATTVA Foundation Charter',
  },
];

export type LeadershipCategory = 'Founders' | 'Trustees' | 'Mentors' | 'Team';

export interface LeaderProfile {
  id: string;
  name: string;
  role: string;
  category: LeadershipCategory;
  bio: string;
  location: string;
  image: string;
}

export const LEADERSHIP_PROFILES: LeaderProfile[] = [
  // Founders
  {
    id: 'arvind-menon',
    name: 'Arvind Menon',
    role: 'Co-Founder & Managing Trustee',
    category: 'Founders',
    bio: 'Two decades in grassroots rural development, watershed restoration, and community-owned enterprise models across Central and Western India.',
    location: 'New Delhi',
    image: IMAGES.leaders.founderMale,
  },
  {
    id: 'meera-deshmukh',
    name: 'Meera Deshmukh',
    role: 'Co-Founder & Director of Programmes',
    category: 'Founders',
    bio: 'Former educator and textile revivalist championing women’s self-help collectives, foundational literacy, and artisan fair-trade networks.',
    location: 'Pune',
    image: IMAGES.leaders.trusteeFemale,
  },
  {
    id: 'col-rajeshwar-singh',
    name: 'Col. Rajeshwar Singh (Retd.)',
    role: 'Founding Advisor – Veterans & Rural Sports',
    category: 'Founders',
    bio: 'Decorated Indian Army veteran leading Veer Nari family welfare, CAPF transition mentoring, and rural athletic talent programmes.',
    location: 'Dehradun',
    image: IMAGES.leaders.veteranMentor,
  },
  // Trustees
  {
    id: 'dr-kavita-nair',
    name: 'Dr. Kavita Nair',
    role: 'Chairperson, Board of Trustees',
    category: 'Trustees',
    bio: 'Public health physician specialising in maternal nutrition, preventive rural healthcare, and integrative Ayurveda wellness systems.',
    location: 'Bengaluru',
    image: IMAGES.leaders.trusteeFemale,
  },
  {
    id: 'suresh-kulkarni',
    name: 'Suresh Kulkarni, FCA',
    role: 'Treasurer & Audit Compliance Trustee',
    category: 'Trustees',
    bio: 'Chartered Accountant overseeing 80G/12A statutory governance, CSR impact audits, and open financial stewardship.',
    location: 'Mumbai',
    image: IMAGES.leaders.founderMale,
  },
  {
    id: 'ananya-sharma-trustee',
    name: 'Adv. Nandini Rao',
    role: 'Trustee – Human Rights & Legal Aid',
    category: 'Trustees',
    bio: 'Constitutional and civic rights advocate guiding community legal literacy clinics and senior citizen dignity programmes.',
    location: 'Hyderabad',
    image: IMAGES.leaders.programLead,
  },
  // Mentors
  {
    id: 'brig-harpreet-gill',
    name: 'Brig. Harpreet S. Gill (Retd.)',
    role: 'Senior Mentor – Armed Forces & CAPF Welfare',
    category: 'Mentors',
    bio: 'Mentors veteran resettlement clusters and guides youth discipline and rural Olympic/Paralympic coaching hubs.',
    location: 'Chandigarh',
    image: IMAGES.leaders.veteranMentor,
  },
  {
    id: 'prof-raghavendra-iyer',
    name: 'Prof. Raghavendra Iyer',
    role: 'Ecological & Agroforestry Mentor',
    category: 'Mentors',
    bio: 'Soil scientist advising our native seed banks, regenerative millet farming cooperatives, and micro-watershed engineering.',
    location: 'Coimbatore',
    image: IMAGES.leaders.founderMale,
  },
  {
    id: 'vaidya-sunita-joshi',
    name: 'Dr. Sunita Joshi (BAMS)',
    role: 'Mentor – Traditional Medicine & Yoga',
    category: 'Mentors',
    bio: 'Ayurvedic practitioner designing community preventive health modules and medicinal herb cultivation for rural families.',
    location: 'Rishikesh',
    image: IMAGES.leaders.trusteeFemale,
  },
  // Team
  {
    id: 'ananya-sharma',
    name: 'Ananya Sharma',
    role: 'Head of Field Operations & Livelihoods',
    category: 'Team',
    bio: 'Leads 140+ women artisan cooperatives, quality curation for the ANTOGATTVA Craft Collective, and rural enterprise training.',
    location: 'Jaipur',
    image: IMAGES.leaders.programLead,
  },
  {
    id: 'rohit-verma',
    name: 'Vikramaditya Joshi',
    role: 'Lead – CSR Partnerships & Impact Monitoring',
    category: 'Team',
    bio: 'Coordinates corporate social responsibility programmes, quarterly beneficiary verification, and SDG outcome reporting.',
    location: 'New Delhi',
    image: IMAGES.leaders.founderMale,
  },
  {
    id: 'devika-patel',
    name: 'Devika Patel',
    role: 'Coordinator – Education & Village Libraries',
    category: 'Team',
    bio: 'Manages 24 rural community libraries, teacher fellowships, and inclusive learning kits for differently abled children.',
    location: 'Ahmedabad',
    image: IMAGES.leaders.trusteeFemale,
  },
];

export interface CredibilityItem {
  id: string;
  title: string;
  summary: string;
  modalSubtitle: string;
  details: string[];
  keyFacts: { label: string; value: string }[];
}

export const CREDIBILITY_HIGHLIGHTS: CredibilityItem[] = [
  {
    id: 'transparency',
    title: 'Transparency & 80G/12A',
    summary:
      'Every rupee is audited independently and eligible for 50% tax deduction under Section 80G of the Income Tax Act, 1961.',
    modalSubtitle: 'Statutory Tax Exemption & Financial Accountability',
    details: [
      'ANTOGATTVA Foundation is a registered non-profit public charitable trust holding valid 12A and 80G approvals from the Income Tax Department of India.',
      '88.4% of total annual expenditure flows directly into grassroots field programmes, artisan raw materials, scholarships, and healthcare delivery—keeping administrative overheads strictly below 11.6%.',
      'All donors receive instant digital 80G tax receipts along with Form 10BE statements filed annually with the Income Tax portal.',
    ],
    keyFacts: [
      { label: '80G Registration', value: NGO_CONFIG.reg80G },
      { label: '12A Registration', value: NGO_CONFIG.reg12A },
      { label: 'Programme Allocation', value: '88.4% Direct Field Spend' },
      { label: 'Independent Audit', value: 'FY 2025–26 Unqualified Opinion' },
    ],
  },
  {
    id: 'partners-csr',
    title: 'Partners & CSR Affiliations',
    summary:
      'CSR-1 registered implementing partner collaborating with Indian corporates, gram panchayats, and veteran welfare boards.',
    modalSubtitle: 'Corporate Social Responsibility & Institutional Alliances',
    details: [
      'Registered on the Ministry of Corporate Affairs (MCA) portal with CSR-1 approval to execute Schedule VII CSR mandates seamlessly across all 11 focus objectives.',
      'We partner with state rural livelihood missions, Zila Sainik Boards, district sports authorities, and over 28 corporate CSR foundations to co-design measurable, multi-year interventions.',
      'Dedicated quarterly utilisation certificates, geo-tagged site progress logs, and third-party social return evaluations are furnished to every institutional partner.',
    ],
    keyFacts: [
      { label: 'MCA CSR-1 ID', value: NGO_CONFIG.csrReg },
      { label: 'Active CSR Partners', value: '28 Corporate & Philanthropic Allies' },
      { label: 'Village Panchayats', value: '380+ Grassroots Collaborations' },
      { label: 'Schedule VII Alignment', value: '100% Compliant Across 11 Pillars' },
    ],
  },
  {
    id: 'news-media',
    title: 'News & Media',
    summary:
      'Stories from the field—featuring women master weavers, rural Paralympic medallists, and watershed revival across India.',
    modalSubtitle: 'Recent Recognition & Field Dispatches',
    details: [
      'National Grassroots Impact Recognition (2025): Honoured for rejuvenating 64 community ponds and introducing solar cold-storage units for smallholder millet growers.',
      'Artisan Revival Feature: Over 850 traditional Khadi spinners, Bastar Dokra metalworkers, and clay potters recorded a 2.4x rise in household income through direct collective sales.',
      'Rural Sports Milestone: Twelve young athletes trained at ANTOGATTVA district grounds qualified for state and national para-athletics and archery championships.',
    ],
    keyFacts: [
      { label: 'States Covered', value: '14 Indian States' },
      { label: 'Artisan Income Uplift', value: '2.4x Average Household Growth' },
      { label: 'Rural Libraries', value: '24 Community Reading Centres' },
      { label: 'Press Inquiries', value: 'media@antogattvafoundation.org' },
    ],
  },
  {
    id: 'compliance-reports',
    title: 'Compliance & Reports',
    summary:
      'Access our annual impact reports, audited balance sheets, Darpan registration, and safeguarding governance charters.',
    modalSubtitle: 'Open Governance & Annual Public Disclosures',
    details: [
      'Registered on NITI Aayog’s NGO Darpan portal with complete trustee KYC, annual activity disclosures, and zero-tolerance child & community safeguarding policies.',
      'Our Annual Impact & Financial Reports detail beneficiary demographics, district-wise fund deployment, and independent audit notes in plain, accessible language.',
      'Board meetings are convened quarterly with independent trustees overseeing procurement ethics, grievance redressal, and data privacy.',
    ],
    keyFacts: [
      { label: 'NITI Aayog Darpan ID', value: 'DL/2018/0219483' },
      { label: 'Latest Annual Report', value: 'FY 2025–26 Published' },
      { label: 'Board Governance', value: '7 Independent Honorary Trustees' },
      { label: 'Safeguarding Policy', value: 'POSH & Child Protection Certified' },
    ],
  },
];

export type ProductCategory =
  | 'All'
  | 'Handicrafts & Heritage'
  | 'Ayurveda & Wellness'
  | 'Organic & Agro-Products'
  | 'Textiles & Apparel';

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  'All',
  'Handicrafts & Heritage',
  'Ayurveda & Wellness',
  'Organic & Agro-Products',
  'Textiles & Apparel',
];

export interface ShopProduct {
  id: string;
  name: string;
  category: Exclude<ProductCategory, 'All'>;
  price: number;
  unit: string;
  makerNote: string;
  description: string;
  image: string;
  inStock: boolean;
}

export const SHOP_PRODUCTS: ShopProduct[] = [
  {
    id: 'khadi-scarf',
    name: 'Handwoven Organic Khadi Scarf',
    category: 'Textiles & Apparel',
    price: 850,
    unit: '100% Handspun Cotton · 200 × 65 cm',
    makerNote: 'Woven by women artisans in Kutch & Wardha collectives',
    description:
      'Breathable unbleached organic khadi scarf finished with earthy terracotta handwoven borders. Every purchase sustains 3 days of fair artisan wages.',
    image: IMAGES.products.khadiScarf,
    inStock: true,
  },
  {
    id: 'forest-honey',
    name: 'Pure Wild Forest Honey',
    category: 'Organic & Agro-Products',
    price: 540,
    unit: '250g Glass Jar · Raw & Unfiltered',
    makerNote: 'Ethically harvested by tribal apiary cooperatives in Uttarakhand',
    description:
      'Multi-floral raw forest honey collected sustainably without harming hives, preserving natural enzymes and supporting forest-fringe families.',
    image: IMAGES.products.forestHoney,
    inStock: true,
  },
  {
    id: 'ayurvedic-infusion',
    name: 'Ayurvedic Tulsi & Ashwagandha Infusion',
    category: 'Ayurveda & Wellness',
    price: 420,
    unit: '100g Artisanal Tin · 45 Cups',
    makerNote: 'Grown & blended by rural women farmers in Bundelkhand',
    description:
      'Caffeine-free traditional Indian herbal blend combining shade-dried Rama & Krishna Tulsi with organic Ashwagandha root for daily balance.',
    image: IMAGES.products.ayurvedicInfusion,
    inStock: true,
  },
  {
    id: 'terracotta-lamp',
    name: 'Terracotta Heritage Carved Lamp',
    category: 'Handicrafts & Heritage',
    price: 480,
    unit: 'Hand-carved Natural Clay · Single Piece',
    makerNote: 'Handcrafted by fourth-generation potters in Azamgarh',
    description:
      'Traditional unglazed earthenware oil diya featuring delicate hand-etched floral motifs, kiln-fired using sustainable rural pottery techniques.',
    image: IMAGES.products.terracottaLamp,
    inStock: true,
  },
  {
    id: 'organic-millet-pack',
    name: 'Heirloom Organic Millet Trio Pack',
    category: 'Organic & Agro-Products',
    price: 620,
    unit: '750g Pack (Ragi, Bajra & Foxtail Millet)',
    makerNote: 'Cultivated by rain-fed smallholder farmers in Vidarbha',
    description:
      'Three nutrient-rich, pesticide-free Indian heritage grains packed in reusable unbleached cotton pouches to champion climate-resilient farming.',
    image: IMAGES.products.organicMillet,
    inStock: true,
  },
  {
    id: 'indigo-cotton-stole',
    name: 'Natural Indigo Block-Printed Stole',
    category: 'Textiles & Apparel',
    price: 1150,
    unit: 'Handloom Cotton · Natural Indigo Dye',
    makerNote: 'Printed by women’s livelihood self-help groups in Bagru',
    description:
      'Soft handloom cotton stole hand-stamped with carved teakwood blocks and vat-dyed in botanical indigo, celebrating centuries-old textile heritage.',
    image: IMAGES.products.indigoStole,
    inStock: true,
  },
  {
    id: 'brahmi-vetiver-oil',
    name: 'Cold-Pressed Brahmi & Vetiver Wellness Oil',
    category: 'Ayurveda & Wellness',
    price: 590,
    unit: '50ml Amber Apothecary Bottle',
    makerNote: 'Prepared by veteran family herbal enterprises in Himachal',
    description:
      'Slow-infused classical Ayurvedic botanical oil steeped with wild Brahmi leaf and cooling Khus (vetiver) roots for calm and restorative care.',
    image: IMAGES.products.wellnessOil,
    inStock: true,
  },
  {
    id: 'dokra-brass-craft',
    name: 'Bastar Dokra Brass Bell & Folk Figurine',
    category: 'Handicrafts & Heritage',
    price: 1450,
    unit: 'Lost-Wax Cast Brass · 2-Piece Heritage Set',
    makerNote: 'Cast by tribal Dokra master craftspeople in Chhattisgarh',
    description:
      'One-of-a-kind antique-finish brass bell and folk sculpture crafted via India’s 4,000-year-old lost-wax casting tradition, preserving living tribal heritage.',
    image: IMAGES.products.dokraBrass,
    inStock: true,
  },
];

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}
