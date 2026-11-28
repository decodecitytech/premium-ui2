export interface ProjectItem {
  slug: string;
  name: string;
  date: string;
  service: string;
  industry: string;
  summary: string;
  image: string;
  galleryImages: [string, string];
  featured?: boolean;
  heroTitle: string;
  client: string;
  timeline: string;
  deliverables: string[];
  metrics: { label: string; value: string }[];
  challenge: string;
  solution: string;
  outcome: string;
}

export interface ServiceItem {
  number: string;
  slug: string;
  title: string;
  shortDesc: string;
  tags: string[];
  image: string;
  overview: string;
  processSteps: { step: string; title: string; detail: string }[];
  deliverables: string[];
}

export interface PricingTier {
  id: string;
  name: string;
  description: string;
  price: string;
  cadence: string;
  featured: boolean;
  features: string[];
}

export interface ClientStory {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  image: string;
  logoVariant: number;
  metrics: { value: string; label: string }[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface BlogPost {
  slug: string;
  category: string;
  readTime: string;
  date: string;
  title: string;
  excerpt: string;
  author: { name: string; role: string; image: string };
  image: string;
  featured?: boolean;
  sections: { heading: string; body: string }[];
}

export interface CareerRole {
  slug: string;
  title: string;
  department: string;
  location: string;
  type: string;
  compensation: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
}

export const BRAND = {
  name: "Vektor",
  wordmark: "VEKTOR",
  handle: "@VEKTORSTUDIO",
  motto: "CREATE. INNOVATE. ELEVATE.",
  email: "hello@vektor.studio",
  phone: "+1 (212) 555-0194",
  address: "42 Crosby Street, SoHo, New York & Talstrasse 82, Zurich",
  founder: {
    name: "Julian Mercer",
    role: "FOUNDER & PRINCIPAL",
    image: "/images/founder.jpg",
  },
  year: "©2026",
};

export const HERO_CAPABILITIES = [
  "BRAND STRATEGY",
  "VISUAL IDENTITY",
  "WEB DESIGN",
  "WEB DEVELOPMENT",
  "DIGITAL EXPERIENCES",
];

export const ABOUT_STATS = [
  { label: "Projects Delivered", value: "24+" },
  { label: "Clients Served", value: "15+" },
  { label: "Years of Experience", value: "10+" },
  { label: "Awards Won", value: "8+" },
];

export const TICKER_WORDS = ["THINK", "CREATE", "ELEVATE", "IMPACT"];

export const PROJECTS: ProjectItem[] = [
  {
    slug: "meridian",
    name: "Meridian",
    date: "AUG 18, 2025",
    service: "Brand Identity & Web Design",
    industry: "Fintech",
    summary:
      "Institutional treasury infrastructure reframed with smoked-glass modularity, crisp numeric hierarchy, and sub-second product storytelling.",
    image: "/images/project-1.jpg",
    galleryImages: ["/images/blog-1.jpg", "/images/service-1.jpg"],
    featured: true,
    heroTitle: "Architectural precision for global institutional treasury.",
    client: "Meridian Financial Systems",
    timeline: "10 Weeks",
    deliverables: [
      "Brand Positioning",
      "Visual Identity System",
      "Next.js Marketing Flagship",
      "Interactive Product Demos",
    ],
    metrics: [
      { value: "+68%", label: "Enterprise Demo Conversion" },
      { value: "3.2×", label: "Organic Brand Reach" },
      { value: "42ms", label: "Global Edge Response" },
    ],
    challenge:
      "Meridian needed to transition from an opaque legacy liquidity tool into an unmistakable category leader trusted by CFOs and sovereign asset managers.",
    solution:
      "We engineered an obsidian and vermilion visual language inspired by architectural prisms, pairing strict Geist Mono telemetry with serene editorial pacing.",
    outcome:
      "Within 90 days of launch, inbound enterprise pipeline rose 68% while sales cycle friction dropped sharply across North American and European desks.",
  },
  {
    slug: "kinetix",
    name: "Kinetix",
    date: "SEP 04, 2025",
    service: "Brand Strategy & Digital Identity",
    industry: "Fintech",
    summary:
      "Cross-border settlement rails reimagined through tactile hardware-inspired geometry, sharp Swiss grids, and fluid scroll choreography.",
    image: "/images/project-2.jpg",
    galleryImages: ["/images/project-5.jpg", "/images/blog-2.jpg"],
    featured: true,
    heroTitle: "Tactile clarity for real-time cross-border settlement.",
    client: "Kinetix Protocol Inc.",
    timeline: "8 Weeks",
    deliverables: [
      "Strategic Narrative",
      "3D Art Direction",
      "Design Token Architecture",
      "Developer Portal UI",
    ],
    metrics: [
      { value: "+47%", label: "Audience Growth" },
      { value: "+63%", label: "Conversion Rate" },
      { value: "99.4", label: "Lighthouse Performance" },
    ],
    challenge:
      "Developers and institutional partners struggled to parse Kinetix's multi-rail settlement guarantees amidst generic crypto-inspired visual noise.",
    solution:
      "Vektor stripped away decorative clutter in favor of matte titanium surfaces, orbital ring metaphors, and interactive proof modules directly in the flagship experience.",
    outcome:
      "Kinetix closed their Series B shortly after rebrand launch, citing unified institutional credibility across investor and developer touchpoints.",
  },
  {
    slug: "orbital",
    name: "Orbital",
    date: "OCT 12, 2025",
    service: "Brand Strategy & Digital Identity",
    industry: "Technology",
    summary:
      "Autonomous spatial compute platform built around an optical ember-sphere identity, kinetic typography, and modular web architecture.",
    image: "/images/project-3.jpg",
    galleryImages: ["/images/service-2.jpg", "/images/project-4.jpg"],
    featured: true,
    heroTitle: "An optical visual system for distributed spatial compute.",
    client: "Orbital Compute Labs",
    timeline: "12 Weeks",
    deliverables: [
      "Category Positioning",
      "Generative Visual Language",
      "Motion & Interaction System",
      "Full-Stack Launch Site",
    ],
    metrics: [
      { value: "+54%", label: "Brand Recall Lift" },
      { value: "2.8×", label: "Qualified Lead Growth" },
      { value: "4m 12s", label: "Avg. Session Engagement" },
    ],
    challenge:
      "Orbital's distributed inference mesh required an iconic visual metaphor capable of communicating real-time energy and precision at scale.",
    solution:
      "We crafted sculptural dark-sphere lighting and a vermilion-tinted motion grammar that scales seamlessly from hero statements down to micro-status indicators.",
    outcome:
      "Developer waitlist signups tripled within three weeks, earning flagship editorial features across leading digital craft publications.",
  },
  {
    slug: "solstice",
    name: "Solstice",
    date: "NOV 02, 2025",
    service: "Visual Identity & Motion",
    industry: "Climate Tech",
    summary:
      "Grid-scale thermal storage leader equipped with a high-contrast editorial identity and interactive telemetry storytelling.",
    image: "/images/project-4.jpg",
    galleryImages: ["/images/service-4.jpg", "/images/blog-5.jpg"],
    featured: false,
    heroTitle: "Turning industrial thermal storage into an iconic climate brand.",
    client: "Solstice Energy Corp",
    timeline: "9 Weeks",
    deliverables: [
      "Identity & Packaging",
      "Motion Guidelines",
      "Investor Narrative Deck",
      "Web Platform",
    ],
    metrics: [
      { value: "+82%", label: "Partner Inquiries" },
      { value: "14", label: "Global Markets Reached" },
      { value: "2.4×", label: "Press Coverage" },
    ],
    challenge:
      "Industrial energy hardware rarely feels human or urgent; Solstice wanted a distinct cultural voice ahead of utility procurement cycles.",
    solution:
      "We anchored the brand in solar heat arcs, disciplined Swiss tables, and scroll-triggered energy flow diagrams.",
    outcome:
      "Secured three landmark municipal partnerships within two quarters of the global rebrand.",
  },
  {
    slug: "monolith",
    name: "Monolith",
    date: "DEC 08, 2025",
    service: "Web Design & Systems",
    industry: "AI Infrastructure",
    summary:
      "Deterministic evaluation infrastructure paired with an obsidian wave design system and live benchmark explorers.",
    image: "/images/project-5.jpg",
    galleryImages: ["/images/career-desk.jpg", "/images/blog-3.jpg"],
    featured: false,
    heroTitle: "Architectural clarity for deterministic model evaluation.",
    client: "Monolith AI",
    timeline: "7 Weeks",
    deliverables: [
      "Design System Tokens",
      "Interactive Docs Experience",
      "Brand Typography",
      "Marketing Website",
    ],
    metrics: [
      { value: "+91%", label: "Docs Activation" },
      { value: "3.5×", label: "SDK Downloads" },
      { value: "0.4s", label: "First Contentful Paint" },
    ],
    challenge:
      "Engineering leaders demanded instant proof and zero marketing fluff when evaluating enterprise guardrails.",
    solution:
      "We designed a strict grid-bound interface where technical specs, live latency metrics, and visual restraint command immediate trust.",
    outcome:
      "Adopted as the reference standard across over 400 enterprise AI safety teams.",
  },
  {
    slug: "vesper",
    name: "Vesper",
    date: "JAN 19, 2026",
    service: "Brand Architecture & Web",
    industry: "Acoustic Hardware",
    summary:
      "Reference-grade studio monitors showcased through tactile wave visuals and sculpted spatial product pages.",
    image: "/images/project-6.jpg",
    galleryImages: ["/images/studio-dual.jpg", "/images/service-3.jpg"],
    featured: false,
    heroTitle: "Sculptural silence meets acoustic engineering.",
    client: "Vesper Acoustics Zurich",
    timeline: "11 Weeks",
    deliverables: [
      "Art Direction",
      "3D Acoustic Visuals",
      "Direct-to-Studio Flagship",
      "Custom Sound Demos",
    ],
    metrics: [
      { value: "+118%", label: "Pre-Order Velocity" },
      { value: "4.9/5", label: "Studio Buyer Score" },
      { value: "38%", label: "Repeat Collector Rate" },
    ],
    challenge:
      "Selling reference monitors online requires conveying physical weight, timber resonance, and acoustic honesty through glass screens.",
    solution:
      "We fused macro product framing, muted gallery stone tones, and precision scroll-linked specification reveals.",
    outcome:
      "First-batch studio allocation sold out in 48 hours following the flagship digital launch.",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    number: "01.",
    slug: "brand-strategy",
    title: "Brand Strategy",
    shortDesc:
      "Clear positioning, audience insight, and category-defining messaging that give ambitious teams unfair leverage before a single pixel is drawn.",
    tags: [
      "BRAND POSITIONING",
      "AUDIENCE STRATEGY",
      "BRAND MESSAGING",
      "CREATIVE DIRECTION",
    ],
    image: "/images/service-1.jpg",
    overview:
      "Great design collapses without sharp strategic conviction. We partner closely with founders to uncover undeniable category whitespace, sharpen verbal identity, and establish a strategic north star that informs product, growth, and culture.",
    processSteps: [
      {
        step: "01",
        title: "Diagnostic & Category Audit",
        detail:
          "Deep stakeholder interviews, competitive white-space mapping, and perception diagnostics across current touchpoints.",
      },
      {
        step: "02",
        title: "Positioning Architecture",
        detail:
          "Defining the core thesis, strategic pillars, differentiation matrix, and value hierarchy that separate you from lookalikes.",
      },
      {
        step: "03",
        title: "Verbal Identity & Messaging",
        detail:
          "Crafting founder-grade headlines, tone-of-voice rules, manifesto copy, and buyer-stage messaging frameworks.",
      },
    ],
    deliverables: [
      "Category Positioning Blueprint",
      "Competitive Landscape & Whitespace Map",
      "Verbal Identity & Tone Playbook",
      "Executive Narrative & Launch Messaging",
    ],
  },
  {
    number: "02.",
    slug: "motion-interaction",
    title: "Motion & Interaction",
    shortDesc:
      "Purposeful kinetic choreography, GSAP ScrollTrigger narratives, and micro-interactions that turn static interfaces into living systems.",
    tags: [
      "SCROLL CHOREOGRAPHY",
      "KINETIC TYPOGRAPHY",
      "UI MICRO-INTERACTIONS",
      "WEBGL EXPERIENCES",
    ],
    image: "/images/service-2.jpg",
    overview:
      "Motion at Vektor is never ornamental filler—it is spatial grammar. Using GSAP ScrollTrigger, Lenis inertia, and hardware-accelerated CSS transforms, we choreograph tactile rhythms that guide attention and elevate perceived craft.",
    processSteps: [
      {
        step: "01",
        title: "Motion Language Definition",
        detail:
          "Establishing bespoke easing curves, physical weight, stagger timings, and signature hover signatures.",
      },
      {
        step: "02",
        title: "Scroll-Scrubbed Storyboarding",
        detail:
          "Mapping viewport triggers, pinned reveals, and editorial transitions frame-by-frame before engineering.",
      },
      {
        step: "03",
        title: "60fps Production Engineering",
        detail:
          "Implementing reduced-motion accessible animations in Next.js with zero layout shift and buttery smoothness.",
      },
    ],
    deliverables: [
      "Signature Motion Guidelines & Easing Curves",
      "Interactive Prototypes & Storyboards",
      "GSAP / ScrollTrigger Production Builds",
      "Micro-Interaction Component Library",
    ],
  },
  {
    number: "03.",
    slug: "web-design",
    title: "Web Design",
    shortDesc:
      "High-converting flagship websites, modular design systems, and architectural layouts built to command authority from first scroll.",
    tags: [
      "DESIGN SYSTEMS",
      "CONVERSION ARCHITECTURE",
      "EDITORIAL LAYOUTS",
      "RESPONSIVE UI",
    ],
    image: "/images/service-3.jpg",
    overview:
      "Your website is your highest-leverage salesperson, operating globally 24/7. We design and ship bespoke digital flagships that unite Swiss editorial discipline with sharp product storytelling and rapid conversion clarity.",
    processSteps: [
      {
        step: "01",
        title: "Information & Conversion Flow",
        detail:
          "Structuring narrative arcs, proof points, and clear CTAs around how real buyers evaluate and commit.",
      },
      {
        step: "02",
        title: "Art Direction & Visual Systems",
        detail:
          "Pairing expressive display typography, disciplined spacing tokens, and bespoke imagery across breakpoints.",
      },
      {
        step: "03",
        title: "Next.js & Modern Stack Delivery",
        detail:
          "Shipping clean, scalable component code ready for rapid marketing iteration and organic search dominance.",
      },
    ],
    deliverables: [
      "Multi-Page Flagship UI Architecture",
      "Tokenized Responsive Component System",
      "Interactive Proof & Pricing Modules",
      "Production Next.js App Router Codebase",
    ],
  },
  {
    number: "04.",
    slug: "visual-identity",
    title: "Visual Identity",
    shortDesc:
      "Distinctive geometric marks, cohesive typographic hierarchies, and timeless art direction engineered to endure across every medium.",
    tags: [
      "LOGOMARK SYSTEMS",
      "TYPOGRAPHY PAIRING",
      "ART DIRECTION",
      "BRAND GUIDELINES",
    ],
    image: "/images/service-4.jpg",
    overview:
      "We build visual identities that feel inevitable in hindsight—marks with razor-sharp geometry at favicon scale and arresting editorial presence on a billboard or hero canvas.",
    processSteps: [
      {
        step: "01",
        title: "Visual Territory Exploration",
        detail:
          "Testing distinct aesthetic hypotheses across typography, grid discipline, color tension, and material feel.",
      },
      {
        step: "02",
        title: "Mark & System Refinement",
        detail:
          "Optical balancing, lockup construction, color accessibility, and custom grid rules across light and dark modes.",
      },
      {
        step: "03",
        title: "Living Brand Guidelines",
        detail:
          "Comprehensive digital brand books with ready-to-deploy templates for product, social, and investor decks.",
      },
    ],
    deliverables: [
      "Primary & Secondary Logomark Suite",
      "Typography & Color Token Specification",
      "3D & Photographic Art Direction",
      "Interactive Brand Guidelines Portal",
    ],
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "momentum",
    name: "Momentum",
    description:
      "Move faster with dedicated strategy, design, and digital expertise.",
    price: "$3,600",
    cadence: "/Billed monthly",
    featured: false,
    features: [
      "Brand Strategy",
      "Web Design",
      "Development",
      "Motion & Interaction",
      "Unlimited design requests",
      "Up to 2 active projects",
    ],
  },
  {
    id: "full-scale",
    name: "Full Scale",
    description:
      "Transform your brand with complete creative partnership and execution.",
    price: "$7,600",
    cadence: "/Billed monthly",
    featured: true,
    features: [
      "Full Brand Strategy",
      "Branding & Web",
      "Product/UI Design",
      "Development",
      "Motion & Interaction",
      "Priority support",
      "Dedicated partnership",
    ],
  },
];

export const CLIENT_STORIES: ClientStory[] = [
  {
    id: "elena",
    name: "Elena Vance",
    role: "CEO, MERIDIAN",
    company: "Meridian",
    quote:
      "From strategy to execution, Vektor understood exactly what we needed and created an identity that finally matched our ambition.",
    image: "/images/client-1.jpg",
    logoVariant: 3,
    metrics: [
      { value: "+47%", label: "AUDIENCE GROWTH" },
      { value: "+63%", label: "CONVERSION RATE" },
      { value: "3.1×", label: "BRAND REACH" },
    ],
  },
  {
    id: "marcus",
    name: "Marcus Thorne",
    role: "FOUNDER, ORBITAL",
    company: "Orbital",
    quote:
      "Vektor helped us turn a complex idea into a brand that feels clear, confident, and genuinely different. The impact was immediate.",
    image: "/images/client-2.jpg",
    logoVariant: 5,
    metrics: [
      { value: "+54%", label: "BRAND RECALL" },
      { value: "+54%", label: "WEBSITE ENGAGEMENT" },
      { value: "2.8×", label: "LEAD GROWTH" },
    ],
  },
  {
    id: "claire",
    name: "Claire Lin",
    role: "CO-FOUNDER, KINETIX",
    company: "Kinetix",
    quote:
      "Vektor didn't just redesign our brand—they gave us a digital presence that finally feels like us. The difference was immediate.",
    image: "/images/client-3.jpg",
    logoVariant: 0,
    metrics: [
      { value: "+42%", label: "BRAND ENGAGEMENT" },
      { value: "+68%", label: "WEBSITE CONVERSION" },
      { value: "3.2×", label: "DIGITAL GROWTH" },
    ],
  },
];

export const FAQS: FaqItem[] = [
  {
    id: "projects",
    question: "What kind of projects does Vektor take on?",
    answer:
      "We partner with venture-backed startups, modern fintech teams, and ambitious digital brands on brand architecture, visual identity, flagship marketing sites, motion systems, and ongoing design retainers.",
  },
  {
    id: "process",
    question: "How does your creative process work?",
    answer:
      "Every engagement starts with a focused strategic diagnostic to align positioning and conversion goals. From there we move swiftly through art direction, high-craft UI and motion prototyping, and clean production engineering in weekly sprint reviews.",
  },
  {
    id: "cost",
    question: "What does working with Vektor cost?",
    answer:
      "Our flexible monthly studio retainers start at $3,600/mo for Momentum and $7,600/mo for Full Scale partnerships. Custom fixed-scope flagship rebuilds are scoped transparently following our initial discovery audit.",
  },
  {
    id: "timeline",
    question: "How long does a typical project take?",
    answer:
      "Brand identity sprints typically wrap in 4 to 6 weeks, while end-to-end brand plus custom animated Next.js flagship launches take 8 to 12 weeks from kickoff to production deploy.",
  },
  {
    id: "retainers",
    question: "Do you offer ongoing creative partnerships?",
    answer:
      "Yes. Most partners continue on our Momentum or Full Scale retainers after launch so new product launches, campaign pages, and design system evolutions stay consistently cohesive.",
  },
  {
    id: "existing",
    question: "Can you work with our existing brand?",
    answer:
      "Absolutely. Whether you need a surgical web flagship upgrade, a refined typographic and motion layer, or a complete ground-up rebrand, we adapt cleanly to your existing brand equity.",
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "why-restraint-wins-in-digital-brand-architecture",
    category: "BRANDING",
    readTime: "5 MIN READ",
    date: "FEB 14, 2026",
    title: "Why architectural restraint beats loud aesthetics in modern digital brands",
    excerpt:
      "When every SaaS homepage shouts with gradients and inflated promises, disciplined spacing, crisp monospace telemetry, and confident typography command instant authority.",
    author: {
      name: "Julian Mercer",
      role: "Founder & Principal",
      image: "/images/founder.jpg",
    },
    image: "/images/blog-1.jpg",
    featured: true,
    sections: [
      {
        heading: "The cost of visual inflation",
        body: "Over the past five years, templated motion and interchangeable pastel gradients eroded differentiation across technology categories. Buyers subconsciously equate excessive decoration with immature positioning.",
      },
      {
        heading: "Precision as a trust signal",
        body: "Restraint forces strategic clarity. When a page relies on a disciplined 1px hairline border, two deliberate typefaces, and one electric vermilion focal point, every word and metric carries measurable weight.",
      },
      {
        heading: "Building systems that age gracefully",
        body: "By grounding identity tokens in timeless contrast and tactile proportions, teams spend less time chasing seasonal redesigns and more time compounding brand recognition.",
      },
    ],
  },
  {
    slug: "choreographing-scroll-triggered-narratives-without-friction",
    category: "MOTION",
    readTime: "6 MIN READ",
    date: "JAN 29, 2026",
    title: "Choreographing scroll-triggered narratives that feel tactile, never sluggish",
    excerpt:
      "How we balance GSAP ScrollTrigger scrub timelines, Lenis inertia, and hardware-accelerated transforms to keep editorial storytelling silky at 60fps.",
    author: {
      name: "Nadia Kowalski",
      role: "Head of Motion & Code",
      image: "/images/team-nadia.jpg",
    },
    image: "/images/blog-2.jpg",
    featured: true,
    sections: [
      {
        heading: "Scroll is a physical gesture",
        body: "Users scroll with intent and momentum. Fighting native velocity or locking the viewport without clear spatial payoff breaks trust immediately.",
      },
      {
        heading: "GPU-only properties and split-text discipline",
        body: "Restricting scrubbed timelines to transform, opacity, and clip-path ensures frames never drop—even across complex sticky card stacks and multi-column curtain exits.",
      },
      {
        heading: "Accessibility first",
        body: "Every kinetic sequence at Vektor honors reduced-motion preferences cleanly so content remains effortless to read across every device class.",
      },
    ],
  },
  {
    slug: "design-systems-built-for-high-velocity-product-teams",
    category: "SYSTEMS",
    readTime: "4 MIN READ",
    date: "JAN 11, 2026",
    title: "Design systems built for velocity without flattening creative character",
    excerpt:
      "How to balance reusable UI tokens and component rigor with bespoke flagship moments that keep a brand unmistakably human.",
    author: {
      name: "Soren Lindqvist",
      role: "Design Director",
      image: "/images/team-soren.jpg",
    },
    image: "/images/blog-3.jpg",
    featured: true,
    sections: [
      {
        heading: "Where rigid systems go wrong",
        body: "Design systems designed exclusively for product UI often choke marketing storytelling, stripping away scale contrast and narrative pacing.",
      },
      {
        heading: "Two-tier token architecture",
        body: "Separating foundational surface, hairline, and ink tokens from expressive editorial display modules allows teams to ship campaign pages rapidly without drifting off-brand.",
      },
    ],
  },
  {
    slug: "typography-as-spatial-architecture",
    category: "EDITORIAL",
    readTime: "5 MIN READ",
    date: "DEC 18, 2025",
    title: "Typography as spatial architecture: pairing Urbanist with Geist Mono",
    excerpt:
      "Why pairing a geometric humanist sans with technical monospace captions establishes immediate hierarchy across dense case studies.",
    author: {
      name: "Julian Mercer",
      role: "Founder & Principal",
      image: "/images/founder.jpg",
    },
    image: "/images/blog-4.jpg",
    featured: false,
    sections: [
      {
        heading: "Dual-voice hierarchy",
        body: "Monospace uppercase labels anchor structural metadata—dates, categories, and action controls—freeing display headlines to carry emotional warmth and editorial scale.",
      },
    ],
  },
  {
    slug: "from-seed-to-category-leader-positioning-playbook",
    category: "STRATEGY",
    readTime: "7 MIN READ",
    date: "NOV 24, 2025",
    title: "From seed to category leader: our brand positioning diagnostic",
    excerpt:
      "The exact three-week framework Vektor uses to sharpen market narrative before kicking off visual identity or web architecture.",
    author: {
      name: "Elena Vance",
      role: "Guest Essay",
      image: "/images/client-1.jpg",
    },
    image: "/images/blog-5.jpg",
    featured: false,
    sections: [
      {
        heading: "Diagnosing narrative drift",
        body: "Early teams often accumulate patchwork taglines across decks and landing pages. Consolidating around one sharp core tension unlocks instant recall.",
      },
    ],
  },
  {
    slug: "engineering-sub-second-agency-experiences-in-nextjs",
    category: "ENGINEERING",
    readTime: "6 MIN READ",
    date: "NOV 04, 2025",
    title: "Engineering sub-second agency experiences with Next.js App Router & GSAP",
    excerpt:
      "Architectural patterns for pairing cached server-rendered shells with rich client-side ScrollTrigger timelines and zero layout shift.",
    author: {
      name: "Nadia Kowalski",
      role: "Head of Motion & Code",
      image: "/images/team-nadia.jpg",
    },
    image: "/images/blog-6.jpg",
    featured: false,
    sections: [
      {
        heading: "Static shell speed meets bespoke motion",
        body: "By rendering typography, grids, and imagery cleanly on the server while hydrating scoped GSAP contexts on the client, creative flagships achieve near-instant perceived speed.",
      },
    ],
  },
];

export const CAREER_ROLES: CareerRole[] = [
  {
    slug: "creative-technologist",
    title: "Creative Technologist",
    department: "ENGINEERING & MOTION",
    location: "New York / Remote",
    type: "Full-Time",
    compensation: "$155k – $185k + Profit Share",
    summary:
      "Build bespoke Next.js digital flagships, choreograph GSAP ScrollTrigger experiences, and push interactive craft alongside our design directors.",
    responsibilities: [
      "Architect production React & Next.js App Router flagship builds with obsessive attention to typography, spacing, and 60fps animation.",
      "Partner directly with visual designers to prototype tactile scroll-scrubbed timelines, WebGL/Canvas optics, and interactive UI states.",
      "Maintain impeccable Lighthouse performance, accessibility, and cross-browser fidelity across desktop and mobile.",
    ],
    requirements: [
      "4+ years shipping interactive web experiences with React, TypeScript, and GSAP / ScrollTrigger.",
      "Deep aesthetic intuition for editorial layouts, easing curves, and pixel-level polish.",
      "Portfolio showcasing shipped expressive websites or interactive tools.",
    ],
  },
  {
    slug: "senior-brand-designer",
    title: "Senior Brand Designer",
    department: "IDENTITY & SYSTEMS",
    location: "Zurich / Hybrid",
    type: "Full-Time",
    compensation: "$140k – $170k + Profit Share",
    summary:
      "Lead visual identity systems, logomark craft, art direction, and design guidelines for category-defining technology partners.",
    responsibilities: [
      "Own visual identity concepts from early territory exploration through final mark construction and brand books.",
      "Direct 3D, photography, and typographic art direction across digital and physical surfaces.",
      "Mentor mid-level designers and shape Vektor's studio quality bar.",
    ],
    requirements: [
      "5+ years in top-tier brand agencies or design-led studios.",
      "Mastery of Swiss typography, geometric mark-making, and systemic color tokens.",
      "Strong client presentation presence and strategic clarity.",
    ],
  },
  {
    slug: "product-web-designer",
    title: "Principal Web & UI Designer",
    department: "DIGITAL FLAGSHIPS",
    location: "New York / Remote",
    type: "Full-Time",
    compensation: "$145k – $175k + Profit Share",
    summary:
      "Design high-converting editorial websites, interactive bento modules, and scalable Figma design systems for ambitious founders.",
    responsibilities: [
      "Translate brand strategy into bold, conversion-focused web architectures and responsive page systems.",
      "Design interactive micro-states, motion storyboards, and clean component specifications for engineers.",
      "Collaborate directly with founders during live sprint critiques.",
    ],
    requirements: [
      "4+ years crafting flagship marketing sites and modern SaaS/agency interfaces.",
      "Deep mastery of Figma auto-layout, variables, and typography scales.",
      "Track record of work recognized for both clarity and aesthetic craft.",
    ],
  },
  {
    slug: "brand-strategist",
    title: "Brand Strategist",
    department: "STRATEGY & NARRATIVE",
    location: "Remote (US / EU)",
    type: "Full-Time",
    compensation: "$130k – $160k + Profit Share",
    summary:
      "Uncover category whitespace, run executive workshops, and craft verbal identities that position partners to lead.",
    responsibilities: [
      "Lead discovery audits, market research, and founder narrative workshops.",
      "Write sharp positioning briefs, messaging matrices, and manifesto headlines.",
      "Guide design teams to ensure visual craft stays anchored to commercial goals.",
    ],
    requirements: [
      "4+ years in brand strategy, product marketing, or creative agency planning.",
      "Exceptional long- and short-form editorial writing craft.",
      "Fluency across fintech, AI infrastructure, and modern software markets.",
    ],
  },
];
