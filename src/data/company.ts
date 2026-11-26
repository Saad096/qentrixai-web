/**
 * Kiln (2026-09 revamp). Facts are untouched: the four stats, the founding
 * year, the location and the hours are exactly as they were. What changed is
 * the shape -- six process steps collapse to four phases that each name the
 * artifact they hand over, and six "why us" cards collapse to three pillars
 * that each point at something on the site that proves them.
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
  tagline: "AI product studio",
  promise: "AI systems that survive real users, real load, and handover.",
  mission:
    "We design, build and run agentic systems, retrieval pipelines and voice AI, then hand over the repo, the eval harness and the runbook.",
  /* Incorporated 2026 (owner, 2026-11-27). "2024" was wrong and appeared in
     schema and on /about; it must not come back. */
  founded: "2026",
  location: "Wilmington, Delaware and Lahore, Pakistan",
  /* Not opening hours. The old line was "Mon to Sat, 9:00-19:00 PKT",
     which tells a buyer in another timezone not to bother -- on a site whose
     form takes briefs at any hour and whose own product answers calls at
     3am. This says when a person replies, without implying a closed door. */
  hours: "Write any time. A person replies within one business day.",
  capabilities: [
    "GenAI",
    "Agentic AI",
    "RAG Systems",
    "Voice AI",
    "Computer Vision",
    "Edge AI",
    "Responsible AI",
    "Blockchain",
    "Cloud & DevOps",
  ],
  stats: [
    /* About the people, not the company: the company was founded in 2026,
       so "5+ years" must never read as company age. */
    { label: "years our senior engineers have shipped AI and data systems", value: "5+" },
    { label: "production systems shipped", value: "25+" },
    { label: "client geographies served", value: "12" },
    { label: "kickoff to working MVP", value: "6wk" },
  ],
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
 * Five phases since 2026-09-22, on the owner's note that monitoring
 * deserved its own step. It did: Run was carrying both the handover and the
 * observability, which made the most-skipped phase of an AI engagement look
 * like a footnote on the deployment one. Run now ends at handover, and
 * Monitor is the phase that exists because these systems degrade while the
 * code stays still.
 *
 * Rewritten 2026-09-21, cut again 2026-09-22 after a review called them
 * walls of eighty words that nobody reads. Two sentences each now; the
 * artifact line underneath is the most valuable sentence on the card and it
 * is styled to say so.
 *
 * The previous four bodies were noun lists --
 * "System architecture, model and retrieval strategy, integration plan,
 * security and compliance posture" -- four fragments with no verb and no
 * reader in them. They scanned as a checklist someone pasted from a
 * proposal template, which is exactly the generated-copy tell the brief
 * bans, and they said nothing a competitor could not also say.
 *
 * Each phase now leads with the decision it exists to make, then says what
 * that costs you and what it saves. The artifact line is unchanged in
 * substance because the artifacts are real.
 */
export const phases: Phase[] = [
  {
    step: "01",
    title: "Frame",
    body: "We agree what better looks like, in a number, before anyone picks a model.",
    detail:
      "We interview the people who will use it and audit the data you actually have, not the data the plan assumed. Most failed projects were never given a target they could miss.",
    artifact: "a written problem framing with the success metric, and the number it starts at.",
  },
  {
    step: "02",
    title: "Design",
    body: "The architecture, and a written record of what we turned down.",
    detail:
      "Retrieval, model choice, integration surface, and where the data may be processed. Security is decided here, not bolted on, because it constrains the architecture rather than the reverse.",
    artifact: "an architecture decision record, including the options we rejected and why.",
  },
  {
    step: "03",
    title: "Build",
    body: "Weekly demos against the metric, on your data, in your repo.",
    detail:
      "Typed code, small pull requests, and an eval harness from week one. A change that drops a metric fails the build instead of reaching a user.",
    artifact: "the repo, and a regression suite running in your CI.",
  },
  {
    step: "04",
    title: "Run",
    body: "Deployed to your cloud, then handed over on purpose.",
    detail:
      "Dockerised rollout into your account, secrets and access wired properly, and a rollback we have tested rather than assumed. Then your team runs a deploy and a rollback while we watch.",
    artifact: "a runbook, and a rollback path your team has used once.",
  },
  {
    step: "05",
    title: "Monitor",
    body: "Because AI systems degrade while the code stays still.",
    detail:
      "Tracing on every call, cost attributed per route, and the eval suite running against live traffic rather than only in CI. Drift gets caught by a report, not by a complaint. This is the phase most engagements skip and the one that decides whether the thing is still working in six months.",
    artifact: "dashboards, drift alerts, and an eval suite running on a schedule.",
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
    title: "Production discipline",
    body: "Evals, tracing and a rollback path are wired before launch, not bolted on after an incident.",
    proof: "Langfuse, LangSmith, Grafana, Prometheus",
  },
  {
    title: "We build our own products",
    body: "Eleven, built in-house as working showcases. We live with our own architecture decisions, which is why we argue about them early.",
    proof: "See all eleven products",
    proofHref: "/products",
  },
  {
    title: "Senior-only delivery",
    body: "The people who scope the work are the people who build it. No junior bench, no handoff between vendors.",
    proof: "How we work, phase by phase",
    proofHref: "/about",
  },
];

/**
 * The homepage "why us" grid, 2026-09-21. Six cells rather than three cards,
 * at the owner's direction, following the reference layout.
 *
 * Every line traces to something already on this page: `stats` above, the
 * three `pillars` below, and the products in products.ts. Nothing here
 * is a new claim -- the reference site's own cells include a "95% client
 * retention rate" we have no basis for, so it is not here.
 *
 * `pillars` is kept as-is. It is the fuller three-reason argument and /about
 * is the place for it; this is the scannable form.
 */
export type Reason = {
  title: string;
  line: string;
  href?: string;
};

export const reasons: Reason[] = [
  {
    title: "Senior-only delivery",
    line: "The people who scope the work are the people who build it. No junior bench.",
    href: "/about",
  },
  {
    title: "We build our own products",
    line: "Eleven products built in-house as working showcases. We live with our own architecture decisions.",
    href: "/products",
  },
  {
    title: "Evals before launch",
    line: "Tracing, eval suites and a rollback path wired up front, not after an incident.",
    href: "/services/cloud-devops-mlops",
  },
  {
    title: "25+ systems shipped",
    line: "Shipped by engineers with five or more years each in AI and data systems.",
    href: "/case-studies",
  },
  {
    title: "12 client geographies",
    line: "Delivered remotely into twelve countries, working in your timezone.",
  },
  {
    title: "Six weeks to an MVP",
    line: "Kickoff to something real users can use, with the repo yours at handover.",
    href: "/#how-we-work",
  },
];

export type Company = typeof company;
