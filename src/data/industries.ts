/**
 * Industries, honestly labelled.
 *
 * A page only claims an engagement if one exists. `cases` holds client work
 * (NDA-anonymised case studies) and `products` holds our own prototypes,
 * which are not client work. The detail page renders its proof from them.
 *
 * Sectors with no published case study (manufacturing, property and real
 * estate, construction, logistics and distribution, public sector,
 * agriculture) keep `cases` empty. Their `line` leads with the problem and
 * the system we'd build. Manufacturing and property set `ndaMvps`: the
 * owner confirmed (2026-11-29, decision 34) that QentrixAI has built MVPs
 * for companies in those sectors, under NDA, so their pages say so without
 * naming or describing them. The others say in industryDetail.ts that we're
 * taking first engagements and name the closest work we've done.
 *
 * Order matters: the header menu shows the first six and the footer the
 * first five. The sectors this site is aimed at come first
 * (docs/decisions.md #13).
 *
 * `regulated-industries` is the hub for shared compliance points. Legal,
 * insurance and financial services don't restate them. `ai-automation` and
 * `consumer-ai` are cross-industry pages.
 *
 * Photography per tab, from the reference set the owner supplied plus
 * Unsplash where that set had no honest fit. Provenance per file is in
 * docs/revamp/06-images.md and docs/assets.md. Pages find a sector's
 * photograph by the `ind-<slug>` key in photos.ts.
 */
const DIR = "/images/industries";

export type Industry = {
  /** URL segment under /industries. The detail copy lives in industryDetail.ts. */
  slug: string;
  name: string;
  /** The link text on the /industries hub card, written by hand so it
      reads as plain English ("See AI automation", not "AI for AI
      automation"). */
  linkLabel: string;
  line: string;
  /** Slugs in caseStudies.ts. */
  cases: string[];
  /** Slugs in products.ts. Prototypes we built ourselves, not client work. */
  products?: string[];
  /** We have built MVPs for companies in this sector, under NDA (owner,
      decision 34). Nothing more is said about them: no names, no details. */
  ndaMvps?: boolean;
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
    slug: "manufacturing",
    name: "Manufacturing",
    linkLabel: "See AI for manufacturing",
    flow: [
      { label: "Receive", sub: "orders, invoices" },
      { label: "Read", sub: "field by field" },
      { label: "Check", sub: "doubtful values" },
      { label: "Enter", sub: "into your ERP" },
    ],
    line: "Customer orders and supplier invoices keyed into your ERP, camera checks on the line and demand forecasts from your own history.",
    cases: [],
    ndaMvps: true,
  },
  {
    slug: "property-and-real-estate",
    name: "Property and real estate",
    linkLabel: "See AI for property and real estate",
    flow: [
      { label: "Call", sub: "tenant or buyer" },
      { label: "Answer", sub: "known questions" },
      { label: "Book", sub: "repair or viewing" },
      { label: "Record", sub: "in your system" },
    ],
    line: "Tenant and maintenance calls answered, leases read and inquiries followed up, for property managers and real estate agents.",
    cases: [],
    ndaMvps: true,
  },
  {
    slug: "professional-services",
    name: "Professional services",
    linkLabel: "See AI for professional services",
    image: `${DIR}/professional-services.webp`,
    imageAlt: "Colleagues meeting in a glass-walled conference room",
    line: "For accounting, consulting and engineering firms: client documents read, proposals drafted and meeting decisions recorded, with a partner approving anything that leaves the firm.",
    cases: ["meeting-intelligence-platform"],
    products: ["minutely"],
  },
  {
    slug: "logistics",
    name: "Logistics and distribution",
    linkLabel: "See AI for logistics and distribution",
    image: `${DIR}/logistics.webp`,
    imageAlt: "An aerial view of a container port stacked with freight",
    line: "Emailed orders keyed into your ERP, shipping paperwork read field by field and delivery exceptions handled.",
    cases: [],
  },
  {
    slug: "construction",
    name: "Construction",
    linkLabel: "See AI for construction",
    flow: [
      { label: "Tender", sub: "drawings, specs" },
      { label: "Read", sub: "scope, quantities" },
      { label: "Price", sub: "your own rates" },
      { label: "Quote", sub: "you sign off" },
    ],
    line: "Tender documents read, estimates and quotes drafted from your own rates, and site calls answered.",
    cases: [],
  },
  {
    slug: "customer-operations",
    name: "Customer operations",
    linkLabel: "See AI for customer operations",
    image: `${DIR}/customer-operations.webp`,
    imageAlt: "A headset resting on a desk beside an open laptop",
    line: "Phone calls answered, screening calls handled and the follow-up paperwork done, with the hard cases passed to a person.",
    cases: ["ai-ivr-platform", "voice-recruitment-automation", "multi-agent-ai-platform"],
    products: ["voxroute", "voicebot", "nurturhq"],
  },
  {
    slug: "healthcare",
    name: "Healthcare",
    linkLabel: "See AI for healthcare",
    image: `${DIR}/healthcare.webp`,
    imageAlt: "A hospital room with monitoring equipment beside the bed",
    line: "Scheduling, documentation and patient calls for clinics and healthcare businesses, designed around patient-data rules. Our work here so far is a prototype.",
    cases: [],
    products: ["medaculous"],
  },
  {
    slug: "financial-services",
    name: "Financial services",
    linkLabel: "See AI for financial services",
    image: `${DIR}/financial-services.webp`,
    imageAlt: "Trading screens showing candlestick charts and market data",
    line: "Document checks, client onboarding and research for advisers and finance teams, where every figure shows how it was worked out.",
    cases: [],
    products: ["fintelia"],
  },
  {
    slug: "regulated-industries",
    name: "Regulated industries",
    linkLabel: "See AI for regulated industries",
    image: `${DIR}/regulated-industries.webp`,
    imageAlt: "A person signing a printed contract at a desk",
    line: "The rules every regulated firm shares: answers that show their source, records of every decision, data kept where it must be, and a person signing off.",
    cases: ["enterprise-document-intelligence"],
    products: ["documentai"],
  },
  {
    slug: "legal-tech",
    name: "Legal and compliance",
    linkLabel: "See AI for law firms and compliance",
    image: `${DIR}/legal-tech.webp`,
    imageAlt: "A lawyer working at a laptop beside a digital scales-of-justice icon",
    line: "Contract review, deadline and obligation tracking, and clause search for law firms and compliance teams, with every answer tied to its clause.",
    cases: ["enterprise-document-intelligence"],
    products: ["documentai"],
  },
  {
    slug: "insurance-tech",
    name: "Insurance",
    linkLabel: "See AI for insurance",
    image: `${DIR}/insurance-tech.webp`,
    imageAlt: "Wooden blocks showing family, health, home and car insurance icons",
    line: "Submissions and claims read and routed to the right handler first time, and policy questions answered from the current wording.",
    cases: ["enterprise-document-intelligence"],
    products: ["documentai"],
  },
  {
    slug: "sales-and-revenue",
    name: "Sales and revenue",
    linkLabel: "See AI for sales teams",
    image: `${DIR}/sales-and-revenue.webp`,
    imageAlt: "An abstract visualization of streaming data",
    line: "Leads researched, follow-ups drafted and the CRM kept up to date, so salespeople spend their time selling.",
    cases: [],
    products: ["salespire"],
  },
  {
    slug: "enterprise-it-and-workforce",
    name: "Enterprise IT and workforce",
    linkLabel: "See AI for IT and HR teams",
    image: `${DIR}/enterprise-it.webp`,
    imageAlt: "Server racks with patched network cabling",
    line: "Attendance and identity checks that work on the device, plus helpdesk and HR questions answered from your own policies.",
    cases: ["computer-vision-systems"],
  },
  {
    slug: "public-sector",
    name: "Public sector",
    linkLabel: "See AI for the public sector",
    image: `${DIR}/public-sector.webp`,
    imageAlt: "The facade of a civic government building",
    line: "Document handling, inquiries and case work for public bodies, with the AI run inside the jurisdiction.",
    cases: [],
  },
  {
    slug: "agriculture-and-agritech",
    name: "Agriculture and agritech",
    linkLabel: "See AI for agriculture",
    image: `${DIR}/agriculture-and-agritech.webp`,
    imageAlt:
      "An agronomist reading a tablet at the edge of a crop row while a survey drone passes overhead",
    flow: [
      { label: "Capture", sub: "drone, handset" },
      { label: "Detect", sub: "on the device" },
      { label: "Score", sub: "per field" },
      { label: "Act", sub: "spray plan" },
    ],
    line: "Crop disease and stress spotted on the drone or handset, where the signal is weakest.",
    cases: [],
  },
  {
    slug: "education-and-learning",
    name: "Education and learning",
    linkLabel: "See AI for education and training",
    image: `${DIR}/education-and-learning.webp`,
    imageAlt: "A student working through a problem beside an on-screen tutoring assistant",
    flow: [
      { label: "Question", sub: "learner asks" },
      { label: "Find", sub: "approved sources" },
      { label: "Answer", sub: "with the source" },
      { label: "Review", sub: "teacher checks" },
    ],
    line: "Learning assistants for schools and training providers that answer only from approved material and show the passage.",
    cases: [],
    products: ["ala"],
  },
  {
    slug: "saas-and-platform",
    name: "SaaS and platform engineering",
    linkLabel: "See AI for software companies",
    image: `${DIR}/saas-and-platform.webp`,
    imageRatio: "aspect-[1392/634]",
    imageAlt:
      "The platform around a model: auth, tenancy, billing, integrations, clients and the deployment pipeline, with the inference call at the center",
    flow: [
      { label: "Scope", sub: "one feature" },
      { label: "Build", sub: "web, mobile" },
      { label: "Release", sub: "to your cloud" },
      { label: "Run", sub: "or hand over" },
    ],
    line: "For software companies adding AI to their product: the feature, customer accounts, usage billing and costs per customer kept visible.",
    cases: ["multi-agent-ai-platform", "meeting-intelligence-platform"],
    products: ["minutely", "fintelia", "salespire"],
  },
  {
    slug: "consumer-ai",
    name: "Consumer AI",
    linkLabel: "See AI in consumer apps",
    image: `${DIR}/consumer-ai.webp`,
    imageAlt: "A customer browsing shelves in a shop",
    line: "Across industries: assistants, recommendations and voice in apps your customers use, with the cost per conversation tracked.",
    cases: [],
    products: ["ala", "multiagent-chatbot"],
  },
  {
    slug: "ai-automation",
    name: "AI automation",
    linkLabel: "See AI automation",
    image: `${DIR}/ai-automation.webp`,
    imageRatio: "aspect-[1408/730]",
    imageAlt:
      "Documents, records and messages converging on a decision point, then fanning back out to a report, a database and an email",
    /* Drawn as a flow rather than a scene, so it gets the drifting-current
       treatment in the hero. See `animate` below. */
    animateImage: true,
    flow: [
      { label: "Trigger", sub: "email or form" },
      { label: "Decide", sub: "rules first" },
      { label: "Act", sub: "in your systems" },
      { label: "Finish", sub: "or ask a person" },
    ],
    line: "Across industries: the re-keying, chasing and reporting that eats your team's week, automated with rules first and AI only where judgment is needed.",
    cases: ["multi-agent-ai-platform", "ai-ivr-platform"],
    products: ["neuromesh", "multiagent-chatbot"],
  },
];
