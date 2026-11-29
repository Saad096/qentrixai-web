# QentrixAI design system: Petrol

> Adopted 2026-11-27 (the owner picked Petrol + copper over Navy + blue, Ink + saffron and Graphite + coral). It replaces Runbook, which the owner judged too close to the earlier grey-green. The reasoning is in `docs/revamp/03-strategy.md` and `docs/revamp/research/`. The homepage (`src/app/page.tsx` and its sections) is the reference implementation.

## The idea

**An AI consultancy that also builds, shown with real work.** It is written for owners and senior managers of established businesses in the US, UK and Germany, so it should be calm, legible and easy to trust. Three layers:
- **White and warm-stone pages** for reading.
- **Deep petrol** for the brand moments: the hero, the MVP band and the footer.
- **Copper** for anything you can act on.

Imagery is **real licensed photography** (`src/data/photos.ts`, credits in `docs/revamp/06-images.md`) and **real product screens**. Motion is **functional UI**, never decorative vector shapes. For example, `LiveRun` shows an agent trace stepping through calls with latency and cost.

## Colour

Authored in OKLCH, stored as RGB triplets in `src/app/globals.css`. Components use semantic tokens only. **There is one theme.** The dark theme and its toggle were removed on 2026-11-28 (owner brief, rule 5). Petrol is a brand band, not a theme.

| Role | Page (the only theme) | Petrol bands (`.on-petrol`, `.footer-deep`) |
|---|---|---|
| `bg` | #FFFFFF | #0E2E33 |
| `surface` | #F6F4F0 stone | #133840 |
| `surface-2` (band) | #EFEBE4 | #184249 |
| `text` | #12191B, 17.8:1 | #F3F1EC, 12.8:1 |
| `text-2` | #2E3739, 12.2:1 | #CFD8D6, 9.9:1 |
| `muted` | #5B6365, 6.1:1 (5.2:1 on band) | #A3B4B3, 6.7:1 (5.1:1 on band) |
| `brand` (button fill) | #B9592A copper, white label 4.6:1 | #E2865A, petrol label 5.4:1 |
| `link` | #A24A1F, 5.9:1 | #F0A77F, 7.2:1 |
| `success` | #1B6E44 | #5BD69A |
| `warn` | #8A5A12 | #F2B65A |
| `danger` | #B42318 | #FF8F7E |
| `border` / `border-strong` | ink at 12% / 30% | text at 14% / 34% |

**Rules:**
- Use petrol for at most three bands per page; everything else sits on white or stone.
- Copper is for actions and small highlights only, never body text on white or stone.
- Photos are never tinted brand colours.

## Type

| Role | Face | Setting |
|---|---|---|
| Headings | **Funnel Display** (OFL, variable `wght` 300–800) | weight 600, tracking −0.02em; `text-hero` 42–88 px, `3xl` 32–52 px, `2xl` 27–36 px |
| Text and UI | **Funnel Sans** (OFL, variable `wght`) | 16–18 px body, 400/600; `.font-data` gives tabular figures |

Both load through `next/font/google` (self-hosted, swap). Line length 64ch max for prose.

## Layout

- **Container:** 1440 px max, 20 px gutters on phones, 32 px from 640 px up. 12-column grid from `lg`. The header uses the same container, so the logo lines up with every heading.
- **Header:** a contact strip (`md` and up) with both phone numbers and the email as `tel:`/`mailto:` links, then a flat sticky bar of 68 px: logo, five links (Services, Industries, Case studies, Prototypes, About) and one action, "Book a 30-minute call". It doesn't change shape on scroll.
- **No dead halves.** Every two-column row puts content or a real image on both sides. A page hero is either full content width, or a split with a real photo or product screen. A small drawing floating in an empty box is never acceptable.
- **Section rhythm:** 72 px on phones, 104–112 px from `md`. Bands alternate white → stone → petrol to mark a change of subject.
- **Cards** for things you open (service, case study, industry, article, product): image on top or beside, title, one line, action. Hairline plus a hover lift.
- **Radius:** controls 8, panels 14, media 20.

## Imagery

- **Primary:** photography from `PHOTOS` via `<Photo slug=… />`, which applies one tone filter, a fixed aspect, a cover crop and a hover zoom.
- **Products:** real screenshots in `DeviceFrame`.
- **Not used as primary imagery:** the old SVG scenes (`components/art/scenes`). Keep them only as small diagrams where a diagram explains something.
- **Never:** AI renders, robots, glowing brains, holograms, stock "team" photos presented as our staff.

## Motion

| Token | Value | Use |
|---|---|---|
| `--motion-fast` | 160 ms | hover, press |
| `--motion-base` | 320 ms | open and close, reveal |
| `--motion-slow` | 640 ms | the hero arrival |

- **`LiveRun`:** loops only while on screen, and is still under reduced motion.
- **`.photo-settle`:** a photo eases into frame once.
- **`.rule-fill`:** a timeline fills when revealed.
- **`.live-dot`:** status pulse.
- **Industry scenes** (`components/scenes/`): interactive illustrations on four industry pages, each labelled "Interactive illustration". Every page gets the still version first. The interactive one loads on its own only at 768 px and wider without reduced motion, has a Pause button, and stops off screen.

`prefers-reduced-motion` disables all of them. The `<h1>` is never animated.

## Components (reference files)

| Component | File |
|---|---|
| Hero | `sections/Hero.tsx` |
| Proof strip | `ProofStrip.tsx` |
| Problem / answer list | `PilotGap.tsx` |
| Photo tiles | `CapabilityCards.tsx`, `IndustriesGrid.tsx` |
| Case rows | `SelectedWork.tsx` |
| Petrol sequence band | `MvpOffer.tsx` |
| Header and contact strip | `layout/Header.tsx`, `layout/NavMenu.tsx` |
| Industry scene | `scenes/IndustryScene.tsx` |
| Checklist with photo | `Handover.tsx` |
| Insight cards | `InsightsRow.tsx` |
| Buttons | `ui/Button.tsx`: primary copper, secondary outline, ghost link; 44 px targets; press scale |

## Banned

- Raw hex in components (except the industry tile overlay gradient, which is a photo scrim).
- Purple, violet, indigo, generic SaaS blue.
- Decorative gradients, glow, grain, orbs.
- ALL-CAPS tracked eyebrows, monospace labels, middle-dot meta strings, "→" on buttons.
- Numbered markers on non-sequences.
- Empty half-columns.

## Project facts and rules

See `CLAUDE.md` › Project facts and rules.
