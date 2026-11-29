# QentrixAI site audit — fresh eyes, new buyer

Date: 2026-11-27. Branch `revamp/v2`, production build (`NEXT_DIST_DIR=.next-audit`) served on :3400.

**Buyer used as the yardstick:** an owner or senior manager of an established business in the US, UK or Germany, often 50+, not technical, wary of hype. The question for every finding: *after 30 seconds, would this person trust QentrixAI with a large project?*

**Method.** 79 routes (sitemap: 12 static pages, 21 services, 6 case studies, 11 products, 16 industries, 12 articles, plus home), each captured full-page at 1440 px and 390 px (156 JPEGs in `docs/audit-screens/<route>@<width>.jpg`, `/` is `home`, `/` inside a route becomes `__`). axe-core (WCAG 2.0/2.1/2.2 A+AA and best-practice tags) ran on every page at both widths. Lighthouse mobile ran on six key pages. Frameworks: ux-audit (marketing-site profile, Nielsen, FTU / TRUST / COG checks, Cialdini, Gestalt), the Vercel Web Interface Guidelines and the AI-slop checklist. Read alongside `git log` (the Petrol and copper redesign, commits 715d7f9 to 2626d7a) and the source.

> **Caveat: the working tree changed during the audit.** The build was taken from the tree at the start. While the screenshots ran, another process deleted `src/data/clients.ts`, the three client logos, `ThemeToggle.tsx` and edited `Hero.tsx`, `about/page.tsx`, `company.ts` and others (see `docs/decisions.md`, decisions 2 to 4). The screenshots therefore show the **pre-removal** state: client logos, "25+" and "12 countries" are visible, and on `/about` the logo images are broken because the files disappeared mid-run. Section 4.5 lists both the locations in the audited build and what is still left in the current tree.

---

## 1. What is good and should stay

1. **The palette and type work.** Petrol (`#12292f`-ish) and copper on a warm off-white looks deliberate. It avoids the purple-gradient "AI" look and reads as serious and engineered. The display face is distinctive without being hard to read, and the body face is readable at 16 px. Keep both.
2. **Real photography beats illustration** for this buyer. The offices, control rooms, paperwork and warehouses read as "real business" rather than "AI startup". Keep the direction, but see 2.6 on repetition.
3. **Honesty mechanics are a genuine trust asset.** Examples: "Illustrative figures, indexed to a baseline of 100… not a measured client result" (home, inference section); "The figures are the client's to publish, and they haven't" (case studies); "We haven't run these benchmarks ourselves" (model radar); "An internal showcase… It isn't for sale" (product pages). A sceptical 50+ owner rewards this. Keep it, and say it in plainer words (section 4).
4. **"What you own when we hand over"** (home; repeated on services and case studies as "What you own at handover"): the code, an eval suite, tracing, a cost view, a runbook. This answers the owner's real fear, being locked in to a vendor. It should move higher and be put in owner language: "you keep everything, you can fire us".
5. **The service-page template** (`/services/[slug]`): "When this fits, and when it doesn't", with an explicit "Look elsewhere when…" column. That is rare and credible, and it is the Cialdini "honest persuasion" pattern. The "What it costs" block also names what moves the price without inventing a rate card.
6. **The case-study template** (`/case-studies/[slug]`): problem, then "What made it hard", then "The decisions, and what we turned down", then the result, then "What the team can see". The "turned down" rows show judgement, which is what a buyer is paying for.
7. **The FAQ questions are the right ones**: who owns the code, lock-in, monthly running cost, where data lives, what a 6-week MVP contains, who signs the contract, NDAs. The answers need plainer wording (section 4.1).
8. **Contact clarity on `/contact`**: one form, "What happens next" in three numbered steps, NDA reassurance, a reply-time promise ("within one business day"), a registered US office, a US phone number and an email address.
9. **Technical floor is excellent** (section 5): 0 axe violations on all 156 page/width combinations, no horizontal overflow at 390 px anywhere, Lighthouse mobile performance 94 to 98, accessibility and SEO 100, CLS 0, one `<h1>` per page, 44 px tap targets.
10. **Consistent page skeleton**: breadcrumb, a petrol hero with two CTAs, alternating white and grey bands, and the same copper closing CTA band. The navigation is predictable (Jakob's law).

---

## 2. What is broken

### 2.1 Known bug: the model radar has a dead area on its left side

- **Where it renders:** `src/components/sections/ModelRadar.tsx`, `<section id="model-radar">`. It is on the home page (`src/app/page.tsx:43`, between "Four engineering changes that cut the inference bill" and "Industries we build for") and on `/services/inference-engineering` (`src/app/services/[slug]/page.tsx:194`).
- **Desktop (1440 and 1920 px), the main bug.** The body is a 12-column grid. The left `lg:col-span-4` column holds the controls: "Start from a stance" presets, five weight sliders and the disclaimer paragraph. The right `lg:col-span-8` column is the ranked model list with the Adopt / Trial / Assess / Hold bands, about 18 models on the Language tab. Measured on `/` at 1440 px, the grid runs from y=10044 to y=12294. The left column's content ends at y=11002, so **about 1,290 px of the left 427 px column is empty** while the list keeps scrolling (see `home@1440.jpg`, from the "Trial" band, "Qwen3.8 27B", downwards). The sliders also scroll out of view, so a visitor who moves one cannot see the list rescore unless they scroll back up. That defeats the point of the widget.
  - Fix: make the left column `lg:sticky lg:top-[calc(var(--header-h)+24px)] lg:self-start`, so the controls stay in view while the list scrolls. Or cap each band at 3 to 4 models with "Show all", or move the controls into a horizontal bar above the list.
- **Every width, a smaller second gap on the left of each row.** Each model row puts its score in a fixed `w-[3.5rem]` slot. The bar row underneath starts with an empty `w-[3.5rem]` spacer (`<span className="w-[3.5rem] shrink-0" aria-hidden>`, around line 199), so every bar has a 56 px blank strip on its left. The note paragraph uses `pl-0 sm:pl-[4.6rem]`, but the name starts at 3.5rem + `gap-x-3` (0.75rem) = 4.25rem, so the notes sit about 5 px to the right of the names. At 390 px the access badge ("open weights, rack") wraps to the left edge under the score, the bar is still indented 56 px, and the note text runs flush left. Three different left edges in one row (see `home@390.jpg`, radar section).
  - Fix: one shared left edge. Either put the score in its own grid column (`grid-cols-[3.5rem_1fr]`) with name, badge, bar and note all in column 2, or drop the spacer on mobile.
- **Content fit:** it is the single most technical section on the site: "700B to 2.8T parameters", "$3/$15 per million", "time to first token", "Sovereignty", "Multimodality", over 18 model names. To a non-technical owner it reads as noise. Recommendation: remove it from the home page and keep it only on `/services/inference-engineering` (or link to it as "How we choose an AI model for you").

### 2.2 Layout, alignment and spacing

| # | Route / width | Location | Problem | Fix |
|---|---|---|---|---|
| L1 | All pages, ≥1280 px (worst at 1440/1920) | Header vs page content | The floating header pill is capped at 1180 px (`.header-pill`, `globals.css:380`), but `Container` is `max-w-container` = 1440 px with a 32 px gutter. At 1440 px the logo starts at x=130 and the hero `<h1>` at x=32, a 98 px mismatch. The content runs nearly edge to edge while the nav floats inset, so the page looks unanchored. | Make the pill and the container the same width, or cap content at about 1200 to 1280 px (also better for line length). |
| L2 | `/` 1440 | "Products we built to test our own engineering" | `ProductsRow`: the lead product (Minutely) is `col-span-7` and the other three stack in `col-span-5`. The right stack is taller, so there is a large empty grey area below Minutely's caption (about 300 px), next to VoxRoute. | Use a 2×2 grid, or give the lead item `row-span` and stretch it. |
| L3 | `/` 1440 | "Why AI pilots stall", "What you own when we hand over" | The left column (heading, lede, photo) ends well before the numbered list on the right. Same "half column" void. | Align the photo bottom to the list, or make the left column sticky. |
| L4 | `/services` 1440 | Each group ("Build AI products", "Launch fast", "Run in production", "Models, data and reach") | The left intro and photo column ends 200 to 300 px above the right card grid. In "Build AI products" there are 7 cards, so the last one runs full width under a blank left column. | Sticky left column, or an even card count per group. |
| L5 | `/products/[slug]` 1440 (e.g. `/products/nurturhq`) | "Screens" and "What it demonstrates" | One screenshot fills half the width and the right half is empty. "What it demonstrates" lists a single service on the left with an empty run below it. | For 1 to 2 screens, centre a wider frame. Merge "What it demonstrates" into a single row. |
| L6 | `/case-studies/[slug]` 1440 (e.g. `ai-ivr-platform`) | "The problem" and "What we built" | The problem paragraph (3 lines) sits next to a much taller "What made it hard" card, leaving about 150 px of blank space. The "What we built" step cards hold two words each ("Answer / intent first") inside large white boxes. | Merge the problem with the hard parts, and turn the step cards into an inline numbered row. |
| L7 | `/services/[slug]` 1440 | "When this fits, and when it doesn't" | The "It fits when" card has 3 short items, while "Look elsewhere when" has 3 long ones. The left card is mostly blank in its bottom third. | Top-align and let the cards size to content, or balance the item lengths. |
| L8 | `/industries` 1440 | "Where we've shipped" grid | Mixed card widths (2+1, 1+2, then 3-up) give slightly different image heights per row. The asymmetry reads as accidental, not editorial. | Use a uniform 3-up grid, or one consistent feature-row pattern. |
| L9 | `/` 390 | Whole page | The home page is **29,283 px tall at 390 px**, about 35 phone screens and 13 sections. A 50+ visitor will not reach "What you own" or the FAQ. Other very long pages at 390 px: `/services/inference-engineering` 19,122; `/about` 17,896; voice-ai, agentic-ai and rag 17,000+. | Cut the home page to 8 or 9 sections (drop the radar and the inference bill from home, fold insights into a link). |
| L10 | `/`, `/about`, `/contact` 390 | FAQ section | The 7-field "Send a brief" form comes *before* the questions on mobile, so a visitor scrolls past a long form to reach the FAQ. | Put the FAQ first on mobile, or link to `/contact` instead of embedding the form. |
| L11 | `/` 390 | Hero "Example trace" card | In the captured state it shows "Latency 0 ms · Cost $0.0000 · Traced 0/5 steps", mid-animation, so it looks broken. | Render a finished, static state server-side and animate only on desktop, or remove it (see 4.1). |

### 2.3 Visual issues

- **V1. Photo reuse.** About 15 stock photos carry the whole site. The whiteboard is the hero image on `/about`, `/services`, the home "Why AI pilots stall" section, `/services/agentic-ai` and an article card. The laptop-and-coffee photo is on home "What you own", `/about`, `/services` and `/careers`. The paper stacks appear twice on the home page alone (services card and an insight card). The control-room photo is on `/industries`, the home services cards, the agentic service page and two article cards. On `/blogs`, 18 cards draw from the same pool. Repetition makes the site feel templated, the opposite of "we understand *your* operation".
- **V2. Hero headline scale.** The home `<h1>` "Custom AI agents your team can run, audit and afford." wraps to 5 lines at 1440 px (`max-w-[15ch]`) and fills the whole left half. The supporting line and CTAs sit low, near the fold.
- **V3. The hero logo strip** (pre-removal build): "Shipped for" with the TriggerX, Grow9X and TechForge marks. The Grow9X mark is an unreadable 20 px glyph. It is being removed, so make sure no empty "Shipped for" label or empty strip is left behind.
- **V4. `/about` "Teams we have built for"** renders three broken `<img>` boxes and logs `400 (Bad Request)` in the console, because the logo files are deleted in the working tree. The section must go with the clients (section 4.5).
- **V5. Mock data in product screenshots reads as real usage.** The `/products/nurturhq` hero screenshot shows "4.8 Stars (125 Reviews)" and the "Screens" image shows "Total Calls 1,842", "Active Agents 128". Next to a "Live" badge, a buyer will read these as real customers (section 4.4).
- **V6. Theme toggle (sun icon) in the header** on every page in the audited build. Decision 4 removes it; confirm that no header gap remains.
- **V7. Copper CTA band repeated verbatim** ("Bring the problem. Leave with an architecture and a timeline.") on about 75 pages, including `/careers`, where the audience is job seekers.
- **V8. Card overload.** Pages stack rounded white cards inside grey bands inside sections. On `/case-studies` even the editorial notes ("How we write these up") are three cards in a row with thin text: the "three cards in a row" pattern CLAUDE.md bans.

### 2.4 Off-brand and inconsistent

- "AI development studio" / "AI product studio" is still the eyebrow and `<title>` (decision 6 drops "studio"): `Hero.tsx:20`, `about/page.tsx:23,26,100`, `company.ts:48` (tagline), `src/lib/seo.ts:12,16,29,33` (default title and description), and `public/llms.txt:3`.
- The audience line is still "for startups and mid-market teams": `Hero.tsx:25`, `about/page.tsx:106`.
- `/industries` says "13 sectors with a case study or one of our own products", but the home button says "All 16 industries". Both are true (13 shipped + 3 "ready to build"), but they read as contradictory.
- `/services/[slug]` H1s are SEO strings, not human headings: "AI agent development company", "RAG development company", "AI voice agent development company". The `/services` page labels lines the same way. An owner reads "…company" as keyword stuffing.
- The public-sector tile on home and on `/industries` is the US Capitol, which is wrong-footed for UK and German buyers.

---

## 3. What is missing for this buyer

1. **Proof that a business like mine got a result.** All 6 case studies are anonymous ("Enterprise (NDA)", "Mid-market Call Center") and have no numbers. Once the clients and the 25+ / 12 stats go, the site has **no third-party proof at all**: no testimonial, no named client, no figure, no reference-call offer, no certification, no partner badges. Minimum fix: one or two attributable quotes (even by role and sector), an offer of "we'll put you in touch with a past client", and the before/after measures each client tracks ("time per document went from X to Y") the moment an owner approves one figure. Meanwhile, give each case study a business-outcome sentence: what changed for the people doing the work.
2. **Plain-language explanation of what they would actually get.** Nowhere does the site say, in an owner's words, "We look at where your staff lose hours to repetitive paperwork, calls or searching, and build software that takes that work off them, safely." The home page leads with "agents", "RAG", "evals". Add a "What this looks like in a business like yours" section with 3 or 4 concrete before/after vignettes (invoices, quotes, inbound calls, contract review).
3. **Industry relevance for the target sectors.**
   - **Manufacturing:** no page, no tile, no case study, no copy. The word "manufactur" does not appear on any page (checked across all 79 routes). Only a robot-arm photo on the "AI automation" card hints at it.
   - **Property / real estate:** no page, no tile, no copy ("real estate" and "property management" appear nowhere).
   - **Professional services:** exists (`/industries/professional-services`) but only covers meeting minutes, it is not on the home industries grid (which shows Healthcare, Financial services, Insurance, Logistics, Sales, Education, Public sector, Agriculture), and its hero copy talks about "Attribution is harder than transcription".
   - Meanwhile the home grid gives prime space to Agriculture/agritech and Public sector, which are "ready to build" sectors with no work behind them.
   - Fix: add Manufacturing and Property/Real-estate industry pages (honestly labelled "where we're ready to build" unless there is work), and put Manufacturing, Property and Professional services in the home industries row.
4. **A UK and Germany signal.** No GBP or EUR, no UK or DE phone or address, no mention of GDPR or the EU AI Act outside the sovereign-AI and responsible-AI service pages, no German language and no CET/UK hours. A German Mittelstand owner will want to know where data is processed and that GDPR/DSGVO and a DPA are handled. Add a "Working with you in the UK and EU" block (data residency, DPA, contract law, time-zone overlap).
5. **Who the people are.** "No people named" is an owner decision, but the site gives no substitute: no team size, no years in business (founded 2026), no headcount, no seniority facts beyond "senior engineers". The 50+ buyer buys from people. Consider a non-named substitute: role-based team composition, photos of the actual office, a named accountable contact role ("your engagement lead"). Flag for the owner.
6. **Booking in the buyer's time zone (P0 trust issue).** `/book` says "Times are in Pakistan Standard Time (PKT)… Monday to Saturday, 9:00 AM to 7:00 PM Pakistan time". A London or Munich owner has to do time-zone maths, and a US owner sees mostly-overnight slots (9:00 to 19:00 PKT is 23:00 to 09:00 US Eastern). `BookingCalendar.tsx:166,252,297`, `book/page.tsx:83`, `api/booking/route.ts:44`. Fix: show slots in the visitor's local zone (`Intl.DateTimeFormat().resolvedOptions().timeZone`).
7. **Contact clarity: which number is mine?** `/contact` and `/book` list a Delaware number and a **+92 WhatsApp number** side by side, and the brief form asks for "Phone or WhatsApp". For the target buyer, WhatsApp and a Pakistan number as a primary channel read as offshore and informal. Keep the facts, but lead with the US number and email, and present Lahore as "our engineering team" with an explanation of how the time-zone overlap works.
8. **Engagement shape and price anchor.** "We quote after a scoping call" everywhere. An owner wants a range: "most first projects are $X to $Y", or at least the budget-range options that are already in the form, shown on the page.
9. **Risk reversal**: a paid discovery/scoping phase with a fixed fee, what happens if the pilot fails, and a "you can stop after phase 1" statement. Phase content exists ("5 phases, and what you own after each one", on `/about`) but is phrased for engineers.
10. **Security and compliance summary for a non-technical reader**: NDA (present), DPA, where data is hosted, whether the AI vendor trains on their data. These answers are buried in FAQ text full of "VPC", "embeddings" and "fine-tuned weights".

---

## 4. Content issues

### 4.1 Jargon a non-technical 50+ owner wouldn't follow

Jargon-term counts in `<main>` text (RAG, eval, LLM, agentic, LangGraph, runbook, repo, p99, inference, quantisation, KV-cache, tracing, sovereign, MLOps, embeddings, VPC, CI, retrieval, token, latency, MCP, AEO/GEO, rollback, drift, pipeline):

| Page | Jargon hits | Words |
|---|---|---|
| `/` | **100** (eval 17, repo 11, runbook 9, token 8, p99 6, CI 6, RAG 5) | 2,784 |
| `/services/inference-engineering` | 70 | 1,867 |
| `/services/cloud-devops-mlops` | 67 | 1,083 |
| `/about` | 66 | 1,640 |
| `/services/rag-enterprise-search` | 54 | 1,368 |
| `/services/managed-ai-services` | 53 | 1,004 |
| `/services` | 45 | 950 |
| `/contact` | 27 | 804 |
| Product pages | 1 to 14 | 300 to 400 |

Specific lines that fail the FTU-5 jargon budget, *above the fold or in a first-read position*:

- Home hero: "We build agents, RAG search, voice and document AI… Every release ships with evals, cost tracking and the code in your repository." The overlay card: "Support agent, run 4,812 · Classify request: small model, routed · Search knowledge base: hybrid retrieval, 6 passages · Check against policy: eval rule set · Latency 1.74 s · Cost $0.0044 · Traced 3/5 steps".
- Home "Why AI pilots stall": "An eval suite runs on every change, so a model update that drops quality fails the build."
- Home "What you own": "An eval suite: runs in your CI…", "Tracing: every model call and tool call…", "The runbook: …respond when it pages."
- Home "Four engineering changes that cut the inference bill": Continuous batching, KV-cache reuse, Quantisation, Model routing, "p99 −36%".
- Home model radar (section 2.1): parameters, licences, per-million-token pricing.
- Home services cards: "Agents with typed tools, retries and an approval step", "Hybrid search with re-ranking".
- FAQ: "Who owns the code, the prompts and the fine-tuned weights?", "Can you run entirely on-prem or in our VPC?", "…any embeddings built from your data".
- Process: "a regression suite running in your CI", "an architecture decision record", "drift alerts".
- Footer blurb on every page: "agentic systems, retrieval pipelines and voice AI… the repo, the eval harness and the runbook".
- `/about` H2: "21 services, in four groups" with "AEO and GEO", "LLMOps"; and "The tools we build with, by layer" (a tech-stack tab wall).
- Insights titles: "Five Enterprise Criteria to Choose Hybrid Retrieval for Engineers", "Choose Elastic or OpenSearch in Two Weeks: SRE Benchmark Plan", "Tech & Ops: 7 Step Reconcile or Refuse Bank Statement Parsing", "Jev, and the case for models that do not talk". These are engineer-to-engineer and some are ungrammatical.

Translation pattern: eval suite → "automatic quality checks before every change goes live"; tracing → "a record of every answer and why it was given"; runbook → "written instructions your team follows"; repo → "all the code, owned by you"; inference bill → "the monthly AI running cost".

### 4.2 Generic or recycled lines

- "Bring the problem. Leave with an architecture and a timeline." On every page. "Architecture" is a builder's deliverable, not an owner's. An owner wants "a plan, a cost and a timeline".
- "Custom AI agents your team can run, audit and afford." Clever, but "agents" is a category word, not a benefit.
- "Products we built to test our own engineering" / "Insights from the work" / "Industries we build for" / "What buyers ask us before a first call": serviceable, but generic.
- "Because AI systems degrade while the code stays still." Repeated in three places (home, services, about).
- Section intros that describe the page instead of saying something: "Each study follows the same order: the problem, what we built, the decisions we made, the result and the handover." "Pick a layer to see what we use in production there."

### 4.3 Claims without proof

- "Senior engineers on every engagement" and "Each has five or more years shipping AI and data systems" (`/about`). No evidence, no profiles, no role list.
- "6 AI systems in production: what was broken, what we built, and what the client's team runs today" (`/case-studies` hero). "In production" is asserted with no client, date or figure.
- "Most failed projects were never given a target they could miss", "Most AI projects work in a demo and stall before production" (home and about). Industry claims with no source.
- `/industries` "Where we've shipped" counts ("3 case studies, 3 products built by us") count **internal showcase products** as shipping evidence for a sector. Example: Healthcare's only evidence is "1 product built by us" (Medaculous).
- Industry pages reuse the *same* RAG case-study paragraph verbatim as evidence: `/industries/insurance-tech`, `/legal-tech`, `/logistics`, `/public-sector`, `/regulated-industries` and `/services/rag-enterprise-search` all show "Hybrid retrieval with BM25, dense vectors and a re-ranker…". One anonymous project is made to look like breadth, and an attentive buyer will notice.
- "We sign NDAs routinely" is fine. "Ownership is written into the contract and survives termination" is good, but the site offers no sample contract or terms summary to back it.

### 4.4 Showcase products presented as live products with customers

The products are concept/demo builds, but statuses and screenshots suggest otherwise:

| Product | Badge shown | Where | Problem |
|---|---|---|---|
| **NurtureHQ** | **Live** | `/products`, `/products/nurturhq`, `/industries/customer-operations` | "Live" plus "Answers calls 24/7, books the job and follows up", plus screenshots with "4.8 Stars (125 Reviews)", "Total Calls 1,842", "Active Agents 128". Reads as a live SaaS with customers. |
| **Medaculous** | **Live** | `/products`, `/products/medaculous`, `/industries/healthcare`, `/services/ai-saas-and-mobile`, `/about` (featured) | "Live" on a clinical decision-support app ("Symptom-based drug recommendations with safety checks", "Junior doctors, ward teams"). Implies clinical use, which is a regulatory and liability risk if it is a demo. Roadmap "Institution-wide deployments" reinforces it. |
| **DocumentAI**, **VoxRoute** | **Client Delivery** | `/products`, product pages, home products row (VoxRoute), 9 industry and service pages via the "Built by us" strip | "Client Delivery" sounds like a delivered client product. The copy says "built from client delivery work", which is ambiguous. |
| Minutely, ALA, Fintelia | Beta | `/products`, product pages, home | "Beta" implies external beta users. |
| SalesPire, Realtime Voice Bot | MVP | products | OK if understood as "our MVP". |
| MultiAgent Chatbot | Concept | products | Accurate. |
| NeuroMesh | Internal Framework | products | Accurate. |

The data source is `src/data/products.ts` (the `status` field: lines 60, 110, 147, 182, 232, 264, 310, 356, 404, 451, 492). Recommendation: one honest status vocabulary such as "Working demo", "Concept", "Internal tool", a visible "Demo data" tag on screenshots, and a strip on `/products`: "These are our own concept builds. None has paying customers." The `/products` lede already says "not for sale", but the badges contradict it.

### 4.5 Every mention of TriggerX / Grow9X / TechForge, "25+ systems" and "12 countries"

**In the audited build (HEAD 2626d7a plus the tree at build time). These are visible in the screenshots:**

| Item | Rendered on | Source |
|---|---|---|
| TriggerX, Grow9X, TechForge logos, "Shipped for" strip | `/` hero (below CTAs) | `src/components/sections/Hero.tsx` (imported `clients`, mapped at ~line 46) |
| Same "Shipped for" strip | `/about` hero | `src/app/about/page.tsx:17` import, `:126` map |
| "Teams we have built for" cards: TriggerX "Workflow automation", Grow9X "Growth / RevOps", TechForge "Engineering services", plus "More engagements are under NDA" | `/about` | `src/app/about/page.tsx:248` |
| Client data | (source) | `src/data/clients.ts` (3 entries) |
| Logo files | (assets) | `public/products/triggerx.png`, `grow9x.png`, `techforge.png` |
| "25+ AI systems shipped for clients across 12 countries." (H2) plus the "25+" and "12" stat tiles ("AI systems shipped by our engineers", "countries our clients work from") | `/` proof strip | `src/components/sections/ProofStrip.tsx:9-21`, values from `src/data/company.ts:76-77` (`stats`) |
| "12 client geographies served" stat tile | `/about` stat row | `src/app/about/page.tsx:169` |
| "Clients in 12 geographies" check item | `/about` "Incorporated in 2026, built in Lahore" | `src/app/about/page.tsx:218` |
| "25+ systems shipped" and "12 client geographies" ("Delivered remotely into twelve countries…") | not rendered (dead component) | `src/data/company.ts:222-228` (`whyUs`), `src/components/sections/WhyUs.tsx:26-27` (icon map; `WhyUs` is not imported by any page) |

No mention in `public/llms.txt`, JSON-LD or blog content (checked).

**Current working tree (after the concurrent edits):** `clients.ts`, the three PNGs and `company.stats` "25+"/"12" are gone (`company.ts:75` now holds only "6 weeks"), and `grep` finds no client names or the stats in `src/` or `public/`. Check before shipping:
- `src/components/sections/WhyUs.tsx` (dead file, eyebrow "Why clients choose us") and `company.whyUs` items: confirm they are removed, not just orphaned.
- The `/about` stat row now loses its "12" tile: check that the row doesn't render 3 tiles with a gap, and that "Clients in 12 geographies" is gone.
- The home proof strip: confirm it no longer destructures `company.stats[1..2]` (it would render `undefined`).
- The internal comment `CountUp.tsx:17` mentions "25+" (harmless).
- `docs/revamp/*` and `docs/decisions.md` mention them historically (fine).

---

## 5. Baseline scores

Scale 1 to 10 against the new buyer. **Perf** = Lighthouse mobile performance (measured on six pages, others estimated from the same template, marked ~). **A11y** = axe-core plus a manual check. axe found **0 violations on all 156 page/width runs** and no horizontal overflow at 390 px anywhere. A11y is 9, not 10, because automated checks cannot see the time-zone and jargon barriers, and the radar tabs use `role="tab"` without tabpanels or arrow-key handling. `/about` scores 8 because of the broken logo images and the console 400 error.

**Lighthouse mobile (measured):**

| Page | Perf | A11y | Best pr. | SEO | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|
| `/` | 98 | 100 | 96 | 100 | 2.3 s | 60 ms | 0 |
| `/services` | 97 | 100 | 100 | 100 | 2.6 s | 0 ms | 0 |
| `/case-studies` | 97 | 100 | 100 | 100 | 2.5 s | 30 ms | 0 |
| `/products` | 94 | 100 | 100 | 100 | 3.1 s | 0 ms | 0 |
| `/about` | 98 | 100 | 96 | 100 | 2.5 s | 40 ms | 0 |
| `/contact` | 97 | 100 | 100 | 100 | 2.5 s | 50 ms | 0 |

(`/products` LCP 3.1 s misses the 2.5 s target; best-practices 96 on `/` and `/about` is the console error and image issues.)

**Per-page scores.** Detail pages share a template, so each template row scores all its routes. Exceptions are noted.

| Page | Message in 5 s | Visual hierarchy | Alignment and spacing | Type consistency | Copy originality | Content organisation | Mobile layout | Performance | Accessibility | **Avg** |
|---|---|---|---|---|---|---|---|---|---|---|
| `/` Home | 4 | 6 | 5 | 7 | 5 | 4 | 5 | 10 | 9 | **6.1** |
| `/services` | 5 | 7 | 6 | 7 | 5 | 6 | 6 | 10 | 9 | **6.8** |
| `/case-studies` | 6 | 7 | 7 | 7 | 6 | 7 | 7 | 10 | 9 | **7.3** |
| `/products` | 5 | 7 | 7 | 7 | 6 | 6 | 7 | 9 | 9 | **7.0** |
| `/industries` | 5 | 7 | 6 | 7 | 5 | 5 | 7 | ~9 | 9 | **6.7** |
| `/about` | 4 | 6 | 6 | 7 | 5 | 4 | 6 | 10 | 8 | **6.2** |
| `/blogs` | 6 | 7 | 7 | 6 | 4 | 6 | 7 | ~9 | 9 | **6.8** |
| `/careers` | 8 | 7 | 7 | 7 | 6 | 7 | 7 | ~10 | 9 | **7.6** |
| `/contact` | 7 | 7 | 7 | 7 | 6 | 6 | 6 | 10 | 9 | **7.2** |
| `/book` | 6 | 7 | 7 | 7 | 6 | 6 | 7 | ~10 | 9 | **7.2** |
| `/privacy` | 8 | 7 | 7 | 7 | 6 | 7 | 8 | ~10 | 9 | **7.7** |
| `/terms` | 8 | 7 | 7 | 7 | 6 | 7 | 8 | ~10 | 9 | **7.7** |
| `/services/[slug]` ×21 (exceptions: `inference-engineering` includes the radar, Msg 3, Align 4, Mobile 5; `blockchain-web3`, `aeo-and-geo` Msg 3) | 4 | 7 | 6 | 7 | 6 | 7 | 6 | ~10 | 9 | **6.9** |
| `/case-studies/[slug]` ×6 | 6 | 7 | 6 | 7 | 7 | 8 | 7 | ~10 | 9 | **7.4** |
| `/products/[slug]` ×11 (NurtureHQ and Medaculous: Copy 4, see 4.4) | 6 | 7 | 6 | 7 | 6 | 6 | 7 | ~9 | 9 | **7.0** |
| `/industries/[slug]` ×16 (`professional-services` the most relevant, Msg 6) | 5 | 7 | 6 | 7 | 4 | 6 | 7 | ~10 | 9 | **6.8** |
| `/blogs/[slug]` ×12 | 6 | 7 | 7 | 7 | 5 | 7 | 7 | ~10 | 9 | **7.2** |

**Column averages (over the 17 rows):** Message 5.8 · Hierarchy 6.8 · Alignment 6.5 · Typography 6.9 · Copy originality 5.5 · Organisation 6.2 · Mobile 6.8 · Performance 9.8 · Accessibility 8.9 · **Overall about 7.0**.

Route-weighted (79 routes), the overall average is about 7.0 as well. The pattern is consistent: **the engineering quality is near the ceiling and the buyer fit is the floor**. The lowest columns are message clarity and copy, exactly where this audience decides.

---

## Top 10 problems, ranked for this buyer

1. **The home page talks to engineers, not owners.** Hero, proof strip, process, FAQ and footer lean on "agents, RAG, evals, repo, runbook, p99" (100 jargon hits on `/`). The message-in-5-seconds score is 4.
2. **No third-party proof once the clients and stats are removed.** Six anonymous, number-free case studies, no testimonials, no reference offer.
3. **Booking calendar in Pakistan time** (`/book`), plus a +92 WhatsApp number given equal weight with the US line. A direct trust hit for US, UK and DE buyers.
4. **Showcase products badged "Live", "Client Delivery", "Beta"**, with mock-metric screenshots (NurtureHQ "125 Reviews", "1,842 calls"; Medaculous as a "Live" clinical tool).
5. **No Manufacturing or Property pages, and Professional services is buried**, while Agriculture and Public sector (no work behind them) take home-page space. The Capitol photo excludes UK and DE readers.
6. **Model radar**: a dead left column of about 1,290 px at desktop width, misaligned row indents at every width, and it is the most technical section on the page. Make the controls sticky and remove it from home.
7. **The home page is too long**: 13 sections and 29,283 px on mobile. Inference economics, the radar and the insights belong on inner pages.
8. **Header pill (1180 px) and content container (1440 px) disagree** on every page at ≥1280 px, so the layout looks unanchored. Plus repeated half-empty two-column layouts (products row, services groups, product "Screens", case-study problem).
9. **Recycled evidence and imagery**: one RAG case-study paragraph reused on 6 industry and service pages, and about 15 stock photos reused across 79 pages.
10. **Leftover off-positioning copy**: "AI development studio / AI product studio" (hero, about, `seo.ts` default title, `llms.txt`), "for startups and mid-market teams" (hero, about), SEO-string H1s ("AI agent development company").
