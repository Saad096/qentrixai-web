# QentrixAI design system: Runbook

> Adopted 2026-11-27. It supersedes Kiln, Aurora and every earlier direction; their history is in git and in `docs/revamp/archive-2026-09/`. How it was decided is in `docs/revamp/03-strategy.md` and `docs/revamp/research/`.

## The idea

**A runbook is the document engineers trust when something breaks.** It's ink on paper, one colour for the thing you act on, and nothing decorative. QentrixAI's promise is "AI systems your team can run, at a cost you can see", so the site should look like the artifact we hand over, not like an AI brochure.

What follows from that:
1. **Show the system, not the magic.** Every visual is a real artifact: a handover sheet, an architecture drawing, a product screen, a cost table. No glowing brains, robots, orbs, particle fields or gradient washes.
2. **One colour does one job.** Bottle green marks what you can act on: buttons, links, focus, the brand surface. Everything else is ink and paper.
3. **Type carries the hierarchy.** Size, weight and width make the structure, not boxes. Cards appear only when the thing is an object you can open.
4. **Say it once.** Every fact has one source (`src/data/*`), and every message has one home on the site.

### Why not the obvious AI-studio look (checked against the frontend-design tells)

- **No warm cream with a serif display and terracotta.** The ground is a cool, green-tinted paper, and headings are a narrowed grotesk.
- **No near-black with an acid accent.** Light is the default, and dark uses green-black with a soft green, not neon.
- **No SaaS card kit.** Radius depends on the role, shadows are hairlines, and there are no gradient washes.
- **No template chrome:**
  - eyebrows are sentence case and only where they carry information
  - no monospace labels; figures use tabular numbers in the text face
  - no middle-dot meta strings
  - numbered markers only on real sequences (the five phases)

## Colour

The palette is authored in OKLCH and stored as RGB triplets in `src/app/globals.css` so Tailwind 3 alpha syntax works. Components use semantic tokens only; raw hex in a component is a bug.

### Primitives

| Name | OKLCH | Hex | Notes |
|---|---|---|---|
| paper | 0.969 0.003 128 | #F4F5F3 | light page |
| paper-raised | 0.990 0.002 150 | #FBFCFB | light surface |
| paper-band | 0.937 0.006 155 | #E8ECE9 | light band |
| ink | 0.233 0.015 166 | #17201C | text, footer ground |
| ink-2 | 0.316 0.016 160 | #2C3631 | secondary text |
| graphite | 0.494 0.016 158 | #56615B | muted text |
| bottle | 0.382 0.060 165 | #1E4D3B | brand fill (light) |
| bottle-text | 0.425 0.072 164 | #1B5A43 | links (light) |
| night | 0.171 0.009 165 | #0F1412 | dark page |
| sage | 0.785 0.080 159 | #8CC9A6 | brand fill (dark) |
| sage-text | 0.829 0.074 158 | #9ED6B6 | links (dark) |

The neutral ramp `--n-0 … --n-1000` is tinted toward the brand hue (chroma ≤ 0.015). The lavender and "reference" steps are gone.

### Semantic tokens and measured contrast (WCAG 2.2, both themes)

| Token | Light | Dark | On bg (L / D) | On band (L / D) |
|---|---|---|---|---|
| `text` | #17201C | #E8ECE9 | 15.2 / 15.6 | 14.0 / 13.3 |
| `text-2` | #2C3631 | #C7CFCA | 11.4 / 11.7 | 10.5 / 10.0 |
| `muted` | #56615B | #97A29C | 5.9 / 7.1 | 5.4 / 6.0 |
| `link` | #1B5A43 | #9ED6B6 | 7.4 / 11.3 | 6.8 / 9.6 |
| `brand` (fill) | #1E4D3B | #8CC9A6 | label `on-brand`: 8.8 / 9.8 | — |
| `success` | #1F6B46 | #5FC28A | 5.9 / 8.5 | 5.4 / 7.2 |
| `warn` | #8A5A12 | #E0A33F | 5.4 / 8.4 | 5.0 / 7.2 |
| `danger` | #A33A29 | #EF7A66 | 6.0 / 6.8 | 5.5 / 5.8 |
| `border` | ink @ 13% | text @ 14% | divider (exempt) | — |
| `border-strong` | ink @ 30% | text @ 32% | input outlines, 3:1 target | — |

The footer is an ink band (`.footer-deep`) in both themes: text 14.0:1, muted 7.6:1, link 10.2:1.

**Illustration colours** (`--ill-1…6`) are a green family, slate, steel, stone and one warm marker. They're for drawings only, never UI or type.

## Typography

| Role | Face | Setting | Why |
|---|---|---|---|
| Headings (h1–h3) | **Instrument Sans** (OFL, variable `wdth`, `wght`) | `font-stretch: 88%`, weight 600, tracking −0.02 to −0.025em | A narrowed grotesk reads as precise and engineered. It isn't in the category's crowded set (Inter, Geist, Space Grotesk, Plus Jakarta). |
| Text, UI, figures | **Hanken Grotesk** (OFL, variable `wght`) | 400/600; `.font-data` and tables use `tabular-nums` | Open and legible at 16 px, with clear I/l/1 (measured IoU 0.845). One file of about 29 KB. |
| Code (real code only) | system monospace stack | `font-code` | Not used for labels. |

Both load via `next/font/google` (self-hosted, `display: swap`, Latin subset).

### Scale

Roughly 1.25 between steps; only the display steps are fluid.

| Token | Size | Line height |
|---|---|---|
| `xs` | 13 | 1.45 |
| `sm` | 14 | 1.5 |
| `base` | 16 | 1.6 |
| `md` | 18 | 1.6 |
| `lg` | 20 | 1.5 |
| `xl` | 22–26 | 1.3 |
| `2xl` | 26–34 | 1.18 |
| `3xl` | 30–46 | 1.1 |
| `hero` | 40–76 | 1.02 |

The measure is 64ch for prose (`max-w-measure`).

## Space, grid and shape

- **Spacing** is Tailwind's 4 px base, with the step set restricted to **1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24**. Odd large steps (7, 9, 11, 14) are being retired as pages are rebuilt.
- **Container:** 1440 px max, 20 px gutters on phones, 32 px from 640 px up. 12-column grid from `lg`; content is left-aligned and never centred, except the final CTA band.
- **Section rhythm:** 72 px on phones, 104 px from `md`. Bands (`ground="band"`) alternate with paper to mark a change of subject, not decoration.
- **Radius by role:** controls 6 px (`rounded-sm`), panels 10 px (`rounded-md`), media 14 px (`rounded-lg`). Pills only for status chips.
- **Elevation:** `shadow-1` is a hairline. `shadow-2` adds one soft drop, for the hero sheet and dialogs only. `shadow-3` is the hover state of an interactive card.

## Motion

| Token | Value | Use |
|---|---|---|
| `--motion-fast` | 160 ms | hover, press, colour |
| `--motion-base` | 320 ms | open and close, reveal |
| `--motion-slow` | 560 ms | the single page-load sequence |
| `--ease-out` | cubic-bezier(0.22, 1, 0.36, 1) | everything that settles |

- **One orchestrated moment per page:** the hero's staggered arrival (`hero-in`), never the `<h1>`, which is the LCP element.
- **Motion that answers a person's action is welcome:** menus, accordions, dialogs.
- **No ambient loops:** orbs are retired, and scene loops run only in view.
- **`prefers-reduced-motion: reduce`** removes every non-essential animation; content is never hidden behind a reveal.

## Components

| Component | Rule |
|---|---|
| Button | Primary is the brand fill; secondary is a hairline outline that fills on hover. Minimum 44 px target, 6 px radius, label states the action ("Book a strategy call"), no appended arrows. |
| Section | Optional sentence-case eyebrow only when it says something the heading doesn't. Heading in Instrument Sans. Lede to the right from `lg`. |
| Card | Only for things you open (a case study, a product, an article). Hairline, not shadow. |
| Proof strip | A definition list with hairline dividers, not cards. |
| Lists of capabilities | An index (title, one line), not a grid of icon cards. In progress. |

## Banned

- Raw hex or Tailwind palette colours in components.
- Purple, violet, indigo; gradients as decoration; glow; grain; orbs.
- AI-cliché imagery: robots, glowing brains, holograms, neural-net node art, VR-headset people.
- ALL-CAPS tracked eyebrows, monospace labels, middle-dot meta strings, `→` appended to button text, one accented word in a headline.
- Numbered markers on anything that isn't a sequence.

## Project facts and rules

See `CLAUDE.md` › Project facts and rules.
