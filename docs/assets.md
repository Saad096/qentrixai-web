# Image and asset sources

Every photo on the site is a real photograph used under the [Unsplash License](https://unsplash.com/license). None of them is presented as our staff, our clients or our premises. The full manifest for all 31 photos (file, size, source page, author, alt text and notes) is in `docs/revamp/06-images.md`. The code that serves them is `src/data/photos.ts`, which records the credit and source URL for each one.

## Added in the consultancy redesign (round 3)

| Key | Used on | Source | Author | Licence | Downloaded |
|---|---|---|---|---|---|
| `ind-manufacturing` | /industries/manufacturing, industry tiles | [Unsplash XZVHCe9B2wY](https://unsplash.com/photos/worker-inspects-large-metal-pipes-in-factory-XZVHCe9B2wY) | xing bowen | Unsplash License | 2026-11-28 |
| `ind-property-and-real-estate` | /industries/property-and-real-estate, industry tiles | [Unsplash qkoP3LPuUJE](https://unsplash.com/photos/modern-apartment-building-with-glass-balconies-and-brick-facade-qkoP3LPuUJE) | Sijmen van Hooff | Unsplash License | 2026-11-28 |
| `ind-construction` | /industries/construction, industry tiles | [Unsplash fBtNXtM4o3k](https://unsplash.com/photos/construction-workers-in-hard-hats-and-safety-vests-on-site-fBtNXtM4o3k) | Wasif Ali | Unsplash License | 2026-11-28 |

## Code-built visuals (no third-party assets)

- **Industry scenes:** `src/components/scenes/*`. Drawn in SVG and CSS by us.
- **Example agent run:** `src/components/sections/LiveRun.tsx`. HTML only.

## Removed

- **Client logos:** TriggerX, Grow9X, TechForge (owner decision, round 3).
- **Product screenshot:** `minutely-3.webp` (it contained private data).
- **Dark-theme illustrations:** the 26 `-dark.svg` files.

## Our own screenshots

Product screenshots in `public/images/products/` are screens of our own prototypes. Ten were redacted for privacy on 2026-11-27. The originals are not committed in their current form, but they remain in git history until the owner approves a purge.
