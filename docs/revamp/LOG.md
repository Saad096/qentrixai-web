# Revamp log

Read this first after any context reset, then the latest phase file.

## Current phase

**Phase 0 — Setup and inventory: done (2026-11-27).** Output: `00-inventory.md`.
Next: Phase 1 audit (read-only).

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

## Assumptions (to confirm)

- None beyond the branch name.

## Open questions for the owner (batched, asked at the right gate)

1. True founding year. Schema and `company.founded` say 2024, DesignRush says 2026, and the stat says "5+ years in AI and data engineering".
2. Registered legal entity name (e.g. "QentrixAI LLC"?).
3. Is ai-search-intelligence-frontend.vercel.app ("QentrixAI", an AI-search visibility platform) yours?
4. `X-Robots-Tag: noai, noimageai` is sent on every page. Keep it, given goal 1?
5. Is there a company GitHub org? `sameAs` currently points at the personal `github.com/Saad096`.

## Baseline

typecheck 0 · lint 0 · build pass (87 pages, 103 kB shared JS, home 135 kB first load).
