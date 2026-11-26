/**
 * Industries, honestly labelled.
 *
 * A page only claims an engagement if one exists. `cases` and `products`
 * hold the evidence, and the detail page renders its proof from them.
 *
 * Three domains (public sector, agriculture, logistics) have neither. Their
 * `line` leads with the domain problem and the system we'd build, and says
 * we're taking first engagements in the sector. The "closest work we've
 * shipped" pointer is in industryDetail.ts, because the type has no field
 * for it and those arrays must stay empty (03-strategy.md §2.3).
 *
 * `regulated-industries` is the hub for shared compliance points. Legal,
 * insurance and financial services don't restate them. `ai-automation` and
 * `consumer-ai` are cross-industry pages.
 *
 * Photography per tab, from the reference set the owner supplied plus
 * Unsplash where that set had no honest fit. Provenance per file is in
 * docs/revamp/06-images.md.
 */
const DIR = "/images/industries";

export type Industry = {
  /** URL segment under /industries. The detail copy lives in industryDetail.ts. */
  slug: string;
  name: string;
  line: string;
  /** Slugs in caseStudies.ts. */
  cases: string[];
  /** Slugs in products.ts. Things we built and run ourselves. */
  products?: string[];
  /** Photograph for the tab panel. Optional: a domain with no honest photo
      renders a drawn pipeline instead, which is the better artwork anyway. */
  image?: string;
  /** Describes what the photograph shows, not what the tab is called. */
  imageAlt?: string;
  /** Slow drift on the hero image. Only for artwork that reads as a flow --
      on a photograph it looks like a rendering fault rather than motion. */
  animateImage?: boolean;
  /** Hero frame ratio. Defaults to 4/3, which suits a photograph. A wide
      diagram needs its own, or object-cover crops the sides off it. */
  imageRatio?: string;
  /** The four stages drawn when there is no photograph. */
  flow?: { label: string; sub: string }[];
};

export const industries: Industry[] = [
  {
    slug: "customer-operations",
    name: "Customer operations",
    image: `${DIR}/customer-operations.webp`,
    imageAlt: "A headset resting on a desk beside an open laptop",
    line: "Voice agents, screening calls and back-office follow-up, with a confidence threshold that passes the hard cases to a person.",
    cases: ["ai-ivr-platform", "voice-recruitment-automation", "multi-agent-ai-platform"],
    products: ["voxroute", "voicebot", "nurturhq"],
  },
  {
    slug: "healthcare",
    name: "Healthcare",
    image: `${DIR}/healthcare.webp`,
    imageAlt: "A hospital room with monitoring equipment beside the bed",
    line: "Clinical reference built for a two-minute ward round: differentials, doses and guidelines from one structured source.",
    cases: [],
    products: ["medaculous"],
  },
  {
    slug: "financial-services",
    name: "Financial services",
    image: `${DIR}/financial-services.webp`,
    imageAlt: "Trading screens showing candlestick charts and market data",
    line: "Calculators, planning and market research in one workspace, where every figure traces back to its inputs.",
    cases: [],
    products: ["fintelia"],
  },
  {
    slug: "regulated-industries",
    name: "Regulated industries",
    image: `${DIR}/regulated-industries.webp`,
    imageAlt: "A person signing a printed contract at a desk",
    line: "The shared rules for regulated work: cited answers, per-field accuracy, audit trails, data residency and a reviewer in the loop.",
    cases: ["enterprise-document-intelligence"],
    products: ["documentai"],
  },
  {
    slug: "professional-services",
    name: "Professional services",
    image: `${DIR}/professional-services.webp`,
    imageAlt: "Colleagues meeting in a glass-walled conference room",
    line: "Minutes, decisions and actions captured from meetings, with a reviewer approving them before anything is published.",
    cases: ["meeting-intelligence-platform"],
    products: ["minutely"],
  },
  {
    slug: "sales-and-revenue",
    name: "Sales and revenue",
    image: `${DIR}/sales-and-revenue.webp`,
    imageAlt: "An abstract visualisation of streaming data",
    line: "Enrichment, account signals and drafted outreach written back into the CRM your team already uses.",
    cases: [],
    products: ["salespire"],
  },
  {
    slug: "enterprise-it-and-workforce",
    name: "Enterprise IT and workforce",
    image: `${DIR}/enterprise-it.webp`,
    imageAlt: "Server racks with patched network cabling",
    line: "On-device identity and attendance with anti-spoofing, and no biometric data leaving the device.",
    cases: ["computer-vision-systems"],
  },
  {
    slug: "consumer-ai",
    name: "Consumer AI",
    image: `${DIR}/consumer-ai.webp`,
    imageAlt: "A customer browsing shelves in a shop",
    line: "Applies across industries: consumer assistants instrumented so cost per message and tail latency are tracked by conversation type.",
    cases: [],
    products: ["ala", "multiagent-chatbot"],
  },
  {
    slug: "public-sector",
    name: "Public sector",
    image: `${DIR}/public-sector.webp`,
    imageAlt: "The facade of a civic government building",
    line: "Open-weight models inside the jurisdiction, with keys and logs held by the department. We're taking first engagements in this sector.",
    cases: [],
  },
  {
    slug: "agriculture-and-agritech",
    name: "Agriculture and agritech",
    image: `${DIR}/agriculture-and-agritech.webp`,
    imageAlt:
      "An agronomist reading a tablet at the edge of a crop row while a survey drone passes overhead",
    flow: [
      { label: "Capture", sub: "drone, handset" },
      { label: "Detect", sub: "on device" },
      { label: "Score", sub: "per field" },
      { label: "Act", sub: "spray plan" },
    ],
    line: "Crop disease and stress detection that runs on the drone or handset, where the signal is weakest. We're taking first engagements in this sector.",
    cases: [],
  },
  {
    slug: "education-and-learning",
    name: "Education and learning",
    image: `${DIR}/education-and-learning.webp`,
    imageAlt: "A student working through a problem beside an on-screen tutoring assistant",
    flow: [
      { label: "Question", sub: "learner asks" },
      { label: "Retrieve", sub: "vetted corpus" },
      { label: "Answer", sub: "with citation" },
      { label: "Review", sub: "human in loop" },
    ],
    line: "Learning assistants that answer from a vetted corpus, show the passage, and decline questions the corpus doesn't cover.",
    cases: [],
    products: ["ala"],
  },
  {
    slug: "saas-and-platform",
    name: "SaaS and platform engineering",
    image: `${DIR}/saas-and-platform.webp`,
    imageRatio: "aspect-[1392/634]",
    imageAlt:
      "The platform around a model: auth, tenancy, billing, integrations, clients and the deployment pipeline, with the inference call at the centre",
    flow: [
      { label: "Scope", sub: "one workflow" },
      { label: "Build", sub: "web, mobile, API" },
      { label: "Ship", sub: "CI to your cloud" },
      { label: "Operate", sub: "or hand over" },
    ],
    line: "For SaaS companies adding AI: web and mobile clients, tenancy, metered billing and a deploy pipeline your team can run.",
    cases: ["multi-agent-ai-platform", "meeting-intelligence-platform"],
    products: ["minutely", "fintelia", "salespire"],
  },
  {
    slug: "ai-automation",
    name: "AI automation",
    image: `${DIR}/ai-automation.webp`,
    imageRatio: "aspect-[1408/730]",
    imageAlt:
      "Documents, records and messages converging on a decision point, then fanning back out to a report, a database and an email",
    /* Drawn as a flow rather than a scene, so it gets the drifting-current
       treatment in the hero. See `animate` below. */
    animateImage: true,
    flow: [
      { label: "Trigger", sub: "event or queue" },
      { label: "Decide", sub: "rules first" },
      { label: "Act", sub: "typed tools" },
      { label: "Settle", sub: "or escalate" },
    ],
    line: "Applies across industries: the repetitive work a person carries between systems, automated with rules first and a model only where judgement is needed.",
    cases: ["multi-agent-ai-platform", "ai-ivr-platform"],
    products: ["neuromesh", "multiagent-chatbot"],
  },
  {
    slug: "legal-tech",
    name: "Legal and compliance",
    image: `${DIR}/legal-tech.webp`,
    imageAlt: "A lawyer working at a laptop beside a digital scales-of-justice icon",
    line: "Contract review, obligation extraction and clause search, with every answer pinned to the clause it came from.",
    cases: ["enterprise-document-intelligence"],
    products: ["documentai"],
  },
  {
    slug: "insurance-tech",
    name: "Insurance",
    image: `${DIR}/insurance-tech.webp`,
    imageAlt: "Wooden blocks showing family, health, home and motor insurance icons",
    line: "Submission intake, claims triage and policy questions, with documents in any format routed to the right handler first time.",
    cases: ["enterprise-document-intelligence"],
    products: ["documentai"],
  },
  {
    slug: "logistics",
    name: "Logistics",
    image: `${DIR}/logistics.webp`,
    imageAlt: "An aerial view of a container port stacked with freight",
    line: "Field-level extraction from manifests, bills of lading and customs forms, in whatever format arrives. We're taking first engagements in this sector.",
    cases: [],
  },
];
