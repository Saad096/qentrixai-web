/**
 * Articles published on the QentrixAI blog at blog.qentrix-ai.com.
 *
 * They live on the subdomain and stay canonical there: the site lists them
 * and links out rather than copying them, so search engines see one URL per
 * article. Titles are the articles' own, exactly as published, so they stay
 * as they are here even where their style differs from this site's. The
 * summaries are written for this listing, in plain words for owners and
 * senior managers, and say when a piece is written for IT teams or when a
 * title's figure comes from sources cited in the article. /blogs lists these
 * under "On our blog". `service` links each post to the service page it
 * supports (hub and spoke).
 *
 * Source: https://blog.qentrix-ai.com/sitemap.xml, read 2026-11-27. Add new
 * posts here when they are published.
 */
export type ExternalPost = {
  slug: string;
  title: string;
  date: string; // ISO date
  summary: string;
  url: string;
  service: string; // slug in services.ts
};

const BASE = "https://blog.qentrix-ai.com/blog";

export const externalPosts: ExternalPost[] = [
  {
    slug: "human-in-the-loop",
    title: "Human in the Loop: From Flight Sims to AI Oversight at Scale",
    date: "2026-10-08",
    summary:
      "How people came to review automated decisions, from flight simulators to today's AI, and how to keep that review effective as volumes grow.",
    url: `${BASE}/human-in-the-loop`,
    service: "responsible-ai",
  },
  {
    slug: "hybrid-retrieval",
    title: "Five Enterprise Criteria to Choose Hybrid Retrieval for Engineers",
    date: "2026-10-07",
    summary:
      "Written for IT teams. Why document search works best when it looks for meaning and for exact words together, and five questions for deciding whether your business needs both.",
    url: `${BASE}/hybrid-retrieval`,
    service: "rag-enterprise-search",
  },
  {
    slug: "elastic-vs-opensearch",
    title: "Choose Elastic or OpenSearch in Two Weeks: SRE Benchmark Plan",
    date: "2026-10-06",
    summary:
      "Written for IT teams. A two-week trial plan for choosing between two common search systems, Elastic and OpenSearch, with the cost and running checks to make before committing.",
    url: `${BASE}/elastic-vs-opensearch`,
    service: "rag-enterprise-search",
  },
  {
    slug: "zero-data-retention",
    title: "Audit Rights and Local Inference Make Enterprise Zero Data Retention Verifiable",
    date: "2026-10-05",
    summary:
      "An AI supplier's promise not to keep your data is hard to check. How audit rights, contract terms and running AI on your own servers make it verifiable.",
    url: `${BASE}/zero-data-retention`,
    service: "sovereign-ai",
  },
  {
    slug: "crm-ai-integration",
    title: "Ship Enterprise CRM AI Integration in 6–12 Weeks With NIST Governance",
    date: "2026-10-04",
    summary:
      "A plan for adding AI to your CRM in six to twelve weeks: mapping the data, setting the rules and choosing what to measure.",
    url: `${BASE}/crm-ai-integration`,
    service: "agentic-ai",
  },
  {
    slug: "llm-cost-optimization",
    title: "Cut LLM Bills 10–40% with Pareto First Enterprise Cost Optimization",
    date: "2026-10-03",
    summary:
      "The range in the title is an estimate from industry guidance the article cites, not a result we measured. How to lower a growing AI bill: check the invoices, fix the costliest features first, then reuse answers and send easy requests to cheaper models.",
    url: `${BASE}/llm-cost-optimization`,
    service: "inference-engineering",
  },
  {
    slug: "bank-statement-parsing",
    title: "Tech & Ops: 7 Step Reconcile or Refuse Bank Statement Parsing",
    date: "2026-10-02",
    summary:
      "Written for finance and IT teams. A seven-step method for reading bank statements automatically, which sends back any statement whose figures don't add up so nobody acts on a guess.",
    url: `${BASE}/bank-statement-parsing`,
    service: "nlp-document-ai",
  },
  {
    slug: "on-premise-llm",
    title: "Breakeven Rules and NIST Governance for Enterprise On Premise LLMs",
    date: "2026-10-01",
    summary:
      "When running AI on your own servers pays for itself, and the rules a regulated business should have in place before the trial starts.",
    url: `${BASE}/on-premise-llm`,
    service: "sovereign-ai",
  },
  {
    slug: "call-recording-compliance",
    title: "10 Critical Fixes for Call Recording Compliance in 2026",
    date: "2026-09-30",
    summary:
      "Announcements, consent records, retention periods and supplier agreements for any business that records or transcribes phone calls.",
    url: `${BASE}/call-recording-compliance`,
    service: "voice-ai",
  },
  {
    slug: "hipaa-compliant-ai",
    title: "Deploy HIPAA Compliant AI in Healthcare IT in 12 Steps",
    date: "2026-09-29",
    summary:
      "A twelve-step checklist for AI that handles US patient health information, from removing identifying details to keeping an audit trail.",
    url: `${BASE}/hipaa-compliant-ai`,
    service: "responsible-ai",
  },
  {
    slug: "contract-review-automation",
    title: "Security First Contract Review Automation for Legal and Procurement Teams",
    date: "2026-09-28",
    summary:
      "How AI-assisted contract review works with a lawyer checking the output, and the security questions legal and purchasing teams should ask.",
    url: `${BASE}/contract-review-automation`,
    service: "nlp-document-ai",
  },
];

export const BLOG_HOST = "blog.qentrix-ai.com";
