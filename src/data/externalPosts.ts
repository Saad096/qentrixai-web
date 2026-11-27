/**
 * Articles published on the QentrixAI blog at blog.qentrix-ai.com.
 *
 * They live on the subdomain and stay canonical there: the site lists them
 * and links out rather than copying them, so search engines see one URL per
 * article. Titles are the articles' own; the one-line summaries are written
 * for this listing. `service` links each post to the service page it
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
      "How human review moved from flight simulators to RLHF, and how control planes and production metrics keep it effective at scale.",
    url: `${BASE}/human-in-the-loop`,
    service: "responsible-ai",
  },
  {
    slug: "hybrid-retrieval",
    title: "Five Enterprise Criteria to Choose Hybrid Retrieval for Engineers",
    date: "2026-10-07",
    summary:
      "When to use hybrid retrieval, how to fuse BM25 with vector search, and five criteria for enterprise search.",
    url: `${BASE}/hybrid-retrieval`,
    service: "rag-enterprise-search",
  },
  {
    slug: "elastic-vs-opensearch",
    title: "Choose Elastic or OpenSearch in Two Weeks: SRE Benchmark Plan",
    date: "2026-10-06",
    summary:
      "A two-week pilot for choosing Elastic or OpenSearch, with vector benchmarks and an SRE checklist for cost and operations.",
    url: `${BASE}/elastic-vs-opensearch`,
    service: "rag-enterprise-search",
  },
  {
    slug: "zero-data-retention",
    title: "Audit Rights and Local Inference Make Enterprise Zero Data Retention Verifiable",
    date: "2026-10-05",
    summary:
      "Why a vendor's no-retention promise isn't enough, and how audit rights, local inference and contract clauses make it checkable.",
    url: `${BASE}/zero-data-retention`,
    service: "sovereign-ai",
  },
  {
    slug: "crm-ai-integration",
    title: "Ship Enterprise CRM AI Integration in 6–12 Weeks With NIST Governance",
    date: "2026-10-04",
    summary:
      "A 6–12 week pilot plan for AI inside the CRM: data mapping, NIST-aligned governance and the KPIs worth tracking.",
    url: `${BASE}/crm-ai-integration`,
    service: "agentic-ai",
  },
  {
    slug: "llm-cost-optimization",
    title: "Cut LLM Bills 10–40% with Pareto First Enterprise Cost Optimization",
    date: "2026-10-03",
    summary:
      "Reconcile the invoices, fix the top three to five endpoints first, then apply provider caching and model routing.",
    url: `${BASE}/llm-cost-optimization`,
    service: "inference-engineering",
  },
  {
    slug: "bank-statement-parsing",
    title: "Tech & Ops: 7 Step Reconcile or Refuse Bank Statement Parsing",
    date: "2026-10-02",
    summary:
      "A seven-step parsing pipeline that refuses any bank statement it can't reconcile, instead of guessing.",
    url: `${BASE}/bank-statement-parsing`,
    service: "nlp-document-ai",
  },
  {
    slug: "on-premise-llm",
    title: "Breakeven Rules and NIST Governance for Enterprise On Premise LLMs",
    date: "2026-10-01",
    summary:
      "When an on-premise LLM pays for itself, and the governance a regulated organisation needs before the pilot starts.",
    url: `${BASE}/on-premise-llm`,
    service: "sovereign-ai",
  },
  {
    slug: "call-recording-compliance",
    title: "10 Critical Fixes for Call Recording Compliance in 2026",
    date: "2026-09-30",
    summary:
      "Disclosure timing, consent logs, retention and vendor agreements for any team that records calls.",
    url: `${BASE}/call-recording-compliance`,
    service: "voice-ai",
  },
  {
    slug: "hipaa-compliant-ai",
    title: "Deploy HIPAA Compliant AI in Healthcare IT in 12 Steps",
    date: "2026-09-29",
    summary:
      "A 12-step checklist for AI that handles protected health information, from de-identification to audit.",
    url: `${BASE}/hipaa-compliant-ai`,
    service: "responsible-ai",
  },
  {
    slug: "contract-review-automation",
    title: "Security First Contract Review Automation for Legal and Procurement Teams",
    date: "2026-09-28",
    summary:
      "How supervised contract review automation works, and the security controls legal teams should ask for.",
    url: `${BASE}/contract-review-automation`,
    service: "nlp-document-ai",
  },
];

export const BLOG_HOST = "blog.qentrix-ai.com";
