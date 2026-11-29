# Copy audit: QentrixAI marketing site

Audit date: 2026-11-27. Branch `revamp/v2`. Read-only. Source of truth is the repo, not the deployed site.
Scope: every H1, hero line, section eyebrow/heading/lede, CTA, nav label, `buildMetadata` title and description, FAQ question, the 21 service titles, 16 industries, 11 product taglines, 6 case-study titles and 12 blog titles.

Method: every `.ts`/`.tsx` file under `src/` was copied with comments stripped, then grepped for patterns and counted. Line numbers point at the original files. Counts cover visible strings only. Developer comments are excluded.

Buyer frame used for every verdict: a CTO, head of product, founder or ops leader in the US, EU or Gulf who wants a custom AI system built. That buyer asks four things. Is this my problem? Can I check what they claim? Would I search for these words? What happens if I click?

---

## 1. Summary

**Copy score: 5 / 10.**

The voice is better than most AI-studio sites. It sounds like engineers. Buzzwords are nearly absent: "unlock" and "end-to-end" show up a few times in blog bodies and one case study, and the banned list does not appear in any headline. The FAQ asks real procurement questions. Section ledes often name a mechanism instead of an adjective. That is the foundation to keep.

Four problems pull the score down:

1. **Facts contradict each other and the brief.**
   - The site says the company was founded in 2024 (`company.ts:50`, `seo.ts:158`, `about/page.tsx:155`). The brief says 2026.
   - "5+ years in AI and data engineering" is the first hero stat, so it reads as company age.
   - "Eleven of them, in production" (`company.ts:207`) contradicts the products' own status fields. Only 2 of the 11 are marked `Live`, and 1 is a `Concept`.
   - "Six systems in production" and "25+ production systems shipped" sit two sections apart.
   - "12 client geographies" turns into "12 time zones" in two places.
   - The MVP is "6 weeks" in the stats and "6 to 10 weeks" in the service line.
   - The legal entity is "Qentrix Inc", but `legalName` in JSON-LD, the terms, the privacy page and the footer copyright all say "QentrixAI".
2. **No search intent where it counts.**
   - Service detail H1s and page titles are imperative slogans, for example "Put agents to work" for `/services/agentic-ai` and "Make your knowledge answer" for `/services/rag-enterprise-search`.
   - None of the 21 service titles contains the term a buyer would search: "agentic AI development", "RAG development", "voice AI agents", "computer vision development".
   - The home `<title>` is "QentrixAI — AI systems that survive production", with no category term.
   - The keyword list targets "AI consulting Pakistan" (`seo.ts:24`), but the buyers are in the US, EU and Gulf.
3. **Navigation, URLs and H1s disagree.**
   - "Solutions" goes to `/products`, whose H1 is "Products we build and run".
   - "How we work" goes to `/about`, whose H1 is "We build AI products and then run them".
   - "Insights" goes to `/blogs`.
   - "Case studies" goes to a page whose H1 is "Selected work".
4. **AI-tell density.**
   - The "X, not Y" reveal appears about 93 times in visible strings, "rather than" about 105 times and "not just" 15 times.
   - At least 6 section headings use the reveal or a sentence-pair inversion.
   - There are 5 "no X, no Y" pairs and 3 rhetorical triplets, one of them the H1.
   - About 86 sentences run past 25 words.
   - Each sentence is fine alone. Together they make a pattern a sceptical buyer, or a detector, will notice.

The homepage has **15 sections** (`src/app/page.tsx:32-46`). Its own comment says "Ten sections, down from seventeen", and CLAUDE.md targets 9 to 11. The anti-demo message, "the people who scope it build it", "30 min, no deck" and "inference, not just storage" each repeat 3 to 11 times across the site.

### What a 10 looks like

- The H1 names the buyer and a checkable outcome, using a word they search ("agentic AI", "custom AI development").
- Each service page title is "<searchable capability> | QentrixAI", with the outcome in the H1 or subhead.
- Every number on the site appears once and agrees with every other number: founding year, years, systems, products live, weeks to MVP.
- Every case-study outcome has a number. "Significantly" and "sharply" never appear.
- The nav label, the URL and the H1 say the same thing.
- One primary CTA label everywhere, plus one consistent low-commitment secondary CTA.
- The anti-demo line appears once.
- The "X, not Y" construction is rare enough that it lands when it is used. Sentences average under 20 words.
- One brand spelling. One legal-entity name wherever it is legally required.

---

## 2. Issues by severity

### Critical (blocks credibility or is factually wrong)

| ID | Issue | Evidence | Direction |
|---|---|---|---|
| C1 | Founding year says 2024; brief says founded 2026 | `src/data/company.ts:50` `founded: "2024"`; `src/lib/seo.ts:158` `foundingDate: "2024"` (JSON-LD); `src/app/about/page.tsx:155` heading "Founded in 2024, in Lahore."; `about/page.tsx:371` facts table | Owner confirms the year; fix all three places; JSON-LD must match |
| C2 | "5+ years in AI and data engineering" conflicts with a 2026 founding. As the first hero stat it reads as company age | `company.ts:69` (hero stat slab via `Hero.tsx:86`); `company.ts:217` "Across five years of AI and data engineering, not five years of pilots." (home Why-us); `about/page.tsx:309` "Five years across enterprise AI delivery" (founder bio, the defensible use); `src/data/team.ts:20` "5+ years across enterprise AI delivery" (founder bio) | Attribute the years to the team or founder explicitly, or drop the stat from company-level slots |
| C3 | "Eleven of them, in production" and "operated in-house… on-call discipline" contradict the product status data | `company.ts:207` "Eleven of them, in production."; `company.ts:169` "Eleven of them. We live with our own architecture decisions"; `ProductsRow.tsx:18` "products built and operated in-house, on the same evals, tracing and on-call discipline"; `products/page.tsx:14`. Status fields in `products.ts`: Live ×2 (Medaculous :398, NurturHQ :445), Beta ×3, MVP ×2, Client Delivery ×2, Internal Framework ×1, **Concept ×1** (MultiAgent Chatbot :226) | Claim only what the status supports ("11 products built; 2 live, 3 in beta…") or change the status data |
| C4 | Legal entity is Qentrix Inc; the site never says so | `company.ts:45` `legalName: "QentrixAI"` (feeds JSON-LD); `terms/page.tsx:22,36,87`; `privacy/page.tsx:22`; `Footer.tsx:212` "© {year} QentrixAI. All rights reserved." | Use "Qentrix Inc" in `legalName`, terms, privacy and copyright; keep "QentrixAI" as the brand |
| C5 | Two system counts, two sections apart | `company.ts:70` "25+ production systems shipped" (hero) vs `SelectedWork.tsx:45` "Six systems in production. Here are three." vs `case-studies/page.tsx:9,44` "Six AI systems running in production" / "Six production systems" vs `about/page.tsx:27` "six client systems in production" | Say once that 6 are published case studies out of 25+ shipped |
| C6 | "12 client geographies" drifts into "12 time zones", a different and unverified claim | `company.ts:71` geographies; `Hero.tsx:106` "Wilmington and Lahore, working across 12 time zones"; `about/page.tsx:343` "Two offices, twelve time zones."; `company.ts:222` "Delivered remotely into twelve countries" (a third wording) | One wording for one fact |
| C7 | Case-study outcomes are not measurable, yet the home section that cites them is headed "Measured, not claimed" | `caseStudies.ts:46` "Significant reduction in escalations"; `:60` "dropped sharply"; `:88` "Containment rate up significantly"; `:32` "measurable drop in handle time" (no number) and "zero hallucinated actions" (absolute, unproven); `OutcomeNumbers.tsx:25-27` "Measured, not claimed / Numbers from the work"; second "number" is `testimonials.ts` "500 question eval set", which is an input, not an outcome | Supply real figures or drop the adverbs; retitle the section to match what it shows |
| C8 | Industries hub says "Two of the ten carry no published engagement". There are 16 industries, and 3 have neither a case study nor a product | `industries/page.tsx:154` vs `industries.ts` (public-sector :115, agriculture :123, logistics :208) and `industries/page.tsx:28` "Sixteen domains" | Count from data, as the other lines on the page already do |

### High (costs search traffic or conversions)

| ID | Issue | Evidence | Direction |
|---|---|---|---|
| H1 | Service H1s and `<title>`s are slogans, not search terms (21 pages) | `services/[slug]/page.tsx:33` uses `s.title` for title and `:126` for H1, e.g. "Put agents to work \| QentrixAI" on `/services/agentic-ai`. Full list in §3.3 | The H1 or title must contain the capability noun a buyer types; keep the outcome line as the subhead |
| H2 | Home title and default description lack the category term | `seo.ts:73` "QentrixAI — AI systems that survive production"; `seo.ts:11` default description | Lead with the category ("custom AI development / agentic AI studio") + buyer |
| H3 | Geo keyword targets the wrong market | `seo.ts:24` "AI consulting Pakistan" while buyers are US/EU/Gulf; booking page `book/page.tsx:54` "All times shown in Pakistan Standard Time (PKT)" | Target buyer geographies; show slots in the visitor's timezone |
| H4 | Nav label, URL and H1 mismatches | "Solutions" → `/products` → H1 "Products we build and run" (`navigation.ts:14`, `products/page.tsx:42`), mega-menu overview "Products and industries" (`NavPanels.tsx:172`); "How we work" → `/about` → H1 "We build AI products and then run them", eyebrow "About us", meta "About QentrixAI" (`navigation.ts:15`, `about/page.tsx:93-95,24`); "Insights" → `/blogs` (`navigation.ts:16`); "Case studies" → H1 "Selected work" (`case-studies/page.tsx:40`); "What we build" → meta "AI systems built for production" (`services/page.tsx:10`) | Make each label, URL and H1 one idea; `/industries` has no top-level entry |
| H5 | Hero H1 names no buyer, no category and nothing checkable; it is a triplet | `Hero.tsx:65` / `company.ts:47` "AI systems that survive real users, real load, and handover." | Name the buyer and what they get; move the triplet |
| H6 | Hero has one CTA (inside the stat slab), no secondary low-commitment CTA, and a video button labelled "Hear What We Do" | `Hero.tsx:91-99`; `HeroVideo.tsx:115` | Primary + "see the work" secondary above the fold; label the video by what it shows |
| H7 | Homepage carries 15 sections; the code comment says 10 | `src/app/page.tsx:21-46` (Sovereign, InferenceEconomics, ModelRadar, OutcomeNumbers all sit between the offer and the close) | Cut to 9-11; move Sovereign/Inference/ModelRadar to service pages |
| H8 | Six-week MVP vs "6 to 10 weeks" | `company.ts:72` "6wk"; `company.ts:225` "Six weeks to an MVP"; FAQ `faqs.ts:41`; vs `services.ts:195` "Idea to shippable AI product in 6 to 10 weeks."; blog `blogs.ts:177` "A 6–10 week recipe" | One promise, with the conditions stated |
| H9 | "X, not Y" reveal used as a headline device | `Sovereign.tsx:36` "Sovereign by default, not by exception."; `InferenceEconomics.tsx:140` "Inference cost is engineering, not a pricing tier."; `industries/page.tsx:64` "Domain shapes the system, not just the wording"; `ModelRadar.tsx:60` "There is no best model. There is a best model for your weights."; `OutcomeNumbers.tsx:25` "Measured, not claimed"; `sovereign-ai/page.tsx:550` "Owning the hardware is the start, not the saving." Site-wide counts: ", not X" ≈93, "rather than" ≈105, "not just" 15 | Keep at most one per page |
| H10 | The pricing FAQ gives no range, and booking has no stated output | `faqs.ts:61` "We price after the framing call, because a number before that is a guess."; `FaqCta.tsx:101` "Bring a goal. Leave with an architecture and a timeline." (promise of a deliverable from a 30-minute call is not credible) | Give engagement shapes with ranges or a starting point; say what the call actually produces |

### Medium

| ID | Issue | Evidence |
|---|---|---|
| M1 | The anti-demo message repeats well past "once" | `TheGap.tsx:26,40`; `services/page.tsx:13` "not a demo"; `about/page.tsx:158` "the part of AI work that nobody demos"; `services.ts:268` "The parts nobody demos"; `careers/page.tsx:23` "Demos are easy."; blog title `blogs.ts:89` "…Not Just Demos"; `serviceDetail.ts:37` "demos beautifully". About 9 visible instances |
| M2 | "The people who scope the work are the people who build it" / "no junior bench" repeated | `company.ts:175`, `company.ts:202`, `about/page.tsx:110` "Senior engineers only, no junior bench", `about/page.tsx:315`, `careers/page.tsx:18,82` "No army-of-juniors model". 7 instances of junior/bench; "senior" ×20 |
| M3 | "30 min, no deck" / "Thirty minutes, no pitch deck" repeated | `Hero.tsx:99`, `FaqCta.tsx:104,118`, `BookingDialog.tsx:83`, `blogs/[slug]/page.tsx:145`, `book/page.tsx:41`. 6 instances, sometimes 2 on one screen (home: hero + close) |
| M4 | "Inference, not just storage" repeated across home, about, services and sovereign | `Sovereign.tsx:37,54`, `about/page.tsx:44`, `services.ts:219`, `sovereign-ai/page.tsx:42` + body. 11 instances |
| M5 | "Not bolted on" repeated | `company.ts:164`, `company.ts:212` ("not after an incident"), `services.ts:266`, Design phase `company.ts:125`, + 1. 5 instances |
| M6 | "No X, no Y" pairs (AI tell) | `company.ts:175` "No junior bench, no handoff between vendors"; `book/page.tsx:41` "No pitch deck, no pressure"; `careers/page.tsx:82` "No army-of-juniors model, no busywork"; `sovereign-ai/page.tsx:89`; `serviceDetail.ts:253` |
| M7 | Rhetorical triplets | `Hero.tsx:65` "real users, real load, and handover"; `careers/page.tsx:82` "Real engineering, real outcomes, real upside."; `TheGap.tsx:39-40` "not a slide-deck consultancy, an offshore body shop, or a demo factory" |
| M8 | Sentences over 25 words: ~86 visible (excl. SVG paths) | `industryDetail.ts` 24, `serviceDetail.ts` 24, `products.ts` 11, `blogs.ts` 9, `caseStudyDetail.ts` 4, `services.ts` 3, `industries.ts` 3, `sovereign-ai/page.tsx` 3. Worst: `products.ts:454` (48 words), `products.ts:190` (44), `industryDetail.ts:442` (40), `industryDetail.ts:476` (39), `services/page.tsx:62` (32, an alt/description) |
| M9 | Overlapping service titles that read as duplicates | "Ship custom LLM products" (`services.ts:58`) vs "Ship the product around the model" (`:264`); "Keep AI alive in production" (`:423`) vs "Let us run it after launch" (`:310`); "Make inference cost what it should" (`:241`) vs the Inference section and the sovereign page |
| M10 | Blog title casing is inconsistent (6 Title Case, 6 sentence case) and two titles are opaque | Title Case: `blogs.ts:89,106,140,157,174,191`. Opaque: `:16` "Jev, and the case for models that do not talk" (needs prior knowledge of "Jev"); `:106` "…Quietly Rewiring…" (generator phrasing) |
| M11 | The "why us" heading and lede overclaim | `WhyUs.tsx:35-36` "Six reasons, and the receipts for each. Every one of these points at something on this site you can check". "12 client geographies" (`company.ts:221`) has no `href` and no receipt |
| M12 | Sovereign stats cite a firm and a year but no link or report title | `Sovereign.tsx:16-27` 83% / 77% Deloitte 2026, 65% Kyndryl 2026 |
| M13 | Product taglines are fragment lists or category labels | See §3.5: Minutely, SalesPire, ALA, MultiAgent Chatbot, DocumentAI, VoxRoute |
| M14 | Product name spelling drift: commit 42ce483 says "NurtureHQ", the site says "NurturHQ" | `products.ts:442` vs git log. Owner to confirm the canonical spelling |
| M15 | Second primary-CTA wording | `sovereign-ai/page.tsx:328,717` "Book a private AI assessment" next to "Book a strategy call" on the same page (`:725`) |

### Low

| ID | Issue | Evidence |
|---|---|---|
| L1 | Eyebrows like "Why this is hard", "Before the call", "Where the market moved" are fine, but several headings are bare labels with no claim | "What we build" (services H1), "Insights" (blogs H1), "Selected work", "In their words.", "Field notes from the work." |
| L2 | "MOMs" is jargon a US buyer may not know | `products.ts:51`, `caseStudies.ts:70,74` |
| L3 | Category labels inconsistent | "Speech AI" (`caseStudies.ts:67`) vs "Voice AI" elsewhere; "FinTech / InsureTech AI" (`products.ts:485`) |
| L4 | Industry slugs do not match names | "Legal and compliance" → `/industries/legal-tech`; "Insurance" → `/insurance-tech`; "SaaS and platform engineering" → `/saas-and-platform` |
| L5 | Two submit labels for adjacent forms | "Send message" (`ContactForm.tsx:146`) vs "Request this slot" (`BookingCalendar.tsx:276`). Acceptable, but say what happens next |
| L6 | Careers meta is generic | `careers/page.tsx:10` title "Careers"; `:13` "…who care about shipping production-grade systems" |
| L7 | Hidden content still in data | All 3 testimonials and 2 outcome metrics are `placeholder: true` (`testimonials.ts:28,35,42,75,81`); correctly suppressed at render, so no live issue |

---

## 3. Inventory and verdicts

Verdict key: **keep** / **rewrite** / **cut**. Columns: C = clear, S = specific/checkable, I = search intent, V = senior-engineer voice (✓ / ~ / ✗).

### 3.1 Navigation and CTAs

**Primary nav** (`navigation.ts:11-17`)

| Label | Href | Page H1 | Verdict | Reason |
|---|---|---|---|---|
| What we build | /services | What we build | keep | Matches H1; meta title ("AI systems built for production") does not |
| Case studies | /case-studies | Selected work | rewrite | H1 should match the nav and the URL |
| Solutions | /products | Products we build and run | rewrite | "Solutions" promises client offerings; the page shows in-house products |
| How we work | /about | We build AI products and then run them | rewrite | Label promises a process page; it lands on About. Process is one section at `about#how-we-work` |
| Insights | /blogs | Insights | keep (label) | URL says blogs; meta says "Field notes on shipping AI". Three names for one thing |
| (none) | /industries | Domain shapes the system, not just the wording | — | Reachable only from the Solutions mega-menu and footer |

**CTA labels (visible, with counts)**

| Label | Count | Where | Verdict | Reason |
|---|---|---|---|---|
| Book a strategy call | 13 placements | Header desktop+mobile (`Header.tsx:~153,202`), Hero (`Hero.tsx:96`), CtaBlock on 11 routes (`FaqCta.tsx:115`), services/[slug] `:130`, industries `:74`, industries/[slug] `:96`, products/[slug] `:176`, blogs/[slug] `:150`, sovereign-ai `:725`, about `:101` (hard-coded), contact `:135` (hard-coded), BookingDialog title `:82` | keep, centralise | Consistent; two are hard-coded instead of `PRIMARY_CTA` |
| 30 min, no deck / Thirty minutes, no pitch deck | 6 | see M3 | rewrite | Microcopy repeated; say what the call produces |
| See the work | 2 | `about/page.tsx:104`, `sovereign-ai/page.tsx:331` | keep | Good secondary; missing from the hero, where it matters most |
| Book a private AI assessment | 2 | `sovereign-ai/page.tsx:328,717` | rewrite | Competes with the primary on the same page |
| Hear What We Do | 1 | `HeroVideo.tsx:115` | rewrite | Title Case; vague; does not say a video or how long it runs |
| How we build it → | 6 (per card) | `CapabilityCards.tsx:91` | keep | Clear |
| All {n} capabilities | 2 | `CapabilityCards.tsx:99`, `about/page.tsx:252` | keep | |
| All {n} capabilities across {n} groups | 1 | `services/[slug]/page.tsx:367` | rewrite | Group count is noise |
| All six case studies / All {n} case studies | 2 | `SelectedWork.tsx:96` (hard-coded "six"), `industries/[slug]/page.tsx:299` | rewrite | Hard-coded number will drift |
| All {n} products | 1 | `ProductsRow.tsx:52` | keep | |
| All industries | 2 | `IndustryCards.tsx:87`, footer | keep | |
| All articles | 1 | `InsightsRow.tsx:108` | keep | |
| How we build sovereign deployments | 1 | `Sovereign.tsx:65` | keep | |
| How we do inference engineering | 1 | `sovereign-ai/page.tsx:578` | keep | |
| What we shipped | 1 | `industries/[slug]/page.tsx:100` | keep | |
| Send message / Message sent | 1 | `ContactForm.tsx:146,142` | keep | Add what happens next near the button |
| Request this slot / Requested | 1 | `BookingCalendar.tsx:276` | keep | |
| Send a brief instead | 1 | `book/page.tsx:127` | keep | |
| WhatsApp | 2 | contact `:139`, book | keep | |
| Apply → | 4 | `careers/page.tsx:131` | keep | |
| Back to the homepage | 1 | `not-found.tsx:40` | keep | |
| Overview → / Read more → / Browse by industry → / Compare models interactively → / How we work → / Careers → / Contact → | 1 each | `NavPanels.tsx:71,120,128,131,239+` | keep | "Read more" is generic |

### 3.2 Page titles, H1s and meta descriptions

| Route | `<title>` (buildMetadata) | H1 | Meta description | Verdict | Reason |
|---|---|---|---|---|---|
| / | `seo.ts:73` "QentrixAI — AI systems that survive production" | `Hero.tsx:65` "AI systems that survive real users, real load, and handover." | `seo.ts:11` default "QentrixAI is an AI product studio. We design, build and run agentic systems, retrieval pipelines and voice AI, then hand over the repo, the eval harness and the runbook." | rewrite | No category or buyer term in the title; the H1 is a slogan triplet. The description is the best line on the site |
| /services | `services/page.tsx:10` "AI systems built for production" | "What we build" (`:41`) | `:13` "Twenty-one AI capabilities across build, deploy, models and advice. Each ships with evals, tracing and a handover, not a demo." | rewrite | Title needs "AI development services"; "not a demo" repeat |
| /services/[slug] ×20 | `s.title` (`[slug]/page.tsx:33`) | `s.title` (`:126`) | `s.description` | rewrite | Slogan H1s; see §3.3 |
| /services/sovereign-ai | `:39` "Sovereign AI: private models on infrastructure you own" | `:316` "Sovereign AI: private models on infrastructure you own" | `:42` "Open-weight models served inside your own estate -- air-gapped, in your VPC or in an in-country region. Inference-time residency, not just storage residency." | keep | The model for the other 20: the search term comes first, then the outcome. The "--" should be an en/em dash |
| /case-studies | `:9` "Six AI systems running in production" | "Selected work" (`:40`) | `:12` "Problem, what we built, what changed. Multi-agent operations…" | rewrite | Title conflicts with 25+; H1 mismatches nav |
| /case-studies/[slug] | `c.title` | `c.title` | `c.problem` | rewrite | Description is the client's pain, not the result; titles are long noun stacks (§3.6) |
| /products | `:11` "Products we build and run ourselves" | `:42` "Products we build and run" | `:14` "Minutely, NeuroMesh, … operated in-house on the same evals, tracing and on-call discipline we hand to clients." | rewrite | "Operated … on-call" overclaims vs status data (C3) |
| /products/[slug] | `p.name` | `p.name` | `${tagline} ${category} built and operated in-house by QentrixAI.` | rewrite | Name-only title gives no intent; templated description reads machine-made |
| /about | `:24` "About QentrixAI" | `:94` "We build AI products and then run them" | `:27` "An AI product studio in Delaware and Lahore. Eleven products run in-house, six client systems in production…" | rewrite | Nav says "How we work"; "six" vs 25+ |
| /industries | `:25` "Industries we build for" | `:63` "Domain shapes the system, not just the wording" | `:28` "Sixteen domains, each with the constraint that shapes the system…" | rewrite | H1 is an "X, not Y" reveal with no search term |
| /industries/[slug] ×16 | `AI for ${name.toLowerCase()}` | `ind.name` | `industryDetail.intro` (clamped) | keep title / rewrite H1 | Title pattern is good ("AI for healthcare"); H1 is a bare noun |
| /blogs | `:10` "Field notes on shipping AI" | `:43` "Insights" | `:13` "Notes from production work: MCP, context engineering, agent evals…" | keep | Three names for one page; harmless |
| /blogs/[slug] | `blog.title` | `blog.title` | `blog.excerpt` | keep | See §3.8 |
| /contact | `:24` "Contact" | `:53` "Tell us about the problem. We'll tell you straight." | `:27` "Talk to QentrixAI about your AI project. Book a strategy call, send a brief, or reach us on email or WhatsApp." | keep | The second sentence of the H1 is filler |
| /book | `:12` "Book a strategy call" | `:40` "Pick a slot. We'll take it from there." | `:15` "Book a free 30-minute strategy call…" | keep | Fine; PKT-only times hurt (H3) |
| /careers | `:10` "Careers" | `:81` "Work with senior people on AI systems that ship." | `:13` generic | rewrite | Lede is a "no X, no Y" + triplet (`:82`) |
| /privacy, /terms | "Privacy Policy", "Terms of Service" | — | entity named "QentrixAI" | rewrite | Legal entity Qentrix Inc (C4) |
| 404 | — | `not-found.tsx:22` "That page has moved or never existed." | — | keep | |

### 3.3 Services: 21 titles (`src/data/services.ts`)

Each is the H1 and `<title>` of `/services/{slug}`. "Searchable term" is the term the title should contain.

| Line | Slug | Title | Short (outcome line) | C | S | I | V | Verdict | Reason / searchable term |
|---|---|---|---|---|---|---|---|---|---|
| 58 | generative-ai | Ship custom LLM products | The whole product, not the model call: auth, billing, limits, admin and the eval suite. | ✓ | ~ | ~ | ✓ | rewrite | "LLM application development"; short is good but uses the reveal |
| 81 | agentic-ai | Put agents to work | Agents with typed tools, retries and approval checkpoints on anything irreversible. | ~ | ✓ | ✗ | ✓ | rewrite | "Agentic AI development"; the short is strong |
| 104 | rag-enterprise-search | Make your knowledge answer | Hybrid BM25 and vector retrieval with re-ranking, so answers carry citations you can check. | ✗ | ✓ | ✗ | ✓ | rewrite | "RAG development / enterprise search"; title is unclear |
| 127 | voice-ai | Automate calls with voice AI | Streaming speech agents that hold a real conversation and hand off to a human when confidence drops. | ✓ | ~ | ✓ | ✓ | keep | Has the term and an outcome |
| 149 | computer-vision | See what your cameras see | Detection, recognition, OCR, and video understanding for real environments. | ~ | ✗ | ✗ | ~ | rewrite | "Computer vision development"; short is a noun list |
| 172 | nlp-document-ai | Turn documents into data | Structured data out of contracts, forms and manuals, with the extraction measured. | ✓ | ~ | ~ | ✓ | rewrite | Add "document AI / intelligent document processing" |
| 194 | ai-mvp-development | Launch an AI MVP in weeks | Idea to shippable AI product in 6 to 10 weeks. | ✓ | ✓ | ✓ | ✓ | rewrite | Conflicts with the 6-week stat (H8) |
| 217 | sovereign-ai | Keep the model inside your border | The whole lifecycle inside boundaries you control -- inference included, not just storage. | ~ | ~ | ✗ | ~ | rewrite | "Sovereign / private AI"; the detail page title already does this right |
| 241 | inference-engineering | Make inference cost what it should | Serving, batching, quantisation and routing, so the bill tracks usage instead of outrunning it. | ~ | ~ | ~ | ✓ | rewrite | "LLM inference optimisation / cost"; "what it should" is vague |
| 264 | ai-saas-and-mobile | Ship the product around the model | SaaS and mobile applications with the AI inside them, not bolted to the side. | ~ | ✗ | ✗ | ~ | rewrite | Overlaps with generative-ai; "AI app development" |
| 287 | model-training | Train a model on your own data | Fine-tunes and custom vision models where an off-the-shelf one keeps getting your domain wrong. | ✓ | ~ | ~ | ✓ | keep | Add "fine-tuning" |
| 310 | managed-ai-services | Let us run it after launch | On-call, evals and cost control for systems already live, whether or not we built them. | ✓ | ~ | ✗ | ✓ | rewrite | "Managed AI services / AI operations" |
| 333 | hire-ai-engineers | Add senior AI engineers to your team | Embedded engineers who work in your repo, your review process and your standup. | ✓ | ~ | ✓ | ✓ | keep | Matches "hire AI engineers" intent |
| 355 | aeo-and-geo | Get cited by the answer engines | Structured data, entity clarity and content built to be quoted by AI search, not just ranked. | ~ | ~ | ~ | ~ | rewrite | Add "AEO / GEO"; off-core for an AI build studio; reveal pattern |
| 378 | blockchain-web3 | Build on-chain with confidence | Smart contracts, dApps, tokenomics, and AI agents that operate on-chain. | ~ | ✗ | ~ | ✗ | rewrite | "With confidence" is filler; no proof on site |
| 400 | edge-ai | Run models on the edge | Inference close to the data on phones, kiosks, cameras, and IoT. | ✓ | ~ | ✓ | ✓ | keep | |
| 423 | cloud-devops-mlops | Keep AI alive in production | Tracing, evals and dashboards wired before launch, so you can see what the system is doing. | ~ | ✓ | ✗ | ✓ | rewrite | "MLOps / LLMOps"; overlaps with managed-ai-services |
| 445 | data-science-ml | Predict with classic ML | Forecasting, classification, and recommendations, productionized. | ✓ | ✗ | ~ | ~ | rewrite | Short is a fragment list; US spelling vs UK spelling elsewhere ("productionisation") |
| 467 | responsible-ai | Prove your AI is safe | Safety, evaluation, bias, and privacy built into the system. | ✓ | ✗ | ~ | ✗ | rewrite | "Prove" overclaims; short is a noun list. Mention EU AI Act if real |
| 489 | no-code-automation | Automate ops without a rebuild | Internal workflows automated on the tools you already use. | ✓ | ~ | ✗ | ✓ | rewrite | "Workflow automation" |
| 511 | ai-strategy-consulting | Decide before you build | Roadmap, prioritization, and architecture review for AI initiatives. | ✓ | ✗ | ✗ | ~ | rewrite | "AI strategy consulting"; "initiatives" is generic |

Totals: keep 5, rewrite 16, cut 0. Two pairs overlap (M9). Group labels "Build / Deploy and operate / Models and data / Advise and staff" (`services.ts:31-36`): keep.

### 3.4 Industries: 16 (`src/data/industries.ts` name + line; intro in `industryDetail.ts`)

| Line | Name | Line (card) / intro verdict | Evidence on site | Verdict | Reason |
|---|---|---|---|---|---|
| 45 / 48 | Customer operations | "Call deflection, screening and back-office coordination, with a confidence threshold that hands off to a human rather than guessing." | 3 cases, 3 products | keep | Specific; "rather than" pattern |
| 54 / 57 | Healthcare | "Clinical reference a doctor can use inside a two-minute ward round…" (28 words) | 1 product (Medaculous) | rewrite | Too long; implies a clinical deployment, but the evidence is one product |
| 63 / 66 | Financial services | "Calculators, planning and market intelligence in one workspace…" | 1 product (Fintelia, Beta) | keep | Honest; describes product |
| 72 / 75 | Regulated industries | "Retrieval that cites its source, so an answer can be checked rather than trusted…" | 1 case | rewrite | "Regulated industries" is not an industry; overlaps Legal and Insurance |
| 81 / 84 | Professional services | "Meetings, minutes and decisions captured with a reviewer in the loop…" | 1 case, 1 product | keep | |
| 90 / 93 | Sales and revenue | "Signals, enrichment and pipeline intelligence wired into the CRM already in use, rather than a second system…" | 1 product (MVP) | keep | |
| 99 / 102 | Enterprise IT and workforce | "On-device identity and attendance with anti-spoofing, and no biometric data leaving the device." | 1 case | keep | Clear and checkable |
| 107 / 110 | Consumer AI | "Assistants people talk to daily, instrumented so cost per message…" | 2 products (Beta, Concept) | rewrite | "People talk to daily" overclaims for a Beta and a Concept |
| 116 / 119 | Public sector | "We have not published a public-sector engagement. What we would build…" (32 words) | none | cut from the home grid | Honest, but leads with an absence; keep the page if it is wanted for SEO |
| 124 / 134 | Agriculture and agritech | "We have not published an agritech engagement…" | none | cut from the home grid | Same |
| 139 / 148 | Education and learning | "Assistants that teach from a corpus someone vetted…" | 1 product (ALA, Beta) | keep | |
| 154 / 165 | SaaS and platform engineering | "The product around the model…" (two sentences, 33 words) | 2 cases, 3 products | rewrite | A capability, not an industry; duplicates the ai-saas-and-mobile service |
| 171 / 185 | AI automation | "The processes a person currently carries between four systems…" | 2 cases, 2 products | rewrite | A capability, not an industry |
| 191 / 194 | Legal and compliance | "Contract review, obligation extraction and clause search. Every answer cites the clause…" | 1 case (shared) | keep | Slug `legal-tech` mismatch (L4) |
| 200 / 203 | Insurance | "Submission intake, claims triage… because one wrong value on a claim is not an averaging problem." | 1 case (shared) | keep | Slug `insurance-tech` |
| 209 / 212 | Logistics | "We have not published a logistics engagement…" | none | cut from the home grid | Same as public sector |

The `industryDetail.ts` intros (`:34,68,102,136,170,204,238,272,306,340,374,408,442,476,510,544`) are the strongest long-form copy on the site: domain-specific, opinionated and honest about gaps. Problems: 24 sentences over 25 words; heavy use of "rather than" and "is not X"; "Consumer assistants are an economics problem wearing a product costume" (`:272`) is a flourish. Verdict: keep the substance and edit for length.

### 3.5 Products: 11 taglines (`src/data/products.ts`)

| Line | Product | Status | Tagline | C | S | V | Verdict | Reason |
|---|---|---|---|---|---|---|---|---|
| 51 | Minutely | Beta | AI meeting intelligence: transcripts, MOMs, action items, decisions. | ✓ | ~ | ~ | rewrite | Feature list; "MOMs" jargon |
| 102 | NeuroMesh | Internal Framework | Deep agent builder for complex multi-agent workflows. | ~ | ✗ | ✗ | rewrite | "Deep", "complex" are filler; who uses it? |
| 139 | SalesPire | MVP | AI sales co-pilot: lead enrichment, outreach, and pipeline intelligence. | ✓ | ✗ | ~ | rewrite | Category + list |
| 174 | ALA | Beta | Neutral answers. Reflective wisdom. Trust-first AI for interfaith learning. | ~ | ✗ | ✗ | rewrite | Triplet of fragments; "wisdom" is marketing register |
| 224 | MultiAgent Chatbot | Concept | Multimodal personal companion: Study, Health, Finance, Growth. | ~ | ✗ | ✗ | rewrite | Concept-stage product presented alongside live ones; capitalised list |
| 256 | DocumentAI | Client Delivery | Enterprise document intelligence & semantic search. | ✓ | ✗ | ~ | rewrite | Same words as case-study title `caseStudies.ts:38` |
| 302 | VoxRoute | Client Delivery | AI-powered IVR & voice call automation platform. | ✓ | ✗ | ✗ | rewrite | "AI-powered … platform" is template phrasing; duplicates case-study title |
| 348 | Realtime Voice Bot | MVP | Real-time conversational voice assistant: streaming ASR, instant replies. | ✓ | ~ | ~ | rewrite | "Instant" is unmeasured; give latency |
| 396 | Medaculous | Live | Clinical companion for learning, practice and patient care. | ✓ | ~ | ✓ | keep | |
| 443 | NurturHQ | Live | A 24/7 AI receptionist that answers, books and follows up. | ✓ | ✓ | ✓ | keep | Best tagline: buyer, job, verbs. Confirm spelling (M14) |
| 484 | Fintelia | Beta | Financial intelligence in one workspace: calculators, planning, and market insight. | ✓ | ~ | ~ | keep | |

Products lede (`ProductsRow.tsx:17`) "We run the kind of software we sell." **keep**, the cleanest line on the homepage, but it needs C3 fixed beneath it.

### 3.6 Case studies: 6 titles (`src/data/caseStudies.ts`)

| Line | Title | Client | Outcome checkable? | Verdict | Reason |
|---|---|---|---|---|---|
| 24 | Multi-Agent AI Platform for Operational Workflows | Enterprise (NDA) | Partly: "0 to 70% of in-scope tasks"; "measurable drop" and "zero hallucinated actions" unproven | rewrite | Noun-stack Title Case; lead with the 70% |
| 38 | Enterprise Document Intelligence & Semantic Search | Regulated Industry (NDA) | No: "above target", "Significant reduction" | rewrite | No number; title duplicates DocumentAI tagline |
| 52 | Voice AI Recruitment Screening & CRM Automation | Recruitment Agency | No: "dropped sharply" | rewrite | No number |
| 66 | Meeting Intelligence Platform with Approval Workflows | Consulting Firm | Yes: "same day instead of next week" | rewrite | Outcome is good; put it in the title |
| 80 | AI-Powered IVR Replacement Platform | Mid-market Call Center | No: "up significantly" | rewrite | "AI-Powered" template phrasing; no number |
| 94 | Computer Vision Systems for Identity & Attendance | Enterprise IT | Yes: "Sub-second on-device verification" | rewrite | Put the outcome in the title |

All six case-study `<title>`s are over 40 characters before the brand suffix; the meta description is the *problem* (`case-studies/[slug]/page.tsx:26`).

### 3.7 Homepage sections (order as rendered, `src/app/page.tsx:32-46`)

| # | File:line | Eyebrow | Heading | Lede (abridged) | Verdict | Reason |
|---|---|---|---|---|---|---|
| 1 | `Hero.tsx:52-106` | "25+ production systems shipped" chip · "Shipping for TriggerX, Grow9X and TechForge" | AI systems that survive real users, real load, and handover. | We design, build and run agentic systems, retrieval pipelines and voice AI. We also operate {11} products of our own… | rewrite | Named clients up front is right. H1 has no buyer or search term and is a triplet; lede repeats C3; no secondary CTA |
| 2 | `SelectedWork.tsx:44-46` | Selected work | Six systems in production. Here are three. | Problem, what we built, what changed. Names are withheld where the contract says so. | rewrite | "Six" vs 25+ (C5); lede is good |
| 3 | `TheGap.tsx:25-40` | Why this is hard | The demo is the easy part. | Production means retrieval that stays fresh… We are not a slide-deck consultancy, an offshore body shop, or a demo factory. | keep (once) | Strongest problem framing; this should be the *only* anti-demo instance. "traces you can read at 3am" ×3 site-wide |
| 4 | `CapabilityCards.tsx:56-58` | What we build | Six things that start most engagements. | {21} capabilities in total. Each card below points at something we have actually shipped. | keep | Specific, checkable |
| 5 | `Sovereign.tsx:35-37` | Where the market moved | Sovereign by default, not by exception. | Cloud-first became sovereign-first… | move | Reveal headline; belongs on /services/sovereign-ai |
| 6 | `InferenceEconomics.tsx:139-141` | What we actually do to the bill | Inference cost is engineering, not a pricing tier. | Past a certain volume the API bill overtakes… | move | Reveal; engineer-to-engineer content on a buyer page; chart is "Illustrative" |
| 7 | `ModelRadar.tsx:58-63` | How we pick a model | There is no best model. There is a best model for your weights. | Move the weights and the shortlist rescores… (4 sentences, ~55 words) | move | Inversion tell; "weights" is ambiguous next to model weights |
| 8 | `ProductsRow.tsx:16-18` | Our own products | We run the kind of software we sell. | {11} products built and operated in-house, on the same evals, tracing and on-call discipline… | keep heading / rewrite lede | C3 |
| 9 | `HowWeWork.tsx:30-32` | How we work | {5} phases, and what you own after each one. | Every phase ends with an artifact in your repo, not a status call. | keep | Buyer-centred; artifact lines are the best proof on the site |
| 10 | `IndustryCards.tsx:41-42` | (Industries) | Shipped in more places than the case studies show. | If the problem involves documents, calls, images or a knowledge base someone cannot search, we have built something close to it. | rewrite | Heading claims breadth the grid then labels "No published engagement yet" (`:79`) |
| 11 | `OutcomeNumbers.tsx:25-27` | Measured, not claimed | Numbers from the work. | Each one traces to a case study on this site. | rewrite | Only 2 numbers render and one is an input (C7) |
| 12 | `WhyUs.tsx:34-36` | Why clients choose us | Six reasons, and the receipts for each. | Every one of these points at something on this site you can check, not an adjective. | rewrite | Overclaims (M11); repeats the hero stats and pillars |
| 13 | `Testimonials.tsx:21-22` | What clients say | In their words. | — | keep hidden | All placeholders; correctly suppressed |
| 14 | `InsightsRow.tsx:57` | — | Field notes from the work. | — | keep | |
| 15a | `FaqCta.tsx:28-31` | Before the call | Questions buyers actually ask. | If yours is not here, ask it on the call… | keep | "Actually" is filler |
| 15b | `FaqCta.tsx:45` | — | Rather write than book a slot? | — | keep | |
| 15c | `FaqCta.tsx:101-104` | — | Bring a goal. Leave with an architecture and a timeline. | Thirty minutes, no pitch deck. If we are not the right fit, we will say so on the call. | rewrite | 30 minutes cannot produce an architecture; overpromise |

**Process phases** (`company.ts:114-150`): Frame / Design / Build / Run / Monitor. **Keep.** The bodies are short and decision-led, and the artifact lines are checkable. `:147` "Because AI systems degrade while the code stays still." is a fragment that starts with "Because": rewrite.

**Pillars and reasons** (`company.ts:163-229`): "Production discipline" keep; "We operate our own products" rewrite (C3); "Senior-only delivery" keep once (M2); "25+ systems shipped" rewrite (C2, "not five years of pilots" is a reveal); "12 client geographies" rewrite (C6); "Six weeks to an MVP" keep (fix H8).

### 3.8 Blogs: 12 titles (`src/data/blogs.ts`)

Latest post 2026-09-22, about 9 weeks before today. Cadence stopped after September.

| Line | Date | Title | I | V | Verdict | Reason |
|---|---|---|---|---|---|---|
| 16 | 2026-09-22 | Jev, and the case for models that do not talk | ✗ | ✓ | rewrite | Needs prior knowledge of "Jev"; add the searchable topic (small typed models / structured output) |
| 38 | 2026-07-15 | MCP is now how agents reach your systems | ✓ | ✓ | keep | |
| 55 | 2026-07-02 | Context engineering beat prompt engineering | ✓ | ✓ | keep | Opinionated, searchable |
| 72 | 2026-06-18 | Computer-use agents are ready for narrow work | ✓ | ✓ | keep | |
| 89 | 2026-04-22 | Why Businesses Need Production-Ready AI, Not Just Demos | ~ | ✗ | rewrite | Generic, Title Case, anti-demo repeat |
| 106 | 2026-04-08 | How Agentic AI Is Quietly Rewiring Business Automation | ~ | ✗ | rewrite | "Quietly rewiring" is generator phrasing |
| 123 | 2026-03-26 | RAG for enterprise knowledge search: what actually works | ✓ | ✓ | keep | |
| 140 | 2026-03-12 | Voice AI for Call Centers and Customer Support | ✓ | ~ | rewrite | Topic label, no claim; Title Case |
| 157 | 2026-02-28 | MLOps & Observability for LLM Systems | ✓ | ~ | rewrite | Topic label |
| 174 | 2026-02-14 | How to Build an AI MVP Safely and Efficiently | ✓ | ✗ | rewrite | "Safely and efficiently" says nothing; 6–10 week conflict |
| 191 | 2026-01-30 | An AI Product Development Roadmap for Startups | ✓ | ~ | keep | Title Case only |
| 208 | 2026-01-16 | Edge AI: when the cloud isn't fast or private enough | ✓ | ✓ | keep | |

### 3.9 FAQ questions: 12 (`src/data/faqs.ts`)

| Line | Question | Verdict | Reason |
|---|---|---|---|
| 11 | Who owns the code, the prompts and the fine-tuned weights? | keep | Exactly the right question; the answer is direct |
| 16 | How do we avoid being locked to you, or to one model vendor? | keep | The "five layers" answer is good |
| 21 | How do you know the system still works after a change? | keep | |
| 26 | What does it cost to run each month? | keep | The answer gives a process, not a number; acceptable |
| 31 | Where does our data live, and who can compel it? | keep | Opens with the "Residency and sovereignty are different" inversion |
| 36 | Can you run entirely on-prem or in our VPC? | merge | Overlaps :31 and :56 |
| 41 | What is actually in a 6-week MVP? | keep | Conflicts with "6 to 10 weeks" (H8) |
| 46 | What kind of AI work do you take on? | keep | |
| 51 | Can you work alongside our engineering team? | keep | |
| 56 | Which clouds do you support? | merge | Overlaps :36 |
| 61 | What does pricing look like? | rewrite answer | No range or starting point (H10) |
| 66 | Do you sign NDAs? | keep | |

Missing buyer questions: who is on the team and how many people; support after handover (SLA, warranty); security posture or certifications (state plainly if there are none); references or a call with a past client; timezones and working hours for US/EU/Gulf; contracting entity and jurisdiction (Qentrix Inc, Delaware).

### 3.10 Other inner-page headlines

| File:line | Text | Verdict | Reason |
|---|---|---|---|
| `about/page.tsx:94` | We build AI products and then run them | rewrite | Conflicts with nav "How we work" and with C3 |
| `about/page.tsx:110-112` | Senior engineers only, no junior bench · Two offices, 12 geographies served · You own the code and the weights | keep 3rd / rewrite 1st–2nd | Repeat (M2); geographies (C6) |
| `about/page.tsx:155` | How we started / Founded in 2024, in Lahore. | rewrite | C1; Lahore vs Delaware registration |
| `about/page.tsx:202` | Teams we have built for / Named, because they said yes. | keep | Honest, distinctive |
| `about/page.tsx:228-229` | What we build / {21} capabilities, in four groups. | keep | |
| `about/page.tsx:258-259` | Where we go deepest / Four things we are asked to fix most. | keep | |
| `about/page.tsx:281` | Who you will work with / Senior people, named. | rewrite | Only one person is named |
| `about/page.tsx:342-344` | Where we are / Two offices, twelve time zones. | rewrite | C6 |
| `services/[slug]/page.tsx:161,167,181,212,236,253,265,286,313,344` | What this is for. / You are probably here because / What you get. / Tools we reach for / Three stages, in this order. / How we build it. / Where we have shipped this. / Domains that lean on this. / Two questions that always come up. / Usually bought alongside. | keep | Plain, scannable template headings |
| `case-studies/[slug]/page.tsx:98,104,119,145-146,171,192` | What they were living with. / What made it hard / What we built – And what it runs on. / What we chose, and what we turned down. "The rejected option is the useful half…" / What changed – The outcome. / "Rather than round something up, this page says what we measured and stops." | keep | Strong. The last line is contradicted by "significantly" and "sharply" in the data (C7) |
| `industries/[slug]/page.tsx:151-153,171,190-191,292-294,322` | What makes it hard / Three things that go wrong here. / What we build – And what it is shaped by. / What we have shipped in this domain. / None published in this domain. / Other domains – Where else this applies. | keep | |
| `products/[slug]/page.tsx:108,116,126,137,169` | What it does / What is in it / Who it is for / Under the hood / Want something like this? | keep | |
| `sovereign-ai/page.tsx:407,514,550,584,603,717` | Public API against sovereign deployment. / Run it where the data already lives. / Owning the hardware is the start, not the saving. / Your models, your data, your control. / On-device, with nothing sensitive leaving the device. / Book a private AI assessment. | keep / keep / rewrite (reveal) / rewrite (triplet slogan) / keep / rewrite (CTA M15) | |
| `contact/page.tsx:53-54` | Tell us about the problem. We'll tell you straight. / lede (28 words) | rewrite | Second sentence is filler; lede over 25 words |
| `contact/page.tsx:129-131` | Skip the form / Book a 30-minute strategy call, or ping us on WhatsApp. Same response time. | keep | |
| `book/page.tsx:40-41,52,54` | Pick a slot. We'll take it from there. / No pitch deck, no pressure… / Choose a date & time / All times shown in Pakistan Standard Time (PKT). | keep / rewrite / keep / rewrite | "No X, no Y"; PKT-only (H3) |
| `careers/page.tsx:18-31,81-82` | Senior-only bench / Production over polish / Async-first, remote-friendly / Skin in the game / Work with senior people on AI systems that ship. / No army-of-juniors model, no busywork. Real engineering, real outcomes, real upside. | keep 1–4 / keep H1 / rewrite lede | M6, M7 |
| `industries/page.tsx:63-70` | Domain shapes the system, not just the wording / lede ending in a rhetorical question (~50 words) | rewrite | H9 |
| `products/page.tsx:42-47` | Products we build and run / {11} products, operated in-house on the same discipline we sell. Several started as client work and earned their own roadmap. | rewrite | C3 |
| `case-studies/page.tsx:40-46` | Selected work / Six production systems… We do not invent a logo. | rewrite | H4, C5. "We do not invent a logo" is good |

---

## 4. Brand-name variants

| Variant | Count | Locations |
|---|---|---|
| `QentrixAI` | 50 in `src/` (incl. comments), plus `NEXT_PUBLIC_SITE_NAME` in `.env`, `.env.local`, `.env.example` | Everywhere: titles, JSON-LD, footer, legal pages, emails (`lib/mail.ts:139,347`) |
| `Qentrix AI` (spaced) | 0 | — |
| `Qentrix` (bare) | 0 in visible copy | Only in the Facebook URL `lib/env.ts:78` `facebook.com/Qentrixai` (lower-case "ai") |
| `Qentrix Inc` (legal) | **0** | Should appear in `company.ts:45` `legalName`, `seo.ts` Organization JSON-LD, `terms/page.tsx`, `privacy/page.tsx`, `Footer.tsx:212` |

The brand spelling is consistent. The gap is that the legal name never appears (C4).

## 5. Repeated-message counts (visible strings, comments stripped)

| Message | Approx. instances | Recommended |
|---|---|---|
| ", not X" / "rather than" / "not just" contrast | ~93 / ~105 / 15 | ≤1 per page in headings |
| Handover / hand over | 31 | Fine as a theme; vary wording |
| Eval harness / eval suite / regression suite | 32 | Fine on service pages; home needs it ≤2× |
| Rollback | 23 | Same |
| Senior | 20 | 2–3 |
| In production | 15 | — |
| Inference residency / not just storage | 11 | Home ≤1, detail page owns it |
| Demo (anti-demo framing) | ~9 visible | 1 on home (TheGap) |
| "we will say so" / "right fit" / "tell you straight" | 9 | 1–2 |
| Junior bench / no junior | 7 | 1 |
| 30 min / no (pitch) deck | 6 | 1 per screen |
| Not bolted on | 5 | 1 |
| 3am traces | 3 | 1 |
