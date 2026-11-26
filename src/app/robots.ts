import type { MetadataRoute } from "next";
import { publicEnv } from "@/lib/env";

/**
 * Owner decision 2026-11-27: AI crawlers are open to all -- search, answer
 * AND training. This supersedes the 2026-09-24 split that blocked training
 * crawlers. The reasoning: qentrixai.com (no hyphen) is a different company
 * using our name, and a model that never trains on our pages learns the
 * other company's version of "QentrixAI". Being in the corpus is part of
 * the disambiguation plan (audit/seo-geo.md §5d).
 *
 * Robots.txt is honour-system. The other half of "open to AI" is outside
 * this repo: Vercel Bot Protection / the Firewall challenge must let
 * verified bots and AI fetchers through (owner action in the Vercel
 * dashboard). With the challenge on, most of the agents allowed here get a
 * 429 before they ever read this file.
 */

/* Named explicitly, not left to the wildcard, so a future edit cannot sweep
   them up by accident. Grouped by job for the reader; all are allowed. */
const AI_AGENTS = [
  // Training crawlers -- allowed since 2026-11-27.
  "GPTBot",
  "ClaudeBot",
  "anthropic-ai",
  "CCBot",
  "Google-Extended",
  "Applebot-Extended",
  "meta-externalagent",
  "Amazonbot",
  "cohere-ai",
  "cohere-training-data-crawler",
  "Bytespider", // ByteDance's AI crawler. It is an AI agent, so the owner's
  //               "all AI crawlers" rule covers it; it is aggressive, and if
  //               it causes load the place to rate-limit it is the Vercel
  //               Firewall, not here.
  // Search indexes behind AI answers.
  "OAI-SearchBot",
  "Claude-SearchBot",
  "PerplexityBot",
  "DuckAssistBot",
  "YouBot",
  // User-initiated fetches: someone asked an assistant about a page.
  "ChatGPT-User",
  "Claude-User",
  "Perplexity-User",
  "MistralAI-User",
  "Gemini-Deep-Research",
  "meta-externalfetcher",
];

/* Blocked: SEO-data and brand-monitoring harvesters. None of them is a
   search engine or an AI assistant; they resell crawls of the site to third
   parties and put nothing back (no index, no citation, no link). PetalBot is
   deliberately NOT here: it is Huawei's Petal Search engine, not a scraper. */
const BLOCKED = [
  "DataForSeoBot", // SEO data reseller
  "SemrushBot-OCOB", // Semrush content-outline scraper (not its rank crawler)
  "magpie-crawler", // Brandwatch social/brand monitoring
  "AwarioRssBot", // Awario brand monitoring
  "AwarioSmartBot",
  "peer39_crawler", // ad-targeting content classifier
  "Scrapy", // the scraping framework's default UA: a bot that never named itself
];

export default function robots(): MetadataRoute.Robots {
  const base = publicEnv.siteUrl.replace(/\/$/, "");
  return {
    rules: [
      /* Everyone: allowed. /api is machine surface with nothing to index.
         A named group replaces the wildcard for that agent, so every named
         group below repeats the /api disallow. */
      { userAgent: "*", allow: "/", disallow: ["/api/"] },
      ...AI_AGENTS.map((userAgent) => ({ userAgent, allow: "/", disallow: ["/api/"] })),
      ...BLOCKED.map((userAgent) => ({ userAgent, disallow: "/" })),
    ],
    sitemap: `${base}/sitemap.xml`,
    host: base,
  };
}
