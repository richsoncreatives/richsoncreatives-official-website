export type EngineId =
  | 'aesthetic-engine'
  | 'literary-engine'
  | 'technical-engine'
  | 'amplification-engine';

export interface PackageTier {
  id: string;
  engineId: EngineId;
  engineNumber: string;
  engineName: string;
  engineSubtitle: string;
  name: string;
  tierLabel: string;
  positioning: string;
  deliverables: string[];
  processDepth: string;
  clientOutcome: string;
}

export interface EnginePackageGroup {
  id: EngineId;
  number: string;
  title: string;
  subtitle: string;
  overview: string;
  packages: PackageTier[];
}

export const PACKAGE_ENGINES: EnginePackageGroup[] = [
  {
    id: 'aesthetic-engine',
    number: '01',
    title: 'Brand Identity & Visual Design',
    subtitle: 'The Aesthetic Engine',
    overview:
      'Disciplined visual identity systems engineered for print, packaging, digital screens, and long-term brand coherence.',
    packages: [
      {
        id: 'aesthetic-identity-foundation',
        engineId: 'aesthetic-engine',
        engineNumber: '01',
        engineName: 'Brand Identity & Visual Design',
        engineSubtitle: 'The Aesthetic Engine',
        name: 'Identity Foundation',
        tierLabel: 'Core Identity System',
        positioning:
          'Built for founders, growing businesses, and institutions establishing an unmistakable, production-ready brand identity from the ground up.',
        deliverables: [
          'Logo & typographic engineering across primary, secondary, and monogram lockups',
          'Structured colour architecture & typography hierarchy specified for print and digital',
          'Corporate brand guidelines documenting spacing, usage rules, and reproduction standards',
          'Foundational flyers, banners & corporate stationery suite (letterhead, business cards, envelopes)',
          'High-resolution advertising mockups demonstrating real-world brand presence',
        ],
        processDepth:
          'Begins with strategic positioning discovery, proceeds through concept sketches and typographic refinement, and concludes with print-ready and vector handover after structured revision gates.',
        clientOutcome:
          'A coherent, boardroom-ready visual identity your team, printers, and suppliers can deploy immediately without guesswork.',
      },
      {
        id: 'aesthetic-brand-campaign-expansion',
        engineId: 'aesthetic-engine',
        engineNumber: '01',
        engineName: 'Brand Identity & Visual Design',
        engineSubtitle: 'The Aesthetic Engine',
        name: 'Brand & Campaign Expansion',
        tierLabel: 'Identity + Multi-Surface Campaigns',
        positioning:
          'Designed for brands launching products, refreshing market positioning, or equipping sales and event teams with a broad promotional toolkit.',
        deliverables: [
          'Everything included in Identity Foundation (logo engineering, colour & typography system, corporate brand guidelines)',
          'Expanded suite of flyers, pull-up banners, corporate stationery, and event collateral',
          'Multi-channel promotional deliverables tailored for product launches, retail, and announcements',
          'Realistic advertising mockups across outdoor, packaging, corporate, and digital surfaces',
          'Supplier-ready artwork handover formatted for commercial press and digital vendors',
        ],
        processDepth:
          'Pairs foundational identity architecture with coordinated campaign art direction, ensuring every promotional deliverable follows the same visual grid and typographic discipline.',
        clientOutcome:
          'Immediate market visibility with consistent campaign artwork that commands trust across physical venues, retail shelves, and digital channels.',
      },
      {
        id: 'aesthetic-full-partnership',
        engineId: 'aesthetic-engine',
        engineNumber: '01',
        engineName: 'Brand Identity & Visual Design',
        engineSubtitle: 'The Aesthetic Engine',
        name: 'Full Aesthetic Partnership',
        tierLabel: 'Ongoing Brand Stewardship',
        positioning:
          'Structured for established organisations requiring dedicated creative direction, continuous campaign production, and rigorous brand governance over time.',
        deliverables: [
          'Ongoing corporate brand guidelines stewardship and design governance across departments',
          'Continuous campaign visuals for seasonal initiatives, corporate reports, and launches',
          'Recurring advertising mockups, executive presentations, and marketing collateral',
          'Priority creative direction ensuring visual unity across print, digital, and packaging touchpoints',
          'Structured asset archiving and version-controlled artwork handover for internal teams',
        ],
        processDepth:
          'Operates on planned production cycles with defined approval milestones and a single accountable creative strategist guarding brand consistency every month.',
        clientOutcome:
          'Sustained visual authority without the overhead of managing fragmented freelancers — every touchpoint stays sharp and unmistakable.',
      },
    ],
  },
  {
    id: 'literary-engine',
    number: '02',
    title: 'Editorial & Digital Publishing',
    subtitle: 'The Literary Engine',
    overview:
      'End-to-end book craft and publishing production by Richson Creatives — transforming manuscripts into internationally competitive print and digital titles.',
    packages: [
      {
        id: 'literary-manuscript-core',
        engineId: 'literary-engine',
        engineNumber: '02',
        engineName: 'Editorial & Digital Publishing',
        engineSubtitle: 'The Literary Engine',
        name: 'Manuscript-to-Masterpiece Core',
        tierLabel: 'Editorial & Print Production',
        positioning:
          'Crafted for authors, leaders, and institutions with a completed draft ready to be refined, typeset, and packaged to international publishing standards.',
        deliverables: [
          'Comprehensive manuscript editing for clarity, flow, and structural cohesion',
          'Line-by-line professional proofreading to eliminate typographical and grammatical errors',
          'Bespoke interior book design & typesetting (margins, chapter hierarchy, front and back matter)',
          'Original book cover design engineered for shelf impact and thumbnail legibility',
          'Promotional launch flier creation to announce and market the finished title',
        ],
        processDepth:
          'Moves systematically through editorial review, typographic layout proofs, spine calculation, and final press verification so nothing goes to print unchecked.',
        clientOutcome:
          'A polished, publication-grade book that looks and reads with credibility in readers’ hands and on bookstore shelves.',
      },
      {
        id: 'literary-digital-pod-setup',
        engineId: 'literary-engine',
        engineNumber: '02',
        engineName: 'Editorial & Digital Publishing',
        engineSubtitle: 'The Literary Engine',
        name: 'Digital & Print-on-Demand Setup',
        tierLabel: 'Global Print & eBook Distribution',
        positioning:
          'Ideal for authors and organisations seeking both physical print quality and seamless global availability across digital reading platforms.',
        deliverables: [
          'Everything included in Manuscript-to-Masterpiece Core (editing, proofreading, interior layout, cover design, launch flier)',
          'Clean reflowable eBook and ePub formatting tested across reading devices',
          'Amazon Kindle (KDP) interior and cover wrap preparation to exact trim and bleed specifications',
          'Print-on-demand (POD) file engineering including verified spine calculations and barcode placement',
          'Distribution-ready publishing package with clean metadata guidance and full file handover',
        ],
        processDepth:
          'Combines full editorial craftsmanship with rigorous technical pre-flight validation across Kindle, ePub, and print-on-demand compliance gates.',
        clientOutcome:
          'A single title prepared to sell locally and internationally — ready for global readers in paperback, hardcover, and digital formats without rejection delays.',
      },
      {
        id: 'literary-author-ghostwriting-partnership',
        engineId: 'literary-engine',
        engineNumber: '02',
        engineName: 'Editorial & Digital Publishing',
        engineSubtitle: 'The Literary Engine',
        name: 'Author & Ghostwriting Partnership',
        tierLabel: 'Full-Cycle Authorship & Series',
        positioning:
          'Built for executives, speakers, thought leaders, and multi-title authors who want a dedicated editorial partner from initial idea through series publication.',
        deliverables: [
          'Confidential ghostwriting and manuscript development grounded in structured interviews and research',
          'Developmental editing, copyediting, and multi-pass proofreading preserving the author’s authentic voice',
          'Cohesive book cover design systems and interior layouts adaptable across titles or book series',
          'Complete Kindle, ePub, and print-on-demand technical preparation for every release',
          'Coordinated launch artwork, mockups, and publishing rollout support under Richson Creatives',
        ],
        processDepth:
          'Structured chapter-by-chapter drafting milestones with direct editorial reviews, ensuring intellectual rigour, voice authenticity, and dependable release timelines.',
        clientOutcome:
          'Your expertise translated into authoritative published books and series that strengthen your institutional and personal legacy.',
      },
    ],
  },
  {
    id: 'technical-engine',
    number: '03',
    title: 'Web Design & Infrastructure',
    subtitle: 'The Technical Engine',
    overview:
      'Custom websites, commerce platforms, client portals, and dependable technical infrastructure engineered for clarity, speed, and long-term reliability.',
    packages: [
      {
        id: 'technical-essential-web',
        engineId: 'technical-engine',
        engineNumber: '03',
        engineName: 'Web Design & Infrastructure',
        engineSubtitle: 'The Technical Engine',
        name: 'Essential Web & Presence Build',
        tierLabel: 'Custom Studio Website',
        positioning:
          'Engineered for businesses, institutions, executives, and authors needing an authoritative, fast, mobile-first web presence that converts visitors into inquiries.',
        deliverables: [
          'Custom UI/UX architecture and responsive website build tailored to desktop, tablet, and mobile',
          'Clear content hierarchy, search metadata foundations, and semantic performance optimization',
          'Foundational website setup, SSL/HTTPS readiness, and core security configuration',
          'Clean inquiry, contact, and WhatsApp pathways wired directly to your studio or sales team',
          'Cross-device quality assurance and structured deployment handover',
        ],
        processDepth:
          'Follows information architecture mapping, custom interface design, clean front-end engineering, and multi-device testing before launch.',
        clientOutcome:
          'A credible, modern digital flagship that represents your organisation accurately and makes it effortless for prospective clients to reach you.',
      },
      {
        id: 'technical-commerce-portals-growth',
        engineId: 'technical-engine',
        engineNumber: '03',
        engineName: 'Web Design & Infrastructure',
        engineSubtitle: 'The Technical Engine',
        name: 'Commerce, Portals & Growth Build',
        tierLabel: 'Transactable Platforms & Flows',
        positioning:
          'Designed for organisations ready to transact online, streamline client onboarding, or run structured enrolment, catalog, and payment workflows.',
        deliverables: [
          'Everything included in Essential Web & Presence Build (custom UI/UX, responsive build, security readiness, contact integration)',
          'E-commerce storefront architecture or structured digital library & catalogue presentation',
          'Custom client portals, resource hubs, or institutional programme enrolment journeys',
          'Structured project inquiry, invoice request, and online payment checkout integration',
          'Performance tuning, analytics readiness, and staff handover documentation',
        ],
        processDepth:
          'Unites brand-aligned interface design with practical workflow engineering, end-to-end form testing, and live transaction verification prior to release.',
        clientOutcome:
          'A revenue-capable digital platform that reduces manual back-and-forth and serves local and international clients smoothly around the clock.',
      },
      {
        id: 'technical-managed-web-it',
        engineId: 'technical-engine',
        engineNumber: '03',
        engineName: 'Web Design & Infrastructure',
        engineSubtitle: 'The Technical Engine',
        name: 'Managed Web & IT Infrastructure Partnership',
        tierLabel: 'Ongoing Care & Systems Support',
        positioning:
          'Tailored for organisations seeking dependable continuity across their websites, networks, cloud document systems, and operational workstations.',
        deliverables: [
          'Ongoing website management, content updates, uptime monitoring, and security care',
          'Scheduled backups, software update discipline, and performance maintenance',
          'Practical IT systems support, workstation care, and network stability guidance',
          'Cloud document retrieval structure, access control hygiene, and disaster recovery planning',
          'Direct technical advisory backed by seven years of enterprise systems administration experience',
        ],
        processDepth:
          'Delivers proactive maintenance routines, documented change logs, and direct human technical response rather than reactive troubleshooting.',
        clientOutcome:
          'Operational peace of mind — your website, files, and workplace systems stay secure, documented, and dependable as your organisation grows.',
      },
    ],
  },
  {
    id: 'amplification-engine',
    number: '04',
    title: 'Social Media & Presence',
    subtitle: 'The Amplification Engine',
    overview:
      'Consistent, design-led digital presence and campaign execution that keeps your organisation recognisable across every platform that matters.',
    packages: [
      {
        id: 'amplification-brand-presence',
        engineId: 'amplification-engine',
        engineNumber: '04',
        engineName: 'Social Media & Presence',
        engineSubtitle: 'The Amplification Engine',
        name: 'Brand Presence',
        tierLabel: 'Consistent Channel Execution',
        positioning:
          'Built for businesses, authors, and institutions seeking an organised, visually cohesive presence on their core social platforms.',
        deliverables: [
          'Structured social media management across agreed primary platforms',
          'Clear content strategy built around focused messaging pillars and monthly content calendars',
          'Custom platform branding covering profile visuals, headers, highlights, and bio structure',
          'On-brand campaign visuals and reusable graphic templates matching your core identity',
          'Pre-publication approval workflow so every post meets organisational standards',
        ],
        processDepth:
          'Establishes channel architecture and visual templates first, then runs on a disciplined monthly calendar with transparent sign-off before scheduling.',
        clientOutcome:
          'A reliable, polished digital presence that looks like it belongs to the same credible organisation as your website, books, and corporate stationery.',
      },
      {
        id: 'amplification-brand-growth',
        engineId: 'amplification-engine',
        engineNumber: '04',
        engineName: 'Social Media & Presence',
        engineSubtitle: 'The Amplification Engine',
        name: 'Brand Growth',
        tierLabel: 'Campaigns & Audience Momentum',
        positioning:
          'Structured for organisations actively launching offers, events, or titles and seeking stronger audience engagement and visual campaign momentum.',
        deliverables: [
          'Everything included in Brand Presence (management, content strategy & calendars, platform branding, campaign visuals)',
          'Expanded thematic campaign concepts engineered for product drops, book launches, and events',
          'High-impact promotional visual series, carousel narratives, and short-form copy',
          'Ongoing channel performance review and monthly content refinement for stronger reach',
          'Structured monthly activity reporting documenting output and audience traction',
        ],
        processDepth:
          'Pairs disciplined creative production with monthly retrospective reviews so messaging, visual hooks, and publishing cadence sharpen every cycle.',
        clientOutcome:
          'Stronger audience recognition, sharper campaign conversion, and measurable momentum across priority digital channels.',
      },
      {
        id: 'amplification-integrated-partnership',
        engineId: 'amplification-engine',
        engineNumber: '04',
        engineName: 'Social Media & Presence',
        engineSubtitle: 'The Amplification Engine',
        name: 'Integrated Brand Partnership',
        tierLabel: 'Multi-Channel Strategic Alignment',
        positioning:
          'Created for multi-initiative organisations and leaders running concurrent brand, publishing, web, and institutional campaigns under one coordinated voice.',
        deliverables: [
          'Coordinated multi-channel strategy aligning social channels with website, print, and launch calendars',
          'Master editorial & promotional content calendars spanning quarterly initiatives',
          'Bespoke campaign visual systems and executive communications graphics',
          'Ongoing brand alignment and cross-channel creative supervision across every initiative',
          'Dedicated monthly strategic reviews and executive communication summaries',
        ],
        processDepth:
          'Operates as an embedded amplification arm integrated directly with your brand, publishing, and web roadmap — zero silos or mixed messaging.',
        clientOutcome:
          'Unified market authority where every announcement, publication, and digital touchpoint reinforces the same unmistakable brand narrative.',
      },
    ],
  },
];

export const ALL_PACKAGES: PackageTier[] = PACKAGE_ENGINES.flatMap(
  (engine) => engine.packages
);
