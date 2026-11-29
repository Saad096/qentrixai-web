# 07 — Report (Phase 7)

## Petrol redesign (2026-11-27, third update)

The owner reviewed the Runbook pass and asked for more:
- a visibly new colour scheme
- real photography in place of the vector scenes
- animation that does something
- no empty half-pages
- buyer-language copy from keyword research
- a site that would impress a YC partner

| Area | What changed |
|---|---|
| Colour | **Petrol + copper**, picked by the owner from four measured options. White and stone pages, petrol hero, feature bands and footer, copper actions. Every pair passes WCAG AA (DESIGN.md). |
| Type | Funnel Display (headings) and Funnel Sans (text). |
| Imagery | 28 real photos, all under the free Unsplash License (credits in `06-images.md`), used through one `<Photo>` treatment. The vector scenes are retired as primary imagery. |
| Motion | `LiveRun`, a working agent-trace panel (steps, latency, cost), loops only on screen and is still under reduced motion. Photos settle in once; the MVP timeline fills when revealed. |
| Homepage | 13 sections in buyer order, H1 from keyword research: "Custom AI agents your team can run, audit and afford." Client logos sit in the hero. |
| Inner pages | Every hero is a split with a real photo or a compact full-width title; no dead halves. Service pages follow the 12-part buyer template with a "What it costs" section (cost drivers, no prices) and a visible last-updated date. H1s carry the searched term ("AI agent development company", "RAG development company"…). |
| **Privacy fixes in product screenshots** | 10 images redacted, 1 deleted. **The live site currently serves screenshots containing real client recruitment data (candidate names, a hospital, an email), the founder's name and email, and a transcript naming the hidden RoseNode product.** Fixed in this branch. The originals remain in git history and on production until this is deployed. |

### Measurements (local production build)

**QA matrix:** 19 routes × 4 widths in light, plus 2 widths in dark (114 page views): 0 axe violations, 0 overflow, 0 h1 or heading-order faults, 0 console errors.

**Lighthouse mobile:**

| Page | Perf / A11y / BP / SEO | LCP |
|---|---|---|
| Home | 87–97 / 100 / 100 / 100 | 2.5–2.6 s |
| /services | 97 / 100 / 100 / 100 | 2.5 s |
| /services/agentic-ai | 91 / 100 / 100 / 100 | 2.5 s |
| /case-studies | 90 / 100 / 100 / 100 | 2.6 s |
| /case-studies/multi-agent-ai-platform | 98 / 100 / 100 / 100 | 2.5 s |
| /products | 97 / 100 / 100 / 100 | 2.7 s |
| /about | 99 / 100 / 100 / 100 | 2.2 s |
| /blogs | 98 / 100 / 100 / 100 | 2.4 s |
| /contact | 97 / 100 / 100 / 100 | 2.5 s |

CLS ≤ 0.014 everywhere.

### New owner items

1. **Deploy soon, and decide on git history.** The production site serves the unredacted screenshots. Rewriting history to purge them is a separate, destructive step that needs your go-ahead.
2. **NurtureHQ screenshots** show AI-generated fake people with names. Keep them, or redraw the screenshots?
3. **SalesPire seed posts:** confirm the sample company names and handles are invented, not scraped.
4. **Grow9X logo file** has heavy padding and renders small; please send a tightly cropped version.
5. **Nav label:** keyword research suggests "Products" in place of "Built by us". Your call.

---

## Final pass (2026-11-27, second update)

The owner asked to close every open item. Done in commits:

| Commit | What it did |
|---|---|
| `667dbe6` | blog.qentrix-ai.com articles listed in Insights |
| `0572ef7` | Model radar refreshed to November 2026 with sources; a share card per page; last cut-off metas fixed; `globals.css` −30%; `lenis` and `framer-motion` removed |
| `1aa0434` | Detail templates restyled |
| `6dc54eb` | Company pages, navigation, footer, forms and shared components restyled |
| this commit | Final screenshots and report |

### Final measurements (local production build)

**QA matrix:** 19 routes × 4 widths in light (375/768/1280/1440), plus 375 and 1280 in dark, for 114 page views.

| Check | Result |
|---|---|
| axe (WCAG 2.2 AA) violations | 0 |
| Horizontal overflow | 0 |
| Pages without exactly one h1 | 0 |
| Heading-level skips | 0 |
| Console errors | 0 |
| Stray symbol text | 0 |

**Lighthouse mobile:**

| Page | Perf / A11y / BP / SEO | LCP | CLS | TBT |
|---|---|---|---|---|
| / | 96 / 100 / 100 / 100 | 2.8 s | 0 | 70 ms |
| /services | 96 / 100 / 100 / 100 | 2.8 s | 0 | 40 ms |
| /services/agentic-ai | 86 / 100 / 100 / 100 | 2.8 s | 0 | 40 ms |
| /case-studies/multi-agent-ai-platform | 86 / 100 / 100 / 100 | 2.7 s | 0 | 0 ms |
| /products/minutely | 96 / 100 / 100 / 100 | 2.8 s | 0 | 0 ms |
| /about | 97 / 100 / 100 / 100 | 2.6 s | 0 | 50 ms |
| /contact | 96 / 100 / 100 / 100 | 2.7 s | 0 | 30 ms |
| /blogs | 96 / 100 / 100 / 100 | 2.7 s | 0 | 0 ms |

The baseline was 81–88 performance. Lab LCP on this machine is still 2.6–2.8 s, against a 2.5 s target. It needs confirming on a Vercel preview (see the performance note below).

**Build:** typecheck 0, lint 0, `next build` with 154 static pages and no warnings. The edge-runtime warning is gone.

**Homepage height:** 12,874 px at 1440 (was 18,150) and 23,012 px at 375 (was 35,983). The model radar is back at your request.

### Still open

| Item | Owner of the fix |
|---|---|
| Vercel Bot Protection still challenges AI fetchers | Owner: Vercel dashboard |
| Lab LCP 2.6–2.8 s; verify on a Vercel preview | After deploy |
| **The /terms automated-access clause was rewritten** to match the "allow all AI crawlers" decision; the old text banned AI training use and said robots.txt disallowed AI crawlers | **Owner/legal: please review** |
| blog.qentrix-ai.com says "104 systems" (the site says 25+), writes the brand as "Qentrix"/"Qentrix-ai", and signs an article "— Dominik" | Owner: that site isn't in this repo |
| Logo: gradient raster with a four-point spark, no vector version | Owner decision: flat redraw |
| Blog cover images have a byline baked in. They're no longer shown, but they're still in `/public` | Regenerate or delete |
| `OrbField.tsx`, `HeroVideo.tsx`, `TheGap.tsx`, `GapPipeline.tsx`, `IndustryCards.tsx`, `OutcomeNumbers.tsx`, `Sovereign.tsx` and `Testimonials.tsx` are no longer used on any page | Delete in a cleanup commit if you agree |
| The booking calendar's success and error copy is older wording | Next copy pass |
| `[NEEDS]` facts (below) | Owner |

---

## First pass (earlier the same day)

Date: 2026-11-27. Branch `revamp/v2`. Nothing has been pushed or deployed.

Commits in this run:
- `26a2ccb` Phase 0
- `27879c0` Phase 1
- `f250e19` Phase 2
- `515a5c4` Phase 3
- `4e16476` Batch 1
- `78d4752` Model radar
- `c17c1e4` Batch 2
- the report commit

Screens:
- `screens/before/{live,local}/*.jpg`: 14 routes × 4 widths.
- `screens/after/*.jpg`: 14 routes × 4 widths, production build.

## Scorecard

| Area | Before | After | Evidence |
|---|---|---|---|
| Design | 5 | **7** | One system (Runbook, `DESIGN.md`): one green, two faces, no decoration. Homepage 9 → 10 sections (radar restored), 18,150 → 12,564 px at 1440. AI-cliché images replaced by original drawings. Inner page templates still carry some of the old card styling. |
| Accessibility | 7 | **9** | axe: 0 violations on 15 routes, light and dark, 375 and 1280. The stray `#@$` text is gone. The uncaptioned hero video is off the homepage. Heading order, landmarks and focus all pass. The mobile nav traps focus and closes on Escape. The only sub-24 px targets left are links inside sentences (inline exception, WCAG 2.5.8). |
| Performance | 7 | **7** | Mobile lab on the local production build: Perf 85–87, CLS 0 everywhere, TBT ≤ 60 ms, LCP 2.7–2.9 s (baseline on the same harness 2.5–3.5 s). See the note below. |
| SEO | 6 | **8** | Query-first titles and H1s on all 21 services. Meta descriptions ending in "…" cut from 32 to 3 (`/services/aeo-and-geo`, `/products/nurturhq`, one post; to rewrite to length in batch 3). Industry titles fixed. Sitemap lastmod is real. Organization, AboutPage, Article, BreadcrumbList, Service and ItemList schema are in place. |
| AI search | 3 | **6** | Entity facts are correct and identical everywhere: Qentrix, Inc., 2026, Wilmington and Lahore. A disambiguation line and `disambiguatingDescription` are added. robots.txt is open to AI crawlers, the `noai` header is removed, and `llms.txt` is added. The remaining gap is off-site (checklist below) plus the Vercel bot challenge. |
| Copy | 5 | **8** | The voice rules apply site-wide. The banned-word and AI-tell grep is clean on the data files. No invented numbers. Every product's copy matches its status. |

## Performance note (honest)

- **Below target on this machine.** Lab LCP on this machine is 2.7–2.9 s, above the 2.5 s target. FCP is 0.9 s, so the LCP element (hero text, server-rendered) paints late in Lighthouse's simulation.
- **Not the fonts.** Switching both faces to `font-display: optional` changed nothing (tested and reverted).
- **Not the reveal script.** The LCP text isn't hidden by it, and render-blocking CSS is 13 kB (about 150 ms).
- **The local timings are unreliable.** The runs report an observed TTFB of about 28 s on a static page. When the live baseline wasn't bot-blocked, it measured LCP 1.3–2.2 s on Vercel's CDN.
- **Next step:** measure on a Vercel preview before calling this done or not done.

## What changed and why

### Facts and entity

| Fix | Was | Now |
|---|---|---|
| Founding year | 2024 (schema, About H2) | **2026** everywhere |
| Legal entity | absent | **Qentrix, Inc.** in schema `legalName`, legal pages and the footer |
| People | founder name, bio and portrait on About; "Led by Saad Alam"; blog byline | none named; articles are by "QentrixAI Engineering" |
| "5+ years" stat | read as company age | framed as senior engineers' experience |
| Look-alike entity | — | disambiguation line on About, in schema and in `llms.txt` |
| Personal GitHub | in `sameAs` and the footer | removed from both |

### Design (Runbook)

- **Palette:** paper #F4F5F3, ink #17201C, one bottle green #1E4D3B, and a matching dark theme. Every pair is measured (`DESIGN.md`).
- **Type:** Instrument Sans, narrowed, for headings; Hanken Grotesk for text with tabular figures.
- **Removed:**
  - gradients, grain and orbs
  - monospace labels and all-caps eyebrows
  - pill buttons
  - the robot video
  - AI-generated case-study images
  - covers with a person's name baked in
- **New:**
  - the hero's handover sheet
  - the proof strip
  - the MVP offer with the five phases
  - the services index
  - "Built by us" with status chips and larger screens
  - industries split into shipped and ready to build

### Structure

- **Navigation:** Services · Case studies · Built by us · Insights · About.
- **No pages removed or merged.** All 21 services and 16 industries stay.
- **Overlap:** handled by giving each page a distinct job and keeping each shared fact in one source.

### Headlines (selection)

| Where | Old | New |
|---|---|---|
| Home H1 | AI systems that survive real users, real load, and handover. | AI systems your team can run, at a cost you can see. |
| Home title | QentrixAI — AI systems that survive production | QentrixAI — AI product studio: agentic AI, RAG, voice AI |
| /services H1 | What we build | AI development services |
| agentic-ai | Put agents to work | Agentic AI development |
| rag-enterprise-search | Make your knowledge answer | RAG development and enterprise search |
| voice-ai | Automate calls with voice AI | AI voice agent development |
| sovereign-ai | Keep the model inside your border | Private and sovereign AI deployment |
| inference-engineering | Make inference cost what it should | LLM inference cost optimisation |
| ai-mvp-development | Launch an AI MVP in weeks | 6-week AI MVP development |
| /case-studies H1 | Selected work | Case studies |
| /products H1 | Products we build and run | Built by us |
| Home products section | We run the kind of software we sell. | Products we built to test our own engineering. |

The full service list is in commit `c17c1e4` and `audit/copy.md`.

## Remaining issues

| Severity | Issue | Next step |
|---|---|---|
| High | The Vercel bot challenge still returns 429 to most automated visitors, so AI fetchers can't read the open robots.txt. | Owner, Vercel dashboard (below). |
| High | Mobile lab LCP 2.7–2.9 s on the local harness. | Measure on a Vercel preview. If it's still over 2.5 s, trim `globals.css` (about 1,400 lines, much of it retired art and motion) and inline the critical CSS. |
| Medium | Inner page templates (service, case-study, industry and product detail) still use the earlier card styling in places. | Batch 3: apply the index/rule patterns from the homepage. |
| Medium | The model radar data is dated September 2026. | Refresh models and prices, and add a visible "Last reviewed" date (owner asked to discuss). |
| Medium | Blog cover images have a person's name baked in. Pages now show drawn scenes instead, but the covers are still the og:image. | Regenerate the covers without bylines. |
| Low | The logo is a gradient raster with a four-point spark; no flat or vector version exists. | Owner decision: commission a flat vector redraw. |
| Low | `next lint` is deprecated in Next 16. `gsap`, `lenis` and `framer-motion` are unused dependencies. | Remove them in a dependency-only commit, after listing them. |

## [NEEDS] (owner input)

- Confirm "25+ production systems shipped" and "12 client geographies" as team history.
- Any publishable case-study outcome figures (the old "0 to 70%", "200+ hours a month", "100k+ documents", a CV verification latency).
- Confirm the meeting-intelligence outcome "same day instead of next week" is still accurate.
- Optional: per-product operating metrics (latency, eval pass rate, cost per task) for "Built by us". This is the proof type no competitor publishes.

## Owner off-site checklist (biggest AI-citation lever)

1. **Vercel → Firewall / Bot Protection:** let verified bots and AI fetchers through, and keep the AI Bots ruleset on Allow. Until this is done, most crawlers get a 429 before they read robots.txt.
2. **Correct profiles to Qentrix, Inc. / QentrixAI / 2026 / Wilmington DE + Lahore / qentrix-ai.com:**
   - LinkedIn (founded 2023 → 2026)
   - F4 Fund (2023 → 2026)
   - Tracxn (separate it from the qentrixai.com company)
   - GoodFirms (Wilmington is in Delaware, not California)
   - F6S (Kraków)
   - DesignRush (check)
3. **Ask qentrixai.com to remove its link to our LinkedIn company page.** Legal options are yours.
4. **Get listed with correct facts on Clutch and GoodFirms**, and in "Top N" lists for agentic AI, RAG and voice AI. Listicles drive about two-thirds of AI citations (`02-research.md` §4). Add each profile URL to `sameAs`.
5. **Optional:** a Wikidata item, and a company GitHub organisation (add it to `sameAs`).
6. **AI-answer baseline:** run the 15 prompts in `02-ai-baseline.md` before launch and again 30 days after.

## After deploy: URLs to test in Google's Rich Results Test

- `/`: Organization, WebSite
- `/about`: AboutPage, Organization
- `/services/agentic-ai`: Service, BreadcrumbList
- `/case-studies/multi-agent-ai-platform`: BreadcrumbList
- `/products/minutely`: SoftwareApplication (no rich result expected without `offers`)
- `/blogs/mcp-how-agents-reach-your-systems`: Article
- `/services`: ItemList

FAQPage markup remains on the homepage. Google retired FAQ rich results in May 2026, so expect no SERP feature from it.

## Checks that need a person

- Screen-reader pass (NVDA, VoiceOver) on the booking calendar, the brief dialog and the mobile nav.
- 400% zoom and the text-spacing override.
- A real failed form submission, to hear the error announcement.
- Visual review of dark mode on the inner pages.
