# Industry scenes: handoff (2026-11-27)

**Update 2026-11-28: complete.** All steps below are done and verified (tsc, lint, screenshots at 1440 and 390 with and without reduced motion, no console errors, every scene under 5 KB gzipped). Pages use `<IndustryScene scene="…" />` from `src/components/scenes/IndustryScene.tsx`. Delete `src/app/scene-preview/` once the scenes are placed. The rest of this file is the original handoff, kept for reference.

Work stopped partway through. This file says what exists, what is verified, and what is left. Continue from here. Do not rewrite finished files unless a check below fails.

## The brief (unchanged)

Build interactive animated scenes for the industry pages. The audience is owners and senior managers (50+, non-technical) of established US, UK and German businesses. Each scene shows what an AI system would do in that business. The scenes must feel calm, crafted and real. No robots, glowing brains, sci-fi or emoji. All text is real DOM text in short, plain US English, so it can be translated later.

Rules:
- **Only create new files** under `src/components/scenes/`, plus the demo route `src/app/scene-preview/page.tsx`. Do not edit any other existing file, because other agents are editing pages and data. Do not commit.
- Design: `DESIGN.md` (Petrol). Use token classes only (`bg-surface`, `text-text`, `text-muted`, `bg-brand`, `border-[color:var(--color-border)]`). No raw hex. In SVG, use `rgb(var(--color-…))`. No ALL-CAPS eyebrows, no monospace, no middle-dot strings, no "→". Tailwind 3: opacity modifiers must be on the default scale (/10, /15…) or arbitrary (`/[0.12]`).
- Motion: animate transform and opacity only. Pause when off screen (IntersectionObserver), when the tab is hidden, and when the visitor presses Pause. Each scene should stay under about 25 KB gzipped.
- Accessibility: show "Interactive illustration" visibly. Every figure needs a figcaption. Controls must be real buttons with `aria-pressed`, at least 44 px, keyboard operable, with the global focus ring. The caption says "Illustrative example, not a client result."

## Files (all in `src/components/scenes/` unless noted)

| File | State |
|---|---|
| `meta.ts` | Done. Title and caption per scene, plus `ILLUSTRATIVE_NOTE`. |
| `scenes.module.css` | Done. Pause via `.root[data-paused="true"] .anim`, belt and part keyframes (`--tick`), `.ping`, `.enter` (opacity and translateY), `.fade` (opacity only), `.travel` (transform transition), `.cq` and `.cqs` containers, and reduced-motion overrides. |
| `useSceneClock.ts` | Done. `useOnScreen(ref)` and `useTicker(running, ms, cb)`. |
| `SceneShell.tsx` | Done. Server-safe frame with a title bar, a stage (`md:aspect-[16/10]`) and a figcaption. Takes `interactive` to switch the label between "Interactive illustration" and "Illustration". |
| `SceneParts.tsx` | Done. `SceneToggle`, `PauseButton`, `ChoiceButton`, `StatusChip` (tones: success, warn, danger, brand, neutral), `PanelHeading`, `ArtLabel`. No hooks. |
| `ManufacturingArt.tsx` | Done. `LineDrawing` is a static SVG with a 160×100 viewBox. |
| `ManufacturingScene.tsx` | Done and verified in the browser at 1440. Both toggles work, a failure stops the line, and a ticket prevents the stop. |
| `propertyData.ts`, `PropertyArt.tsx` | Done. `Building` takes a `renderUnit` render prop. |
| `PropertyScene.tsx` | Done and verified at 1440. Clicking a unit works and the feed pings units. Still to check: the lobby or base line may be clipped at the bottom of the stage. |
| `professionalData.ts`, `ProfessionalArt.tsx` | Done. `PIPE` coordinates, `Pipeline`, `DocCard`, `PersonGlyph`. |
| `ProfessionalServicesScene.tsx` | Written but **not yet run or screenshotted**. |
| `src/app/scene-preview/page.tsx` | Temporary demo route with `robots: { index: false }`. It currently renders Manufacturing and Property directly. The lead deletes it later. |

## What is left, in order

1. **Add ProfessionalServicesScene to the preview page and screenshot it.** Click Contract, Invoice and Letter. Check:
   - The card lines up with the station boxes and the outcome slots.
   - The review step shows the person glyph and the "With a person" stamp.
   - The bottom panels fit inside the 16:10 stage.
2. **Build `ConstructionScene.tsx`**, with `constructionData.ts` and `ConstructionArt.tsx` in the same pattern as the others.
   - The board has an "Incoming" tray and four lanes as rows: Drawings, Questions to the design team (RFIs), Daily reports, Safety photos.
   - Items arrive on a timer (`useTicker`) and slide into their lane using a transform transition.
   - Each card is a `ChoiceButton`-style button with `aria-pressed`, and carries a flag chip. Example flags: "Missing sign-off" (drawing A-201 rev C), "Answer due in 2 days" (RFI 042, beam size at grid C4), "Supersedes rev B", "PPE not detected" (safety photo, Level 3 east), "Summary ready" (daily report).
   - The right panel shows the selected item: a two-line summary, its flags, and a suggested next step such as "Ask the architect to sign rev C" or "Send to the site manager".
   - The safety photo detail is a simple SVG of scaffolding with a faceless figure outline and a box labelled "Hard hat not detected".
   - Include a Pause button. Lay it out with a grid like `md:grid-cols-[minmax(0,1fr)_minmax(250px,36%)]`.
3. **Build `fallbacks.tsx`.** This is a server component with no "use client". It exports `SceneFallback({ scene })`, which renders `<SceneShell interactive={false}>` with a still snapshot of each scene's key state:
   - Manufacturing: `LineDrawing` with `detect` on, a few static parts, and the counters.
   - Property: `Building` with `div` tiles, plus one unit's history.
   - Professional services: `Pipeline` at the review step, plus fields.
   - Construction: the board with flags.
   - On mobile (under 768 px) the stage has no fixed aspect, so lay the fallback out vertically. Hide the drawing or stack the drawing over a short list. On md and up it must fill the 16:10 stage exactly like the interactive version, so nothing shifts.
4. **Build `SceneGate.tsx`** with "use client".
   - Create four `next/dynamic(() => import("./XScene").then(m => m.XScene), { ssr: false, loading: FallbackFromContext })`.
   - `FallbackFromContext` reads the server-rendered fallback node from a React context that `SceneGate` provides.
   - `SceneGate({ scene, children })` renders `children` (the fallback) until mount.
   - After mount, check `matchMedia("(min-width: 768px)")` and `matchMedia("(prefers-reduced-motion: reduce)")`, and listen for changes to both. If the screen is wide and motion is allowed, render the dynamic scene. Otherwise keep the fallback.
5. **Build `IndustryScene.tsx`.** This is a server component, with no "use client". It renders `<SceneGate scene={scene}><SceneFallback scene={scene} /></SceneGate>`. It also exports the type `scene: "manufacturing" | "property" | "professional-services" | "construction"` (reuse `SceneId` from `meta.ts`).
6. **Switch the preview page to use `<IndustryScene scene=… />`** for all four scenes.
7. **Run the checks:**
   - `npx tsc --noEmit`. The `.next/types` error about `/scene-preview` goes away after the dev server builds the route.
   - `npm run lint`. Watch for `react-hooks/exhaustive-deps`.
8. **Take screenshots and check the console.** The dev server runs on port 3000; start `npm run dev` if it is down. The helper script is `scratchpad/shot.mjs` (args: width, name, clicks separated by `|`, wait ms, reduce flag; env `FIG` is the figure index, env `SP` is the output dir). Recreate it if the scratchpad was cleared. Capture:
   - 1440 and 390 widths, each with and without `reducedMotion: 'reduce'`. Both 390 and reduced motion must show the fallback.
   - Interaction states for every scene.
   - Zero console errors and no horizontal overflow.
9. **Check bundle sizes.** Run `npm run build` (allowed: it does not edit files), then check the gzipped size of each scene chunk in `.next/static/chunks`. Target under 25 KB each.
10. **Write the report** covering: the files, the bundle sizes, how each scene works, that `src/app/scene-preview` should be deleted later, and anything unresolved.

## Known details and gotchas

- In `ManufacturingScene`, parts start at negative `born` ticks so the belt starts full (`animationDelay = min(0, born) * TICK`). The camera is at 56cqw, which a part reaches 6 ticks after it is born.
- Never put `s.enter` on an element whose position is an inline transform, because the keyframe overrides it. Use `s.fade` on those elements instead.
- Do not run side effects inside a `setState` updater (StrictMode runs updaters twice). `PropertyScene` uses a ref for this reason.
- Dynamic class names such as `` `text-${tone}` `` do not work with Tailwind. Map them explicitly.
