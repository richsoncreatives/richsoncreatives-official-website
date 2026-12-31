export type ServiceSlug =
  | 'brand-identity'
  | 'editorial-publishing'
  | 'web-design'
  | 'social-media'
  | 'technology-it';

export interface DeliverableGroup {
  category: string;
  items: string[];
}

export interface ServiceDivision {
  number: string;
  slug: ServiceSlug;
  title: string;
  shortTitle: string;
  engineLabel: string;
  summary: string;
  heroStatement: string;
  approach: string[];
  trackRecord: string;
  featuredItems: string[];
  deliverables: DeliverableGroup[];
  relatedWorkIds: string[];
  isSpecialist?: boolean;
}

export interface ProjectCase {
  id: string;
  index: string;
  client: string;
  title: string;
  category:
    | 'Corporate Design'
    | 'Packaging'
    | 'Branding'
    | 'Technology'
    | 'Websites'
    | 'Publishing';
  sector: string;
  metric: string;
  metricLabel: string;
  summary: string;
  scope: string[];
  image?: string;
}

export interface BookTitle {
  title: string;
  author: string;
  category: string;
  role: string;
  description?: string;
  cover: string;
  thumbnail?: string;
  fullFrame?: boolean;
}

export interface BrandIdentityBoard {
  id: string;
  name: string;
  sector: string;
  thumbnail: string;
  image: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export const STUDIO_CONTACT = {
  brandName: 'Richson Creatives',
  tagline: 'Your Creative Engine',
  location: 'Ofankor Barrier, Accra, Ghana',
  gps: 'GW-0365-3036',
  phoneDisplay: '+233 53 05 54498',
  phoneHref: 'tel:+233530554498',
  email: 'info@richsoncreatives.com',
  emailHref: 'mailto:info@richsoncreatives.com',
  whatsappNumber: '233530554498',
  whatsappUrl:
    'https://wa.me/233530554498?text=Hello%20Richson%20Creatives%2C%20I%20would%20like%20to%20discuss%20a%20project%20with%20your%20studio.',
  portfolioDriveUrl:
    'https://drive.google.com/drive/folders/19jzdZa2cSr3oO34Wpks0Io5Kvp-I4mnA?usp=sharing',
  ecosystem: {
    richsonGlobal: 'https://richsonglobal.com/',
    libraryStore: 'https://www.richsonglobal.com/library-store',
  },
  socials: {
    facebook: 'https://www.facebook.com/richsoncreatives',
    instagram: 'https://www.instagram.com/richsoncreatives',
    linkedin: 'https://www.linkedin.com/company/richsoncreatives/',
    whatsapp: 'https://wa.me/233530554498',
  },
  reviewUrl: 'https://g.page/r/CRCwZHiThaA8ECE/review',
  logoSrc: '/assets/richson/richson-creatives-logo.png',
  heroVideoSrc: '/assets/aistudio/RICHSON_CREATIVES_LOGO_VID_86e3e39b.mp4',
  heroVideoPosterSrc: '/assets/richson/hero-video-poster.jpg',
} as const;

export const STUDIO_METRICS = [
  { value: '30+', label: 'Authors served' },
  { value: '50+', label: 'Books published' },
  { value: '100+', label: 'Bank digital assets' },
  { value: '72hr', label: 'Standard design delivery' },
] as const;

export const SERVICE_DIVISIONS: ServiceDivision[] = [
  {
    number: '01',
    slug: 'brand-identity',
    title: 'Brand Identity & Visual Design',
    shortTitle: 'Brand Identity',
    engineLabel: 'The Aesthetic Engine',
    summary:
      'Identity systems engineered to hold across print, screen, and shelf.',
    heroStatement:
      'A brand is not a logo. It is a set of decisions that make an organisation recognisable, credible and easy to choose — repeated with discipline across every surface it touches.',
    approach: [
      'We build identity from the inside out: positioning first, then the mark, the type system, the colour logic, the grid and the rules that keep it all coherent when other hands begin to use it. The result is not a decoration applied to a business, but a working instrument the business can operate.',
      'Our identity work is engineered for production. Every mark is drawn for the smallest and largest reproduction, every palette is specified for coated stock, uncoated stock, screen and signage, and every file is prepared so that printers, developers and suppliers produce what was approved.',
    ],
    trackRecord:
      'Delivered 15+ packaging SKUs for Chocolate Mall Ltd and a 100+ asset visual ecosystem for SIB Bank Liberia.',
    featuredItems: [
      'Brand strategy and positioning',
      'Logo and logomark systems',
      'Typographic engineering',
      'Packaging system architecture',
    ],
    deliverables: [
      {
        category: 'Identity & Strategy',
        items: [
          'Brand strategy and positioning',
          'Logo and logomark systems',
          'Typographic engineering',
          'Corporate identity systems',
          'Brand guidelines and brand books',
          'Naming and verbal identity support',
        ],
      },
      {
        category: 'Corporate & Marketing Design',
        items: [
          'Corporate stationery',
          'Company profiles and brochures',
          'Flyers, banners and roll-ups',
          'Advertising and campaign visuals',
          'Digital art and illustration',
          'Product and advertising mockups',
        ],
      },
      {
        category: 'Packaging & Product',
        items: [
          'Packaging and label design',
          'Packaging system architecture',
          'Structural mockups and dielines',
          'Print-ready artwork preparation',
          'Shelf and range consistency',
          'Supplier artwork handover',
        ],
      },
    ],
    relatedWorkIds: ['sib-bank-liberia', 'chocolate-mall', 'spalce-technologies'],
  },
  {
    number: '02',
    slug: 'editorial-publishing',
    title: 'Editorial, Writing & Digital Publishing',
    shortTitle: 'Editorial & Publishing',
    engineLabel: 'The Literary Engine',
    summary:
      'Manuscript to print-ready, and into the hands of readers.',
    heroStatement:
      'Books fail in production far more often than they fail in idea. We take a manuscript from raw text to a finished, internationally competitive title — written, edited, designed, typeset and prepared for print and digital release.',
    approach: [
      'Richson Creatives has written, edited, designed, proofread and published books for more than 30 authors, managing over 50 unique titles alongside launch flyers, advertising and campaign material. That volume has given us a working command of the details that decide whether a book looks credible: margins, leading, widows, cover typography at thumbnail size, and spine width that matches the actual paper stock.',
      'We work with first-time authors as carefully as with institutions. Every stage is explained, every proof is documented, and every final file is delivered in the formats a printer, a distributor or an online store will actually accept.',
    ],
    trackRecord:
      '30+ authors served. 50+ titles written, edited, designed and produced.',
    featuredItems: [
      'Premium ghostwriting',
      'Manuscript development',
      'Structural and developmental editing',
      'Book cover design & typesetting',
    ],
    deliverables: [
      {
        category: 'Writing & Editorial',
        items: [
          'Premium ghostwriting',
          'Manuscript development',
          'Structural and developmental editing',
          'Copyediting',
          'Professional proofreading',
          'Launch copy and author profiles',
        ],
      },
      {
        category: 'Book Design',
        items: [
          'Book cover design and illustration',
          'Interior layout and typesetting',
          'Front matter and back matter',
          'Chapter and heading systems',
          'Image and table placement',
          'Cover adaptation for series and editions',
        ],
      },
      {
        category: 'Production & Publishing',
        items: [
          'Print-ready PDF preparation',
          'Spine and cover wrap calculation',
          'eBook and ePub formatting',
          'Amazon KDP preparation',
          'Print-on-demand preparation',
          'Publishing coordination and file handover',
        ],
      },
    ],
    relatedWorkIds: ['richson-global'],
  },
  {
    number: '03',
    slug: 'web-design',
    title: 'Web Design & Digital Infrastructure',
    shortTitle: 'Web Design',
    engineLabel: 'The Technical Engine',
    summary:
      'Sites and platforms that carry the brand and the business.',
    heroStatement:
      'A website is the one place where your brand, your writing and your operations meet in public. We design and engineer sites that look like the organisation at its best — and behave the way its customers need them to.',
    approach: [
      'We design websites around clear user journeys, editorial legibility and durable engineering. Every build begins with architecture and content hierarchy before visual polish, ensuring visitors find what they need quickly on desktop and mobile alike.',
      'Performance, accessibility and search foundations are treated as part of the build, not an afterthought. Clients receive clean, maintainable platforms backed by reliable handover documentation and optional ongoing care.',
    ],
    trackRecord:
      'Delivered live platforms for CORM, Kerd Farms, Isaiah Adegoke and the Richson Global ecosystem.',
    featuredItems: [
      'Corporate websites',
      'Business and SME websites',
      'Institutional websites',
      'Personal and executive platforms',
    ],
    deliverables: [
      {
        category: 'Websites',
        items: [
          'Corporate websites',
          'Business and SME websites',
          'Institutional websites',
          'Personal and executive platforms',
          'Author and publishing platforms',
          'Landing pages and campaign sites',
        ],
      },
      {
        category: 'Platforms & Commerce',
        items: [
          'E-commerce storefronts',
          'Custom digital platforms',
          'Client portals',
          'Online appointment and enquiry systems',
          'Content and resource libraries',
          'WhatsApp and enquiry pathways',
        ],
      },
      {
        category: 'Design & Care',
        items: [
          'UI/UX design and design systems',
          'Responsive and mobile-first builds',
          'Search and metadata foundations',
          'Performance optimisation',
          'Security, backup and update management',
          'Content updates and ongoing support',
        ],
      },
    ],
    relatedWorkIds: ['corm-website', 'kerd-farms', 'isaiah-adegoke'],
  },
  {
    number: '04',
    slug: 'social-media',
    title: 'Social Media & Digital Presence',
    shortTitle: 'Social Media',
    engineLabel: 'The Amplification Engine',
    summary:
      'Consistent, considered presence across the platforms that matter.',
    heroStatement:
      'Presence is not volume. It is consistency of voice, quality of craft and a publishing rhythm an organisation can actually sustain.',
    approach: [
      'We build social systems around a small number of clear content pillars, then produce the templates, graphics and copy that keep the feed recognisable without reinventing the design every week. The goal is a profile that looks like it belongs to the same organisation as the website, the packaging and the letterhead.',
      'Where a client wants us to run the channel, we manage calendars, production and community response with the same approval discipline we apply to print work: nothing publishes without sign-off, and every month has a record of what went out.',
    ],
    trackRecord:
      'Brand systems and launch assets produced for corporate, retail, ministry and publishing clients.',
    featuredItems: [
      'Social media strategy',
      'Channel and audience review',
      'Content pillars and tone',
      'Launch and campaign planning',
    ],
    deliverables: [
      {
        category: 'Strategy',
        items: [
          'Social media strategy',
          'Channel and audience review',
          'Content pillars and tone',
          'Launch and campaign planning',
          'Profile and bio architecture',
        ],
      },
      {
        category: 'Production',
        items: [
          'Social media graphics',
          'Reusable template systems',
          'Corporate banners and cover art',
          'Campaign and event design',
          'Short-form copy and captions',
          'Content curation and scheduling',
        ],
      },
      {
        category: 'Management',
        items: [
          'Monthly content calendars',
          'Publishing and scheduling',
          'Audience engagement support',
          'Platform branding consistency',
          'Campaign asset coordination',
          'Monthly activity reporting',
        ],
      },
    ],
    relatedWorkIds: ['spalce-technologies', 'sib-bank-liberia'],
  },
  {
    number: '05',
    slug: 'technology-it',
    title: 'Technology & IT Solutions',
    shortTitle: 'Technology & IT',
    engineLabel: 'The Infrastructure Engine',
    summary:
      'A distinct technical practice supporting the studio’s client infrastructure engagements.',
    heroStatement:
      'Creative work is only as reliable as the systems that carry it. Our technology practice supports the machines, networks, documents and access that keep an organisation operating.',
    approach: [
      'This division grew from seven years of hands-on system administration for Bedisoft Systems Ltd, where we managed 100+ user infrastructure with a 99.5% network uptime record, disaster recovery protocols and enterprise software rollouts.',
      'We keep the practice deliberately practical: support that answers, documentation that exists, backups that are tested, and systems that a non-technical team can actually use. It is a specialist capability within the studio, presented honestly for what it is — infrastructure support, not a claim to be a managed IT conglomerate.',
    ],
    trackRecord:
      '7 years of system administration for Bedisoft Systems Ltd · 99.5% network uptime.',
    featuredItems: [
      'IT infrastructure support',
      'Systems administration',
      'Network setup and management',
      'Cloud-based document retrieval',
    ],
    deliverables: [
      {
        category: 'Infrastructure',
        items: [
          'IT infrastructure support',
          'Systems administration',
          'Network setup and management',
          'Workstation and user support',
          'Printer, storage and peripheral setup',
          'Infrastructure optimisation',
        ],
      },
      {
        category: 'Systems & Data',
        items: [
          'Technology consulting',
          'Systems implementation',
          'Cloud-based document retrieval',
          'File structure and access design',
          'Backup and disaster recovery planning',
          'Enterprise software rollout support',
        ],
      },
      {
        category: 'Support',
        items: [
          'Technical support arrangements',
          'Maintenance scheduling',
          'Security and update discipline',
          'Vendor and contractor coordination',
          'Documentation and handover',
          'Staff onboarding support',
        ],
      },
    ],
    relatedWorkIds: ['bedisoft-systems', 'food-agriculture-legal'],
    isSpecialist: true,
  },
];

export const PROJECT_CASES: ProjectCase[] = [
  {
    id: 'sib-bank-liberia',
    index: '01',
    client: 'SIB Bank Liberia',
    title: 'Visual Ecosystem Redesign',
    category: 'Corporate Design',
    sector: 'Banking & Financial Services',
    metric: '100+',
    metricLabel: 'Digital assets delivered',
    summary:
      'A complete visual ecosystem for a national banking presence — ATM interfaces, branded apparel, corporate collateral, and a 100+ asset marketing library.',
    scope: [
      'ATM interface graphics',
      'Branded corporate apparel',
      '100+ digital campaign library',
      'Visual alignment guide',
    ],
  },
  {
    id: 'chocolate-mall',
    index: '02',
    client: 'Chocolate Mall Ltd',
    title: 'Packaging System Architecture',
    category: 'Packaging',
    sector: 'FMCG & Confectionery',
    metric: '15+',
    metricLabel: 'Product lines unified',
    summary:
      'A multi-SKU packaging architecture across 15+ product lines, engineered as print-ready files with structural dielines that cut vendor revision cycles.',
    scope: [
      'Multi-SKU range architecture',
      'Structural dielines & mockups',
      'Print-ready supplier handover',
      'Shelf hierarchy system',
    ],
  },
  {
    id: 'spalce-technologies',
    index: '03',
    client: 'Spalce Technologies Ltd',
    title: 'Brand Identity & Visual Style Guide',
    category: 'Branding',
    sector: 'Enterprise Technology',
    metric: '360°',
    metricLabel: 'Brand touchpoint system',
    summary:
      'A full rebrand and visual style guide delivered from inside the business, clarifying the product proposition across every digital and print touchpoint.',
    scope: [
      'Brand repositioning',
      'Visual style guide & brand book',
      'Corporate stationery & decks',
      'Campaign graphic templates',
    ],
  },
  {
    id: 'bedisoft-systems',
    index: '04',
    client: 'Bedisoft Systems Ltd',
    title: 'IT Infrastructure & System Administration',
    category: 'Technology',
    sector: 'Systems & Enterprise IT',
    metric: '99.5%',
    metricLabel: 'Network uptime across 7 years',
    summary:
      'Seven years of hands-on system administration across 100+ user infrastructure, delivering a 99.5% network uptime record and tested disaster recovery protocols.',
    scope: [
      '100+ user systems administration',
      'Network uptime governance',
      'Disaster recovery protocols',
      'Enterprise software rollouts',
    ],
  },
  {
    id: 'corm-website',
    index: '05',
    client: 'College of Relationship & Marriage (CORM)',
    title: 'Institutional Website',
    category: 'Websites',
    sector: 'Education & Counselling',
    metric: '100%',
    metricLabel: 'Responsive enrolment flow',
    summary:
      'An institutional home for pre-marital education and marital counselling, featuring structured programme pages and a responsive enrolment journey.',
    scope: [
      'Information architecture',
      'Programme & curriculum pages',
      'Responsive UI/UX engineering',
      'Enrolment enquiry pathways',
    ],
    image: '/assets/optimized/college-of-relationship-and-marriage.webp',
  },
  {
    id: 'kerd-farms',
    index: '06',
    client: 'Kerd Farms',
    title: 'Business & Agribusiness Website',
    category: 'Websites',
    sector: 'Agriculture & Produce',
    metric: 'Mobile',
    metricLabel: 'First farm-to-buyer journey',
    summary:
      'A mobile-first website for a produce business — clear product storytelling, farm-to-buyer narrative, and a direct WhatsApp ordering and enquiry path.',
    scope: [
      'Brand-aligned web design',
      'Product catalogue presentation',
      'Direct WhatsApp enquiry path',
      'Performance optimisation',
    ],
    image: '/assets/optimized/kerd-farms.webp',
  },
  {
    id: 'food-agriculture-legal',
    index: '07',
    client: 'Food and Agriculture Legal Services',
    title: 'Cloud Document Retrieval System',
    category: 'Technology',
    sector: 'Legal Practice',
    metric: 'Cloud',
    metricLabel: 'Structured legal archive',
    summary:
      'A cloud-based document retrieval system that streamlined legal file access, permissions governance, and operational retrieval for a specialist legal practice.',
    scope: [
      'Cloud document taxonomy',
      'Access control structure',
      'Fast retrieval workflow',
      'Staff onboarding & documentation',
    ],
  },
  {
    id: 'richson-global',
    index: '08',
    client: 'Richson Global',
    title: 'Digital Ecosystem & Publishing Platform',
    category: 'Publishing',
    sector: 'Executive & Publishing Ecosystem',
    metric: 'Multi',
    metricLabel: 'Integrated brand portals',
    summary:
      'The flagship ecosystem platform carrying the executive record, authorship library store, ministry archive, Wisefold Network, and creative studio portal.',
    scope: [
      'Ecosystem architecture',
      'Digital library storefront',
      'Editorial publishing workflows',
      'Unified visual design system',
    ],
    image: '/assets/optimized/richson-global-hero.webp',
  },
  {
    id: 'isaiah-adegoke',
    index: '09',
    client: 'Isaiah Adegoke',
    title: 'Executive & Author Platform',
    category: 'Websites',
    sector: 'Executive & Authorship',
    metric: 'Direct',
    metricLabel: 'Speaking & book platform',
    summary:
      'A personal platform for a quality assurance engineer, sustainability scholar, pastor, and author — presenting clear positioning and direct booking pathways.',
    scope: [
      'Executive brand positioning',
      'Book showcase & bio hub',
      'Direct speaking booking flow',
      'Responsive web build',
    ],
    image: '/assets/optimized/isaiah-adegoke.webp',
  },
];

export const CLIENT_BOOKS: BookTitle[] = [
  {
    title: 'Let This Mind Be In You',
    author: 'Isaiah K. Laaji',
    category: 'Christian Living',
    role: 'Cover design and full production',
    cover: '/assets/optimized/let-this-mind-be-in-you.webp',
  },
  {
    title: 'Choose Right',
    author: 'Christopher Debar',
    category: 'Decision Making',
    role: 'Cover design and print preparation',
    cover: '/assets/optimized/choose-right.webp',
  },
  {
    title: 'Crazy Faith',
    author: 'Jerioth Kyerewaa Nyarko',
    category: 'Christian Living',
    role: 'Cover design and launch artwork',
    cover: '/assets/optimized/crazy-faith.webp',
  },
  {
    title: 'You Are a Daughter of the King',
    author: 'Emmanuella Fremah Adamah',
    category: 'Identity & Devotion',
    role: 'Cover design and production',
    cover: '/assets/optimized/you-are-a-daughter-of-the-king.webp',
  },
  {
    title: 'The Four Powerful Forces of Investment',
    author: 'Rosemond Fariba',
    category: 'Finance',
    role: 'Cover design and layout',
    cover: '/assets/optimized/the-four-powerful-forces-of-investment.webp',
  },
  {
    title: "The Missionary's Prayer Guide",
    author: 'Isaiah K. Laaji',
    category: 'Prayer & Missions',
    role: 'Cover design and interior layout',
    cover: '/assets/optimized/the-missionary-s-prayer-guide.webp',
  },
  {
    title: 'The Mystery of the Mustard Seed',
    author: 'Isaiah K. Laaji',
    category: 'Christian Living',
    role: 'Cover design and production',
    cover: '/assets/optimized/the-mystery-of-the-mustard-seed.webp',
  },
  {
    title: 'Right Foundation for a Relationship',
    author: 'Collins Angel Ross',
    category: 'Relationships',
    role: 'Cover design and launch flyer',
    cover: '/assets/optimized/right-foundation-for-a-relationship.webp',
  },
  {
    title: 'Major Causes of Conflicts in Relationships',
    author: 'Collins Angel Ross',
    category: 'Relationships',
    role: 'Cover design and production',
    cover: '/assets/optimized/major-causes-of-conflicts-in-relationships.webp',
  },
  {
    title: '13 Signs That a Person Truly Loves You',
    author: 'Collins Angel Ross',
    category: 'Relationships',
    role: 'Cover design',
    cover: '/assets/optimized/13-signs-that-a-person-truly-loves-you.webp',
  },
  {
    title: 'Rules of Engagement',
    author: 'Collins Angel Ross',
    category: 'Relationships',
    role: 'Cover design',
    cover: '/assets/optimized/rules-of-engagement.webp',
  },
  {
    title: 'Before Your First Degree',
    author: 'Julius Fosuhene',
    category: 'Education & Career',
    role: 'Cover design and interior production',
    description:
      'A practical guide to academic achievement, professional preparation, and life beyond graduation — highlighting important things every student must know before completing their first degree.',
    thumbnail: '/assets/optimized/before-your-first-degree-thumb.webp',
    cover: '/assets/optimized/before-your-first-degree.webp',
    fullFrame: true,
  },
  {
    title: 'The Wife Material',
    author: 'Collins Angel Ross',
    category: 'Relationships',
    role: 'Cover design',
    cover: '/assets/optimized/the-wife-material.webp',
  },
  {
    title: 'Little Giants',
    author: 'Dr. Josiah B. Andor',
    category: 'Leadership',
    role: 'Cover design and production',
    cover: '/assets/optimized/little-giants.webp',
  },
  {
    title: 'The Assignment & The Tools',
    author: 'Isaiah Adegoke',
    category: 'Purpose & Leadership',
    role: 'Cover design and mockup production',
    cover: '/assets/optimized/the-assignment-and-the-tools.webp',
  },
  {
    title: 'Everything About Proposal',
    author: 'Collins Angel Ross',
    category: 'Relationships',
    role: 'Cover design',
    cover: '/assets/optimized/everything-about-proposal.webp',
  },
  {
    title: 'Stages into a Glorious Marriage',
    author: 'Collins Angel Ross',
    category: 'Relationships',
    role: 'Cover design',
    cover: '/assets/optimized/stages-into-a-glorious-marriage.webp',
  },
  {
    title: 'Too Blessed to Be Stranded',
    author: 'Collins Angel Ross',
    category: 'Faith & Encouragement',
    role: 'Cover design and promotional artwork',
    cover: '/assets/optimized/too-blessed-to-be-stranded.webp',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Initial Consultation',
    description:
      'A structured conversation about the need, the audience, the brand goals, and the commercial outcome. We listen before we propose.',
  },
  {
    number: '02',
    title: 'Proposal & Agreement',
    description:
      'An itemised proposal covering scope, duration, milestones, and cost. Once approved, the engagement is formalised in writing.',
  },
  {
    number: '03',
    title: 'Planning & Strategy',
    description:
      'A working roadmap of tasks, content requirements, schedules, and responsibilities so every party knows what is due and when.',
  },
  {
    number: '04',
    title: 'Design & Development',
    description:
      'Active production begins — sketching, typographic engineering, cover design, interior layout, coding, or infrastructure systems.',
  },
  {
    number: '05',
    title: 'Iterative Feedback',
    description:
      'Scheduled review points where progress is presented and consolidated feedback is applied within the agreed revision rounds.',
  },
  {
    number: '06',
    title: 'Testing & Quality Assurance',
    description:
      'Deliverables pass through quality gates: cross-device checks for sites, print-layout reviews for manuscripts, and proof checks for artwork.',
  },
  {
    number: '07',
    title: 'Delivery & Launch',
    description:
      'With approval secured and the balance cleared, we deploy, upload, or publish, and hand over every final file in the agreed formats.',
  },
  {
    number: '08',
    title: 'Post-Launch Support',
    description:
      'We remain available as partner-advisors: site management, editorial adjustments, performance optimisation, and security updates.',
  },
];

export const COMMERCIAL_TERMS = [
  {
    figure: '70%',
    title: 'Initial deposit',
    detail: 'A non-refundable deposit of 70% of the quoted fee becomes due before production begins.',
  },
  {
    figure: '30%',
    title: 'Balance on handover',
    detail: 'The remaining 30% is cleared before finished deliverables are released in all agreed formats.',
  },
  {
    figure: '72h',
    title: 'Standard design delivery',
    detail: 'Standard designs and promotional files are delivered within 72 hours or earlier, as agreed in writing.',
  },
  {
    figure: '3',
    title: 'Included revision rounds',
    detail: 'Up to three consolidated rounds of revisions are included within the estimated project scope.',
  },
  {
    figure: '+30%',
    title: 'Additional revisions',
    detail: 'Further revision requests beyond the three rounds are charged separately at no less than 30% of the initial quote.',
  },
  {
    figure: '1 month',
    title: 'Abandonment clause',
    detail: 'A project with no client participation for one continuous month may be treated as abandoned.',
  },
] as const;

export const CORE_VALUES = [
  {
    title: 'Integrity over expediency',
    description:
      'Honest pricing, accurate claims, and no compromise on the standard of work to win or keep a contract.',
  },
  {
    title: 'A global standard of excellence',
    description:
      'Work that competes comfortably on international shelves and screens, not work that is merely acceptable locally.',
  },
  {
    title: 'Accountable stewardship',
    description:
      'Time, money, and people managed with intention. A named person answers for every deliverable.',
  },
  {
    title: 'Structure over improvisation',
    description:
      'An eight-step methodology, defined approval gates, and capped revision rounds — the opposite of creative chaos.',
  },
  {
    title: 'Capacity, not just output',
    description:
      'The goal is a client left stronger: a system they can operate, a book they can sell, a platform they can maintain.',
  },
] as const;

export interface ClientLogo {
  id: string;
  name: string;
  src: string;
  proportion: 'tall' | 'square' | 'wide';
}

export const CLIENT_LOGOS: ClientLogo[] = [
  {
    id: 'afrolantic-underwater',
    name: 'Afrolantic Underwater Limited',
    src: '/assets/aistudio/AD_fca170a0.png',
    proportion: 'wide',
  },
  {
    id: 'dioselle-jewellery',
    name: 'Dioselle Jewellery',
    src: '/assets/aistudio/DJ_b31260d5.png',
    proportion: 'tall',
  },
  {
    id: 'kerd-farms',
    name: 'Kerd Farms',
    src: '/assets/aistudio/kf_b8bb0e71.png',
    proportion: 'wide',
  },
  {
    id: 'classic-logistics',
    name: 'Classic Logistics',
    src: '/assets/aistudio/CL_4aa542a3.png',
    proportion: 'square',
  },
  {
    id: 'logos-dove-foundation',
    name: 'Logos-Dove Foundation',
    src: '/assets/aistudio/LF_47c8d253.png',
    proportion: 'wide',
  },
  {
    id: 'exo-estates',
    name: 'Exo Estates',
    src: '/assets/aistudio/E_7477de0c.png',
    proportion: 'tall',
  },
  {
    id: 'paul-agyapong-ministries',
    name: 'Paul Agyapong Ministries',
    src: '/assets/aistudio/PAM_3f510e23.png',
    proportion: 'square',
  },
  {
    id: 'novel-plumbing-electrical',
    name: 'Novel Plumbing & Electrical Services',
    src: '/assets/aistudio/N_687a4828.png',
    proportion: 'wide',
  },
  {
    id: 'afrocent-commodities',
    name: 'Afrocent Commodities',
    src: '/assets/aistudio/AC_df90fafa.png',
    proportion: 'tall',
  },
  {
    id: 'studio-9teen',
    name: 'Studio 9teen',
    src: '/assets/aistudio/ST_e25a9068.png',
    proportion: 'wide',
  },
  {
    id: 'pneuma-channel',
    name: 'Pneuma Channel',
    src: '/assets/aistudio/PC_7dc824df.png',
    proportion: 'square',
  },
  {
    id: 'pure-fire-ministries',
    name: 'Pure Fire Ministries',
    src: '/assets/aistudio/PF_432a7b5a.png',
    proportion: 'wide',
  },
  {
    id: 'wisefold-network',
    name: 'Wisefold Network',
    src: '/assets/aistudio/WN_d57f72c6.png',
    proportion: 'tall',
  },
  {
    id: 'shepherds-outreach-network',
    name: 'The Shepherds Outreach Network',
    src: '/assets/aistudio/SN_61b767e5.png',
    proportion: 'wide',
  },
  {
    id: '3w-wisdom-wealth-wellbeing',
    name: '3W — Wisdom, Wealth, Wellbeing',
    src: '/assets/aistudio/3W_617954b0.png',
    proportion: 'square',
  },
  {
    id: 'chorkor-millionaire',
    name: 'Chorkor Millionaire',
    src: '/assets/aistudio/CM_3f26006e.png',
    proportion: 'square',
  },
  {
    id: 'isaiah-adegoke',
    name: 'Isaiah Adegoke',
    src: '/assets/aistudio/IA_43a71490.png',
    proportion: 'tall',
  },
  {
    id: 'womb-woman-of-might-and-beauty',
    name: 'Womb — Woman of Might & Beauty',
    src: '/assets/aistudio/WM_523a5bfa.png',
    proportion: 'square',
  },
];

export const BRAND_IDENTITY_BOARDS: BrandIdentityBoard[] = [
  {
    id: 'richson-creatives-identity',
    name: 'Richson Creatives',
    sector: 'Creative & Digital Studio',
    thumbnail: '/assets/optimized/cleaned_Gemini_Generated_Image_7754756466245ded_85bfaa14-thumb.webp',
    image: '/assets/optimized/cleaned_Gemini_Generated_Image_7754756466245ded_85bfaa14.webp',
  },
  {
    id: 'novel-plumbing-electrical-identity',
    name: 'Novel Plumbing & Electrical Services',
    sector: 'Engineering & Trades',
    thumbnail: '/assets/optimized/cleaned_Gemini_Generated_Image_9576a29de17bbb5f_3c5682ae-thumb.webp',
    image: '/assets/optimized/cleaned_Gemini_Generated_Image_9576a29de17bbb5f_3c5682ae.webp',
  },
  {
    id: 'kerd-farms-identity',
    name: 'Kerd Farms',
    sector: 'Agriculture & Produce',
    thumbnail: '/assets/optimized/cleaned_Gemini_Generated_Image_a1155e351fe39a99_e4123638-thumb.webp',
    image: '/assets/optimized/cleaned_Gemini_Generated_Image_a1155e351fe39a99_e4123638.webp',
  },
  {
    id: 'freluxe-identity',
    name: 'Freluxe',
    sector: 'Luxury Fragrance & Care',
    thumbnail: '/assets/optimized/cleaned_Gemini_Generated_Image_acd37e7607e2a361_b827264d-thumb.webp',
    image: '/assets/optimized/cleaned_Gemini_Generated_Image_acd37e7607e2a361_b827264d.webp',
  },
  {
    id: 'b-lens-photography-identity',
    name: 'B-Lens Photography',
    sector: 'Photography & Visual Media',
    thumbnail: '/assets/optimized/cleaned_Gemini_Generated_Image_a7db0589f561adef_ffbbb96d-thumb.webp',
    image: '/assets/optimized/cleaned_Gemini_Generated_Image_a7db0589f561adef_ffbbb96d.webp',
  },
  {
    id: 'afrolantic-underwater-identity',
    name: 'Afrolantic Underwater Limited',
    sector: 'Marine & Underwater Engineering',
    thumbnail: '/assets/optimized/cleaned_Gemini_Generated_Image_be880d6456bc4569_68dc6079-thumb.webp',
    image: '/assets/optimized/cleaned_Gemini_Generated_Image_be880d6456bc4569_68dc6079.webp',
  },
  {
    id: 'isaiah-adegoke-identity',
    name: 'Isaiah Adegoke',
    sector: 'Executive & Personal Brand',
    thumbnail: '/assets/optimized/cleaned_Gemini_Generated_Image_a9ab7817dc62b348_414e5044-thumb.webp',
    image: '/assets/optimized/cleaned_Gemini_Generated_Image_a9ab7817dc62b348_414e5044.webp',
  },
  {
    id: 'logos-dove-foundation-identity',
    name: 'Logos-Dove Foundation',
    sector: 'Nonprofit & Foundation',
    thumbnail: '/assets/optimized/cleaned_Gemini_Generated_Image_f29d74c2b6f7273f_10cea299-thumb.webp',
    image: '/assets/optimized/cleaned_Gemini_Generated_Image_f29d74c2b6f7273f_10cea299.webp',
  },
  {
    id: 'chorkor-millionaire-identity',
    name: 'Chorkor Millionaire',
    sector: 'Education & Empowerment',
    thumbnail: '/assets/optimized/cleaned_Gemini_Generated_Image_ff60728c52853e81_98829c19-thumb.webp',
    image: '/assets/optimized/cleaned_Gemini_Generated_Image_ff60728c52853e81_98829c19.webp',
  },
  {
    id: 'unity-triumphant-band-identity',
    name: 'Unity Triumphant Band',
    sector: 'Music & Live Performance',
    thumbnail: '/assets/optimized/cleaned_Gemini_Generated_Image_0eebf5002914ded3_d7aabbd4-thumb.webp',
    image: '/assets/optimized/cleaned_Gemini_Generated_Image_0eebf5002914ded3_d7aabbd4.webp',
  },
  {
    id: 'single-and-married-identity',
    name: 'Single & Married With A Life',
    sector: 'Community & Relationships',
    thumbnail: '/assets/optimized/cleaned_Gemini_Generated_Image_0f69064b82e74024_3b59afb9-thumb.webp',
    image: '/assets/optimized/cleaned_Gemini_Generated_Image_0f69064b82e74024_3b59afb9.webp',
  },
  {
    id: 'cheerup-graphix-identity',
    name: 'Cheerup Graphix',
    sector: 'Creative Graphic Studio',
    thumbnail: '/assets/optimized/cleaned_Gemini_Generated_Image_4cf60ece87ef1df3_117d8944-thumb.webp',
    image: '/assets/optimized/cleaned_Gemini_Generated_Image_4cf60ece87ef1df3_117d8944.webp',
  },
  {
    id: 'pneuma-channel-identity',
    name: 'Pneuma Channel',
    sector: 'Digital Media & Broadcast',
    thumbnail: '/assets/optimized/cleaned_Gemini_Generated_Image_7e09d38f2674506e_fff6faeb-thumb.webp',
    image: '/assets/optimized/cleaned_Gemini_Generated_Image_7e09d38f2674506e_fff6faeb.webp',
  },
  {
    id: 'wisefold-network-identity',
    name: 'Wisefold Network',
    sector: 'Leadership & Community Network',
    thumbnail: '/assets/optimized/cleaned_Gemini_Generated_Image_50d03df37d4a61a3_6b186d97-thumb.webp',
    image: '/assets/optimized/cleaned_Gemini_Generated_Image_50d03df37d4a61a3_6b186d97.webp',
  },
  {
    id: 'shepherds-outreach-network-identity',
    name: 'The Shepherds Outreach Network',
    sector: 'Ministry & Outreach',
    thumbnail: '/assets/optimized/cleaned_Gemini_Generated_Image_90e448331bf532b8_7bf0c901-thumb.webp',
    image: '/assets/optimized/cleaned_Gemini_Generated_Image_90e448331bf532b8_7bf0c901.webp',
  },
  {
    id: 'afrocent-commodities-identity',
    name: 'Afrocent Commodities',
    sector: 'Trading & Commodities',
    thumbnail: '/assets/optimized/cleaned_Gemini_Generated_Image_70fba6735b413ffb_0beca19a-thumb.webp',
    image: '/assets/optimized/cleaned_Gemini_Generated_Image_70fba6735b413ffb_0beca19a.webp',
  },
  {
    id: 'sama-travel-tours-identity',
    name: 'Sama Travel & Tours',
    sector: 'Travel & Hospitality',
    thumbnail: '/assets/optimized/cleaned_Gemini_Generated_Image_582ace28682661a8_74dd8bed-thumb.webp',
    image: '/assets/optimized/cleaned_Gemini_Generated_Image_582ace28682661a8_74dd8bed.webp',
  },
  {
    id: 'spotlight-identity',
    name: 'SpotLight',
    sector: 'Events & Media',
    thumbnail: '/assets/optimized/cleaned_Gemini_Generated_Image_946f342092145c38_1383219b-thumb.webp',
    image: '/assets/optimized/cleaned_Gemini_Generated_Image_946f342092145c38_1383219b.webp',
  },
  {
    id: 'classic-logistics-identity',
    name: 'Classic Logistics',
    sector: 'Logistics & Delivery',
    thumbnail: '/assets/optimized/cleaned_Gemini_Generated_Image_bde3c2a4f9483ee1_9aae2d0c-thumb.webp',
    image: '/assets/optimized/cleaned_Gemini_Generated_Image_bde3c2a4f9483ee1_9aae2d0c.webp',
  },
  {
    id: 'dioselle-jewellery-identity',
    name: 'Dioselle Jewellery',
    sector: 'Fine Jewellery & Luxury',
    thumbnail: '/assets/optimized/cleaned_Gemini_Generated_Image_c46cf1f3f70f696a_f65a2d37-thumb.webp',
    image: '/assets/optimized/cleaned_Gemini_Generated_Image_c46cf1f3f70f696a_f65a2d37.webp',
  },
  {
    id: 'ajs-avenue-musiq-identity',
    name: "AJ's Avenue Musiq",
    sector: 'Music & Production',
    thumbnail: '/assets/optimized/cleaned_Gemini_Generated_Image_c470c4aca9f9fef0_248d6976-thumb.webp',
    image: '/assets/optimized/cleaned_Gemini_Generated_Image_c470c4aca9f9fef0_248d6976.webp',
  },
  {
    id: 'digital-commerce-identity',
    name: 'Digital Commerce Identity',
    sector: 'E-Commerce & Retail Tech',
    thumbnail: '/assets/optimized/cleaned_Gemini_Generated_Image_d7236bf8a6232b1a_bbdfc5d1-thumb.webp',
    image: '/assets/optimized/cleaned_Gemini_Generated_Image_d7236bf8a6232b1a_bbdfc5d1.webp',
  },
  {
    id: 'duvans-transport-identity',
    name: 'Duvans Transport Ltd',
    sector: 'Transport & Mobility',
    thumbnail: '/assets/optimized/cleaned_Gemini_Generated_Image_e7bd770ea88f5cfd_656ef4db-thumb.webp',
    image: '/assets/optimized/cleaned_Gemini_Generated_Image_e7bd770ea88f5cfd_656ef4db.webp',
  },
  {
    id: 'analytics-platform-identity',
    name: 'Data & Analytics Identity',
    sector: 'Digital Platform & Insights',
    thumbnail: '/assets/optimized/cleaned_Gemini_Generated_Image_68d887f70de369a8_d3c01a1a-thumb.webp',
    image: '/assets/optimized/cleaned_Gemini_Generated_Image_68d887f70de369a8_d3c01a1a.webp',
  },
  {
    id: '3w-wisdom-wealth-wellbeing-identity',
    name: '3W — Wisdom, Wealth & Wellbeing',
    sector: 'Lifestyle, Coaching & Wellness',
    thumbnail: '/assets/optimized/cleaned_Gemini_Generated_Image_61b619f1d2fe5f85_74f88e5c-thumb.webp',
    image: '/assets/optimized/cleaned_Gemini_Generated_Image_61b619f1d2fe5f85_74f88e5c.webp',
  },
  {
    id: 'business-talk-identity',
    name: 'Business Talk',
    sector: 'Business & Media',
    thumbnail: '/assets/optimized/cleaned_Gemini_Generated_Image_98e3b6a62abc01f9_30e0b150-thumb.webp',
    image: '/assets/optimized/cleaned_Gemini_Generated_Image_98e3b6a62abc01f9_30e0b150.webp',
  },
  {
    id: 'paul-agyapong-ministries-identity',
    name: 'Paul Agyapong Ministries',
    sector: 'Music & Ministry',
    thumbnail: '/assets/optimized/cleaned_Gemini_Generated_Image_dcf9412c5a6a3473_9fce4c5a-thumb.webp',
    image: '/assets/optimized/cleaned_Gemini_Generated_Image_dcf9412c5a6a3473_9fce4c5a.webp',
  },
  {
    id: 'exo-estates-identity',
    name: 'Exo Estates',
    sector: 'Real Estate & Property',
    thumbnail: '/assets/optimized/cleaned_Gemini_Generated_Image_66e646b1b136115b_73fa43b1-thumb.webp',
    image: '/assets/optimized/cleaned_Gemini_Generated_Image_66e646b1b136115b_73fa43b1.webp',
  },
];
