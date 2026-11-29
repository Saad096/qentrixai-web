# 00 — Inventory (Phase 0)

Snapshot date: 2026-11-27. Branch `revamp/v2` at `42ce483`. Read-only except for archiving the previous revamp's docs.

## 1. Branch and working tree

- **Branch:** `revamp/v2`. The brief names `revamp2`, but no branch by that name exists. The brief also says not to create or switch branches, so all work stays on `revamp/v2`. Logged as an assumption in LOG.md.
- **Working tree at start:** `skills-lock.json` modified (+31 lines from today's plugin installs) and `.codex/hooks.json` untracked. Neither is site code. Neither will be committed unless you ask.
- **Previous revamp docs** (Sept 2026, "Kiln" and then "Aurora") were moved with `git mv` to `docs/revamp/archive-2026-09/`. This keeps them in history without colliding with this run's file names. Evidence from them is reused where still true.

## 2. Tooling available

| Brief names | Status | Used as |
|---|---|---|
| superpowers | installed (plugin) | planning, verification |
| grill-me | **not installed** | substitute: one batched `AskUserQuestion` round at the start of Phase 3, plus `superpowers:brainstorming` |
| Playwright MCP | installed (`.mcp.json`, headless) + `@playwright/test` 1.63 | screenshots, rendered contrast |
| Firecrawl | CLI 1.23.3 + skills | competitor and search research |
| claude-seo | installed v2.6.3, runtime ready, Chromium ready | `/seo audit`, `geo`, `schema`, `content` |
| marketing-skills | installed | copywriting, cro, ai-seo, competitors |
| impeccable | installed (project skill) | audit, critique, polish |
| web-design-guidelines | installed (project skill) | pre-commit UI review |
| frontend-design | installed | direction |
| ui-ux-pro-max | installed | reference only |
| brand-identity | installed (project skill) | identity sets |
| better-colors, better-typography | installed (project skills) | tokens, scale, contrast |
| emil-design-eng | installed (project skill) | motion |
| humanizer | **not installed** | substitute: `marketing-skills:copy-editing`, which removes the same AI tells (reveal constructions, triplet negations, trailing clauses) |
| learn-taste | installed (project skill) | after each review round |
| Lighthouse | 12.8.2 (devDependency) | performance |
| axe-core CLI | devDependency | accessibility |

MCP servers connected: playwright, parallel (web search/fetch), stitch, figma, claude.ai Docs/Data/Meetings. The apify MCP server is connected, but its tools failed to load. It isn't needed for this job.

## 3. Baseline build

| Check | Result |
|---|---|
| `npm install` | ok. npm audit reports advisories; not acted on (dependency changes need listing first) |
| `npm run typecheck` | **0 errors** |
| `npm run lint` | **0 warnings, 0 errors**. `next lint` is deprecated in Next 16 (note only) |
| `NEXT_DIST_DIR=.next-prod npm run build` | **pass**, 87 static pages, shared JS 103 kB, home first load 135 kB |
| Build warnings | the edge runtime on `/opengraph-image` disables static generation for that route. Browserslist data is 6 months old |
| Dev server | `npm run dev` on :3000, HTTP 200 |

## 4. Stack

- **Next.js 15.5.18** App Router, React 19, TypeScript 5.6, **Tailwind 3.4** (config-based, not v4 `@theme`).
- **Fonts:** `next/font/google`. Plus Jakarta Sans (`--font-sans`, used for display and text) and DM Mono 400/500 (`--font-dm-mono`). The layout comment still says "Schibsted Grotesk", which is stale.
- **Motion:** `ScrollReveal` (IntersectionObserver, client), `CountUp`, CSS keyframes in `globals.css`. `gsap`, `lenis` and `framer-motion` are still in `package.json`. The layout comment says GSAP and Lenis were dropped; whether they are still imported anywhere gets verified in Phase 1.
- **Images:** `next/image`, AVIF/WebP, local only (remote hosts closed). `public/` is 6.6 MB in 127 files, including `media/hero-robot.mp4` at 1.4 MB (hero video, `HeroVideo.tsx`, client component).
- **Content:** hard-coded typed TS in `src/data/*.ts`. No CMS, no MDX.
- **Forms:** `/api/contact` and `/api/booking` (Resend via `lib/mail.ts`, with `lib/rateLimit.ts`), plus `/api/resume`. Booking uses the in-house `BookingCalendar` at `/book` and a `BookingDialog`. `NEXT_PUBLIC_CALENDLY_URL` is also set for the dialog.
- **Analytics:** Plausible and GA4, both gated on env vars, loaded `afterInteractive`.
- **Theme:** `.light` class on `<html>`, default light (bootstrap script), stored in `localStorage["qx-theme"]`, toggle in the header.
- **Middleware:** none.
- **Redirects:** one, `/products/rosenode` → `/products/nurturhq` (301).
- **Headers (all routes):** `frame-ancestors 'none'`, `X-Frame-Options: DENY`, `nosniff`, `Referrer-Policy`, and **`X-Robots-Tag: noai, noimageai`**. The last one bears directly on goal 1 (AI citation) and goes into Phase 1 as a decision for you.
- **Env var names** (values not read into docs): `NEXT_PUBLIC_SITE_URL`, `_SITE_NAME`, `_PROFILE_*` (name, role, tagline, email, phone, location, availability, resume, LinkedIn, GitHub, WhatsApp number, Instagram, Facebook), `_TEAM_*_LINKEDIN` ×4, `_PLAUSIBLE_DOMAIN`, `_GA_ID`, `_CALENDLY_URL`, `EMAIL_PROVIDER`, `CONTACT_RECEIVER_EMAIL`, `RESEND_*`, `SMTP_*`, `SENDGRID_*`, `CORS_ALLOW_ORIGINS`. `.env` and `.env.local` are untracked; only `.env.example` is committed.
- **Deploy config:** Vercel (no `vercel.json`); `Dockerfile` and `docker-compose.yml` for a standalone path (`NEXT_OUTPUT=standalone`).
- **Tests:** `tests/e2e/` Playwright specs (layout, navigation, reveal, theme, visual) plus `scripts/*.mjs` audit helpers (axe, seo, density, readability, responsive, shot).

## 5. Route map (87 built pages)

| Route | Count | Job | Data source |
|---|---|---|---|
| `/` | 1 | Sell a strategy call; 15 sections (see §7) | `faqs`, `company`, `caseStudies`, `services`, `products`, `industries`, `blogs`, `modelRadar`, `testimonials` via sections |
| `/services` | 1 | Index of 21 capabilities in 4 groups | `services.ts` |
| `/services/[slug]` | 20 | One capability: outcome, scope, stack, related cases, radar | `services.ts`, `serviceDetail.ts`, `industries`, `caseStudies`, `illustrations` |
| `/services/sovereign-ai` | 1 | Static override (732 lines) for the sovereign AI offer | `services`, `caseStudies`, `faqs` |
| `/case-studies` | 1 | Index of 6 NDA-anonymised cases | `caseStudies.ts` |
| `/case-studies/[slug]` | 6 | Problem → build → outcome | `caseStudyDetail.ts` |
| `/products` | 1 | Index of 11 in-house products | `products.ts` |
| `/products/[slug]` | 11 | Product detail (`/rosenode` 301s here to nurturhq) | `products.ts`, `illustrations` |
| `/industries` | 1 | Index of 16 industries | `industries.ts` |
| `/industries/[slug]` | 16 | Industry problems mapped to services and cases | `industries.ts`, `industryDetail.ts` |
| `/blogs` | 1 | Index of 12 posts | `blogs.ts` |
| `/blogs/[slug]` | 12 | Article (dates 2026-01-16 → 2026-09-22) | `blogs.ts` |
| `/about` | 1 | Story, process, stack tabs, clients, FAQ | `company`, `clients`, `services`, `products` |
| `/book` | 1 | In-house booking calendar | `BookingCalendar` → `/api/booking` |
| `/contact` | 1 | Contact form, offices, phone and WhatsApp | `ContactForm` → `/api/contact` |
| `/careers` | 1 | Open roles and CV upload | inline |
| `/privacy`, `/terms` | 2 | Legal | inline |
| `/team` | 1 | `redirect("/")`; profiles hidden on purpose | — |
| `/opengraph-image` | 1 | Edge-rendered OG card, shared by every route | — |
| `/sitemap.xml`, `/robots.txt` | 2 | Generated. Every `lastModified` except blogs is `new Date()` at build time, so lastmod is not accurate | `sitemap.ts`, `robots.ts` |
| `/api/contact`, `/api/booking`, `/api/resume` | 3 | Server routes | `lib/mail`, `lib/rateLimit` |

Nav (`data/navigation.ts`): What we build · Case studies · Solutions (→ `/products`) · How we work (→ `/about`) · Insights (→ `/blogs`) + CTA "Book a strategy call" → `/book`. Two nav labels differ from their URLs and page titles ("Solutions" vs Products, "How we work" vs About). Flagged for Phase 3 IA.

## 6. Component map (59 components)

**Layout (client unless noted):** `Header` (sticky, scroll-aware), `NavMenu`, `NavPanels` (mega-panels), `Footer` (server).

**Sections:**

| Component | Used by | Client? |
|---|---|---|
| Hero, TheGap, CapabilityCards, Sovereign, OutcomeNumbers, WhyUs, ProductsRow, IndustryCards, InsightsRow, SelectedWork | home only | server |
| InferenceEconomics | home | client |
| ModelRadar | home, services/[slug] | client |
| HowWeWork | home, about | server |
| Testimonials | home, about; renders nothing (all entries `placeholder: true`) | server |
| StackTabs | about | client |
| PageHero | 4 index pages | server |
| FaqCta | 12 pages | server |

**UI primitives:**

| Component | Usage |
|---|---|
| Section | 26 files |
| Container | 21 files |
| Button | 16 files |
| Card | 14 files |
| SectionCta | 10 files |
| BrandIcon, Breadcrumb, Illustration | 5 files each |
| DeviceFrame | 4 files |
| PageHeading | 3 files |
| Logo | 2 files |
| Tabs, ThemeToggle, HeroVideo, OrbField, GapPipeline, Stat | 1 file each |

**Dialogs (client):** `DialogHost`, `Modal`, `BookingDialog`, `BriefDialog`. **Forms:** `ContactForm` (client). **Booking:** `BookingCalendar` (client).

**Art (server SVG):** `DomainFlow`, `DomainOrbit`, `ProductsFlow`, `SovereignBoundary`, and `scenes/` (batch1–4, ComputerVisionScene, primitives, Scene). These are original generated visuals.

## 7. Homepage section order (current)

Hero → SelectedWork → TheGap → CapabilityCards → Sovereign → InferenceEconomics → ModelRadar → ProductsRow → HowWeWork → IndustryCards → OutcomeNumbers → WhyUs → (Testimonials, renders null) → InsightsRow → FaqCta. That's **14 visible sections**.

## 8. Design values in use

### Colour (CSS variables in `src/app/globals.css`, RGB triplets; dark = `:root`, light = `.light`)

| Role | Dark | Light |
|---|---|---|
| bg | #1A1A1C | #E3E1D8 (stone) |
| surface / surface-2 | #232326 / #2C2C30 | #F2F1EA / #D5D3C8 |
| text / text-2 / muted | #F4F4F5 / #CFCFD4 / #A6A6AB | #23231F / #35352F / #55554D |
| brand (fill) | #0FA88C verdigris | #0B6B5C pine |
| link = accent = info | #2FC0A5 | #0A6152 |
| on-brand | #0B2B24 | #F2F1EA |
| success / warn / danger | #3FCF8E / #E0A33F / #EF6F5C | #0B6B4E / #8A5A12 / #A33A29 |
| border | text @ 14% | text @ 20% |
| illustration ramp | ill-1..6: verdigris, brand, sand, clay, sky, stone | deeper equivalents |

- The neutral ramp `--n-0..1000` has 14 steps. Its comments cite "VamTam" and "Quixlab" values plus a lavender tint (#F1EFFB, #DBD3FF, #BCAFFC), which are leftovers from the inspiration templates.
- A third dark variant (#0F0F11 base) sits at globals.css:826.
- **67 distinct hex values** in `globals.css`.
- **Raw hex in components: 25 distinct values.** Most are Tailwind defaults (#e5e7eb, #6b7280, #0f172a, #8b5cf6 violet, #3b66ff, #22d3ee), mostly inside art and brand icons.
- **Undefined variable:** `--color-accent-rgb` is referenced in a shadow utility (2 uses) but never defined.

Colour utility usage (top):

| Utility | Uses |
|---|---|
| `text-text` | 193 |
| `text-muted` | 168 |
| `text-text-2` | 75 |
| `text-link` | 75 |
| `bg-surface` | 44 |
| `bg-brand` | 25 |
| `border-brand` | 15 |
| `text-on-brand` | 14 |
| `bg-surface-2` | 14 |
| `[color:var(--color-border)]` (arbitrary) | 91 |
| raw `text-white` / `bg-black` | 4 / 1 |

### Typography

Scale (CSS vars): xs 13, sm 14, base 16, md 18, lg 21, xl clamp(23–27), 2xl clamp(27–35), 3xl clamp(31–44), hero clamp(38–68) px. Fluid only from xl up.

| Usage | Count |
|---|---|
| text-xs | 131 |
| text-base | 116 |
| text-md | 59 |
| text-lg | 44 |
| text-sm | 23 |
| text-3xl | 21 |
| text-xl | 20 |
| text-2xl | 8 |
| text-hero | 7 |
| text-4xl / text-5xl (Tailwind defaults, off-scale) | 2 / 2 |

- **Weights:** semibold 123, bold 38, medium 15, normal 1. `font-mono` 96.
- **Tracking:** `[0.08em]` 23, `[0.1em]` 12 (two near-identical eyebrow values), tight 4, `[-0.02em]` 1.
- **Leading:** relaxed 6, none 4, tight 3, snug 2.

### Spacing

Distinct steps used (Tailwind units, uses):

| Step | Uses | Step | Uses | Step | Uses |
|---|---|---|---|---|---|
| 4 | 121 | 7 | 58 | 14 | 28 |
| 3 | 107 | 12 | 52 | 9 | 26 |
| 5 | 86 | 8 | 49 | 1.5 | 26 |
| 2 | 81 | 10 | 39 | 24 | 18 |
| 6 | 67 | 1 | 37 | 16 | 18 |
| | | 2.5 | 34 | 0.5 | 19 |
| | | | | 3.5 | 14 |
| | | | | 11 | 8 |
| | | | | 20 | 4 |
| | | | | 32 / 28 | 1 each |

That is 20 distinct steps. Odd steps (7, 9, 11) are common, so no enforced scale. Top pairs: `gap-3` 51, `p-7` 38, `gap-2` 36, `mt-4` 35, `gap-5` 35.

### Layout

- **Containers:** `max-w-container` 1440px, `max-w-footer` 1520px, `max-w-measure` 62ch (43 uses), plus ad-hoc `max-w-[17ch…70ch]` ×17.
- **Grid:** `grid-cols-2` 34, `grid-cols-12` 32, `grid-cols-1` 22, `grid-cols-3` 16, `grid-cols-4` 8, `grid-cols-7` 2, `grid-cols-6` 1. A `lib/grid.ts` helper picks columns by item count.
- **Breakpoints:** Tailwind defaults. `lg:` 145, `md:` 80, `sm:` 60, `xl:` 14, `2xl:` 1.
- **Radius:** sm 10 / md 18 / lg 24 px. `rounded-full` 61, `-lg` 31, `-md` 28, plus off-token `rounded`, `-xl`, `-2xl` ×11. The CSS also has 4px, 10px, 999px and 9999px literals.
- **Shadows:** `shadow-1` 24, `shadow-2` 16, `shadow-3` 1, plus 2 arbitrary glow shadows.
- **Motion tokens:** fast 180 ms, base 420 ms, slow 720 ms; `--ease-out` (0.22,1,0.36,1), `--ease-soft`. Tailwind `duration-150/200/500` ×7 bypass the tokens. There are 4 infinite scene keyframe loops (trace, sweep, rise, pulse) and 8 `prefers-reduced-motion` blocks.

## 9. Content inventory

| Set | Items | Approx. words* | Notes |
|---|---|---|---|
| Services | 21 (+ sovereign-ai static page) | 1,900 index + 4,700 detail | 4 groups: Build 8, Deploy and operate 5, Models and data 3, Advise and staff 5 |
| Industries | 16 | 600 index + 3,300 detail | includes overlapping pairs (Regulated industries vs Legal/Insurance/Financial; AI automation vs Customer operations) |
| Case studies | 6 | 400 index + 1,600 detail | NDA-anonymised; no named client on any case |
| Products | 11 | 2,000 | Minutely, NeuroMesh, SalesPire, ALA, MultiAgent Chatbot, DocumentAI, VoxRoute, Realtime Voice Bot, Medaculous, NurturHQ, Fintelia |
| Blog posts | 12 | (bodies not fully counted by the scan) | newest 2026-09-22, oldest 2026-01-16; none in Oct–Nov 2026 |
| FAQs | 12 | 470 | already buyer-risk shaped (IP, lock-in, evals, cost, data residency) |
| Model radar | 43 models | 900 | dated Sept 2026 |
| Testimonials | 3 | — | all `placeholder: true`, so none render |
| Clients | 3 | — | TriggerX, Grow9X, TechForge, named publicly (owner decision 2026-09-19) |
| Team | 4 members + CEO | 135 | `/team` redirects home; Saad Alam named as CEO and AI lead in pillars |
| Stats | 4 | — | 5+ years, 25+ systems, 12 geographies, 6-week MVP |
| Offices | 2 | — | Registered: 2810 N Church St STE 89718, Wilmington DE 19802. Engineering hub: COLABS, 22-N Block N, Phase 2, Johar Town, Lahore |
| Contact | — | — | talk@qentrix-ai.com, +1 302 665 3382 (Delaware), WhatsApp +92 319 682 8506 (Lahore) |

*Rough word counts of string literals of 20+ characters in each data file.

### Facts that already conflict (carried into Phase 1)

- `foundingDate: "2024"` (`lib/seo.ts` Organization schema, `company.founded`) vs "5+ years in AI and data engineering" (stat) vs DesignRush "founded 2026" (per brief). The true founding year is needed from you.
- `company.legalName` is "QentrixAI". Whether that's the registered legal name (e.g. "QentrixAI LLC" / "Inc.") is unknown.
- Pillar copy says "Eleven of them" (products). The catalogue has 11. Consistent today, but it's a hard-coded number that will drift.
- `publicEnv.profile.role` reads "AI & Data Science Consultant | GenAI & Agentic AI Specialist", a personal-freelancer framing under the studio brand.
- `sameAs` includes `github.com/Saad096`, a personal account, not a company one.
