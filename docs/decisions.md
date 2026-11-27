# Decisions

Brief of 2026-11-27 (fourth round: "consultancy that also builds" for owners and senior managers in the US, UK and Germany). Each decision has its reason. Newest last.

| # | Decision | Reason |
|---|---|---|
| 1 | Work continues on `revamp/v2`; no new branch. | The brief says to branch only if on main or production. `revamp/v2` is already a non-production branch, and the tree was clean (only tooling files `skills-lock.json` and `.codex/` are modified), so there was nothing to checkpoint. |
| 2 | **TriggerX, Grow9X and TechForge are removed everywhere**: content, logos, About, schema, data. | The owner filled rule 3's placeholder with these three. |
| 3 | **"25+ systems shipped" and "12 countries" are removed everywhere.** | Rule 2: every number must be sourced or labelled illustrative. The owner never confirmed them and chose removal. "Six weeks to a first release" stays, because it's an offer term, not a claimed result. |
| 4 | The palette stays Petrol + copper; the dark theme and its toggle are removed. | Rules 4 and 5. |
| 5 | The audience changes from startups and mid-market tech buyers to **owners and senior managers of established businesses in the US, UK and Germany, often 50+ and non-technical**. Copy moves from engineering jargon to operations language. | The brief's buyer definition supersedes the earlier "CTOs, founders" audience in `03-strategy.md`. |
| 6 | Labels such as "AI development studio" and "AI product studio" are dropped. The site positions QentrixAI as an AI consultancy that also builds. | Rule 1 bans "AI agency", "AI Agent Studio", "AI solutions" "or similar", and "studio" is similar. |
| 7 | **"5+ years" is also removed.** | The same rule 2 applies: it's an unverified number, so it's handled the same way as 25+ and 12. |
| 8 | The homepage proof strip now states four checkable facts with no counts: a 6-week first release, NDA first, the code and documentation are yours at handover, and the contract is with Qentrix, Inc. (Delaware). | Proof without unsourced numbers. The NDA line comes from the existing FAQ answer. |
| 9 | The dark theme is fully removed: the toggle component, the pre-paint script, `darkMode` in the Tailwind config, the dark token block, `.light` selectors and the 26 `-dark.svg` assets. The light values are now `:root`. The petrol bands (`.on-petrol`, `.footer-deep`) stay. | Rule 5. Petrol is a brand band, not a theme. |
| 10 | The second phone, +92 319 6828506, is added as a `tel:` link in the footer, contact page and booking page, and as a second sales `ContactPoint` in the Organization schema. The header gets it in the Phase 3 navigation redesign. | Phase 5 instruction. The number lives in `publicEnv.profile.phone2` (env `NEXT_PUBLIC_PROFILE_PHONE_2`). |
