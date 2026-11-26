# SEO and AI-search (GEO) audit — www.qentrix-ai.com

Audit date: 2026-11-27. Read-only. Branch `revamp/v2` (source), production site (live HTML).
Scope: technical SEO, thin/overlapping pages, structured data, AI-crawler access and citability, entity consistency, off-site footprint.

## How this was measured

- **curl from this machine is blocked.** Every request (`/`, `/robots.txt`, `/sitemap.xml`, `/llms.txt`, a 404 URL), with any user agent (Chrome, Googlebot, GPTBot, ClaudeBot, PerplexityBot, curl), returned `HTTP/2 429` with `x-vercel-mitigated: challenge` and a "Vercel Security Checkpoint" page. That is Vercel Bot Protection (documented as deliberate in `src/app/robots.ts` comment block). Spoofed bot UAs from a non-verified IP get the challenge, which is expected; it means I could not test real crawler IPs.
- **Raw HTML was therefore collected through a real browser session** (Playwright passes the JS challenge once), then each URL was fetched with in-page `fetch()` — this returns the server HTML **without executing JS**, i.e. what a non-rendering crawler gets once past the edge. All 78 sitemap URLs were fetched this way (all returned 200). Raw dataset: scratchpad `seo-pages.json` (not committed).
- Word counts = whitespace tokens of `<main>` text after removing script/style/noscript. "Unique" = words in sentences that do not repeat on 3+ pages of the same section (strips CTA/boilerplate).
- Similarity = TF-IDF cosine on `<main>` text, plus Jaccard on title+H1+meta description tokens.
- Web visibility: Parallel web_search and Claude WebSearch (US index). **Google rankings were not measured** (no GSC/SERP API access) — anything below about Google position is unmeasured.

---

## Scores

| Area | Score | What a 10 looks like |
|---|---|---|
| **SEO (Google)** | **6 / 10** | Every indexable page has a unique, branded title and a non-truncated description; no thin or orphaned pages; accurate lastmod; Organization schema that matches the legal record; brand query returns the site plus its profiles in the top 5 with sitelinks. |
| **AI search (GEO)** | **3 / 10** | Any assistant asked "what is QentrixAI" retrieves qentrix-ai.com, describes an AI product studio in Wilmington/Lahore founded 2026 by Qentrix Inc, and never confuses it with the qentrixai.com AI-visibility tool; citation and training crawlers can read the site; every off-site profile states the same facts. |

Why not higher: the technical base is clean (78/78 pages 200, unique titles and descriptions, self-referencing canonicals, sitemap, Breadcrumb/Service/Article schema). What drags it down is entity, not plumbing: a second "QentrixAI" (qentrixai.com, no hyphen) outranks or co-ranks in two independent search indexes, four different founding years are published (2023, 2024, 2026, plus "5+ years"), schema states the wrong year and no legal name, and the site blocks or confuses several AI crawlers.

---

## Critical

### C1. A different "QentrixAI" owns the unhyphenated domain and is already being cited for our brand
- **Evidence:** `https://www.qentrixai.com/` and `https://ai-search-intelligence-frontend.vercel.app/` serve the same site: title "AI Search Intelligence Platform", logo text **"Qentrix AI"** (with space), body copy **"QentrixAI"** ("Ahmed founded QentrixAI…", "Join 500+ companies already using QentrixAI", "© 2026 QentrixAI"). It claims founder "Ahmed Khan… Ex-Google Stanford MBA", "500+ Enterprise Clients", "Series A $12M", milestones "23 Founded / 24 / 25 / 26". Footer: "Powered By DGSOL Creative Marketing Agency… A proprietary platform developed by DGSOL", offices Faisalabad (PK) and Liverpool (UK). It links **`linkedin.com/company/qentrixai` — the same LinkedIn slug as ours** — plus `twitter.com/qentrixai`, `github.com/qentrixai`, `hello@qentrixai.com`, `sales@qentrixai.com`.
- **Spillover already measured:** Tracxn profile "QentrixAI … based in San Francisco, founded in 2023 … Provider of software for monitoring brand visibility within AI models" (tracxn.com/d/companies/qentrixai/…) — Tracxn merged the two entities. Claude WebSearch for `QentrixAI` returned the imposter's `/about` page in the top 3 and **did not return qentrix-ai.com at all** in its top 10; its synthesized answer said "two different descriptions… unclear which one is the company you mean". Parallel search for `QentrixAI` ranked `qentrixai.com` #1, `qentrix-ai.com` #2.
- **Fix:** see §5d disambiguation plan. Owner decision needed on legal/trademark route.

### C2. Organization schema states facts that contradict the record
- `foundingDate: "2024"` — `src/lib/seo.ts:158` (true year 2026, per owner; DesignRush and GoodFirms both say 2026).
- `legalName` absent from schema; `src/data/company.ts:45` sets `legalName: "QentrixAI"` (should be "Qentrix Inc").
- `sameAs` includes `https://github.com/Saad096` (a personal account) — `src/lib/env.ts:71` default, emitted at `src/lib/seo.ts:207`. In Organization `sameAs` this tells Google/AI that a person's GitHub *is* the company.
- Emitted on all 78 pages (Organization block present on every page measured).
- **Fix:** `foundingDate: "2026"`, add `legalName: "Qentrix Inc"`, drop the personal GitHub from Organization `sameAs` (move it to a `Person` node for the founder), add DesignRush/GoodFirms/F6S/Crunchbase-when-created URLs to `sameAs`, add `alternateName: ["Qentrix AI","Qentrix Inc"]`, `foundingLocation`, `numberOfEmployees` (2–10 matches LinkedIn), `knowsAbout` (services). Add `disambiguatingDescription`: "AI product studio (qentrix-ai.com). Not affiliated with qentrixai.com."

### C3. Founding date / company age is stated four different ways
See §5c. "Founded in 2024, in Lahore." is a visible H2 on /about; LinkedIn says 2023; F4 Fund says 2023; DesignRush/GoodFirms say 2026; home says "5+ years in AI and data engineering" and "Across five years of AI and data engineering". For an entity that AI engines must resolve, conflicting founding facts are the single most damaging inconsistency after C1.

### C4. Stray `#####…333@@#@#@##@$$#$` text is rendered in the hero, visible, and indexed
- **Source:** `src/components/ui/HeroVideo.tsx:104-106`. Lines 104–105 append `###…` inside a JSX comment (harmless); line 106 puts `#################################################333@@#@#@##@$$#$` **after** the closing `*/}`, so it is a JSX text node.
- **Live:** present in raw server HTML of `/` (only page affected; 0 hits on the other 77). In the browser it is a visible text node in `DIV.hero-video`, 817×21 px at y≈1103, colour rgb(35,35,31), `visibility: visible`, no `aria-hidden` ancestor — so sighted users, screen readers, and crawlers all get it.
- **Already in third-party indexes:** the Parallel index snippet of the home page includes the string verbatim directly under the hero copy.
- **Fix:** delete the trailing characters on line 106 (one-line change), redeploy, then request re-crawl in GSC.

---

## High

### H1. Bot Protection challenge returns 429 to every non-verified client
- **Evidence:** curl results above; header `x-vercel-mitigated: challenge`, `cache-control: private, no-store`.
- **What it means:** Googlebot/Bingbot and agents on Vercel's verified-bot list should pass (I could not verify from real crawler IPs — unmeasured). Anything not on that list gets a JS challenge it cannot solve: unverified AI fetchers, many link-preview unfurlers, SEO tools (Ahrefs/Semrush site audits), schema validators run from third-party servers, `llms.txt` consumers, and agentic browsers that fetch with plain HTTP. The Claude WebSearch index not returning qentrix-ai.com for its own brand (C1) is consistent with this, though not proven by it.
- **Fix:** keep Bot Protection but switch from always-challenge to challenge-on-anomaly; add a firewall bypass rule for `/robots.txt`, `/sitemap.xml`, `/llms.txt`, `/opengraph-image*`; verify in Vercel logs that Googlebot, Bingbot, OAI-SearchBot, ChatGPT-User, Claude-SearchBot, Claude-User, PerplexityBot and Perplexity-User get 200. Then re-run this audit with curl.

### H2. `X-Robots-Tag: noai, noimageai` on every response
- **Evidence:** `next.config.mjs:64`; header seen on 78/78 pages and on the 404.
- **Meaning:** `noai`/`noimageai` are not Google or Bing directives (Google ignores unknown values; it does not affect Search or AI Overviews, which are governed by Googlebot and `Google-Extended`). A minority of AI crawlers and dataset builders honour them as "do not use for AI". So the header does nothing for Google, and where it is honoured it works against the owner's goal of being cited in AI answers. It also contradicts robots.txt, which explicitly allows `Google-Extended` and the citation bots.
- **Fix:** remove the header. Express training opt-outs only in robots.txt, where they are per-agent.

### H3. Training crawlers blocked — strategic trade-off for brand recall
- robots.txt blocks `GPTBot`, `ClaudeBot`, `CCBot`, `Applebot-Extended`, `meta-externalagent`, `Amazonbot`, `cohere-ai` and others (full table in §AI-crawler table). Citation/search agents are allowed.
- **Consequence:** live-retrieval answers can cite the site; but the *parametric* knowledge of future GPT/Claude/Llama models (what they say about "QentrixAI" with no browsing) will be learned from the imposter and directory pages, not from us. CCBot (Common Crawl) feeds most open models. Given C1, that is the wrong way round for a young brand.
- **Recommendation (owner decision):** allow `GPTBot`, `ClaudeBot`, `CCBot`, `Applebot-Extended` at least on `/`, `/about`, `/services*`, `/case-studies*`, `/products*`, `/llms.txt`; keep blocking pure scrapers (Bytespider, Scrapy, img2dataset, DataForSeoBot etc.).

### H4. No llms.txt
- `/llms.txt` → 404 (in-browser fetch). Low effort, harmless for Google (which ignores it), useful as a disambiguation surface: a canonical one-paragraph entity statement + links to about/services/case studies.

### H5. 32 of 78 meta descriptions end with a truncation ellipsis
- `clamp()` in `src/lib/seo.ts:51-58` cuts long source text and appends "…". Affected: `/`, `/case-studies`, 8 services (computer-vision, sovereign-ai, inference-engineering, ai-saas-and-mobile, model-training, hire-ai-engineers, aeo-and-geo, blockchain-web3), **all 16 industries**, 6 of 12 blog posts. Example `/industries/public-sector`: "We have not published a public-sector engagement, so this page describes what we would build rather than what we have. The constraint that shapes everything…" — the snippet leads with a disclaimer and ends mid-thought.
- **Fix:** write a dedicated 140–155-char `metaDescription` field per data item; keep `clamp` only as a guard.

### H6. Industry titles are lower-cased by template, producing broken titles
- `src/app/industries/[slug]/page.tsx:34`: `` title: `AI for ${ind.name.toLowerCase()}` ``. Live results: "AI for consumer ai | QentrixAI", "AI for ai automation | QentrixAI", "AI for enterprise it and workforce | QentrixAI", "AI for saas and platform engineering | QentrixAI".
- **Fix:** per-industry `seoTitle` field, e.g. "AI for SaaS and platform teams | QentrixAI".

### H7. Thin and overlapping inner pages (details in §2)
- 11 product pages: 141–352 main words (116–328 unique). 8 of 12 blog posts: 165–209 words while labelled "6–10 min read" (e.g. `/blogs/mlops-observability-llm-systems`: 174 words, "10 min read"; reading time is hard-coded in `src/data/blogs.ts:21,43,60,77…`).
- 3 industry pages exist only to say "We have not published a … engagement" (public-sector, agriculture-and-agritech, logistics); their title+H1+description Jaccard is 0.36–0.58 with each other (template clones).
- `/services/sovereign-ai` — a priority query — is the thinnest service: 359 main words, **~131 unique**, and the only service page without FAQPage JSON-LD (it has its own `src/app/services/sovereign-ai/page.tsx`).

### H8. Weak internal links to priority service pages and older posts
Inbound links from other sitemap pages (raw HTML, self-links excluded; nav/footer links count once per page):
- `/services/ai-strategy-consulting`: **1** (only `/services`).
- `/services/ai-mvp-development` (target query "AI MVP development"): **2**.
- `/services/ai-saas-and-mobile`, `/services/model-training`: 3. `/services/hire-ai-engineers`, `/services/aeo-and-geo`, `/services/blockchain-web3`, `/services/data-science-ml`: 5.
- `/products/voicebot`, `/products/nurturhq`: 2. `/products/voxroute`: 3.
- 8 older blog posts: **1** each (only `/blogs`).
- By contrast, the 8 services in the footer/nav menu (generative-ai, agentic-ai, rag-enterprise-search, voice-ai, computer-vision, nlp-document-ai, sovereign-ai, inference-engineering, managed-ai-services, edge-ai, cloud-devops-mlops) get 77.
- No true orphans (every sitemap URL has ≥1 inbound link).
- **Fix:** add `ai-mvp-development` to the nav/footer service list (it's a target query and the "6-week MVP" is the headline stat); link the 6wk stat on `/` to it; link each blog post from the matching service page; add "related posts" to service pages.

---

## Medium

### M1. Sitemap `lastmod` is the build time, not the content date
- `src/app/sitemap.ts`: `const now = new Date()` applied to every static and detail route. Live: 66 of 78 URLs carry `2026-10-16T09:32:02.699Z` (the last production build); only the 12 blog posts carry real dates. Google discounts lastmod that changes on every deploy without content change.
- Also notable: production was last built 2026-10-16; anything fixed on `revamp/v2` is not live.
- **Fix:** add `updatedAt` to each data item and use it; for static pages, use the git commit date of the page file at build time.

### M2. 8 titles drop the brand
Titles over ~48 chars lose the `| QentrixAI` suffix: 4 case studies (`multi-agent-ai-platform`, `enterprise-document-intelligence`, `meeting-intelligence-platform`, `computer-vision-systems`) and 4 blog posts. No title exceeds 60 chars; none are duplicated. Minor for SEO; matters for brand-query SERP consistency.

### M3. No question-form H2s; answer-first passages are rare
- H2s ending in "?": 0 of 24 on `/`, 0 of 20 on `/about`, 0 of 19 on `/services/agentic-ai`, 0 of 16 on a case study, 1 of 12 on a blog post. H2s are rhetorical ("The demo is the easy part.", "Six reasons, and the receipts for each.").
- The phrase "AI product studio" — the category the business wants to own — **does not appear in visible text on any of the 6 key pages checked**; it exists only in meta/schema.
- The home H1 ("AI systems that survive real users, real load, and handover.") never names the company or category.
- **Fix:** add a 40–60-word answer-first summary under each H1 ("QentrixAI is an AI product studio, incorporated as Qentrix Inc in Delaware in 2026 with an engineering hub in Lahore. We build…"); convert 2–3 H2s per service page to the questions buyers type ("How much does an AI agent cost to run?").

### M4. Article schema gaps
- `author` is `{"@type":"Person","name":"Saad Alam"}` with no `url`/`sameAs`, and there is no Person entity anywhere on the site (no `/team` page — it redirects). Google uses author entities for E-E-A-T; AI engines use them to attribute.
- 9 of 12 Articles have no `image` (only the three 2026-H2 posts have one); Google requires image for Article rich results.
- `datePublished = dateModified` everywhere.
- **Fix:** Person node (`@id: /about#saad-alam`, jobTitle, worksFor → Organization, sameAs LinkedIn/GitHub) on /about, referenced by `author.@id`; add images.

### M5. Case studies and industries have no content schema
- Case study pages: Organization, WebSite, BreadcrumbList only. Add `Article` (or `CreativeWork`) with `about` → the Service, and `mentions` → the product.
- Industry pages: BreadcrumbList only. Optional `WebPage` with `about`.
- `/contact` has no `ContactPage`; `/about` no `AboutPage`. Low value but cheap.

### M6. OG image is the same for 75 of 78 pages
`/opengraph-image` on 75 pages; only 3 blog posts have their own. When a page is shared or shown in an assistant card, every page looks identical.

### M7. Service H1/titles are slogans, not queries
"Put agents to work", "Make your knowledge answer", "Keep the model inside your border", "Make inference cost what it should". None contains "agentic AI development", "RAG development", "sovereign AI", "inference cost optimisation" — the target queries. Titles are where Google weighs this most.
- **Fix:** keep the slogan as H1 if wanted, but make `<title>` query-led: "Agentic AI development company | QentrixAI", "RAG development services | QentrixAI", "Sovereign AI deployment | QentrixAI", "Inference cost optimisation | QentrixAI", "AI MVP development in 6 weeks | QentrixAI", "Voice AI development | QentrixAI".

---

## Low

- **L1.** 404 behaviour is correct: unknown URL → 404 status, `<meta name="robots" content="noindex">`. But its `<title>` is the home title "QentrixAI — AI systems that survive production" — give it its own.
- **L2.** Sitemap home `<loc>` is `https://www.qentrix-ai.com` (no slash); canonical is also no-slash; BreadcrumbList uses `https://www.qentrix-ai.com/`. Harmless; align to one form.
- **L3.** robots.txt contains `Host:` (Yandex-only, ignored by Google). Harmless.
- **L4.** FAQPage JSON-LD on home and 20 service pages: **info only** — Google retired FAQ rich results (May 2026). It still gives AI engines clean Q/A pairs; keep it, don't expect SERP features. Never add HowTo.
- **L5.** Stat wording drifts: "12 client geographies served" (home), "12 geographies served from one hub" / "Two offices, twelve time zones" (about), "working across 12 time zones" (home), "clients across 12 countries" (directory profiles). Pick one phrase.
- **L6.** Google's indexed title for `/` (as seen in the Parallel index) is "QentrixAI · AI products, agents & automation that ship", not the current "QentrixAI — AI systems that survive production" — a stale index copy. Unmeasured in Google directly; check in GSC.

---

## 1. Technical findings — reference data

### Redirect chain / canonical host
| Request | Result |
|---|---|
| `http://qentrix-ai.com` | 308 → `https://qentrix-ai.com/` (curl) |
| `http://www.qentrix-ai.com` | 308 → `https://www.qentrix-ai.com/` (curl) |
| `https://qentrix-ai.com/about` | ends at `https://www.qentrix-ai.com/about` (browser; status code not observable because curl got 429) |
| `https://www.qentrix-ai.com/*` | 200 to browsers; 429 challenge to curl |

Apex → www takes two hops from `http://qentrix-ai.com` (http→https apex→www). Fine, but a single 308 to `https://www.` would be cleaner. Canonical tags: present on 78/78, absolute, self-referencing, www, no trailing slash. Meta robots: `index, follow` on 78/78.

### Titles and descriptions (78 URLs)
- Duplicates: **0** titles, **0** descriptions.
- Title length 15–59 chars; none > 60. Short/generic: `ALA | QentrixAI` (15), `Careers | QentrixAI` (19), `Contact | QentrixAI` (19), product titles are the bare product name (20–30).
- Descriptions < 120 chars: `/privacy` (77), `/case-studies/computer-vision-systems` (87), `/case-studies/meeting-intelligence-platform` (102), `/products/voxroute` (108), `/services/no-code-automation` (109), `/contact` (110), `/products/medaculous` (111), `/case-studies/ai-ivr-platform` (113), `/services/generative-ai` (115), `/products/neuromesh` (116), `/products/nurturhq` (116), `/products/documentai` (118). None > 160.
- Missing: none.

### robots.txt (live)
`User-Agent: *` Allow `/`, Disallow `/api/`; 29 agents fully disallowed; 12 agents explicitly allowed; `Sitemap: https://www.qentrix-ai.com/sitemap.xml`. Source `src/app/robots.ts`.

---

## 2. Thin / overlapping pages

### Services (21)
| Page | main words | unique ~ |
|---|---|---|
| inference-engineering | 1042 | 904 |
| rag-enterprise-search | 711 | 362 |
| agentic-ai | 631 | 365 |
| responsible-ai | 616 | 343 |
| nlp-document-ai | 611 | 342 |
| ai-saas-and-mobile | 595 | 367 |
| computer-vision | 574 | 339 |
| managed-ai-services | 572 | 342 |
| generative-ai | 569 | 354 |
| ai-mvp-development | 562 | 349 |
| edge-ai | 562 | 318 |
| no-code-automation | 521 | 316 |
| voice-ai | 520 | 355 |
| cloud-devops-mlops | 507 | 283 |
| data-science-ml | 498 | 325 |
| hire-ai-engineers | 497 | 369 |
| aeo-and-geo | 477 | 352 |
| blockchain-web3 | 475 | 341 |
| model-training | 467 | 385 |
| ai-strategy-consulting | 450 | 314 |
| **sovereign-ai** | **359** | **131** |

Repeated boilerplate: 49 sentences appear on ≥3 service pages (e.g. "Model access sits behind an interface, so changing one is configuration and not a rewrite." on 21/21). Median pairwise body cosine 0.049; highest pairs:

| Pair | Body cosine | Read |
|---|---|---|
| generative-ai ↔ rag-enterprise-search | 0.224 | overlap in "LLM product" vs "knowledge answers" |
| computer-vision ↔ edge-ai | 0.222 | **merge candidate** — edge-ai's examples are on-device CV |
| rag-enterprise-search ↔ nlp-document-ai | 0.218 | **merge candidate** — document ingestion is RAG's front half |
| rag-enterprise-search ↔ sovereign-ai | 0.207 | |
| sovereign-ai ↔ edge-ai | 0.186 | |
| ai-mvp-development ↔ ai-saas-and-mobile | 0.184 | **merge candidate** — both "ship the product around the model" |
| sovereign-ai ↔ managed-ai-services | 0.183 | |
| hire-ai-engineers ↔ ai-strategy-consulting | 0.167 | both "advise and staff" |

No pair is a near-duplicate (all < 0.25), so this is topical overlap, not duplicate content. Recommendation: 21 → ~14 pages. Merge `nlp-document-ai` into `rag-enterprise-search` (as "RAG and document AI"), `ai-saas-and-mobile` into `ai-mvp-development`, `edge-ai` into `computer-vision` (or keep edge-ai and fold sovereign-on-device into it), `data-science-ml` + `model-training` into one "custom models" page; consider whether `blockchain-web3` and `aeo-and-geo` belong on an AI product studio's service list at all (they dilute topical authority for the target queries). 301 every merged URL. Expand `sovereign-ai` to ≥ 800 words of unique content since it is a priority query.

### Industries (16)
main 351–532 words; unique ~220–414. 22 sentences repeat on ≥3 pages. Highest body cosine: regulated-industries ↔ insurance-tech 0.278, regulated-industries ↔ legal-tech 0.245, customer-operations ↔ ai-automation 0.242, professional-services ↔ saas-and-platform 0.236, agriculture ↔ logistics 0.220. Title/H1/description Jaccard: public-sector ↔ agriculture 0.579, public-sector ↔ logistics 0.364, agriculture ↔ logistics 0.364 (all three are "We have not published a … engagement" pages).

Merge candidates: (a) `regulated-industries` + `insurance-tech` + `legal-tech` (+ `financial-services`) → one "Regulated industries" hub with sections; (b) `customer-operations` + `ai-automation`; (c) `professional-services` + `saas-and-platform`; (d) `public-sector`, `agriculture-and-agritech`, `logistics` → **noindex or remove** until there is an engagement to show (they are speculative by their own admission). `consumer-ai` and `ai-automation` are capabilities, not industries. Target: 16 → 7–8.

### Products (11) and blog
Product pages 141–352 words — thin for indexable pages. Either expand each to problem/how it works/stack/screens/status (≥ 400 words) or consolidate to `/products` with anchors and keep only 3–4 flagship product URLs. Blog: 8 legacy posts at 165–209 words (Jan–Apr 2026) with inflated reading times; expand or merge into the related service pages.

---

## 3. Structured data

| Page type | Blocks found (raw HTML) | Issues |
|---|---|---|
| All pages | Organization (`@id #organization`), WebSite | foundingDate 2024 (wrong), no legalName, personal GitHub in sameAs, telephone is a PK mobile only, no alternateName/disambiguatingDescription. WebSite has no SearchAction (fine; no site search). |
| Home | + FAQPage | FAQ = info only (no rich result). |
| Service (20 template) | + Service, FAQPage, BreadcrumbList | `Service.name` is the slogan ("Put agents to work"); `serviceType` is a group ("Build") not the service; no `offers`/`category`. Use `name: "Agentic AI development"`, `serviceType: "Agentic AI development"`, `alternateName` = slogan. |
| /services/sovereign-ai (own page) | + Service, BreadcrumbList | no FAQPage, unlike the other 20. |
| Case study | BreadcrumbList only | add Article/CreativeWork with `about` Service, dates. |
| Product | + SoftwareApplication, BreadcrumbList | no `offers` → Google's SoftwareApplication rich result requires offers + aggregateRating/review; won't qualify (fine, but don't expect a rich result). `applicationCategory: BusinessApplication` on all 11 incl. consumer ones. |
| Industry | BreadcrumbList only | acceptable. |
| Blog post | + Article, BreadcrumbList | author Person has no url/@id; 9/12 lack image; dateModified = datePublished. |
| About | BreadcrumbList | no AboutPage, **no Person schema** for the named CEO. |
| Contact | BreadcrumbList | no ContactPage. |
| Listing pages (/services, /products, /case-studies, /industries, /blogs) | + ItemList (4 blocks) | ok. |

Generator: `src/lib/seo.ts:130-340`. JSON-LD validates syntactically on all 78 pages (all blocks parsed as JSON).

---

## 4. AI search / GEO

### AI-crawler table (live robots.txt, 2026-11-27)
| Agent | Purpose | robots.txt | Note |
|---|---|---|---|
| Googlebot | Search + AI Overviews | Allowed (`*`) | |
| Google-Extended | Gemini training/grounding | **Allowed** | |
| Bingbot | Bing + Copilot + ChatGPT search index | Allowed (`*`) | |
| OAI-SearchBot | ChatGPT search | **Allowed** | |
| ChatGPT-User | ChatGPT user fetch | **Allowed** | |
| GPTBot | OpenAI training | **Blocked** | see H3 |
| Claude-SearchBot | Claude search | **Allowed** | |
| Claude-User | Claude user fetch | **Allowed** | |
| ClaudeBot | Anthropic training | **Blocked** | see H3 |
| anthropic-ai, Claude-Web | legacy Anthropic | Blocked | |
| PerplexityBot | Perplexity index | **Allowed** | |
| Perplexity-User | Perplexity fetch | **Allowed** | |
| Applebot | Siri/Spotlight | Allowed (`*`) | |
| Applebot-Extended | Apple AI training | **Blocked** | |
| CCBot | Common Crawl (feeds most LLMs) | **Blocked** | see H3 |
| meta-externalagent | Meta AI training | Blocked | |
| meta-externalfetcher | Meta AI user fetch | Allowed | |
| Amazonbot | Alexa/Amazon | Blocked | |
| cohere-ai, cohere-training-data-crawler | Cohere | Blocked | |
| Bytespider | ByteDance | Blocked | |
| MistralAI-User | Le Chat fetch | Allowed | |
| DuckAssistBot | DuckDuckGo AI | Allowed | |
| Gemini-Deep-Research | Gemini | Allowed | |
| YouBot | You.com | Allowed | |
| Diffbot, omgili, Timpibot, Webzio-Extended, ImagesiftBot, img2dataset, Scrapy, DataForSeoBot, SemrushBot-OCOB, PetalBot, etc. | scrapers/datasets/SEO | Blocked | |

Plus every response carries `X-Robots-Tag: noai, noimageai` (H2) and non-verified clients get a 429 challenge (H1).

### Raw-HTML facts table (no JS; in-page fetch of server HTML)
| Fact | `/` | `/about` | `/services` | `/services/agentic-ai` | case study (`ai-ivr-platform`) | `/contact` |
|---|---|---|---|---|---|---|
| What QentrixAI does (agentic/RAG/voice in text) | yes | yes | yes | yes | yes | yes |
| Category phrase "AI product studio" in visible text | **no** | **no** | **no** | **no** | **no** | **no** |
| Service list | yes (sections) | yes | yes | footer | footer | footer |
| Wilmington / Delaware | yes | yes | yes (footer) | yes (footer) | yes (footer) | yes |
| Lahore | yes | yes | yes (footer) | yes (footer) | yes (footer) | yes |
| 25+ systems | yes | no | no | no | no | no |
| 12 geographies | yes | yes | no | no | no | no |
| 6-week MVP | yes | yes | no | no | no | yes |
| Founding year | no | **"Founded in 2024"** (wrong) | no | no | no | no |
| Legal name "Qentrix Inc" | **no** | **no** | **no** | **no** | **no** | **no** |
| Email | yes | yes | yes | yes | yes | yes |

Good: everything is server-rendered (Next.js SSR); nothing needed JS. Gap: the legal name appears nowhere on the site (0 hits in raw HTML of all 78 pages and 0 in `src/`), and the footer reads "2026 QentrixAI. All rights reserved." (no ©, no legal entity).

### llms.txt
`/llms.txt` 404, `/llms-full.txt` 404 (curl 429; in-browser 404).

### Passage citability
Weak-to-moderate. Strengths: concrete, dated facts in newer posts ("In December 2025 Anthropic donated MCP…"; "The July 2026 specification…"), FAQ answers that are 2–3 self-contained sentences, case studies with before/after numbers ("0 to 70% of in-scope tasks within a quarter"). Weaknesses: no definition-style opening sentence anywhere ("QentrixAI is…"), rhetorical H2s, slogan H1s, figures without dates or sources on the home ("5+ years"), model radar dated "September 2026" (now two months stale on a page that says it "moves monthly").

### Entity consistency — brand variants
| Variant | Raw HTML (78 pages) | `src/` |
|---|---|---|
| `QentrixAI` | 2,876 occurrences, 78/78 pages | 50 occurrences in 22 files |
| `qentrix-ai` (domain/email) | 3,630, 78/78 | 8 in 5 files |
| `Qentrix AI` | 0 | 0 |
| `Qentrix Inc` | 0 | 0 |
| `Qentrix` bare | 314 (all `facebook.com/Qentrixai` / asset names) | 1 (`src/lib/env.ts:78`, Facebook URL) |

On-site the brand is consistent ("QentrixAI"). The inconsistency is off-site: the imposter uses "Qentrix AI" (logo) + "QentrixAI" (copy); F6S lists **"Qentrix, Inc."** in Krakow, Poland; LinkedIn's similar-pages list a separate "Qentrix" company.

---

## 5. Known-issue answers

### a) `#`, `@`, `$` run
Found at `src/components/ui/HeroVideo.tsx:104-106`. Only line 106's run (`#################################################333@@#@#@##@$$#$`, 49 `#` + `333` + 13 symbols) is outside the JSX comment and renders. It is in the server HTML of `/` (crawlers get it; it is already in the Parallel search index snippet), it is a visible text node with no `aria-hidden` (screen readers read it — as "number sign" × 49 in most readers), and it is painted on screen at 817×21 px. Lines 104–105 runs are inside `{/* */}` and do not render. Fix: delete the characters after `*/}` on line 106 and the decorations on 104–105.

### b) Brand-name variants — canonical form per surface
| Surface | Use |
|---|---|
| Logo, nav, titles, H1, copy, social handles, directory "company name" | **QentrixAI** (one word, camel-case AI) |
| Footer copyright, Terms, Privacy, invoices, contracts, schema `legalName`, Crunchbase/Clutch "legal name" | **Qentrix Inc** (footer: "© 2026 Qentrix Inc. QentrixAI is a trading name of Qentrix Inc.") |
| Domain, email | qentrix-ai.com (state explicitly "with a hyphen" on /about and llms.txt) |
| Schema `alternateName` | "Qentrix AI", "Qentrix Inc" (captures misspellings without using them in copy) |
| Never | "Qentrix AI" in copy, "Qentrix" alone, "Qentrix-AI" |

F6S currently lists "Qentrix, Inc." with comma — decide whether the registered name has a comma and use that exact form everywhere.

### c) Every place in `src/` that states or implies founding date / company age
| File:line | Text | Implies |
|---|---|---|
| `src/lib/seo.ts:158` | `foundingDate: "2024"` (Organization JSON-LD, all pages) | founded 2024 |
| `src/data/company.ts:50` | `founded: "2024"` | 2024 |
| `src/app/about/page.tsx:155` | H2 "Founded in 2024, in Lahore." | 2024, Lahore |
| `src/app/about/page.tsx:371` | `["Founded", company.founded]` → renders "Founded 2024" | 2024 |
| `src/data/company.ts:69` | stat `{ label: "years in AI and data engineering", value: "5+" }` (home stat strip) | company ~2021 (reads as company age) |
| `src/data/company.ts:217` | "Across five years of AI and data engineering, not five years of pilots." (home "Why us") | 5-year-old company |
| `src/data/team.ts:20` | CEO bio "5+ years across enterprise AI delivery…" | personal tenure (fine — it is about a person) |
| `src/app/about/page.tsx` (rendered) | "Five years across enterprise AI delivery…" in CEO card | personal tenure (fine) |
| `src/lib/seo.ts:51-58` / footer | "2026 QentrixAI. All rights reserved." | neutral |

Off-site: LinkedIn "Founded 2023"; F4 Fund "Founded 2023"; DesignRush "Year Founded 2026"; GoodFirms "2026 Founded"; F6S "Qentrix, Inc. … Founded 2026" (Krakow); Tracxn "founded in 2023" (imposter merge).
**Fix:** set 2026 everywhere (schema, company.ts, about H2 → e.g. "Incorporated in 2026. Built by engineers with five years in production AI."), reword the home stat to the people ("5+ years each, senior engineers only") so it no longer reads as company age, and correct LinkedIn and F4 to 2026.

### d) ai-search-intelligence-frontend.vercel.app — how it names itself, and disambiguation plan
**How it names itself:** `<title>` "AI Search Intelligence Platform"; header/footer logo **"Qentrix AI"**; body "QentrixAI" (×3+ on home, "About QentrixAI" page, "© 2026 QentrixAI"). Product: SaaS that monitors brand visibility in ChatGPT/Claude/Perplexity/Gemini, free trial, pricing tiers. Claims: founder "Ahmed Khan", "Ex-Google, Stanford MBA, 3x Founder", "500+ Enterprise Clients", "10M+ AI Queries Analyzed", "Series A $12M", founded "23". Declares itself "A proprietary platform developed by DGSOL" (DGSOL Creative Marketing Agency, Faisalabad PK / Liverpool UK; sister products Axiom360, IntellieWrite, Optilinko, PlagiarismGuardPro). Same content on `www.qentrixai.com`. Contacts `hello@` / `sales@qentrixai.com`, socials `twitter.com/qentrixai`, `github.com/qentrixai`, `linkedin.com/company/qentrixai` (ours).
Aggravating factor: our own `/services/aeo-and-geo` sells "Get cited by the answer engines" — the same topic as the imposter, which makes AI engines more likely to merge the two.

**On-site plan**
1. Organization schema: correct facts (C2), add `legalName`, `alternateName`, `disambiguatingDescription` ("QentrixAI (qentrix-ai.com) is an AI product studio… not affiliated with qentrixai.com or DGSOL"), full `sameAs` list of verified profiles, `foundingDate 2026`, `founder` → Person.
2. /about: one visible, quotable "About the name" paragraph: legal name, incorporation year/state, domain with hyphen, founders, "We do not operate qentrixai.com". AI engines quote such passages verbatim.
3. llms.txt with the same entity statement and the canonical URLs.
4. Reconsider positioning `/services/aeo-and-geo` (or at minimum state on it that QentrixAI has no SaaS visibility product).
5. Unblock CCBot/GPTBot/ClaudeBot on entity pages (H3) so model training sees our version.

**Off-site plan**
1. Ask DGSOL (they publish contact details) to stop using "QentrixAI"/"Qentrix AI" and the `linkedin.com/company/qentrixai` link; document dates. If the owner holds or files a US trademark for QENTRIXAI, a formal notice has teeth; consider buying/defending `qentrixai.com` if it becomes available. (Legal advice needed — not an SEO call.)
2. Report the impersonating link to LinkedIn? Not applicable — they link *to* our page; instead make sure our LinkedIn About states the domain and year.
3. Ask Tracxn to correct/split the profile (they have a correction form): San Francisco/2023/"brand visibility software" → Wilmington/2026/AI product studio.
4. Create/claim Crunchbase (none found), Clutch (none found), Google Business Profile (none found; eligible only if the Lahore hub can receive verification — the Wilmington address is a registered-agent suite and is not eligible), Wikidata item (QentrixAI, instance of business, inception 2026, official website, legal name) — Wikidata is the strongest single disambiguation signal for Google's Knowledge Graph and for LLMs.
5. Align every profile to identical NAP + year + one-line description; link each profile back to qentrix-ai.com and list it in `sameAs`.
6. Monitor monthly: ask ChatGPT/Claude/Perplexity/Gemini "What is QentrixAI?" and log which entity they describe.

### e) Model radar date
- `src/data/modelRadar.ts:16` comment: "Refreshed 2026-09-23. This moves monthly; the date is rendered."
- `src/data/modelRadar.ts:19`: `export const RADAR_UPDATED = "September 2026";`
- Rendered at `src/components/sections/ModelRadar.tsx:156`: "Our read as of {RADAR_UPDATED}, from published benchmarks…". Shown on `/` (`src/app/page.tsx:38`) and `/services/inference-engineering` (`src/app/services/[slug]/page.tsx:281`). Live text confirmed: "Our read as of September 2026".
- Today is 2026-11-27, so the page that says it "moves monthly" is two cycles stale.
- **Proposal:** owner = the CEO/AI lead (single named person, also shown as the byline); display "Last reviewed 23 Sep 2026 · next review Oct 2026" with a `<time datetime>` element and, in schema, a `dateModified` on the page; cadence = monthly review on the first Monday, with an out-of-cycle update within 7 days of any frontier-model release; if a review slips past 45 days, the component should automatically show "Under review" rather than a stale month (compare a `RADAR_REVIEWED_AT` ISO date with build date). Source log stays in `docs/revamp/09-model-landscape.md`.

### f) Similar names in brand searches (measured 2026-11-27)
| Query | Index | Results (in order, relevant) |
|---|---|---|
| `QentrixAI` | Parallel | 1 qentrixai.com (imposter), 2 qentrix-ai.com, 3 LinkedIn company/qentrixai, 4 quality-matrix.com/qentrix ("Qentrix" engineering-automation platform by Quality Matrix, Boston), 5 Tracxn (merged/imposter), 6 F4 Fund, 7 F6S "Qentrix, Inc.", 8 qentrixai.com/about |
| `QentrixAI` | Claude WebSearch | GoodFirms, DesignRush, **imposter /about**, F4 Fund, soundcloud.com/syentrix, LinkedIn agixtech … — **qentrix-ai.com absent from top 10**; answer flagged two conflicting entities |
| `Qentrix AI company` | Claude WebSearch | GoodFirms, DesignRush, F4, imposter /about, Quantrixe (LinkedIn), Qutrix (G2), Zentrix.my (Clutch), Syentrix, Qeltrix, Kentrix, Qendrix, Quandrix, Qastrix, Centrox AI — **qentrix-ai.com absent** |
| `Qutrix AI` / `Syentrix AI` / `Querix` | Parallel | Qutrix Solution (Bangalore, test automation, since 2015/2018); Syentrix (India, "AI automation studio" — closest positioning clash); Querix (UK, 4GL tools, 1994) and QueriX by dezzai (Spanish RAG assistant) |

**Confusion risk:** High from qentrixai.com (same name, same AI-search topic as one of our services). High from "Qentrix" by Quality Matrix (AI agents platform, same word). Medium from Syentrix (also calls itself "AI automation studio"). Low from Qutrix/Querix (different spelling, different market) — they mainly crowd results for misspelled queries.

---

## 6. Off-site entity footprint

| Profile | URL | Facts that conflict with the site / record |
|---|---|---|
| LinkedIn company | linkedin.com/company/qentrixai | **Founded 2023**; positioning "AI consultancy and engineering firm" / "find the AI monster" (different from site's "AI product studio"); HQ Wilmington + Lahore (ok); 2–10 employees; 17 followers |
| DesignRush | designrush.com/agency/profile/qentrixai | Founded 2026 (correct, conflicts with site's 2024); tagline "Where Enterprise AI Gets Built." (third tagline); $25/hr; WebSearch summary also tagged it to Gdansk, Poland |
| GoodFirms | goodfirms.co/company/qentrixai | Founded 2026; HQ "Wilmington, **California** 19802" (wrong state); phone **+1 302 665 3382** (not on site — site lists only +92); industries Automotive 30%/Hospitality 20% (not on site) |
| F4 Fund | f4.fund/startups/qentrix-ai | **Founded 2023**; location Pakistan; sector "Fintech & Payments"; team lists **Mehar Ullah, co-founder** (site names only Saad Alam) |
| F6S | f6s.com/company/qentrix-inc | **"Qentrix, Inc."**, **Krakow, Poland**, founded 2026, describes the company as Minutely ("compliance-grade AI meeting intelligence"); **Dominik Warchoł, Co-founder & CEO** (site: Saad Alam, CEO) |
| Tracxn | tracxn.com/d/companies/qentrixai/… | San Francisco, founded 2023, "software for monitoring brand visibility within AI models" — the imposter's profile under our name |
| Crunchbase | — | not found |
| Clutch | — | not found |
| Google Business Profile | — | not found (unmeasured in Maps directly) |
| Instagram / Facebook | instagram.com/qentrixai, facebook.com/Qentrixai | not audited (login walls) |

The owner needs to settle three facts before any profile is edited: (1) founding year (2026 per brief), (2) who the founders/CEO are (site: Saad Alam; F6S: Dominik Warchoł CEO; F4: Mehar Ullah co-founder), (3) whether Minutely is a separate company (F6S presents "Qentrix, Inc." as Minutely, Krakow). Until these agree, no amount of schema will produce a single confident AI answer.

---

## Priority fix list (in order)
1. Delete the `###…$$#$` run (`HeroVideo.tsx:106`) and redeploy.
2. Correct Organization schema + about page founding year; add legalName "Qentrix Inc"; drop personal GitHub from Org sameAs; add disambiguatingDescription/alternateName.
3. Fix LinkedIn and F4 founding year; fix GoodFirms state/phone; decide F6S/Minutely and founder facts.
4. Remove `X-Robots-Tag: noai, noimageai`; publish `/llms.txt`; relax Bot Protection for verified and well-known paths; decide on GPTBot/ClaudeBot/CCBot.
5. Start the qentrixai.com/DGSOL disambiguation (contact, Tracxn correction, Wikidata, Crunchbase).
6. Query-led titles for the six target services; write real meta descriptions; fix industry title template.
7. Consolidate services 21 → ~14 and industries 16 → ~8 with 301s; expand sovereign-ai; link ai-mvp-development from nav/home.
8. Real lastmod; Person schema and author ids; per-page OG images; answer-first summaries and question H2s.
