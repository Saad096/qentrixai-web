# Search demand and AI-citation patterns (Parts A and C)

Date: 2026-11-27. Research only; nothing in `src/` was touched. Part B (AI answer baseline) is in `../02-ai-baseline.md`.

## How this was measured, and what it can't tell you

- **No keyword-volume API.** There are no invented volumes here. Demand is rated **high / medium / low (relative)** from observable signals:
  1. **Google autocomplete.** Whether Google suggests the term and its commercial modifiers ("company", "services"). Fetched from `suggestqueries.google.com` (client=firefox, hl=en, gl=us) on 2026-11-27. Suggestions are Google's own prediction of common queries, so presence is a weak but real popularity signal. An **empty** suggestion list means too little volume to predict.
  2. **Who ranks.** Claude WebSearch (US) and Parallel web search, both run 2026-11-27. Neither is a live Google SERP. They're two independent indexes that approximate it. **Google SERP features (ads, PAA, AI Overview) were not observable** from these tools, so features are listed only where a third-party source reports them.
  3. **Third-party volume or CPC figures**, quoted with their source and labelled as that source's claim.
- Google Trends wasn't fetchable in a form that could be cited. Trend claims come from third-party analyses that used Trends or DataForSEO.

---

## Part A: search demand

### A1. Category queries

| # | Query (and variants found) | Relative demand (evidence) | Intent | Who ranks (domain, page type) | Winning content type | What a QentrixAI page needs to compete |
|---|---|---|---|---|---|---|
| 1 | **agentic AI development company** / agentic ai development services | **High.** "agentic ai development services" is a Google suggestion [S1]. The head term "agentic ai" has about 110,000 US searches a month, ahead of "chatbot", with CPC of $15.18 ("agentic ai") and $25.91 ("ai agents") per Corewire's DataForSEO pull [S2]. Agentic-intent terms grew a median 31% YoY [S3]. | Commercial | Claude index: **top 17 are all Clutch** `/developers/artificial-intelligence/agents?page=N` directory pages [S4]. Parallel: vendor listicles: raftlabs.com, pixelmatters.com, pangea.ai, ninetwothree.co, alphacorp.ai, unicoconnect.com, ailoitte.com, tinkpro.com, workast.com [S5] | **Directory + vendor-written "Top N … 2026" listicles.** Almost every listicle is written by a vendor that includes itself. | A service page alone won't rank against Clutch. Needed: (1) a Clutch profile with reviews; (2) placement on third-party listicles; (3) our own honest comparison or listicle page with a disclosure (the pattern every competitor uses); (4) a service page titled with the term, e.g. "Agentic AI development company". |
| 2 | **AI agent development services** / company / company in [city] | **High.** "ai agent development company" and "…services" are both suggested, plus geo modifiers (India, UK, Dubai, Germany) [S1]. | Commercial | seo.com, Clutch (multiple), salesforce.com (guide), ibm.com (explainer), softwaretestinghelp.com (listicle), masterofcode.com, innowise.com, litslink.com, bigdataboutique.com (service pages) [S6] | Mixed: service pages + directory + explainers from platform vendors | A dedicated service page with "AI agent development services" in title and H1, plus pricing ranges and a "what it costs" section. Cost and timeline are what the listicles quote. |
| 3 | **RAG development company** / services | **Medium-high.** "rag development company" and "rag development services company" are suggested, both with commercial subtype codes [S1]. | Commercial | **Service pages dominate:** pixelplex.io, scand.com, redwerk.com, itrexgroup.com, n-ix.com, bacancytechnology.com, suffescom.com, miquido.com, appinventiv.com, AWS Marketplace listing; listicles raftlabs.com and integrio.net "Top RAG development companies 2026" [S7] | **Service page** (unusual: Clutch is not dominant here) | Best organic opening of the set. A page titled "RAG development company" with architecture specifics (hybrid retrieval, re-ranking, eval sets, permission-aware retrieval), cost ranges and a case study. |
| 4 | **enterprise RAG / AI knowledge search** | **Medium**, but mostly technical. Suggestions are "enterprise rag architecture / benchmark / leaderboard / github" [S1]: engineers, not buyers. | Mostly informational | coveo.com, algolia.com (search vendors' whitepapers), reply.com, dev.to guide, n-ix.com, kanerika.com, lucidworks.com [S8] | Platform vendors' guides and whitepapers | Use it as **blog/insight** territory ("enterprise RAG architecture"), linking to the RAG service page. Don't make it the commercial page's head term. |
| 5 | **voice AI agents for call centers** / voice AI development company / ai voice agent development company | **High and rising.** Suggestions: "voice ai development company", "ai voice agent development company / services" [S1]. Rising Trends reports "ai receptionist" at about 301k searches (about 68x YoY) and "ai call centers" about 27k (158x over 5 years) [S9]. | Commercial (a mix of platform buyers and build buyers) | **Platforms' self-ranking listicles:** retellai.com "best voice agents for call centers" (4 language versions), murf.ai, voiceflow.com, signalwire.com; news venturebeat.com; dev shops forasoft.com, excellentwebworld.com, bitcot.com [S10]; raftlabs.com "top voice AI agent development companies" [S11] | Platform listicles (Retell, Murf) for "call center"; service pages with **per-minute cost and latency numbers** for "development company" | Must answer "platform (Retell/Vapi) or custom build?" and show per-minute economics and latency. Competitor pages that rank quote $/min and ms figures (forasoft: <800 ms, from $29k; axionry: 2.5¢/min) [S12]. Our VoxRoute / NurturHQ products are a real differentiator if shown with numbers. |
| 6 | **sovereign AI deployment / private LLM deployment / on-prem LLM** | **Medium**, fragmented. "sovereign ai" is about 165k searches, about 69x YoY, but mostly geopolitical and investor intent ("sovereign ai stock", "palantir") [S9][S1]. "private llm" suggestions are consumer apps (iOS/Android). "on premise llm deployment / solution / hosting / hardware" are suggested [S1]. | Mixed: informational + commercial for "deployment/solution" | gartner.com session, tcs.com whitepaper, petronellatech.com, nublue.co.uk, getmaxim.ai reference architecture, techstrong.ai, cmarix.com, spaceo.ai, sphereinc.com, palark.com, rackcorp.com, blog.premai.io [S13]. Listicle: krazimo.com "Best private LLM development companies (2026)" lists Red Hat, IBM watsonx, Cohere, Dell, HPE, TrueFoundry: **platforms, not studios** [S14] | Guides and reference architectures; buyer listicles name platforms | Target **"on-premise LLM deployment"** and **"private LLM deployment services"**, not "sovereign AI" (wrong intent). Needs a reference architecture diagram, hardware sizing, a residency vs sovereignty distinction and a named model list. |
| 7 | **inference cost optimisation / LLM cost reduction** | **Medium, but informational.** Suggestions are all calculators and comparisons ("llm cost comparison", "llm inference cost per token", "llm cost calculator") [S1]. No consulting firm surfaced in the Claude index [S15]. | **Informational** (DIY) | datacamp.com (10 language copies), dev.to (8+ practitioner posts), sitepoint.com, analyticsvidhya.com, dzone.com, nops.io, levelup.gitconnected.com [S15][S16] | **Practitioner how-to posts with real numbers** ("cut my bill from $4,000 to $300") | The commercial query barely exists. Win with **one data-rich guide plus a calculator** (calculators are a suggested query), and convert from there. This is where our "does it need an LLM at all?" LinkedIn positioning [S17] fits. |
| 8 | **AI MVP development** / company | **Low-medium.** Google returned **no autocomplete** for "ai mvp development" [S1]. SERP is still full of service pages. | Commercial | sysgears.com, innowise.com, raftlabs.com, leanware.co, pixelplex.io, saigontechnology.com, masterofcode.com, cleveroad.com, empat.tech, purrweb.com, sumatosoft.com, Clutch review pages [S18] | Service pages with **fixed scope / timeline / price** | **qentrix-ai.com/services/ai-mvp-development ranked #1 in Parallel** for "AI MVP in 6 weeks development studio" [S19]. Long-tail with our specific claim works. Add price ranges and a weekly deliverables table, and title it "AI MVP development". |
| 9 | **generative AI development company** / services | **High** (head term). Suggestions include "…company in india / dubai / usa", "…services company" [S1]. | Commercial | toptal.com, mindinventory.com, abtosoftware.com, spd.tech, Clutch, imaginovation.net, masterofcode.com, azumo.com, leewayhertz.com, designrush.com, bacancytechnology.com, appinventiv.com, addepto.com [S20] | Large-agency service pages + Clutch/DesignRush | Hardest head term (high-authority agencies). Treat as a **hub page** that links to agent/RAG/voice spokes, and don't expect to rank early. |
| 10 | **computer vision development company** | **Low-medium.** **No autocomplete** for "computer vision development" [S1]. | Commercial | Clutch, innowise.com (3 URLs), pixelplex.io, spd.tech, ventionteams.com, softwaretestinghelp.com listicle, yalantis.com, n-ix.com [S21] | Service pages + Clutch + listicle | Lower priority. One solid service page with edge and on-device specifics (our face-recognition and anti-spoofing work). |
| 11 | **intelligent document processing / document AI** | **Medium**, platform-led. Suggestions: "idp software / tools / aws / salesforce / open source / market size" [S1]. Buyers look for **software**, not builders. | Mixed, product-led | deviniti.com, infoq.com, v7labs.com, eleks.com, bigdataboutique.com, fullstack.com, persistent.com, raftlabs.com, larksuite.com "15 IDP software" [S22] | Platform comparisons + service pages | Position as "custom IDP when Textract/Document AI fall short": per-field accuracy measurement, human review. Compare against the named platforms. |
| 12 | **MLOps / LLMOps consulting** | **Low-medium.** "mlops consulting services / companies" suggested; "llmops" suggestions collapse into "mlops" and "llmops vs mlops" [S1]. | Commercial (MLOps), informational (LLMOps) | thoughtworks.com, bigdataboutique.com, n-ix.com, pythian.com, kellton.com, zymr.com, innowise.com, instinctools.com, spd.tech, teamvoy.com [S23] | Service pages from established consultancies | Use "LLMOps" as the angle (evals, tracing, cost control). Fewer strong pages, and it matches our "Let us run it after launch" offer. |
| 13 | **AI development company Pakistan** / in Pakistan / AI software house Lahore | **Medium (niche, high intent).** Suggestions: "ai development company in pakistan", "ai software development company in pakistan", "top ai companies in pakistan", "ai software companies in lahore" [S1]. | Commercial / navigational-local | Claude index: **Clutch PK pages (about 15 URLs) + DesignRush PK/Lahore** [S24]. Parallel: **self-published "Top N in Pakistan 2026" listicles by Pakistani studios** (visionnexera.com ranks itself #1 on 3 separate lists; rixdigi.com, moduluslabs.ai, sensviz.com, stixor.com, arbisoft.com, blog.abark.tech) [S25] | **Directory + self-published listicles** | Highest-leverage niche. (1) Get a Clutch PK profile with reviews; (2) appear on the existing self-published lists (several use alphabetical order and accept facts from Clutch [S25]); (3) a Lahore-hub page. QentrixAI appears on **none** of these lists today. |

**Variants found** (beyond the brief):

| # | Variant | Signal | Note |
|---|---|---|---|
| 14 | custom ai development company / services (+ "in usa", "in uk", "in australia") | Suggested [S1] | Geo modifiers show buyers search by country. A US-facing page (Wilmington) and a "for US companies" angle are both plausible. |
| 15 | ai voice agent development company / ai voice bot development services | Suggested [S1] | Sharper than "voice AI development". |
| 16 | on premise llm deployment / on premise llm solution | Suggested [S1] | The buyable form of "sovereign AI". |
| 17 | hire LangGraph developers / multi-agent system development | Toptal, Upwork, Fiverr, zignuts.com rank [S26] | Marketplace intent. Low value except as a staff-augmentation page. |
| 18 | AI consulting for small / mid-market business | DesignRush, raftlabs.com, leanware.co, perceptive-analytics.com, azumo.com [S27] | Listicle-led. Matches the "production for mid-market" pitch. |
| 19 | answer engine optimization services / AEO vs GEO | Suggested [S1] | We list AEO/GEO as a service. Note the name collision: qentrixai.com sells exactly this. |
| 20 | llm cost calculator / llm inference cost per token | Suggested [S1] | A free tool doubles as a link magnet. |
| 21 | ai agent development company vs in-house team | cogniqai.ai, brillnexsystems.com, gaper.io, modeloperator.io, iventureteam.com [S28] | Every vendor publishes this comparison, and AI engines cite them (see Part B). |

### A2. Directories and listicles that dominate (the off-site lever)

| Source | Where it dominates | Evidence | Action |
|---|---|---|---|
| **Clutch** (clutch.co) | Holds the entire Claude-index top 17 for "agentic AI development company", and the top results for "AI development company Pakistan", "computer vision" and "top agentic AI 2026" | [S4][S24][S21] | **Highest priority.** Create a profile; collect 3+ verified reviews (TriggerX, Grow9X, TechForge are already named on-site). No QentrixAI Clutch profile was found (01-audit H-11). |
| **DesignRush** | PK and Lahore AI category pages; generative-AI category; the brand SERP | [S24][S20][S29] | Profile exists. Fix the facts (founding year, address). |
| **GoodFirms** | Ranks #1 for the brand "QentrixAI" in the Claude index | [S29] | Profile exists but lists "Wilmington, California" and a +1 number not on our site (01-audit H-11). Fix it. |
| **Vendor-written "Top N 2026" listicles** (raftlabs, pixelmatters, pangea.ai, ninetwothree, alphacorp, unicoconnect, ailoitte, visionnexera, rixdigi, moduluslabs, arbisoft, sensviz, stixor) | Agentic, RAG, voice, Pakistan, private LLM | [S5][S25][S14] | Outreach to be included (several state inclusion criteria and use alphabetical order). Publish our own disclosed comparison pages. |
| softwaretestinghelp.com, TechReviewer (Fora Soft cites "Top 100+ Techreviewer 2026") | Agent and CV listicles | [S6][S12] | Secondary. |
| Upwork / Toptal / Fiverr | "hire LangGraph / agentic developers" | [S26] | Optional. Marketplace intent is lower value. |

### A3. Brand queries

| Query | Claude WebSearch (2026-11-27) | Parallel (2026-11-27) | Google autocomplete |
|---|---|---|---|
| **QentrixAI** | 1 goodfirms.co/company/qentrixai · 2 designrush.com/agency/profile/qentrixai · 3 **ai-search-intelligence-frontend.vercel.app/about (the other "QentrixAI")** · 4 f4.fund/startups/qentrix-ai · then unrelated (Syentrix, Agix). **qentrix-ai.com is not in the top 10.** Synthesised answer: "two different descriptions… unclear which is the current business" [S29] | 1 **qentrix-ai.com/** · 2 qentrix-ai.com/about · 3 **qentrixai.com/ (other company)** · 4 linkedin.com/company/qentrixai · 5 qentrixai.com/about · 6 f4.fund · 7 qentrix-ai.com/team · 8 /products · 9 DesignRush · 10 GoodFirms [S30] | "qentrixai" [S1] |
| **Qentrix AI** | Same top 4 (GoodFirms, DesignRush, imposter /about, F4), then lookalikes: Qutrix (G2), Querix, Zentrix, Kentrix, Centrox [S31] | (Same set) | n/a |
| **qentrix** | GoodFirms, **Q-Centrix** (healthcare data, acquired by MRO 2025), DesignRush, Qutrix (Indian software co.) [S32] | n/a | "qentrixai", **"qentrix stock"** [S1] |
| **Qentrix Inc** | No exact entity. Returns Qutrix, Q-Centrix, Quintrix, Quantix trademarks. The answer says it "couldn't confirm QentrixAI is incorporated under the name Qentrix Inc" [S33] | n/a | n/a |

**Brand-SERP reading:**
1. **Our own domain is invisible in one major index for our own name.** Third-party profiles (GoodFirms, DesignRush, F4) outrank us there. They carry the old "25+ systems, 12 countries" copy, and F4 says founded 2023 with co-founder Mehar Ullah [S30].
2. **The other "QentrixAI" (qentrixai.com, DGSOL) appears in both indexes**, and Tracxn describes "QentrixAI" as a San Francisco brand-visibility software company founded 2023 [S34]. Its product (AI search visibility) overlaps with our AEO/GEO service line, which makes the confusion worse.
3. **"Qentrix Inc" has no web footprint at all.** The legal name appears nowhere the indexes can see, so it can't serve as a disambiguator until it's on-site and in schema.
4. **Index snapshots are stale and inconsistent.** Two different homepage titles are indexed ("QentrixAI — AI systems that survive production" and "QentrixAI · AI products, agents & automation that ship"), and the hero garbage characters (01-audit C-01) are in the indexed excerpt [S30][S35].
5. LinkedIn is the strongest owned off-site page. Its "About" text gives the sharpest positioning seen anywhere ("Not every problem needs an LLM…"), but it says founded 2023 [S17].

---

## Part C: what gets a B2B services page cited by AI answers (2026 evidence)

### C1. Evidence table

| Finding | Strength | Source |
|---|---|---|
| **Retrieval decides citation more than page formatting.** Across 158,099 answers and 468,037 citations, every page ChatGPT cited was one its own search retrieved. Retrieval for the model's rewritten sub-queries explained 32% of variation, against 2.8% for page properties. Within a site, pages whose **title and paragraphs match the questions people ask** are cited more. FAQ blocks, schema, summary boxes and speed help only *across* sites. | Peer-reviewable preprint, large sample | Chen & Koudas, arXiv 2610.15033 [C1] |
| **Niche brands get named mainly via third-party pages.** For small vendors "which the models barely know", a vendor is named mainly when a cited third-party page names it (x39.7 for ChatGPT, against x4.2 for known brands). Without search evidence there's no stable ranking. | Same study | [C1] |
| **Listicles are the most-cited format.** 66.6% of AI citations are listicles; comparisons ("vs") come next at 8x less. 35.6% of cited listicles are published by a brand. **Claude cites a listicle 84.6% of the time for buying questions**, ChatGPT 52.8%. ChatGPT cites head-to-head comparisons more (16.1%). Reddit and YouTube make up about a quarter of citations in Google AI Overviews and AI Mode, under 3% elsewhere. | Vendor study, 617,985 citations, Sept 2026 | Otterly [C2] |
| **Off-site mentions correlate with AI visibility** independently of brand size. Reddit mentions correlate most strongly. The effect is strongest on AI Overviews (3.5x), weakest on ChatGPT (2.2x). | Vendor correlation study, 10k brands, 260M prompts | Ahrefs, 2026-11-03 [C3] |
| **What correlates within a domain (SISTRIX, 96,418 URLs):** a table of contents (1.7x); questions as subheadings; Article and FAQ schema; an author box with photo (1.4x); a visible last-updated date, 10+ external links, or 3+ schema types (each 1.3x); **the current year in the title (2.7x; an older year only 0.7x)**, which the authors flag as an initial indication, not a confirmed result. **llms.txt showed no measurable advantage.** | Vendor study, large sample, correlational | SISTRIX, 2026-10-22 [C4] |
| **Relevance, position, price and a recent timestamp drive "cited first"** in controlled two-source tests (252,000 trials, 6 LLMs). Explicit price information and a recent timestamp help consistently; formatting-only edits have little impact. | Controlled experiment (causal, inside RAG) | arXiv 2605.25517 [C5] |
| **Original GEO paper:** adding statistics, quotations and cited sources raised visibility of already-retrieved sources by up to about 40% in a testbed. The 2026 critical survey stresses this measures share of the generated text, **not** retrieval probability or clicks. "No reviewed technique shows a stable, longitudinal, cross-platform causal effect on organic discoverability." | Academic, with a critical re-read | Aggarwal et al. arXiv 2311.09735 [C6]; Martinez survey arXiv 2607.14035 [C7] |
| **Q&A formatting alone is weak** (−5.7% influence vs non-Q&A pages). Evidence density and semantic fit matter more. ChatGPT cites fewer sources but each one shapes the answer more. | Academic measurement, 21k citations | arXiv 2604.25707 [C8] |
| **Citations aren't mentions.** 62% of AI citations are "ghost citations": linked, but the brand is never named in the answer. ChatGPT cites 87% / mentions 20.7%; Gemini mentions 83.7% / cites 21.4%. Comparative content earns 2.4x more brand mentions. | Vendor study (Semrush + Kevin Indig) | Semrush, 2026-06-09 [C9] |
| **Google's official position:** no extra requirements for AI Overviews or AI Mode. A page must be indexed and snippet-eligible, and **crawling must be allowed in robots.txt and "by any CDN or hosting infrastructure"**. Google says to ignore llms.txt, "chunking" and inauthentic mentions; structured data isn't required but stays useful. | Primary, official | Google Search Central [C10][C11][C12] |
| **llms.txt is unproven.** Google Search ignores it (Illyes, July 2025; written guidance May/June 2026). SE Ranking found no correlation across about 300k domains. One log test saw 84 llms.txt requests in 62,100+ AI-bot visits, and AI bots fetch robots.txt about 112x as often. **But** Chrome Lighthouse 13.3 added an experimental "Agentic Browsing" llms.txt audit, and coding agents do read it. | Primary + several independent studies | [C10][C13][C14][C15][C16] |

### C2. Proven, probable and speculative

- **Proven (primary source or causal evidence):**
  - Being crawlable and indexed is the gate. Google says CDN or host blocking counts [C10], which matters given our Vercel 429 challenge (01-audit H-01).
  - Content that matches the buyer's question in its title and paragraphs gets retrieved and cited [C1][C5].
  - Recency and explicit prices help a source get cited first once it's retrieved [C5].
  - Statistics and quotations increase how much of a retrieved source an engine uses [C6].
- **Probable (large correlational studies, consistent across vendors):**
  - Third-party mentions and listicle inclusion, critical for a niche brand [C1][C2][C3].
  - Author identity with Person schema, a visible last-updated date, external source links, question H2s and a table of contents [C4].
  - Comparison pages for brand mentions [C9].
- **Speculative or no measured effect:**
  - llms.txt (no correlation [C13][C4]; Google ignores it [C10]). Its one real use for us is a cheap entity-disambiguation surface and agent readiness [C16]. Ship it as a low-effort hedge and say plainly that the effect is unproven.
  - "Year in the title" (flagged by its own authors as an initial indication [C4]).
  - "Chunking" and AI-only rewrites (Google says unnecessary [C11]).

### C3. What this means for QentrixAI (input to Phase 3/4, not decisions)

1. **The entity problem comes first.** As a niche brand, we get named mainly when third-party pages name us [C1]. Today the third-party pages either carry wrong facts or describe the other company. Fix the profiles, add Clutch, and get onto the self-published "Top N" lists before polishing on-page formats.
2. **Title and H1 = the buyer's question** (e.g. "RAG development company", "On-premise LLM deployment"). This is the single within-site lever with evidence [C1], and it matches 01-audit H-04.
3. **Put prices, timelines and dated "last updated" stamps on service pages** [C5][C4]. Competitors that rank already publish $/min, from-$ and week counts [S12][S18].
4. **Publish disclosed comparison pages** (build vs hire, platform vs custom voice, boutique vs large firm, our own honest "AI development companies in Pakistan" list). That's the format engines cite most [C2][C9], and every competitor already does it [S25][S28].
5. **Unblock the crawlers.** Unblock the Vercel challenge and robots.txt. Google says host-level blocking counts [C10].
6. llms.txt: cheap, harmless, unproven. Use it for the entity statement only.

---

## Sources

**Part A**
- [S1] Google autocomplete, `https://suggestqueries.google.com/complete/search?client=firefox&hl=en&gl=us&q=<query>`, fetched 2026-11-27 (raw output in session; reproducible with that URL).
- [S2] Corewire, "America now searches 'agentic AI' more than 'chatbot'", 2026-07-08, https://corewire.news/agentic-ai-vs-chatbot-search-data (DataForSEO Google Ads data; third-party figures).
- [S3] Lilach Bullock, "AI Search Demand Report 2026", 2026-06-24, https://www.lilachbullock.com/ai-search-demand-report-2026/
- [S4] Clutch, "Top AI Agent Development Companies", https://clutch.co/developers/artificial-intelligence/agents (and ?page=N variants), via Claude WebSearch 2026-11-27.
- [S5] https://www.raftlabs.com/blog/top-agentic-ai-development-companies ; https://www.pixelmatters.com/insights/top-ai-agent-development-companies ; https://pangea.ai/resources/best-ai-agent-development-companies ; https://www.ninetwothree.co/blog/ai-agent-development-companies ; https://alphacorp.ai/blog/top-ai-agent-development-companies-in-2026 ; https://unicoconnect.com/blogs/top-agentic-ai-development-companies ; https://www.ailoitte.com/blog/agentic-ai-development-companies ; https://tinkpro.com/top-agentic-ai-development-companies-in-2026 ; https://www.workast.com/blog/10-best-ai-agent-development-companies-to-automate-business-workflows-in-2026
- [S6] https://www.seo.com/ai/services/ai-agent-development/ ; https://www.salesforce.com/platform/ai-agent-development/ ; https://www.ibm.com/think/topics/ai-agent-development ; https://www.softwaretestinghelp.com/best-ai-agent-development-service-company/ ; https://masterofcode.com/ai-agent-development-services ; https://innowise.com/ai/development/agents/
- [S7] https://pixelplex.io/services/rag-development-company/ ; https://scand.com/services/rag-development/ ; https://itrexgroup.com/services/rag-as-a-service/ ; https://www.n-ix.com/rag-development-services/ ; https://www.raftlabs.com/blog/top-rag-development-companies ; https://integrio.net/blog/top-rag-development-companies ; https://aws.amazon.com/marketplace/pp/prodview-s3txdejs5gcig
- [S8] https://coveo.com/blog/enterprise-knowledge-retrieval/ ; https://www.algolia.com/resources/asset/what-to-know-when-implementing-rag-with-your-search-solution ; https://www.reply.com/valorem-reply/en/resources/insights/blog/azure/rag-architecture-for-enterprise-knowledge-management ; https://kanerika.com/services/rag-development/
- [S9] Rising Trends, "Top 50 AI Trends (November 2026)", https://www.risingtrends.co/trends/ai-trends-2026 (third-party volumes).
- [S10] https://www.retellai.com/blog/best-voice-agents-for-call-centers ; https://murf.ai/blog/best-voice-agents-for-call-centers ; https://www.voiceflow.com/go/ai-call-center ; https://venturebeat.com/ai/observe-launches-voiceai-agents-to-automate-customer-call-centers-with-realistic-humanlike-voices-that-dont-interrupt ; https://www.forasoft.com/ai-call-agent-development
- [S11] https://www.raftlabs.com/blog/top-voice-ai-agent-development-companies
- [S12] https://www.forasoft.com/ai-call-agent-development ; https://axionry.com/services/voice-ai-development
- [S13] https://www.gartner.com/en/conferences/emea/applications-uk/sessions/detail/4941008-Sovereign-AI-What-You-Need-to-Know-to-Host-LLMs-and-Agents-Privately ; https://www.tcs.com/what-we-do/services/artificial-intelligence/white-paper/building-future-ready-private-sovereign-ai ; https://www.getmaxim.ai/articles/on-premise-llm-deployment-a-reference-architecture.md ; https://techstrong.ai/features/private-llm-deployment-for-enterprises-on-premise-vs-cloud-vs-hybrid/ ; https://www.spaceo.ai/services/enterprise-llm-deployment ; https://palark.com/services/private-self-hosted-llm/
- [S14] Krazimo, "Best Private LLM Development Companies (2026)", https://krazimo.com/best-private-llm-development-companies
- [S15] https://www.datacamp.com/blog/ai-cost-optimization (multi-language copies dominate the Claude index for the query)
- [S16] https://dev.to/optyxstack/how-to-reduce-openai-bill-without-hurting-quality-a-practical-audit-framework-170e ; https://www.sitepoint.com/prompt-compression-cache-tuning-llm-api-costs/ ; https://www.analyticsvidhya.com/blog/2025/12/llm-cost-optimization/ ; https://levelup.gitconnected.com/we-cut-our-llm-bill-from-4-000-to-300-month-the-playbook-31a1527da276
- [S17] LinkedIn, QentrixAI company page, https://linkedin.com/company/qentrixai
- [S18] https://sysgears.com/service/ai-mvp-development/ ; https://raftlabs.com/services/ai-mvp-development-services ; https://leanware.co/insights/ai-mvp-development-company ; https://www.empat.tech/ai-development/ai-mvp-development-services ; https://clutch.co/go-to-review/mvpmule/442239
- [S19] Parallel search "AI MVP in 6 weeks development studio", 2026-11-27: #1 https://www.qentrix-ai.com/services/ai-mvp-development
- [S20] https://www.toptal.com/services/technology-services/generative-ai-development-services ; https://mindinventory.com/generative-ai-development/ ; https://www.designrush.com/agency/ai-companies/generative-ai ; https://leewayhertz.com/generative-ai-development-company
- [S21] https://clutch.co/developers/artificial-intelligence/computer-vision ; https://innowise.com/services/computer-vision-development/ ; https://ventionteams.com/services/computer-vision/development ; https://yalantis.com/services/computer-vision-development/
- [S22] https://deviniti.com/services/ai-document-processing-services/ ; https://www.infoq.com/articles/ocr-ai-document-processing ; https://www.v7labs.com/blog/intelligent-document-processing ; https://www.larksuite.com/en_us/blog/intelligent-document-processing-software
- [S23] https://thoughtworks.com/what-we-do/ai/mlops ; https://www.n-ix.com/llmops-consulting/ ; https://www.pythian.com/ai-development-services-consulting/mlops ; https://teamvoy.com/llmops-consulting-services/
- [S24] https://clutch.co/pk/developers/artificial-intelligence ; https://www.designrush.com/agency/ai-companies/pk ; https://www.designrush.com/agency/ai-companies/pk/lahore
- [S25] https://www.visionnexera.com/insights/top-ai-agent-development-companies-in-pakistan-2026 ; https://www.visionnexera.com/insights/top-rag-development-companies-pakistan-2026 ; https://www.visionnexera.com/insights/top-ai-voice-agent-companies-pakistan-2026 ; https://rixdigi.com/blog-post/top-ai-agent-development-companies-pakistan ; https://moduluslabs.ai/blog/best-ai-companies-in-pakistan-2026 ; https://sensviz.com/blog/top-ai-companies-in-pakistan ; https://stixor.com/blogs/top-ai-companies-pakistan ; https://arbisoft.com/blogs/top-ai-development-companies-pakistan ; https://blog.abark.tech/top-artificial-intelligence-companies-in-pakistan
- [S26] https://www.toptal.com/developers/langgraph ; https://www.upwork.com/hire/langgraph-specialists/ ; https://zignuts.com/hire-langgraph-developers
- [S27] https://www.raftlabs.com/blog/top-ai-consulting-companies-for-small-business ; https://www.perceptive-analytics.com/ai-consulting/ ; https://leanware.co/insights/ai-consulting-small-business
- [S28] https://cogniqai.ai/blog/ai-agent-development-company-vs-in-house-team ; https://www.brillnexsystems.com/blogs/in-house-vs-outsourced-ai-development ; https://gaper.io/in-house-development-vs-outsourcing ; https://www.modeloperator.io/blog/ai-consultancy-vs-in-house-team ; https://iventureteam.com/blog/ai-agent-development-build-vs-hire
- [S29] Claude WebSearch "QentrixAI", 2026-11-27: https://www.goodfirms.co/company/qentrixai ; https://www.designrush.com/agency/profile/qentrixai ; https://ai-search-intelligence-frontend.vercel.app/about ; https://f4.fund/startups/qentrix-ai
- [S30] Parallel search "QentrixAI" etc., 2026-11-27: https://www.qentrix-ai.com/ ; https://www.qentrix-ai.com/about ; https://www.qentrixai.com/ ; https://www.qentrixai.com/about ; https://linkedin.com/company/qentrixai ; https://f4.fund/startups/qentrix-ai
- [S31] Claude WebSearch "Qentrix AI", 2026-11-27 (adds https://www.g2.com/sellers/qutrix-solution , https://www.g2.com/products/querix/reviews)
- [S32] Claude WebSearch "qentrix", 2026-11-27 (https://www.cbinsights.com/investor/q-centrix ; https://linkedin.com/company/qutrix)
- [S33] Claude WebSearch "\"Qentrix Inc\"", 2026-11-27
- [S34] Tracxn, https://tracxn.com/d/companies/qentrixai/__x4lRz44j3D2TxqnTYPDmGIDLFu2I2g5DtbCQo9W4DKE
- [S35] Parallel search, 2026-11-27, homepage indexed with the title "QentrixAI · AI products, agents & automation that ship", https://www.qentrix-ai.com/

**Part C**
- [C1] Chen & Koudas, "What Drives AI Citations?", arXiv 2610.15033, 2026-10-10, https://arxiv.org/html/2610.15033
- [C2] Otterly.ai, "What Content Do AI Engines Cite? 617,985 Citations", 2026-10-14, https://otterly.ai/blog/content-types-cited-by-ai-study
- [C3] Ahrefs, "Which Types of Mentions Correlate the Strongest With AI Visibility?", 2026-11-03, https://ahrefs.com/blog/mention-types-ai-visibility
- [C4] SISTRIX, "Citation Worthiness: Which GEO Tactics Hold Up Across 96,418 URLs", 2026-10-22, https://www.sistrix.com/blog/citation-worthiness-study
- [C5] "What Gets Cited: Competitive GEO in AI Answer Engines", arXiv 2605.25517, https://arxiv.org/html/2605.25517
- [C6] Aggarwal et al., "GEO: Generative Engine Optimization", arXiv 2311.09735 (KDD 2024), https://arxiv.org/abs/2311.09735
- [C7] Martinez, "Optimizing Visibility in Generative Engines: A Critical Survey of GEO (2023–2026)", arXiv 2607.14035, https://arxiv.org/html/2607.14035
- [C8] "From Citation Selection to Citation Absorption", arXiv 2604.25707, https://arxiv.org/html/2604.25707
- [C9] Semrush, "Why 62% of AI citations don't lead to brand mentions", 2026-06-09, https://www.semrush.com/blog/the-ghost-citations-study/
- [C10] Google Search Central, "AI features and your website", https://developers.google.com/search/docs/appearance/ai-features
- [C11] Google Search Central, "Google's Guide to Optimizing for Generative AI Features", https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
- [C12] Google Search Central Blog, "Top ways to ensure your content performs well in Google's AI experiences", 2025-05-21, https://developers.google.com/search/blog/2025/05/succeeding-in-ai-search
- [C13] SE Ranking, "LLMs.txt: Why Brands Rely On It and Why It Doesn't Work", https://seranking.com/blog/llms-txt
- [C14] Optimizely, "Does llms.txt work?", 2026-10-13, https://www.optimizely.com/field-notes/articles/does-llms-txt-work
- [C15] Search Engine Land, "Google says normal SEO works for ranking in AI Overviews and LLMS.txt won't be used", 2025-07-24, https://searchengineland.com/google-says-normal-seo-works-for-ranking-in-ai-overviews-and-llms-txt-wont-be-used-459422 ; Momentic crawler list, https://momenticmarketing.com/blog/ai-search-crawlers-bots
- [C16] Search Engine Journal, "Google's llms.txt Guidance Depends On Which Product You Ask", 2026-05-20, https://www.searchenginejournal.com/googles-llms-txt-guidance-depends-on-which-product-you-ask/575431
