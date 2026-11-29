# 03 — Strategy, brand and design system (Phase 3)

Status: positioning, IA and the identity board are done. **Identity set A (Logbook) is recommended.** The owner delegated the pick, so A is used unless the owner objects. Tokens and DESIGN.md follow.

## 1. Positioning

Measured against the startup-studio set (`research/competitors-startups.md`). The large-firm set is background only.

### What the category already says (so we don't lead with it)

| Line | Studios using it (of 10) |
|---|---|
| "Not a demo" / "production, not prototypes" | 8 |
| "We run our own products" | 6 |
| Published fixed prices | 5 |

The current site's "ships, not demos" is the most common line in the category. It gets said once, on the MVP section, and never as the headline.

### Statement

**QentrixAI builds AI systems that a team can run after we leave: agents, retrieval and voice, delivered with the evals, the cost controls and the runbook that keep them working.**

Promise (hero-length, under 12 words): **AI systems your team can run, at a cost you can see.**

### Who it's for

| Buyer | What they fear | What they want |
|---|---|---|
| CTO / head of engineering | Inheriting a black box nobody can debug or afford | Code, evals and observability their own team can run |
| Founder / head of product | Burning a quarter on an AI feature that never ships | A working MVP in 6 weeks with a clear handover |
| Ops leader | Automation that breaks quietly and creates more work | Systems with reviewers in the loop and an audit trail |

### Three pillars, each with its proof

1. **Built to be run, not just shipped.** Every engagement ends with an eval suite in your CI, tracing, a runbook and a rollback your team has used once.
   *Proof:* the five-phase artifacts (`company.ts` phases) and the 6-week MVP handover list (new page content). No competitor in the set lists its handover artifacts.
2. **Cost and control you can see.** Private and self-hosted LLM deployment, plus inference cost engineering (routing, batching, quantisation).
   *Proof:* the sovereign-AI and inference-engineering pages and the inference-cost explainer (figures labelled illustrative). No studio in the set leads with either (gap 2).
3. **Proven on products we build ourselves.** Eleven internal products across voice, meetings, sales, documents and health, each a working showcase rather than a pitch.
   *Proof:* the "Built by us" pages, with architecture and honest status. The set's studios show one to four small apps.

**Stated once, as a fact, not a pillar:** Qentrix, Inc. is a US company (Delaware) with its engineering hub in Lahore, serving the US, EU and Gulf. No studio in the set states that set-up cleanly (gap 1). It answers procurement ("who do we contract with?") without making cost the pitch.

**Anti-positioning, said once:** we're not a slide-deck consultancy and not a staff-augmentation pool.

### Voice rules (written from the positioning and buyers, not from the old copy)

1. **Lead with the outcome a buyer can check.** "Agents that file the ticket and log why" beats "intelligent automation".
2. **Use the buyer's search words in titles and H1s:** "agentic AI development", "RAG development", "AI voice agents". Slogans go in subheads, never in place of the query.
3. **Every claim gets a proof neighbour:** an artifact, a stack name, a case study or a product. With no proof, the claim is cut or marked `[NEEDS]`.
4. **One idea per section, said once on the site.** Shared facts live in one data source and are linked, never re-worded.
5. **Sentences average 20 words or fewer; paragraphs run 3 sentences or fewer.** Contractions are fine.
6. **No reveal constructions** ("not X, it's Y"), **no triplet negations** ("no X, no Y, no Z"), and no "rather than" as a habit. These were measured at 93, 3 and 105 uses (`audit/copy.md`).
7. **No hype words:** cutting-edge, seamless, unlock, transform, revolutionary, leverage, empower, next-generation, AI-powered.
8. **No people named.** Write "our engineers", "the team".
9. **Brand forms:** "QentrixAI" in all copy; "Qentrix, Inc." only in legal text and schema `legalName`.

## 2. Information architecture

Every structural decision has one line of reasoning and its evidence.

### 2.1 Primary navigation

| Position | Label | URL | Why |
|---|---|---|---|
| 1 | Services | `/services` | Matches the page name and the query vocabulary ("AI development services"). "What we build" made the label, URL and H1 disagree (`audit/copy.md` #8). |
| 2 | Case studies | `/case-studies` | It's what buyers type. The H1 changes from "Selected work" to match. |
| 3 | Built by us | `/products` | The products are internal showcases, not for sale (owner, 2026-11-27). "Products" implies a catalogue, and "Labs"/"Ventures" read as experiments or investing (`02-research.md` §7). The URL stays to keep its equity. |
| 4 | Insights | `/blogs` | The label stays. The URL stays under the 2026-09-19 keep-URLs decision; a /blogs → /insights move would 301 twelve indexed posts for no ranking gain. |
| 5 | About | `/about` | The entity home (§2.5). "How we work" was a section of About and hid the page that should answer "what is QentrixAI". |
| CTA | Book a strategy call | `/book` | Unchanged; already consistent across 13 placements. |

Industries move out of the top level into a column of the Services menu and the footer. That keeps the nav at 5 items while every industry stays one click from anywhere.

### 2.2 Services: all 21 stay, organised into 4 groups with no overlap

Owner, 2026-11-27: no page is removed or merged, and no information is duplicated. The topical overlaps measured in `audit/seo-geo.md` §2 are fixed by giving each page its own job and its own content. Folding pages together is off the table.

| Group (menu column and index section) | Pages, each with its distinct job |
|---|---|
| **Build AI products** | `generative-ai`: custom LLM applications · `agentic-ai`: agents that take actions · `rag-enterprise-search`: answering from your knowledge base · `nlp-document-ai`: turning documents into structured data · `voice-ai`: voice agents on calls · `computer-vision`: vision in the cloud · `ai-saas-and-mobile`: the product shell around the model |
| **Launch fast** | `ai-mvp-development`: the fixed-scope 6-week offer (handover list, no price) · `ai-strategy-consulting`: decide before you build · `hire-ai-engineers`: senior engineers inside your team |
| **Run in production** | `sovereign-ai`: private and sovereign deployment · `inference-engineering`: inference cost · `cloud-devops-mlops`: LLMOps and observability · `managed-ai-services`: we operate it after launch · `edge-ai`: models on devices |
| **Models, data and reach** | `model-training`: fine-tuning on your data · `data-science-ml`: classic ML and forecasting · `responsible-ai`: evals and governance · `aeo-and-geo`: getting cited by AI answer engines · `no-code-automation`: workflow automation · `blockchain-web3`: on-chain systems |

**Rules that stop the overlapping pairs from repeating each other:**
- **RAG vs document AI.** RAG covers retrieval and answering. Document AI covers extraction to fields. Each links to the other for the half it doesn't cover.
- **Computer vision vs edge AI.** Computer vision is about what the model sees. Edge AI is about where the model runs (hardware, latency, offline). Edge AI may use CV examples but explains them from the deployment side.
- **MVP vs AI SaaS and mobile.** The MVP page is the 6-week offer. AI SaaS and mobile covers the full product build (tenancy, billing, apps) after an MVP.
- **Managed AI vs MLOps.** Managed AI is "we run it for you". MLOps is "we set it up so your team can run it".
- **Model training vs data science.** Training covers LLM and vision fine-tunes. Data science covers tabular forecasting and classification.
- **One source per shared fact.** Stack lists, the five phases, FAQs and stats live in one data source each. Pages link to them and never restate them in new words.

**AEO/GEO stays.** Its wording explicitly ties it to qentrix-ai.com and the studio's other services, as one service among many and never as a standalone product, so AI engines don't confuse it with qentrixai.com. The page also carries the disambiguation line from §2.5.

### 2.3 Industries: all 16 stay, organised by how much proof each has

| Group on `/industries` | Pages |
|---|---|
| **Where we've shipped** (case study or product attached) | customer-operations · healthcare · financial-services · legal-tech · sales-and-revenue · saas-and-platform · enterprise-it-and-workforce · professional-services · education-and-learning · insurance-tech · consumer-ai · ai-automation · regulated-industries |
| **Where we're ready to build** | public-sector · agriculture-and-agritech · logistics |

**How the three "ready to build" pages are handled:**
- **Wording.** The blunt "No published engagement yet" goes. Each page leads with the domain problem and the system we'd build, says plainly that we're "taking first engagements in this sector", and links to the closest proof we do have (e.g. logistics → document AI and the document-intelligence case study). This is honest without reading as an apology.
- **Structure.** The same page template as the other industries, so the user experience is consistent. A "Closest work we've shipped" block replaces the empty case-study slot.

**Overlap rules:**
- **regulated-industries** is the hub. It states the compliance requirements once (audit trails, data residency, reviewer-in-the-loop). The legal, insurance and financial pages link to it instead of restating them.
- **ai-automation** and **consumer-ai** are cross-industry pages. Each opens with "applies across industries" and lists the industries it serves, so it doesn't compete with the sector pages.

### 2.4 Products ("Built by us")

- **All visible product URLs stay.** Hidden products (e.g. RoseNode) stay hidden, and the existing 301 remains.
- **Each product page gets enough content to stand alone (400+ words)** across five parts: the problem it was built to test, how it works, stack, an architecture diagram, and true status (Live, Beta, Pilot, Internal).
- **The index states plainly that these products aren't for sale.** They are built to show capability, and each one links to the service it demonstrates.

### 2.5 About: the entity home

`/about` becomes the single page holding every canonical fact, in plain server-rendered text:
- **Name and status:** "QentrixAI is the trading name of Qentrix, Inc., incorporated in 2026."
- **Locations:** registered office in Wilmington, Delaware; engineering hub in Lahore.
- **What we do,** with links to the 15 services.
- **How we work:** the five phases.
- **Official profiles:** LinkedIn, GitHub, Instagram, Facebook, and directory profiles once corrected.
- **A disambiguation line:** "QentrixAI (qentrix-ai.com) is not affiliated with qentrixai.com."

Founders and team members are not named (owner, 2026-11-27). Organization schema on every page points here.

### 2.6 Hub-and-spoke linking

- **Service → case studies, products and insights:** each service links to the case studies that used it, the product that demonstrates it, and 2–3 insights.
- **Case study → services and product:** each case study links back to its services and any related product.
- **Product → service:** each product links to the service it demonstrates.
- **Insight → service:** each insight links to one service (a contextual link in the body plus an end CTA).
- **Industry → services, case studies and product:** each industry links to its services, case studies and anchor product.
- **Fixes the orphans:** `ai-mvp-development` and `ai-strategy-consulting` get links from the homepage, About and the footer, and the 8 legacy posts get service links (`audit/seo-geo.md` M-09).

### 2.7 Homepage: 14 → 9 sections

| # | Section | Job |
|---|---|---|
| 1 | Hero | What we build, for whom, and why trust it, in 7 seconds. Primary CTA plus "See case studies". |
| 2 | Proof strip | 3 named clients (TriggerX, Grow9X, TechForge) and the facts that hold: 25+ systems shipped, 12 client geographies, 6-week MVP. |
| 3 | Services | 6 featured capabilities plus a link to all 15. |
| 4 | Case studies | 3 NDA cases, framed as problem → system → handover. No invented numbers. |
| 5 | The 6-week MVP | The fixed-scope offer and handover list. This replaces "The gap" and states the anti-demo message once. |
| 6 | Built by us | 3–4 products as working proof, with honest status. |
| 7 | Inference cost | A condensed version of InferenceEconomics, labelled illustrative. Our differentiator. |
| 8 | Insights | 3 latest posts. |
| 9 | FAQ and final CTA | Buyer-risk questions and the booking CTA. |

Moved off the homepage:
- **Model radar** → `/services/inference-engineering` and its own insight, with a "last reviewed" date.
- **Industries grid** → `/industries`.
- **Sovereign stats** → `/services/sovereign-ai`.
- **How we work** → About and the MVP page.
- **WhyUs** → folded into the proof strip and About.

The page target is about 7,000 px at desktop, down from 18,150 px.

**Proof-strip caveat.** The company was founded in 2026, so "25+ systems shipped" and "12 client geographies" can only be team-level history. They will be worded as "our engineers have shipped…", not as company age. `[NEEDS: owner confirms both figures are still accurate as team history]`

## 3. Identity

Built with the brand-identity skill. The competitor map is the 7 startup studios the scan could measure (Tezeract blocks bots). No colour is taken from the current logo (owner, 2026-11-27).

Files:
- `brand/identity-board.png`: the board.
- `brand/identity-table.md`: the comparison.
- `brand/identity-sets.json`: the full specification.
- `brand/preview-*-{desktop,mobile}.png`: each set's type on the current site.

### Competitor map (measured)

| Dimension | Values in use | Crowded | Open |
|---|---|---|---|
| Ground | #F7F6F3, #FAF8F5, #FAF8F2, #FBFAF5, #FAFAF7; near-black #060708, #000, #0B0A08 | warm off-white, neutral black | cool porcelain, green-black |
| Accent | #FF6B35, #E94B26, #CF3B18 (orange-red); #2376FF, #1D90F9, #1D4FD7 (blue); #00E2ED, #32C1F2, #24B2C5, #22C99B (cyan/teal/mint); #C99B3D (ochre, Vision Nexera) | orange, blue, cyan, ochre | green, lime, oxblood, rose |
| Type | Geist, Inter, Plus Jakarta Sans, Manrope, DM Sans, Outfit, Mona Sans, plus JetBrains/Geist Mono | geometric/neo-grotesk sans plus code mono | editorial serif plus mono (only Itamih uses a serif) |

**Rejected during the build** (measured ΔE2000 to the nearest competitor colour):
- Brick #B8432B: 5.2 from #CF3B18
- Cobalt #2346B8: 4.7 from #1D4FD7
- Amber #F0A830: 8.1 from #C99B3D

### The three sets

#### A — Logbook ← recommended
- **Mechanism:** an engineer's logbook. Bottle-green cloth, porcelain pages, a serif for what was decided, a mono where something was measured, and one lime highlighter stroke on the line that matters.
- **Where it differs:** it's the only set with a cool ground, a green-and-lime palette and a serif + mono pairing. All three cells are empty in the competitor map.
- **Type:** Newsreader (display, opsz 72, weight 560) · Hanken Grotesk (text, 400/600, tabular figures) · Martian Mono (metrics only).
- **Colour:** Bottle Green #14402F · Highlighter Lime #C6E05A · porcelain ground #F2F3EF · dark ground #0E1512.
- **Checks:** all gates pass. Warnings:
  - Lime fails as a fill against the page (1.33:1). By design it's a highlight behind dark text only, never text and never a lone UI boundary.
  - The kept logo is raster, so no logo variants could be built.

#### B — Oxblood Grid
- **Mechanism:** a drafting sheet in one ink. Oxblood on cool grid paper, one large and tight grotesk family, ruled hairlines.
- **Where it differs:** oxblood (ΔE 25.9 from the nearest competitor) and one loud grotesk.
- **Type:** Familjen Grotesk 700 / 400–600.
- **Colour:** Oxblood #6B1E2A on #F4F4F2.
- **Checks:** all gates pass. Seven warnings:
  - The builder-derived accent #FB7281 sits too close to the primary in dark mode and under colour-blind simulation.
  - Links need underlines.
  - It reads more design studio than engineering studio.

#### C — Control Room
- **Mechanism:** an operations control room at night. A green-black ground, wide instrument mono for headlines, one alarm-rose signal.
- **Where it differs:** green-black rather than neutral black, and rose rather than blue, cyan or mint.
- **Type:** Martian Mono 500 (wide) display + Hanken Grotesk text.
- **Colour:** Deep Panel #16302A · Alarm Rose #D64561.
- **Checks:** all gates pass. Warnings:
  - Rose is a mid-lightness trap (white text 4.30:1), so it needs a darker variant for text-bearing buttons.
  - A mono display sits close to the "terminal" look most studios use.

### Why A

1. It's the only set where every component sits in an empty cell of the measured map: cool ground, a green family, a serif + mono pairing.
2. Its lightness structure is strong. Dark bottle green (L 0.34) against light lime (L 0.86) is the "green + yellow" direction rated harmonious (`references/color.md`). B and C each carry a warning on their accent.
3. The serif reads as written down and considered, and the mono marks measured facts. That's the "exact, candid" voice, and it gives the site a visible rule: **serif = decisions, mono = measurements**. *(This is judgement.)*
4. It's the quietest of the three, which suits buyers evaluating risk. The single loud thing is the headline face.

### The logo

The owner's mark stays. It's a 512 px raster with a gradient and a four-point spark, the spark being the category cliché noted in `ai-defaults.md` §B. No flat or one-colour version exists, so it can't be recoloured cleanly to bottle green or reproduced at 16 px.

**Follow-up (owner decision):** commission or approve a flat vector redraw of the same mark in Bottle Green, with a one-colour version. Until then the raster stays, and the wordmark is set in Newsreader next to it.
