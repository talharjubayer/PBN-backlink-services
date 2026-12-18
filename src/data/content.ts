export type TierId = 'starter' | 'growth' | 'authority' | 'volume';

export interface PricingTier {
  id: Exclude<TierId, 'volume'>;
  name: string;
  tagline: string;
  pricePerLink: number;
  domainRating: string;
  verifiedTraffic: string;
  turnaround: string;
  contentWritingLabel: string;
  contentWritingIncluded: boolean;
  popular?: boolean;
  features: string[];
  ctaLabel: string;
}

export type PublisherNiche =
  | 'Gaming'
  | 'Finance'
  | 'Tech'
  | 'Business & SaaS'
  | 'Lifestyle';

export interface PublisherSample {
  id: string;
  code: string;
  featured?: boolean;
  featuredRank?: number;
  niche: PublisherNiche;
  nicheLabel?: string;
  editorialFocus: string;
  sampleTopic: string;
  tier: Exclude<TierId, 'volume'>;
  dr: number;
  drLabel?: string;
  monthlyTrafficNum: number;
  monthlyTraffic: string;
  domainAgeYears: number;
  domainAge: string;
  hostingProfile: string;
  outboundCap: string;
  formats: string;
  turnaround: string;
  price: number;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  bullets?: string[];
}

export interface TestimonialItem {
  quote: string;
  name: string;
  role: string;
  company: string;
}

export interface BlogArticle {
  id: string;
  title: string;
  date: string;
  readTime: string;
  category: string;
  excerpt: string;
  paragraphs: string[];
}

export const BRAND = {
  name: 'Meridian Links',
  email: 'team@meridianlinks.com',
  hours: 'Mon–Fri · 9:00 AM – 6:00 PM EST',
  address: '440 N Barranca Ave, Covina, CA 91723',
  phone: '+1 (212) 555-0194',
  guaranteeMonths: 12,
};

export const IMAGES = {
  editorialVetting: '/src/assets/images/editorial_vetting_studio_1797602198174.jpg',
  regulatedStadium: '/src/assets/images/regulated_verticals_stadium_1797602197688.jpg',
  infrastructure: '/src/assets/images/footprint_safe_infrastructure_1797602199215.jpg',
};

export const HERO_STATS = [
  { value: '1,000+', label: 'PBN backlinks placed' },
  { value: '5+ yr', label: 'avg. domain age' },
  { value: '100%', label: 'unique hosting / IP' },
  { value: '4–10 day', label: 'average turnaround' },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'starter',
    name: 'Starter',
    tagline: 'Good for testing quality on 1–3 links',
    pricePerLink: 30,
    domainRating: 'DR 30+',
    verifiedTraffic: '30 PBN Backlinks',
    turnaround: '7–10 business days',
    contentWritingLabel: 'Included',
    contentWritingIncluded: false,
    features: [
      'DR 30+ publisher sites',
      '30 PBN Backlinks',
      'PBN and sidebar',
      '7–10 business day turnaround',
      'Content writing available',
    ],
    ctaLabel: 'Order Starter',
  },
  {
    id: 'growth',
    name: 'Growth',
    tagline: 'Best balance of authority and price',
    pricePerLink: 100,
    domainRating: 'DR 30+',
    verifiedTraffic: '100 PBN Backlinks',
    turnaround: '5–7 business days',
    contentWritingLabel: 'Included',
    contentWritingIncluded: true,
    popular: true,
    features: [
      'DR 30+ publisher sites',
      '100 PBN Backlinks',
      'PBN and sidebar',
      '5–7 business day turnaround',
      'Free content writing included',
      'Priority publisher matching',
    ],
    ctaLabel: 'Order Growth',
  },
  {
    id: 'authority',
    name: 'Authority',
    tagline: 'For competitive, high-value keywords',
    pricePerLink: 200,
    domainRating: 'DR 30+',
    verifiedTraffic: '300 PBN Backlinks Mix Domain',
    turnaround: '4–6 business days',
    contentWritingLabel: 'Included',
    contentWritingIncluded: true,
    features: [
      'DR 30+ publisher sites',
      '300 PBN Backlinks Mix Domain',
      'PBN and sidebar',
      '4–6 business day turnaround',
      'Free content writing included',
      'Dedicated account contact',
    ],
    ctaLabel: 'Order Authority',
  },
];

export const PUBLISHER_SAMPLES: PublisherSample[] = [
  {
    id: 'pub-01',
    code: 'ML-GM-104',
    featured: true,
    featuredRank: 1,
    niche: 'Gaming',
    nicheLabel: 'EDU',
    editorialFocus: 'Edu Domain PBN Backlinks',
    sampleTopic: 'State-by-state NFL wagering volume and operator licensing trends',
    tier: 'starter',
    dr: 35,
    drLabel: '30+',
    monthlyTrafficNum: 21400,
    monthlyTraffic: '50 PBN',
    domainAgeYears: 8,
    domainAge: 'Available',
    hostingProfile: 'Dedicated US C-Class (ASN 20473)',
    outboundCap: 'Max 2 commercial links / mo',
    formats: 'Guestpost & PBN · Homepage Links',
    turnaround: '5 days',
    price: 50,
  },
  {
    id: 'pub-02',
    code: 'ML-GM-118',
    featured: true,
    featuredRank: 7,
    niche: 'Gaming',
    nicheLabel: 'BR',
    editorialFocus: 'Brazil Domain PBN Backlinks',
    sampleTopic: 'Midwest college basketball tournament analytics & mobile betting UX',
    tier: 'starter',
    dr: 35,
    drLabel: '30+',
    monthlyTrafficNum: 4650,
    monthlyTraffic: '50 PBN',
    domainAgeYears: 6,
    domainAge: 'Available',
    hostingProfile: 'Isolated Cloud VPS (ASN 14061)',
    outboundCap: 'Max 3 commercial links / mo',
    formats: 'Guestpost & PBN · Homepage Links',
    turnaround: '5 days',
    price: 50,
  },
  {
    id: 'pub-03',
    code: 'ML-GM-142',
    featured: true,
    featuredRank: 10,
    niche: 'Gaming',
    nicheLabel: 'EU',
    editorialFocus: 'European Domain PBN Backlinks',
    sampleTopic: 'How regulated payment rails speed up verified player withdrawals',
    tier: 'starter',
    dr: 35,
    drLabel: '30+',
    monthlyTrafficNum: 1280,
    monthlyTraffic: '50 PBN',
    domainAgeYears: 5,
    domainAge: 'Available',
    hostingProfile: 'Unique Shared Host (ASN 46606)',
    outboundCap: 'Max 3 commercial links / mo',
    formats: 'Guestpost & PBN · Homepage Links',
    turnaround: '5 days',
    price: 50,
  },
  {
    id: 'pub-04',
    code: 'ML-FN-201',
    featured: true,
    featuredRank: 3,
    niche: 'Finance',
    nicheLabel: 'Co.uk',
    editorialFocus: 'Co.uk Domain PBN Backlinks',
    sampleTopic: 'Comparing high-yield treasury accounts for small-business reserves',
    tier: 'starter',
    dr: 35,
    drLabel: '30+',
    monthlyTrafficNum: 16900,
    monthlyTraffic: '50 PBN',
    domainAgeYears: 9,
    domainAge: 'Available',
    hostingProfile: 'Private Bare-Metal (ASN 63949)',
    outboundCap: 'Max 2 commercial links / mo',
    formats: 'Guestpost & PBN · Homepage Links',
    turnaround: '5 days',
    price: 50,
  },
  {
    id: 'pub-05',
    code: 'ML-FN-219',
    featured: true,
    featuredRank: 6,
    niche: 'Finance',
    nicheLabel: 'CA',
    editorialFocus: 'Canada Domain PBN Backlinks',
    sampleTopic: 'Multi-state payroll withholding checklists for remote teams',
    tier: 'starter',
    dr: 35,
    drLabel: '30+',
    monthlyTrafficNum: 6200,
    monthlyTraffic: '50 PBN',
    domainAgeYears: 7,
    domainAge: 'Available',
    hostingProfile: 'Isolated Cloud VPS (ASN 16509)',
    outboundCap: 'Max 3 commercial links / mo',
    formats: 'Guestpost & PBN · Homepage Links',
    turnaround: '5 days',
    price: 50,
  },
  {
    id: 'pub-06',
    code: 'ML-FN-244',
    featured: true,
    featuredRank: 9,
    niche: 'Finance',
    nicheLabel: 'BET TLD',
    editorialFocus: 'BET TLD Domain PBN Backlinks',
    sampleTopic: 'Understanding fixed-rate refinancing costs in a shifting market',
    tier: 'starter',
    dr: 35,
    drLabel: '30+',
    monthlyTrafficNum: 940,
    monthlyTraffic: '50 PBN',
    domainAgeYears: 5,
    domainAge: 'Available',
    hostingProfile: 'Unique C-Class Host (ASN 398101)',
    outboundCap: 'Max 3 commercial links / mo',
    formats: 'Guestpost & PBN · Homepage Links',
    turnaround: '5 days',
    price: 50,
  },
  {
    id: 'pub-07',
    code: 'ML-TC-307',
    featured: true,
    featuredRank: 2,
    niche: 'Tech',
    nicheLabel: 'US',
    editorialFocus: 'US Domain PBN Backlinks',
    sampleTopic: 'Zero-trust network segmentation lessons from mid-market rollouts',
    tier: 'starter',
    dr: 35,
    drLabel: '30+',
    monthlyTrafficNum: 28500,
    monthlyTraffic: '50 PBN',
    domainAgeYears: 10,
    domainAge: 'Available',
    hostingProfile: 'Private Bare-Metal (ASN 24940)',
    outboundCap: 'Max 2 commercial links / mo',
    formats: 'Guestpost & PBN · Homepage Links',
    turnaround: '5 days',
    price: 50,
  },
  {
    id: 'pub-08',
    code: 'ML-TC-325',
    featured: true,
    featuredRank: 8,
    niche: 'Tech',
    nicheLabel: 'CASINO TLD',
    editorialFocus: 'Casino TLD PBN Backlinks',
    sampleTopic: 'Wi-Fi 7 mesh throughput benchmarks across multi-story offices',
    tier: 'starter',
    dr: 35,
    drLabel: '30+',
    monthlyTrafficNum: 3850,
    monthlyTraffic: '50 PBN',
    domainAgeYears: 6,
    domainAge: 'Available',
    hostingProfile: 'Isolated Cloud VPS (ASN 15169)',
    outboundCap: 'Max 3 commercial links / mo',
    formats: 'Guestpost & PBN · Homepage Links',
    turnaround: '5 days',
    price: 50,
  },
  {
    id: 'pub-09',
    code: 'ML-TC-351',
    featured: true,
    featuredRank: 12,
    niche: 'Tech',
    nicheLabel: 'CBD & Vape',
    editorialFocus: 'CBD & Vape PBN Backlinks',
    sampleTopic: 'Diagnosing Core Web Vitals regressions on content-heavy sites',
    tier: 'starter',
    dr: 35,
    drLabel: '30+',
    monthlyTrafficNum: 780,
    monthlyTraffic: '60 PBN',
    domainAgeYears: 5,
    domainAge: 'Available',
    hostingProfile: 'Dedicated Shared Node (ASN 26496)',
    outboundCap: 'Max 3 commercial links / mo',
    formats: 'Guestpost & PBN · Homepage Links',
    turnaround: '5 days',
    price: 60,
  },
  {
    id: 'pub-10',
    code: 'ML-BS-408',
    featured: true,
    featuredRank: 4,
    niche: 'Business & SaaS',
    nicheLabel: 'DE',
    editorialFocus: 'German Domain PBN Backlinks',
    sampleTopic: 'Attribution modeling mistakes high-velocity sales teams fix first',
    tier: 'starter',
    dr: 35,
    drLabel: '30+',
    monthlyTrafficNum: 13200,
    monthlyTraffic: '50 PBN',
    domainAgeYears: 8,
    domainAge: 'Available',
    hostingProfile: 'Dedicated US C-Class (ASN 36352)',
    outboundCap: 'Max 2 commercial links / mo',
    formats: 'Guestpost & PBN · Homepage Links',
    turnaround: '5 days',
    price: 50,
  },
  {
    id: 'pub-11',
    code: 'ML-BS-422',
    featured: true,
    featuredRank: 5,
    niche: 'Business & SaaS',
    nicheLabel: 'ID',
    editorialFocus: 'ID Domain PBN Backlinks',
    sampleTopic: 'How mid-size marketing teams audit vendor performance quarterly',
    tier: 'starter',
    dr: 35,
    drLabel: '30+',
    monthlyTrafficNum: 7400,
    monthlyTraffic: '50 PBN',
    domainAgeYears: 7,
    domainAge: 'Available',
    hostingProfile: 'Isolated Cloud VPS (ASN 8075)',
    outboundCap: 'Max 3 commercial links / mo',
    formats: 'Guestpost & PBN · Homepage Links',
    turnaround: '5 days',
    price: 50,
  },
  {
    id: 'pub-12',
    code: 'ML-LS-509',
    featured: true,
    featuredRank: 11,
    niche: 'Lifestyle',
    nicheLabel: 'KR',
    editorialFocus: 'Korea Domain PBN Backlinks',
    sampleTopic: 'Energy-efficient insulation upgrades that cut winter utility bills',
    tier: 'starter',
    dr: 35,
    drLabel: '30+',
    monthlyTrafficNum: 1450,
    monthlyTraffic: '30 PBN',
    domainAgeYears: 6,
    domainAge: 'Available',
    hostingProfile: 'Unique Shared Host (ASN 32475)',
    outboundCap: 'Max 3 commercial links / mo',
    formats: 'Guestpost & PBN · Homepage Links',
    turnaround: '5 days',
    price: 30,
  },
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Pick your package or site',
    description:
      'Choose a pricing tier below, or browse individual vetted sites by niche, traffic, and authority.',
  },
  {
    number: '02',
    title: 'Submit or request content',
    description:
      'Provide your own article, or let our writers create content matched to the publisher’s editorial guidelines.',
  },
  {
    number: '03',
    title: 'We place it, you get the live URL',
    description:
      'We handle submission and publisher approval. You receive the live URL, typically within 4–10 business days.',
  },
];

export const WHY_PILLARS = [
  {
    title: 'Verified traffic',
    description:
      'Every listed site’s traffic and authority is checked independently, not self-reported.',
  },
  {
    title: 'Transparent pricing',
    description:
      'See the exact price before you order. No “contact us” runaround.',
  },
  {
    title: 'Footprint-safe PBN hosting',
    description:
      'Every domain runs on its own hosting account, IP range, and theme — no shared servers or templated patterns.',
  },
  {
    title: 'Replacement guarantee',
    description:
      'If a link is removed within 12 months, we replace or refund it.',
  },
];

export const GAMING_VERTICAL_POINTS = [
  {
    title: 'No editorial gatekeeping',
    description:
      'Finance, lifestyle, and news publishers largely won’t link to gambling brands. PBN placements sidestep that gatekeeping entirely.',
  },
  {
    title: 'State-by-state targeting',
    description:
      'Content and anchor placement can be tailored to the specific states where your operator license is active.',
  },
  {
    title: 'Faster authority building',
    description:
      'Sports betting and casino keywords are some of the most contested in search. PBN links build domain authority without a multi-year outreach campaign.',
  },
  {
    title: 'Built to work alongside compliance',
    description:
      'Links complement, never replace, the responsible-gambling disclosures and state ad rules your compliance team already tracks. We only place links for properly licensed operators.',
  },
];

export const PROS_CONS_ROWS = [
  {
    pro: 'Full control over anchor text, placement, and timing — no waiting on publisher approval',
    con: 'Carries real risk of a Google penalty if the network shares hosting, IPs, or templated content',
  },
  {
    pro: 'Can move rankings faster than earned or outreach links for competitive keywords',
    con: 'Not endorsed by Google’s Webmaster Guidelines — technically against their terms of service',
  },
  {
    pro: 'Content and context are entirely up to you, not filtered through a publisher’s editorial calendar',
    con: 'Quality varies enormously between providers; the “PBN” label alone says nothing about safety',
  },
  {
    pro: 'Pricing is predictable and scales linearly, unlike outreach labor costs',
    con: 'Requires ongoing investment in footprint hygiene (unique hosting, IP diversity, aged domains) to stay effective',
  },
  {
    pro: 'Works well in niches where earned links are hard to get organically (affiliate, casino, CBD, and similar)',
    con: 'Detection risk grows as automated footprint-analysis tools get better at spotting shared patterns',
  },
  {
    pro: 'No dependency on cold outreach acceptance rates or relationship-building with publishers',
    con: 'Losing a domain (expired, deindexed, deplatformed) can mean losing the link with no warning',
  },
  {
    pro: 'Can be scaled up or down quickly to match budget and campaign timing',
    con: 'Easy to over-optimize anchor text without experienced oversight, which can look unnatural',
  },
  {
    pro: 'Every placement can be chosen for exact topical relevance to your niche',
    con: 'Can create a false sense of security if traffic and authority numbers aren’t independently verified',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      'I’ve been burned by cheap link sellers before. This is the first time the traffic numbers I was shown actually matched what I saw after the link went live.',
    name: 'Daniel Kowalski',
    role: 'Head of Organic Growth',
    company: 'Northstar Comparison Media',
  },
  {
    quote:
      'Ordered five placements in my first month. All published, all on relevant sites, exactly as described.',
    name: 'Rachel Benitez',
    role: 'Founder',
    company: 'Crestline Digital Publishing',
  },
  {
    quote:
      'The pricing table alone saved me an hour of back-and-forth emails with other providers.',
    name: 'Marcus Thornton',
    role: 'SEO Director',
    company: 'Fairway Interactive',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'accept-gambling-casino-igaming',
    question: 'Do you accept gambling, casino, and iGaming websites?',
    answer:
      'Yes. All placements in this package—both guest posts and PBNs—are hosted on casino-friendly domains. Unlike general outreach where most publishers reject iGaming links, these sites explicitly allow gambling, sports betting, and crypto-casino URLs without risking link removal.',
  },
  {
    id: 'exact-match-anchor-text',
    question: 'Is it safe to use exact-match anchor text for casino backlinks?',
    answer:
      'Using 100% exact-match anchors (e.g., "best online casino" or "crypto slots") across every link can trigger over-optimization penalties, especially in strict niches like iGaming. While we support exact-match keywords for targeted ranking boosts, we recommend keeping exact-match anchors to 15%–25% of your order and blending the rest with branded, partial-match, and generic anchors for a natural link profile.',
  },
  {
    id: 'guest-posts-vs-pbn-difference',
    question: 'What is the difference between Casino Guest Posts and Casino PBN Backlinks?',
    answer: '',
    bullets: [
      'Casino Guest Posts: Links placed inside newly written articles on established, real-traffic websites with active readerships. They provide long-term authority, referral traffic, and strong trust signals.',
      'Casino PBN (Private Blog Network) Backlinks: Links placed on aged, high-metric domains controlled exclusively for SEO power. They offer faster ranking movement, full control over exact-match anchor placement, and high Domain Authority/Rating (DA/DR) juice.',
    ],
  },
  {
    id: 'guest-posts-or-pbns',
    question: 'Should I choose Guest Posts or PBNs for my casino site?',
    answer: 'For the best results, use a hybrid approach:',
    bullets: [
      'Use Guest Posts to build foundational trust, domain authority, and natural anchor diversity.',
      'Use PBN Backlinks to push competitive, high-difficulty money keywords using exact-match or partial-match anchors.',
    ],
  },
  {
    id: 'permanent-and-dofollow',
    question: 'Are the links permanent and Do-Follow?',
    answer:
      'Yes. Every guest post and PBN placement is 100% Do-Follow and permanent. You receive full link equity directly to your target money pages or inner category URLs.',
  },
  {
    id: 'urls-and-keywords-per-order',
    question: 'How many URLs and keywords can I submit per order?',
    answer:
      'You can distribute your order across multiple target pages (such as your homepage, specific game categories, or review pages) and provide a mix of exact-match, partial-match, and branded keywords to maintain a balanced anchor ratio.',
  },
  {
    id: 'content-writing-included',
    question: 'Will you write the content for the guest posts and PBNs?',
    answer:
      'Yes. Each placement includes unique, niche-relevant iGaming content written specifically around your target keywords so your exact-match anchors blend naturally within the article.',
  },
  {
    id: 'ranking-improvement-timeline',
    question: 'How long does it take to see ranking improvements in the casino niche?',
    answer:
      'Because iGaming is highly competitive, initial indexing and movement typically appear within 2 to 4 weeks, with full ranking impact settling between 6 to 10 weeks depending on keyword difficulty and your site’s existing authority.',
  },
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'verify-organic-traffic',
    title: 'How to Verify Organic Traffic Before Buying Any Backlink',
    date: 'November 14, 2026',
    readTime: '5 min read',
    category: 'Vetting & Audits',
    excerpt:
      'Inflated DR scores are easy to fake with redirect chains. Here is our five-point checklist for verifying genuine search visibility.',
    paragraphs: [
      'Third-party authority scores like Domain Rating (DR) were never meant to be evaluated in isolation. Cheap link brokers regularly point thousands of automated spam links or expired 301 redirects at an empty domain to push DR past 50 within weeks.',
      'Before approving any domain for our private inventory, our team checks six months of non-branded organic keyword movement, verifies that ranking pages match the primary niche of the domain, and audits referring domains for link-farm patterns.',
      'When evaluating any publisher list—ours or another vendor’s—always inspect traffic consistency over 12 months, look for sudden cliff drops following core updates, and confirm that existing outbound links sit naturally inside well-edited articles rather than orphan sidebars.',
    ],
  },
  {
    id: 'footprint-hygiene-2026',
    title: 'Footprint Hygiene: Hosting, ASN Diversity, and Editorial Cadence',
    date: 'October 28, 2026',
    readTime: '6 min read',
    category: 'Infrastructure',
    excerpt:
      'Why cheap shared PBNs get deindexed together, and what real infrastructure isolation requires at scale.',
    paragraphs: [
      'The single biggest risk in private blog networks is operational laziness. Reusing the same registrar account, nameservers, WordPress theme stack, or C-class hosting block leaves obvious clusters that automated crawlers flag quickly.',
      'Every site in the Meridian Links network runs on an isolated hosting environment with distinct IP ranges, unique editorial templates, and genuine non-commercial articles published alongside client placements.',
      'Equally important is outbound link velocity: domains that suddenly publish dozens of commercial exact-match anchors in a single month lose credibility fast. Capping outbound slots protects both the domain and every buyer linked from it.',
    ],
  },
  {
    id: 'regulated-gaming-seo',
    title: 'Link Acquisition for Licensed US Sports Betting Operators',
    date: 'October 9, 2026',
    readTime: '4 min read',
    category: 'Regulated Verticals',
    excerpt:
      'Navigating state-by-state SEO competition when mainstream media outlets decline gambling placements.',
    paragraphs: [
      'As regulated online sportsbooks expand across US states, organic search CPCs routinely exceed $40 per click. Yet traditional digital PR rarely produces followed links to licensed wagering pages because legacy publications maintain blanket anti-gambling editorial policies.',
      'Private aged domains with genuine sports commentary and regional readership give licensed operators a predictable way to build topical authority around state-specific bonus, odds, and compliance guides.',
      'Every campaign in regulated gaming should pair measured anchor-text ratios with strict compliance disclosures on target landing pages so organic growth supports—never undermines—state regulatory standards.',
    ],
  },
];
