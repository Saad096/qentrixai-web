/**
 * Company facts and the plain-language copy that describes how we work.
 * Facts (legal name, founding year, offices, hours) are fixed; copy is
 * written for owners and senior managers who are not technical
 * (docs/decisions.md #5 and #6).
 */
/**
 * Two offices, supplied by the owner on 2026-09-22. Until then the site said
 * one, and said it in eleven places -- the footer even carried a comment
 * explaining that inventing a US address would be a lie. It is not invented
 * now, so the comment and the claim both change.
 *
 * `registered` is the legal address and the one that belongs in JSON-LD.
 * `engineering` is where the team sits. A buyer asking "where are you" means
 * the second; a procurement form means the first.
 */
export type Office = {
  kind: "Registered office" | "Engineering hub";
  city: string;
  region: string;
  country: string;
  lines: string[];
};

export const offices: Office[] = [
  {
    kind: "Registered office",
    city: "Wilmington",
    region: "Delaware",
    country: "United States",
    lines: ["2810 N Church St, STE 89718", "Wilmington, DE 19802", "United States"],
  },
  {
    kind: "Engineering hub",
    city: "Lahore",
    region: "Punjab",
    country: "Pakistan",
    lines: ["COLABS, 22-N, Block N", "Phase 2, Johar Town", "Lahore, Pakistan"],
  },
];

export const company = {
  name: "QentrixAI",
  /* The registered company. Used in schema `legalName` and on the legal
     pages only; every other surface says QentrixAI. */
  legalName: "Qentrix, Inc.",
  /* Positioning (docs/decisions.md #6): a consultancy that also builds.
     Never "studio", "agency" or "AI solutions". */
  tagline: "AI consultancy that also builds",
  promise: "We find where AI pays in your business, build it into your systems and hand it over.",
  mission:
    "We advise established businesses in the US, UK and Germany on where AI will save time and money, then build it into the systems they already run and hand over the code, the documentation and the keys.",
  /* Incorporated 2026 (owner, 2026-11-27). "2024" was wrong and appeared in
     schema and on /about; it must not come back. */
  founded: "2026",
  location: "Wilmington, Delaware and Lahore, Pakistan",
  /* Not opening hours. This says when a person replies, without implying a
     closed door to a buyer in another time zone. */
  hours: "Write any time. A person replies within one business day.",
  capabilities: [
    "AI strategy",
    "Document processing",
    "Phone answering",
    "AI agents",
    "Document search",
    "Forecasting",
    "Camera inspection",
    "Private AI",
    "AI governance",
  ],
  /* Only facts we can stand behind (owner, 2026-11-27): unverified counts
     such as systems shipped or countries served were removed. The six-week
     first release is an offer term, not a claimed result. */
  stats: [{ label: "from kickoff to a first working release", value: "6 weeks" }],
};

export type Phase = {
  step: string;
  title: string;
  /** The lede. One sentence that says what the phase decides. */
  body: string;
  /** Two or three sentences of substance. Prose, not a comma-spliced list. */
  detail: string;
  /** Completes "You own ...". */
  artifact: string;
};

/**
 * Five phases. Each leads with the decision it exists to make, in plain
 * words for a non-technical owner, then says what that costs and saves.
 * The artifact line completes "You own ..." and names something real.
 */
export const phases: Phase[] = [
  {
    step: "01",
    title: "Agree",
    body: "We agree what better looks like, in a number, before anyone chooses a tool.",
    detail:
      "We talk to the people who do the work and check the data you actually have. A project with no written target can't be judged, so this comes first.",
    artifact: "a written target, with today's figure beside it.",
  },
  {
    step: "02",
    title: "Design",
    body: "The plan, and a written record of the options we turned down.",
    detail:
      "Which systems it connects to, which AI model it uses and where your data may be processed. Security and data rules are settled here, because they shape everything after.",
    artifact: "a design document, including the options we rejected and why.",
  },
  {
    step: "03",
    title: "Build",
    body: "A weekly walk-through on your own data, measured against the target.",
    detail:
      "You see working software every week. Quality tests run from the first week, so a change that makes results worse is caught before it reaches your staff.",
    artifact: "the code, and the quality tests that check it.",
  },
  {
    step: "04",
    title: "Hand over",
    body: "Set up in your own accounts, then handed over on purpose.",
    detail:
      "Everything runs under your company's accounts and keys. Before we finish, your team updates the system and undoes an update while we watch.",
    artifact: "written instructions, and a way to undo updates your team has already used.",
  },
  {
    step: "05",
    title: "Monitor",
    body: "Because AI can get worse while nobody touches it.",
    detail:
      "Your data changes and AI suppliers update their models, so answers can slip with no change to your system. We set up checks on quality and cost that report problems before your customers notice. This is the step most projects skip, and the one that decides whether it still works in six months.",
    artifact: "dashboards, alerts and quality checks that run on a schedule.",
  },
];

export type Pillar = {
  title: string;
  body: string;
  proof: string;
  proofHref?: string;
};

export const pillars: Pillar[] = [
  {
    title: "Advice and build from one team",
    body: "The people who assess your business are the people who build the system, so nothing is lost between a report and a supplier.",
    proof: "How we work, step by step",
    proofHref: "/about",
  },
  {
    title: "We build prototypes to test our methods",
    body: "Eleven prototypes built in-house, none of them for sale. They're where we test an approach before a client depends on it.",
    proof: "See the prototypes",
    proofHref: "/products",
  },
  {
    title: "Checks before launch, and after",
    body: "Quality tests, records of every action and a way to undo updates are set up before launch, so problems show up in a report before a customer notices.",
    proof: "Monitoring and operations for AI",
    proofHref: "/services/cloud-devops-mlops",
  },
];

/**
 * The homepage "why us" grid. Every line traces to something on the site:
 * `stats` above, the `pillars`, the prototypes in products.ts and the FAQ.
 * Nothing here is a new claim.
 */
export type Reason = {
  title: string;
  line: string;
  href?: string;
};

export const reasons: Reason[] = [
  {
    title: "Advice and build from one team",
    line: "The people who scope the work are the people who build it.",
    href: "/about",
  },
  {
    title: "Prototypes, not promises",
    line: "Eleven prototypes built in-house, so you can see our methods before you hire us.",
    href: "/products",
  },
  {
    title: "Tested before it goes live",
    line: "Quality checks and a way to undo updates are in place before launch.",
    href: "/services/cloud-devops-mlops",
  },
  {
    title: "Six weeks to a first release",
    line: "From kickoff to something your staff can use, with the code yours at handover.",
    href: "/#how-we-work",
  },
];

export type Company = typeof company;
