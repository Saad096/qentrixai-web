# Revamp log

Read this first after any context reset, then the latest phase file.

## Current phase

**Phase 1 — Audit: done (2026-11-27).** Outputs: `01-audit.md`, `audit/seo-geo.md`, `audit/copy.md`, `screens/before/`.
Phase 0 done the same day (`00-inventory.md`).
**Phase 2 — Research: done (2026-11-27).** Outputs: `02-research.md`, `02-ai-baseline.md`, `research/*.md`.
**Petrol redesign done (2026-11-27).** The owner picked Petrol + copper and asked for real photos. See `07-report.md` › Petrol redesign. **Urgent:** the live site serves product screenshots with real client data, fixed on this branch.

Earlier: **Final pass done (2026-11-27).** Every open item is closed or handed to the owner (`07-report.md` › Final pass). 114 page views pass all checks; Lighthouse mobile is 86–97 performance and 100 on the other three categories.

Earlier: **Phase 7 — Report written (2026-11-27): `07-report.md`.** Batches 1 and 2 are committed. The owner asked to finish the plan before giving feedback, so the next step is the owner's review, then batch 3 (inner page templates, radar refresh, LCP on a Vercel preview).

Earlier: **Phase 6 — Implementation: batch 1 done (2026-11-27)** at the owner's instruction to build on localhost ("go ahead … on localhost test"). Phases 4 and 5 were compressed into the batch plan in `03-strategy.md` and are logged below. The design is **Runbook** (`DESIGN.md`): the owner asked for reasoning from our own space rather than from competitors, so set A was revised against the frontend-design AI-tell list. The serif display, lime highlighter and mono labels were dropped.
Batch 1: tokens, fonts (Instrument Sans + Hanken Grotesk), the hero (handover sheet replaces the robot video, `#@$` garbage removed), the proof strip, the MVP offer, a 9-section homepage (9,428 px, was 18,150 px), and nav labels. Build green.
Next batches: services index as a list, case-study imagery (replace AI-cliché images with original diagrams), products presentation, footer groups, inner pages, then the SEO/AI layer (schema facts, robots, noai header, llms.txt, sitemap lastmod, `/book` hydration fix).

## Governing brief

The pasted end-to-end brief of 2026-11-27 (Phases 0–7, STOP gates at the Phase 3 identity pick and after Phase 5). Where it conflicts with the older `CLAUDE.md` (written for the Sept 2026 revamp), the newer brief wins. `CLAUDE.md` gets a short "Project facts and rules" section in Phase 3.

## Decisions

| Date | Decision | Reason |
|---|---|---|
| 2026-11-27 | Work on `revamp/v2`; no branch created | The brief says `revamp2` and forbids creating or switching branches. `revamp/v2` is the only revamp branch and is checked out. |
| 2026-11-27 | Previous revamp docs moved to `docs/revamp/archive-2026-09/` | This run reuses the file names 01-audit, 03-strategy, etc. Archiving keeps the evidence without overwriting it. |
| 2026-11-27 | `skills-lock.json` and `.codex/` left uncommitted | Tooling side effects of today's plugin installs, not site code. |
| 2026-11-27 | grill-me → batched `AskUserQuestion` + `superpowers:brainstorming`; humanizer → `marketing-skills:copy-editing` | Neither grill-me nor humanizer is installed. |

## Standing owner decisions carried from earlier sessions

- 2026-09-19: TriggerX, Grow9X and TechForge may be named publicly (name and logo).
- 2026-09-19: placeholder testimonials must not ship (they currently render nothing).
- 2026-09-19: keep current URLs (`/blogs`, `/case-studies`). The new brief allows URL changes with 301s, so this gets revisited in Phase 3 IA only if the evidence is strong.
- 2026-09-24: robots.txt splits AI crawlers: training crawlers blocked, search/answer crawlers allowed.

## Owner answers 2026-11-27

- Legal name **Qentrix Inc**; founded **2026**.
- ai-search-intelligence-frontend.vercel.app (and qentrixai.com) is **not ours**, so entity disambiguation is needed.
- Brand decisions (colour, type, identity) are **delegated to research**. The Phase 3 "STOP for my pick" becomes: show the board, recommend, proceed unless the owner objects.
- Images: polish existing ones or source new ones; the owner wants the site visually richer.

## Owner answers 2026-11-27 (second round)

- Legal name is written **Qentrix, Inc.**; the site always says **QentrixAI**.
- **No founders or team names on the website.** Dominik Warchoł is a co-founder (so F6S is legitimate) but is not named. This removes `founder`/Person schema for leadership and the "Led by Saad Alam" pillar line. Author bylines on insights are an open question for Phase 4.
- Product spelling: **NurtureHQ**.
- No publishable case-study figures, so outcomes stay qualitative (H-07 resolves to rewording, not new numbers).
- Some products and screenshots are deliberately hidden (e.g. RoseNode). Don't re-surface them.
- The owner asked for a better name than "Products"/"Solutions"/"portfolio" if current studio sites use one. Researched in Phase 2.
- The owner asked for attention to overall wording, alignment and spacing.

## Owner answers 2026-11-27 (Phase 3 questions)

- **Products are internal / showcase, not sold.** Section label "Built by us", no buying CTA, honest per-product status. Never "Running in production" as a blanket claim.
- **No per-product operating metrics for now.** Products show status, stack and architecture only. Competitor gap 1 stays open for later.
- **6-week MVP page:** publish the handover list and timeline, **no price**.
- **AI crawlers: open to all.** Allow search, answer and training crawlers. Remove `X-Robots-Tag: noai`. Relax Vercel bot protection so verified bots and AI fetchers pass; spam scrapers stay blocked. This supersedes the 2026-09-24 robots decision. The Vercel dashboard change is listed for the owner because it isn't in the repo.
- **Author bylines (decided by me under "no people on the site"):** insights are authored by the Organization ("QentrixAI Engineering"), with published and updated dates. No Person schema.

## Owner feedback 2026-11-27 (during Phase 3)

- **The palette is not derived from the logo.** No colour constraint from the current teal mark; the mark is recoloured or redrawn to suit the chosen identity.
- **Competitors are startup AI studios in the same niche** (young, small, AI-native), not large dev shops. `research/competitors-startups.md` replaces `competitors.md` as the primary set for differentiation; the large-firm file stays as background.

- **No pages removed or merged** (owner, 2026-11-27). All 21 services and 16 industries stay, including AEO/GEO, public sector, agritech and logistics. The fix is organisation (groups, proof levels), distinct content per page, and careful wording. No duplicated information: every shared fact has one source. This supersedes the 21→15 and 16→8 merge proposal.

- **Model radar stays on the homepage** (owner, 2026-11-27), next to the inference-cost section. It also stays on /services/inference-engineering. Its data is dated September 2026 and needs a refresh.

- **blog.qentrix-ai.com** (owner, 2026-11-27: "keep that"): its 11 articles are listed in Insights and the homepage row via `src/data/externalPosts.ts`, linking out to the canonical subdomain URLs. No content is copied, so there are no duplicate URLs. The subdomain site is not in this repo, and its content conflicts with the main site in three ways for the owner to fix there:
  - "104 systems" vs the site's "25+".
  - The brand is written "Qentrix" / "Qentrix-ai" in places.
  - One article is signed "— Dominik", which conflicts with the no-people rule on the main site.

## Method notes

- Live Lighthouse is blocked by the Vercel bot challenge (429 / NO_FCP), so performance is measured on a local `next start` of the same commit.
- Phase 1 design critique was done by hand from the 112 captures. The impeccable and web-design-guidelines passes run per batch in Phase 6, as the brief specifies for changed files.

## Assumptions (to confirm)

- None beyond the branch name.

## Open questions for the owner (batched, asked at the right gate)

1. ~~Founding year~~ 2026. ~~Legal name~~ Qentrix Inc. ~~Vercel site~~ not ours.
2. ~~Founders~~ not on site. ~~F6S~~ legitimate. ~~Spelling~~ NurtureHQ. ~~Figures~~ none.
3. Author bylines on insights: allowed, given "no people on the site"? (Phase 4)
4. Products: sold, internal, or mixed? (decides the status chips)
5. Per-product operating metrics (latency, eval pass rate, cost per task) available?
6. 6-week MVP: publish a price or range?
6. `X-Robots-Tag: noai, noimageai` is sent on every page. Keep it, given goal 1?
7. Is there a company GitHub org? `sameAs` currently points at the personal `github.com/Saad096`.

## Baseline

typecheck 0 · lint 0 · build pass (87 pages, 103 kB shared JS, home 135 kB first load).
