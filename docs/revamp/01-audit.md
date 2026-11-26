# 01 — Audit (Phase 1, read-only)

Date: 2026-11-27. Live site https://www.qentrix-ai.com and localhost (same commit). Nothing under `src/` was changed.

Detailed working files:
- `audit/seo-geo.md`: technical SEO, schema, AI crawlers, raw-HTML facts, entity footprint, known issues a–f in full.
- `audit/copy.md`: every headline, CTA, title and meta with a keep/rewrite/cut verdict and file:line.
- `screens/before/{live,local}/<route>@<width>.jpg`: 14 routes × 4 widths (375/768/1280/1440) × 2 origins = 112 full-page captures, light theme, reduced motion.

## Scorecard

| Area | Score | What a 10 looks like |
|---|---|---|
| Design | **5** | One clear visual idea, a type scale and spacing scale that are actually enforced, sections with different weights so the eye knows what matters, imagery that shows the real work. Nothing reads as a template. |
| Accessibility | **7** | Zero automated violations (true today), plus captions and a transcript for all media, 24 px minimum targets, no stray text exposed to assistive tech, and focus order checked by a person. |
| Performance | **7** | Mobile lab LCP under 2.0 s on every key page, CLS 0, under 150 kB JS, no infinite animations running off-screen. |
| SEO | **6** | Every page targets a real query in its title and H1, accurate lastmod, no truncated metas, a services set without thin pages, internal links from every hub to every spoke. |
| AI search | **3** | Searching "QentrixAI" in any assistant returns this company, with the right founding year, location and services, cited from qentrix-ai.com. One consistent entity across the site, schema and every third-party profile. |
| Copy | **5** | Every headline names an outcome a buyer can check, contains the words they search, and appears once. Numbers agree everywhere. |

**Bottom line:** the plumbing is better than the identity. The build is green, axe finds nothing and the content is server-rendered. What's broken:
1. **The facts disagree with each other.** Four founding years are published across the site and other profiles.
2. **Another company is using the name.** It ranks above us for the brand.
3. **The homepage buries the offer.** It is 18,150 px tall at desktop and 35,983 px on mobile, in 14 sections of same-weight cards.
4. **Service pages are titled with slogans that nobody searches.**

## Critical

| ID | Issue | Evidence | Fix direction |
|---|---|---|---|
| C-01 | **Garbage text ships in the hero.** About 100 `#`, `@`, `$`, `3` characters sit after the `*/}` that closes a JSX comment, so React renders them as text. They're in the raw HTML, readable by screen readers, 817×21 px in layout, and already in a search-index snippet. | `src/components/ui/HeroVideo.tsx:104-106`; axe-run innerText match on `/` at every width; `audit/seo-geo.md` §5a | Delete the characters. One-line hotfix, and the first item in Phase 6 batch 1. |
| C-02 | **The founding year is wrong and contradicted.** The site says 2024 in schema, in `company.founded` and in the About H2 "Founded in 2024, in Lahore." The truth is **2026, Qentrix Inc**. Elsewhere: home stat "5+ years in AI and data engineering" (`company.ts:69`), "five years" (`company.ts:217`); LinkedIn and F4 say 2023; DesignRush, GoodFirms and F6S say 2026. | `src/lib/seo.ts:158`, `src/data/company.ts:50`, `src/app/about/page.tsx:155`; `audit/seo-geo.md` §5c | One fact source. Reframe "5+ years" as founder or team experience, attributed to a person. Fix the off-site profiles (checklist in the Phase 7 report). |
| C-03 | **Brand entity collision.** qentrixai.com (no hyphen) and ai-search-intelligence-frontend.vercel.app call themselves "Qentrix AI"/"QentrixAI". They sell AI-search software, are "developed by DGSOL", and link to **our** LinkedIn company page. Tracxn has merged the two into one record (San Francisco, 2023). That site ranks #1 for "QentrixAI" in Parallel search, and qentrix-ai.com isn't in Claude WebSearch's top 10 for the brand. Owner confirms it isn't ours. | `audit/seo-geo.md` §5d, §5f | Disambiguation plan: `legalName` "Qentrix Inc", `foundingDate` 2026, `sameAs` to every verified profile, an About page that states the facts in plain text ("Qentrix Inc, trading as QentrixAI, qentrix-ai.com"), a Tracxn correction request, and a request that they remove our LinkedIn link. Legal options are your call. |
| C-04 | **Organization schema** has the wrong `foundingDate`, no `legalName`, a personal GitHub in `sameAs`, and no `founder`. It's on every page. | `src/lib/seo.ts:125-210`, `src/lib/env.ts:71` | Rebuild in the Phase 6 SEO layer. |
| C-05 | **The hero video has a 34 s audio track with no captions or transcript.** That fails WCAG 1.2.1 and 1.2.2 (Level A). The button reads "Hear What We Do". | `ffprobe public/media/hero-robot.mp4` → video 34.03 s + audio 34.05 s; no `<track>`, no transcript in `Hero.tsx`/`HeroVideo.tsx` | Add WebVTT captions and a transcript link, or replace the video (see D-04). |

## High

| ID | Issue | Evidence | Fix direction |
|---|---|---|---|
| H-01 | **Vercel bot challenge returns 429 to everything unverified**: curl, Lighthouse, link unfurlers, SEO tools and many AI fetchers. Lighthouse got NO_FCP on 6 of 9 live pages. | `x-vercel-mitigated: challenge` (`audit/seo-geo.md`); `scratchpad/lh/*.json` runtimeError | Your decision. Lower Bot Protection to log-only, or allowlist answer-engine fetchers. Listed as a deploy-config change in the Phase 4 plan. |
| H-02 | **`X-Robots-Tag: noai, noimageai`** is sent on every route. Google ignores it; crawlers that honour it skip the site. That works against goal 1. | `next.config.mjs:64` | Remove it, or keep it only on images. A decision for you, framed in Phase 4. |
| H-03 | **robots.txt blocks GPTBot, ClaudeBot, CCBot, Applebot-Extended and others** (2026-09-24 decision). With another "QentrixAI" in the training corpus, blocking training crawlers means models learn the brand from the other company. | `src/app/robots.ts` | Re-framed as a decision in Phase 4: search/answer crawlers vs training crawlers. Recommendation: allow both while the entity is contested. |
| H-04 | **Service H1s and titles are slogans with no category term.** 16 of 21 need rewriting: "Put agents to work" (agentic AI), "Make your knowledge answer" (RAG), "Keep the model inside your border" (sovereign AI). The home title has no category term either. | `src/data/services.ts`; `audit/copy.md` §titles | Title = query + outcome. Example shape: "Agentic AI development — agents with approval gates". |
| H-05 | **The numbers drift.** "25+ systems shipped" vs "Six systems in production" vs About "6 client systems in production". "12 geographies" vs "12 time zones". The MVP is "6 weeks" vs "6 to 10 weeks". "Eleven [products] in production" vs status fields (2 Live, 3 Beta, 2 MVP, 2 Client Delivery, 1 Internal, 1 Concept). The industries hub says "Two of the ten" when it's 3 of 16. | `audit/copy.md` #3, #5 | One `facts.ts` that every surface reads. Correct the claims to the true status. |
| H-06 | **The homepage is 14 visible sections**, 18,150 px at 1440 and 35,983 px at 375 (about 44 phone screens). The anti-demo message appears about 9 times, "no junior bench" 7, "30 min, no deck" 6. The model radar (about 2,000 px) and 16 industry cards (about 2,400 px) sit on the homepage. | screens/before/live/home@1440.jpg, home@375.jpg; `audit/copy.md` #10 | 8–10 sections. Move the radar and the full industries list to their own pages. |
| H-07 | **Case-study "outcomes" have no numbers** ("significantly", "sharply"), yet the section citing them is headed "Measured, not claimed". One of its two figures is an input (a 500-question eval set). | `src/data/caseStudies.ts`; home OutcomeNumbers | Real figures from you, or honest qualitative outcomes. `[NEEDS: case-study metrics]`. |
| H-08 | **Hydration error on /book** (React #418, text mismatch). `BookingCalendar` computes `new Date()` during render, so server (UTC) and client (visitor timezone) disagree. Seen on live at all 4 widths. | `src/components/booking/BookingCalendar.tsx:49-53`; shots-both.json | Compute "today" after mount, or render the calendar client-only with a server skeleton. |
| H-09 | **Mobile lab LCP is 2.5–3.5 s** on 9 of 9 pages (local production build, simulated slow 4G). The LCP element is the hero text, behind about 470 ms of render-blocking CSS from two stylesheets (`globals.css` is 1,571 lines). | `scratchpad/lh/prod-*.json` | Split and trim the CSS, inline the critical part, check `ScrollReveal` doesn't hide above-the-fold text. Target under 2.0 s. |
| H-10 | **No `/llms.txt`** (404). No answer-first summaries on key pages. | `audit/seo-geo.md` §4 | Add in the Phase 6 SEO layer, and say plainly that the impact is unproven. |
| H-11 | **Off-site profiles conflict.** GoodFirms gives a California state for the Wilmington address and a +1 number that isn't on the site. F4 names Mehar Ullah as co-founder. F6S lists "Qentrix, Inc." in Kraków, with Dominik Warchoł as CEO and the company described as Minutely. No Crunchbase, Clutch or Google Business Profile was found. | `audit/seo-geo.md` §6 | Owner questions below, then the off-site checklist. |

## Medium

| ID | Issue | Evidence | Fix direction |
|---|---|---|---|
| M-01 | **Card monotony.** 11 of 14 home sections use the same bordered, gradient-filled, 18–24 px rounded card. Nothing on the page has more weight than anything else. | home@1440 tiles 1–5 | New system: fewer cards, real typographic hierarchy, sections of varying density. |
| M-02 | **Imagery clichés.** Case-study thumbnails are AI-generated glowing brains, a cyborg and a VR headset woman, the exact clichés the earlier brief banned. Blog thumbnails are dense infographics in mixed styles. The hero is a 3D robot. | home@1440 tile 0, tile 5 | Replace with original system diagrams and real product screens. Product screenshots are currently too small to read (about 200 px wide), so show them larger. |
| M-03 | **Nav labels don't match their destinations.** "Solutions" goes to `/products` (H1 "Products we build and run"). "How we work" goes to `/about`. "Case studies" lands on H1 "Selected work". "Insights" goes to `/blogs`. | `src/data/navigation.ts`; `audit/copy.md` #8 | Label = page name = H1 vocabulary. |
| M-04 | **32 of 78 meta descriptions end in "…"**, truncated by `clamp()`. | `src/lib/seo.ts:51`; `audit/seo-geo.md` | Write metas to length rather than cutting them. |
| M-05 | **Industry titles render as "AI for consumer ai" and "AI for ai automation".** | `src/app/industries/[slug]/page.tsx:34` | Per-page written titles. |
| M-06 | **Thin pages.** `/services/sovereign-ai` has about 131 unique words (and is a target query). Products run 141–352 words. Eight posts are 165–209 words but labelled "6–10 min read". Three industry pages say "no published engagement" and are near-copies (public sector, agritech, logistics). | `audit/seo-geo.md` §2 | Merge services from 21 to about 14 and industries from 16 to about 8 with 301s, expand the posts or fix their read-time labels. Decided in Phase 3. |
| M-07 | **Sitemap `lastModified` is the build time for every non-blog URL**, so it's useless to crawlers. | `src/app/sitemap.ts:31` | Per-item `updated` dates in data. |
| M-08 | **The model radar is dated "September 2026"** and claims a monthly update, so it's two cycles stale. | `src/data/modelRadar.ts:19` | Owner: Saad Alam (AI lead). A visible "Last reviewed" date. Monthly cadence, with a build-time warning when it's older than 45 days. |
| M-09 | **Weak internal links.** `/services/ai-mvp-development` has 2 inbound links, `/services/ai-strategy-consulting` has 1, and 8 older posts are linked only from `/blogs`. | `audit/seo-geo.md` | Hub-and-spoke linking (Phase 3 IA). |
| M-10 | **AI-tell density in copy:** about 93 ", not X" reveals, about 105 "rather than", 6 reveal headings, 3 triplets (including the hero H1) and about 86 sentences over 25 words. | `audit/copy.md` #9 | Rewrite, then a copy-editing pass. |
| M-11 | **The legal entity "Qentrix Inc" appears nowhere.** Terms, privacy and the footer say "QentrixAI". | `audit/copy.md` #4 | Legal pages and footer: "© 2026 Qentrix Inc. QentrixAI is a trading name of Qentrix Inc." |
| M-12 | **No enforced design scale.** 20 spacing steps, 25 raw hex values in components (Tailwind defaults including violet #8b5cf6), a lavender neutral ramp left over from the templates, an undefined `--color-accent-rgb`, two eyebrow tracking values, `text-4xl`/`text-5xl` off-scale. | `00-inventory.md` §8 | New tokens in Phase 3 with lint-level enforcement. |
| M-13 | **Animations never stop.** Four scene keyframes run forever (trace, sweep, rise, pulse). Lighthouse Speed Index reads about 40 s because the page never settles, and the animations cost CPU on mobile. They are disabled under reduced motion. | `globals.css` scene keyframes; prod-home.json SI 40.9 s | Run them only in view, for a few cycles. |

## Low

| ID | Issue | Evidence |
|---|---|---|
| L-01 | Product chip links "Minutely" and "Medaculous" are 21 px tall, under the WCAG 2.2 AA 24 px minimum (2.5.8) unless the spacing exception applies. Fix by padding. | a11y run, `/` at 375 and 1280 |
| L-02 | `gsap`, `lenis` and `framer-motion` are in `package.json` but imported nowhere. | `grep` of `src/` |
| L-03 | Stale comments: the layout says "Schibsted Grotesk" when the font is Plus Jakarta Sans; the screenshot helper mentions macOS. | `src/app/layout.tsx:2` |
| L-04 | NurturHQ vs "NurtureHQ": commit `42ce483` and the site disagree on spelling. | `audit/copy.md` |
| L-05 | The sovereign-AI page uses its own CTA, "Book a private AI assessment", where 13 other placements use "Book a strategy call". It may be deliberate; to be decided in Phase 4. | `audit/copy.md` |
| L-06 | `next lint` is deprecated in Next 16; Browserslist data is 6 months old. | build log |

## Accessibility detail (WCAG 2.2 AA)

Automated: axe-core (wcag2a/aa, 21a/aa, 22aa, best-practice). 15 routes at 375 and 1280 in light, 1280 in dark: **0 violations, including colour contrast**. The contrast check covers rendered text/background pairs. The token comments in `globals.css` also record measured ratios: body text 12.0:1 light, 15.8:1 dark; muted text 5.74:1 light, 7.17:1 dark.

| Check | Result |
|---|---|
| Landmarks | one `main`, one site `nav` (two on detail pages: site nav plus breadcrumb), one `footer`. Pass |
| Heading order | no skipped levels on any of the 15 routes, one H1 each. Pass |
| Focus visibility | 2 px solid outline plus a 3 px offset ring on every element in the first 30 tab stops on `/`. Pass |
| Skip link | present, first tab stop. Pass |
| Mobile nav | opens, `aria-expanded` toggles, focus stays inside, Escape closes. Pass |
| Alt text | 0 images missing `alt` |
| Target size (2.5.8) | **2 failures** (L-01) |
| Media (1.2.x) | **fail** (C-05) |
| Stray text exposed to AT | **fail** (C-01) |
| Reduced motion | 8 `prefers-reduced-motion` blocks; scene loops and reveals switch off. Pass |

Needs a human: screen-reader pass (NVDA and VoiceOver) on the booking calendar and the two dialogs; 400% zoom and text-spacing override; form error announcement with a real failed submit.

## Performance detail

Mobile Lighthouse, simulated slow 4G. The **live** runs were blocked by the bot challenge on 6 of 9 pages (H-01), so the main table is the **local production build** (`next start`, same commit).

| Page | Perf | A11y | BP | SEO | LCP | CLS | TBT | Transfer | JS |
|---|---|---|---|---|---|---|---|---|---|
| / | 84 | 100 | 100 | 100 | 3.0 s | 0 | 20 ms | 430 kB | 219 kB |
| /services | 88 | 100 | 100 | 100 | 2.5 s | 0 | 20 ms | 318 kB | 175 kB |
| /services/agentic-ai | 87 | 100 | 100 | 100 | 2.7 s | 0 | 0 | 368 kB | 228 kB |
| /case-studies/multi-agent… | 87 | 100 | 100 | 100 | 2.5 s | 0 | 0 | 346 kB | 222 kB |
| /about | 86 | 100 | 100 | 100 | 2.7 s | 0 | 0 | 441 kB | 231 kB |
| /book | 87 | 100 | 100 | 100 | 2.6 s | 0 | 0 | 290 kB | 180 kB |
| /contact | 86 | 100 | 100 | 100 | 2.7 s | 0 | 0 | 336 kB | 220 kB |
| /industries/healthcare | 87 | 100 | 100 | 100 | 2.6 s | 0 | 0 | 402 kB | 228 kB |
| /blogs/mcp-… | 81 | 100 | 100 | 100 | 3.5 s | 0 | 0 | 377 kB | 221 kB |

Live runs that did complete: /case-studies 90 (LCP 1.3 s), /contact 86 (1.7 s), /blogs/mcp 88 (2.2 s), /about 83 (LCP 1.9 s, **CLS 0.146**, so a live-only layout shift on /about to chase). Fonts are 45 kB. The hero video (1.4 MB) is not fetched until play.

## Design critique (per section, from the 1440 and 375 captures)

- **Hero.** A slogan H1 ("AI systems that survive real users, real load, and handover."), a 3D robot video card with a "Hear What We Do" pill, then a full-width green stat band. There's no secondary CTA. On mobile the robot sits between the H1 and the proof.
- **Grid.** A 12-column grid at a 1440 cap is used inconsistently. Section headers put the heading in columns 1–6 and the lede in columns 8–12, aligned to the bottom, so lede baselines float differently in every section.
- **Rhythm.** Every section has the same top and bottom padding and the same card treatment, alternating between two near-identical stone bands (#E3E1D8 / #D5D3C8). The eye has no resting place and no peak.
- **Type.** Plus Jakarta Sans does everything except numbers. The display weight at the hero size is fine, but H2s at 31–44 px all look the same. DM Mono is used for eyebrows, chips, captions and stat labels (96 uses), which is too many jobs for one accent.
- **Colour.** Verdigris and pine on stone is calm and distinct from purple AI sites, but the single green fill carries the CTA, the stat band, the closing band, links and chips at once, so nothing is the accent. The dark footer on a light page is abrupt.
- **Content blocks.** The radar and inference-economics widgets are genuinely differentiating, but on the homepage they read as a product demo inside a sales page.
- **Inner pages.** The service template is clean but sparse: the agentic-AI page's "Evidence" is two links with no numbers. The About page is the strongest page, but it states the wrong founding year.

## Known-issue answers (a–f)

| Item | Finding |
|---|---|
| a | Confirmed (C-01). The characters sit outside the JSX comment and are readable by crawlers and screen readers. Fix: delete them. |
| b | The source uses "QentrixAI" consistently (about 50 uses, no variants), but "Qentrix Inc" appears nowhere. Canonical forms: **brand "QentrixAI"** everywhere a person reads it; **legal "Qentrix Inc"** in schema `legalName`, the footer copyright and the legal pages; domain qentrix-ai.com. Never "Qentrix AI" (that's the other company's logo form). |
| c | The truth is 2026 (owner). The site says 2024 in 3 places, "5+ years" or "five years" in 4. Other profiles say 2023 (LinkedIn, F4) and 2026 (DesignRush, GoodFirms, F6S). |
| d | Not ours (owner). Disambiguation plan in C-03 and `audit/seo-geo.md` §5d. |
| e | Proposed owner Saad Alam; a visible "Last reviewed: <month year>"; monthly cadence; a build-time warning after 45 days (M-08). |
| f | Brand searches also surface Qutrix, Syentrix and Querix (see `audit/seo-geo.md` §5f). The risk is low for the exact string and high for "Qentrix AI" with a space, because that's how the other company writes it. |

## Owner questions raised by the audit

1. **Founders.** Who are the founders to name in schema and on About? F4 lists Mehar Ullah as co-founder.
2. **Minutely.** F6S lists "Qentrix, Inc." in Kraków with Dominik Warchoł as CEO and the company described as Minutely. Is Minutely a separate company, a partner, or a mistake on F6S?
3. **LinkedIn founding year.** LinkedIn says 2023. Can you change it to 2026?
4. **Product name.** "NurturHQ" or "NurtureHQ"?
5. **Case-study figures.** Are there any real outcome figures you can publish (H-07)?
6. **Answer engines.** The bot challenge, the `noai` header and blocked training crawlers all affect goal 1. They'll be framed as one decision in Phase 4.
