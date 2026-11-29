# Independent site review, round 1

Date: 2026-11-28. Build reviewed: production build at http://localhost:3100 (81 sitemap URLs), branch `revamp/v2`.
Reviewer: independent; had no part in building the site.

**Buyer used for every judgment:** an owner or senior manager of an established US, UK or German business, often 50+, not technical, who distrusts hype. The question for each page: after 30 seconds, would this person trust QentrixAI with a large project?

**Evidence.** Scratch evidence is in
`/tmp/claude-1000/-home-saad-alam-Documents-assignments-QentrixAI-portfolio/62982c58-9b52-49f6-86af-790c58158309/scratchpad/review1/` (abbreviated below as `R1/`). The scratchpad is temporary, so copy anything worth keeping.
- `R1/shots/{route}_{360|768|1024|1440|1920}.png`: full-page screenshots.
- `R1/results.json` and `R1/results2.json`: axe, overflow, console and page-height results for every route and width.
- `R1/text/*.txt`: the rendered copy of every page.
- `R1/kb.log`: the keyboard pass.
- `R1/rm/`: the reduced-motion pass.
- `R1/slow/`: the slow-4G pass, with filmstrips in `strip_*.png`.
- `R1/lh_*.json`: Lighthouse reports.

**Method summary**
- **Every route (81):** full-page screenshots at 360 and 1440, axe-core at both widths, a horizontal-overflow check, console and HTTP errors, and the rendered text extracted and read.
- **15 key routes:** also tested at 768, 1024 and 1920. These are home, the 8 hubs, privacy, and one route from each detail template.
- **Interaction passes:** keyboard-only, reduced motion, slow 4G (562 ms RTT, 1.6 Mb/s, 4x CPU) and Lighthouse mobile on 6 routes.
- **Booking calendar:** tested in four visitor time zones: New York, Los Angeles, London and Berlin.

**Clean results (not repeated below):**
- No horizontal overflow on any route at any tested width.
- No console errors and no 4xx/5xx responses.
- No serious or critical axe violations.
- Every page has a unique title, one H1, JSON-LD and a canonical.
- No dark theme or theme toggle.
- None of TriggerX, Grow9X or TechForge appears anywhere in `src/` or `public/`.
- None of the banned filler words appears in rendered copy.

---

## 1. Scores

Scale 1–10. Criteria: **Msg** message in 5 s · **VH** visual hierarchy · **Align** alignment and spacing · **Type** type consistency · **Copy** copy originality for this buyer · **Org** content organisation · **Mob** mobile layout · **Perf** performance · **A11y** accessibility.

| Page / template | Routes | Msg | VH | Align | Type | Copy | Org | Mob | Perf | A11y | Avg |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Home `/` | 1 | 8 | 7 | 7 | 8 | 6 | 5 | 6 | 8 | 8 | **7.0** |
| Services hub `/services` | 1 | 8 | 8 | 7 | 8 | 8 | 8 | 7 | 8 | 9 | **7.9** |
| Service detail `/services/[slug]` | 19 | 8 | 7 | 7 | 8 | 7 | 6 | 6 | 8 | 8 | **7.2** |
| ↳ deviates: `/services/inference-engineering` (includes the model leaderboard) | 1 | 7 | 6 | 6 | 8 | 4 | 5 | 5 | 8 | 8 | **6.3** |
| ↳ deviates: `/services/sovereign-ai` (no "When this fits" block; meta description 165 chars) | 1 | 8 | 7 | 7 | 8 | 7 | 6 | 6 | 8 | 8 | **7.2** |
| Industries hub `/industries` | 1 | 8 | 8 | 8 | 8 | 7 | 7 | 7 | 8 | 9 | **7.8** |
| Industry with scene (manufacturing, property-and-real-estate, professional-services, construction) | 4 | 7 | 7 | 6 | 8 | 7 | 7 | 7 | 8 | 8 | **7.2** |
| Industry standard `/industries/[slug]` | 15 | 7 | 7 | 7 | 8 | 7 | 7 | 7 | 8 | 9 | **7.4** |
| Case studies hub `/case-studies` | 1 | 8 | 8 | 8 | 8 | 8 | 8 | 8 | 8 | 9 | **8.1** |
| Case study `/case-studies/[slug]` | 6 | 8 | 8 | 7 | 8 | 7 | 8 | 7 | 8 | 9 | **7.8** |
| Prototypes hub `/products` | 1 | 8 | 8 | 8 | 8 | 8 | 7 | 8 | 8 | 9 | **8.0** |
| Prototype `/products/[slug]` | 11 | 8 | 8 | 7 | 8 | 7 | 8 | 8 | 8 | 9 | **7.9** |
| ↳ deviates: `/products/voxroute` (hero screen is nearly blank) | 1 | 8 | 6 | 7 | 8 | 7 | 8 | 8 | 8 | 9 | **7.7** |
| About `/about` | 1 | 7 | 7 | 7 | 8 | 7 | 5 | 6 | 8 | 9 | **7.1** |
| Insights hub `/blogs` | 1 | 7 | 7 | 8 | 7 | 4 | 6 | 7 | 8 | 9 | **7.0** |
| Article `/blogs/[slug]` | 12 | 6 | 7 | 7 | 8 | 4 | 7 | 8 | 8 | 9 | **7.1** |
| Careers `/careers` | 1 | 8 | 7 | 6 | 8 | 7 | 7 | 8 | 8 | 9 | **7.6** |
| Contact `/contact` | 1 | 9 | 8 | 8 | 8 | 7 | 7 | 8 | 8 | 8 | **7.9** |
| Book `/book` | 1 | 8 | 7 | 7 | 8 | 6 | 3 | 7 | 8 | 8 | **6.9** |
| Legal `/privacy`, `/terms` | 2 | 7 | 7 | 8 | 8 | 5 | 6 | 8 | 9 | 9 | **7.4** |

**Overall averages**
- Unweighted mean of the 18 main rows (the three deviation rows excluded): **7.5**.
- Weighted by number of routes: **7.4**.
- Only two rows reach 8.0: the case studies hub and the prototypes hub.

**Cells below 8:** 71 across the 18 main rows. They are consolidated into the 27 defects below.

---

## 2. Lighthouse (mobile, simulated throttling)

| Route | Perf | A11y | Best pr. | SEO | LCP | TBT | CLS | FCP |
|---|---|---|---|---|---|---|---|---|
| `/` | 87 | 100 | 100 | 100 | 2.5 s | 40–90 ms | 0 | 1.1 s |
| `/services` | 89 | 100 | 100 | 100 | 2.2 s | 60 ms | 0 | 0.9 s |
| `/industries/manufacturing` | 89 | 100 | 100 | 100 | 2.3 s | 20 ms | 0 | 1.1 s |
| `/products` | 89 | 100 | 100 | 100 | 2.1 s | 50 ms | 0 | 0.9 s |
| `/about` | 88 | 100 | 100 | 100 | 2.4 s | 20 ms | 0 | 0.9 s |
| `/contact` | 89 | 100 | 100 | 100 | 2.3 s | 20 ms | 0 | 0.9 s |

**Caveat on the Performance score.** Speed Index read about 40 s on every route. That is a measurement artifact of this machine: the trace's first network request starts at about 28 s (`R1/lh_contact2.json`), while the server's TTFB is 2–3 ms. The artifact pulls each score down to 87–89. Excluding Speed Index, every metric is green except home LCP, which sits on the 2.5 s line. Re-run Lighthouse against the Vercel preview before treating 87–89 as real.

**Real concern: home HTML weight.** The home HTML is 292 KB uncompressed (`/contact` is 151 KB). Most of the difference is the model-leaderboard data serialised into the RSC payload. Removing the leaderboard from home (defect 2) would cut it.

---

## 3. Defects (every sub-8 item), ranked by how much trust they cost this buyer

### 1. The booking calendar offers US buyers only night-time slots
**Page:** `/book` (Org 3, Copy 6). **Viewport:** all.

**What's wrong.** Slots are fixed to Lahore office hours and shown in the visitor's time zone:

| Visitor's time zone | Slots offered on Dec 2 |
|---|---|
| New York | 12:00 AM–8:00 AM and 11:00 PM |
| Los Angeles | 12:00–5:00 AM and 8:00–11:00 PM |
| London | from 4:00 AM |
| Berlin | from 5:00 AM |

More problems:
- On Nov 28 the only New York slot left this month is **Sunday Nov 29, 11:00 PM**.
- Christmas Day (Dec 25) is bookable in every zone. US visitors also get Sunday slots.
- The button says "Request this time", and the page says "We confirm it by email within one business day". So it isn't a real booking.
- The copy downplays the problem: "for the US some times fall early in the morning or late in the evening". In fact all of them do.

A 50+ US owner offered a midnight-to-8-AM call from a company he has never heard of will conclude it's an offshore shop and leave.

**Evidence:** `R1/book.mjs` and `R1/book2.mjs` output (above), `R1/kb/book_*.png`.

**Fix:**
1. Define availability in buyer-region windows: US Eastern 8 AM–6 PM, UK and DE 9 AM–5 PM. Staff those hours or offer fewer slots.
2. Exclude weekends and US/UK/DE public holidays.
3. Make booking instant through the existing tool, or say plainly "you'll get a confirmed invite within 2 hours on business days".
4. Remove the Lahore sentence from the picker.

### 2. A technical AI-model leaderboard sits in the middle of the home page
**Pages:** `/` (Copy 6, Org 5, Mob 6, VH 7) and `/services/inference-engineering` (Copy 4). **Viewport:** all; worst at 360.

**What's wrong.** "How we choose an AI model" lists 18 models with ratings that read like a tech-industry insider's (Adopt/Trial/Assess/Hold). The jargon is aimed at engineers:
- "700B to 2.8T parameters", "open by licence and rented in practice", "hosted frontier"
- "Time to first token, and tail behaviour"
- "$3/$15 per million", "Scores 61 on the index"
- "Worth a bake-off against your own evals", "A router's second hop"

The section is about 3,100 px tall at 1440 and about 3 screens at 360. The non-technical owner cannot use it, and it pushes Insights, the FAQ and the final CTA far down. Per-model prices and "index" scores carry no source or date apart from one mention of Artificial Analysis, which conflicts with rule 2. The section also uses British spellings (licence ×5, behaviour).

**Evidence:** `R1/small/el_radar_1440s.png`, `R1/text/home.txt` lines ~225–420.

**Fix:**
1. Remove it from home and replace it with one sentence plus a link: "We choose the AI model for cost, quality and where your data may go. See how."
2. Keep the tool on `/services/inference-engineering`, or move it to an article labelled "For your IT team".
3. Give every price and score a source and a date in a footnote.
4. Translate the axis labels into plain English.

### 3. Insights reads like machine-generated engineering SEO
**Pages:** `/blogs` (Copy 4, Org 6, Type 7, Msg 7), every `/blogs/[slug]` (Copy 4, Msg 6), and the "Recent articles" block on home and the industry pages. **Viewport:** all.

**What's wrong.**

1. **Off-site titles in clickbait Title Case, aimed at engineers:**
   - "Choose Elastic or OpenSearch in Two Weeks: SRE Benchmark Plan"
   - "Tech & Ops: 7 Step Reconcile or Refuse Bank Statement Parsing"
   - "Five Enterprise Criteria to Choose Hybrid Retrieval for Engineers"
   - "Cut LLM Bills 10–40% with Pareto First Enterprise Cost Optimization", which also has an unsourced 10–40%
2. **A suspicious cadence.** The off-site posts are dated daily, Oct 2 to Oct 8, 2026.
3. **Engineer-only on-site articles,** for example:
   - The Jev article talks about "typed value", "calibrated confidence", "enum" and "regex over hedging language".
   - `production-ready-ai-not-demos` says "you're shipping vibes" and is four short paragraphs long.
4. **No author anywhere.** Everything is signed "QentrixAI Engineering".
5. **British spellings:** optimised, organisations, categorisation, behaviour.

A buyer who clicks "Insights" to judge the firm's thinking sees content he can't read, which looks auto-generated.

**Evidence:** `R1/text/blogs.txt`, `R1/text/blogs__*.txt`, `R1/small/sheet_blogs__.png`.

**Fix:**
1. Split Insights into "For owners" (default) and "For your IT team".
2. Write 4–6 owner-level pieces, such as what a pilot costs, how to judge a supplier and what the EU AI Act asks of you.
3. Rewrite the off-site titles in sentence case and plain English, or stop listing them on this domain.
4. Source or remove "10–40%".
5. Expand or unpublish the four-paragraph posts.

### 4. The privacy policy is too thin for UK and German buyers
**Pages:** `/privacy`, `/terms` (Copy 5, Org 6, Msg 7). **Viewport:** all.

**What's wrong.** The privacy policy is 233 words and the terms 354. The privacy policy has:
- no GDPR or UK GDPR lawful basis
- no disclosure that data is processed in Pakistan, and no transfer mechanism (SCCs or IDTA)
- no retention periods
- no EU or UK representative (GDPR Art. 27)
- an analytics line that hedges: "Analytics: if enabled … (e.g. Plausible)"
- the description "provides AI engineering services", which contradicts the consultancy positioning
- UK date formats: "27 November 2026", and on `/services/responsible-ai` "2 December 2027" and "2 February 2025"

A German buyer's DPO checks this page first.

**Evidence:** `R1/text/privacy.txt`, `R1/text/terms.txt`.

**Fix:**
1. Rewrite the privacy policy with the owner and counsel. It needs lawful bases, the processors list, international transfers (including Pakistan), retention, data-subject rights with response times and the Art. 27 representative (or a statement of why none is needed).
2. State definitively which analytics run.
3. Use US date format.
4. Describe the company as an "AI consultancy that also builds".

### 5. Pages are very long and repeat the same blocks
**Pages:** `/` (Org 5, Mob 6), service detail (Org 6, Mob 6), `/about` (Org 5, Mob 6), `/industries` (Mob 7), `/services` (Mob 7). **Viewport:** 360 is worst.

**What's wrong.** Measured page heights:

| Page | Height at 360 | Height at 1440 |
|---|---|---|
| Home | 29,554 px (about 38 phone screens) | 16,275 px |
| Service pages | 13,900–18,700 px | about 10,000 px |
| `/services/inference-engineering` | 22,116 px | — |
| `/about` | 17,942 px | — |

Repetition:
- Every service page repeats the 5-stage process, the five handover items and the FAQ+form block, all identical to home.
- `/about` repeats the prototypes, the services list, a tech-stack tab wall, the 5-stage process, the FAQ and the form.
- The home page has 13 sections. The contact form and FAQ appear on home, About, contact and every service page.

Repetition at this scale reads as padding.

**Evidence:** `R1/results.json` (height field), `R1/small/home_360.png`, `R1/small/about_360.png`, `R1/small/services__agentic-ai_360.png`.

**Fix:**
1. Home: cut to 9–10 sections. Drop the leaderboard, and drop either "What you keep" or the MVP band, since both list the same five handover items.
2. Service pages: replace the full 5-stage process and handover block with a one-line link to "How a project runs".
3. About: keep only the story, company facts and how-we-work. Remove the services list, the prototype grid and the tech-stack tabs, or collapse the stack tabs.
4. Put the FAQ+form on home and contact only.

### 6. Nothing on the site lets a buyer verify the company
**Pages:** site-wide, most visible on `/about` (Msg 7, Copy 7), `/case-studies/[slug]` (Copy 7) and the scene industry pages (Msg 7). **Viewport:** all.

**What's wrong.** Everything the buyer is shown is honest but unverifiable:
- "A new company, founded in 2026", "a small team".
- No named people (correct per the rules).
- No figure in any case study. All six end with "The figures are the client's to publish, and they haven't".
- The registered office is "2810 N Church St, STE 89718", a well-known registered-agent mailbox address.
- The four flagship industries on home (manufacturing, property, professional services, construction) are the ones where the site says "We're taking first engagements".

The About page stats are counts of the company's own output: "11 prototypes, 6 case studies, 21 services, 6 weeks".

**Evidence:** `R1/text/about.txt`, `R1/text/case-studies__*.txt`, `R1/text/industries__manufacturing.txt`.

**Fix.** Nothing can be invented. Add signals the owner can provide and the buyer can check:
1. "References from past clients on request, after NDA".
2. Professional-indemnity and cyber insurance, if held.
3. A redacted sample deliverable to download: a design document, a quality report or the handover checklist.
4. Standard contract terms: IP assignment, a termination clause and a fixed-price assessment fee.
5. Response-time commitments.
6. Lead the home industries grid with the sectors that have client work: customer operations, professional services, legal, insurance.
7. Replace the About stat row with commitments, such as "NDA before any document", rather than self-counts.

### 7. The hero breaks at 1024 and truncates text at 360
**Page:** `/` (VH 7, Align 7, Mob 6). **Viewports:** 1024 and 360.

**What's wrong.**
- At 1024 both hero CTAs wrap to two lines ("Book a 30-minute / call", "See client case / studies"), and the LiveRun card covers about 85% of the hero photo, leaving a sliver of desk.
- At 360 the LiveRun rows truncate with ellipses: "Read the customer's e…", "Refund request: item arri…". The bottom card reads "Time taken 0.0 s / AI cost $0.0000 / 0 of 5 steps" on first paint.

**Evidence:** `R1/small/home_1024_top.png`, `R1/small/home_hero_360.png`.

**Fix:**
1. At `lg` below 1200 px, stack the hero, or give the CTAs `whitespace-nowrap` with a smaller horizontal padding.
2. Let LiveRun row text wrap at under 400 px.
3. Start the counters from a completed state, or hide them until the run starts.

### 8. Home case-study cards are cramped at 768
**Page:** `/` (Align 7, Mob 6). **Viewport:** 768 (tablet portrait).

**What's wrong.** Each card puts a photo beside two text columns about 150 px wide. "The problem" and "The result" become 15–20 lines of 3–4 words each, and the photos stretch to 600–700 px tall.

**Evidence:** `R1/small/el_cases_768.png`.

**Fix:** below `lg`, put the photo on top (16:9) and the problem/result columns side by side at full card width, or stacked.

### 9. The industry scene is misaligned and starts empty
**Pages:** the four scene pages (Align 6, VH 7). **Viewport:** at least 768.

**What's wrong.**
- The "See it on a production line" section sits in a narrower container: its left edge is at about 160 px at 1440, while the other sections start at about 48 px. It's the only section on the page off the grid.
- The scene opens with both checks off: Passed 0, Held 0, Missed 0, "Not watched", and "No data" ×3. The right-hand panel is half empty until the visitor clicks.
- The "closest work" offered to a manufacturer is "On-device face recognition for attendance", which is a weak match.

**Evidence:** `R1/small/manu_scene.png`, `R1/small/industries__manufacturing_1440.png`.

**Fix:**
1. Use the standard Container width.
2. Start the scene with one check on, mid-shift (for example Passed 42, Held 3), so the first view already tells the story.
3. Order the closest work by relevance: DocumentAI and document case studies first.

### 10. The case-study template undersells the outcome
**Pages:** `/case-studies/[slug]` (Copy 7, Align 7, Mob 7). **Viewport:** all.

**What's wrong.**
- The hero metadata row "Built with Twilio, WhisperX, Parakeet, FastAPI, PostgreSQL, Docker" is the third thing a buyer reads.
- "What the client keeps" lists only two or three fragments, for example "The call flow".
- "The result" block is short beside a large empty half-column at 1440.
- Pages run to about 12,000 px at 360.

**Evidence:** `R1/small/case-studies__voice-recruitment-automation_1440.png`, `_360.png`.

**Fix:**
1. Move "Built with" to the bottom, labelled "For your IT team".
2. Lead the hero with the business result.
3. Add qualitative before/after statements the client has approved, for example "screening calls no longer need a recruiter on the line".
4. Make "What the client keeps" full width.

### 11. The industries hub is inconsistent and has broken link labels
**Pages:** `/industries` (Copy 7, Org 7) and the industry templates (Msg 7, Copy 7, Org 7). **Viewport:** all.

**What's wrong.**
- Generated link labels read "AI for AI automation" and "AI for consumer AI".
- The hub's first section, "Sectors where we've done client work", leads with Customer operations, SaaS and AI automation. Home leads with Manufacturing, Property, Professional services and Construction, three of which have no client work.
- Sector heroes offer "See client case studies" where none exist.
- The hero meta "Our work here: Taking first clients in this sector" is honest. It is the first claim a manufacturer reads.

**Evidence:** `R1/text/industries.txt`, `R1/small/sheet_industries__.png`.

**Fix:**
1. Hand-write the link labels ("See AI automation", "See consumer apps").
2. Align home's industry order with the hub.
3. On sectors without client work, change the secondary CTA to "See the closest work we've done" and anchor it to that section.

### 12. Mobile menu: the Close button can't be reached by keyboard
**Pages:** all. **Viewport:** below 1024 (A11y 8).

**What's wrong.** With the menu open, Tab cycles Services → … → Lahore number → Services. The "Close menu" button isn't in the loop, so only Escape closes the menu, which a keyboard user may not know.

**Evidence:** `R1/kb.log`, "mobile menu tab cycle".

**Fix:** include the toggle button in the focus trap (first or last stop).

### 13. The model-comparison tabs are incomplete ARIA
**Pages:** `/`, `/services/inference-engineering` (A11y 8). **Viewport:** all.

**What's wrong.** The tabs have `role="tablist"` and `role="tab"` but there is no `tabpanel`, no `aria-controls` and no arrow-key movement. ArrowRight did nothing in the test. Screen readers announce tabs that don't behave like tabs.

**Evidence:** `R1/kb.log`, "tabpanels on page: 0".

**Fix:** either implement the full tabs pattern (roving tabindex, arrows, tabpanel), or drop the tab roles and use `aria-pressed` buttons like the presets. This becomes moot if the section leaves home (defect 2).

### 14. The proof strip is announced twice
**Page:** `/` (A11y 8). **Viewport:** all.

**What's wrong.** Each stat has an `sr-only` `<dt>` that duplicates the visible caption, so a screen reader hears "signed before you share a single document with us, NDA first, signed before you share a single document with us".

**Evidence:** home HTML, `ProofStrip.tsx` line 26.

**Fix:** make the `<dt>` the short label ("NDA first") and the `<dd>` the caption, with no duplication.

### 15. The header contact strip is outside any landmark
**Pages:** all 81 routes (A11y, minor). **Viewport:** 768 and up.

**What's wrong.** axe `region` (moderate) reports the phone links and the "A consultant replies…" line outside every landmark, on every page at 1440.

**Evidence:** `R1/results.json`.

**Fix:** move the strip inside `<header>`, or wrap it in `<aside aria-label="Contact">`.

### 16. The contact form doesn't fit UK and German buyers
**Pages:** `/contact` and every page with FAQ+form (Copy 7, A11y 8). **Viewport:** all.

**What's wrong.**
- The budget bands are USD only and start at "Under $5k (exploring)", which anchors low for a buyer with a large project.
- Validation is browser-native only. An empty submit shows a native bubble, with no inline error text and no `aria-invalid`.

**Evidence:** `R1/kb/contact_empty_submit.png`, `R1/kb.log`.

**Fix:**
1. Show the bands in the visitor's currency (USD/GBP/EUR), or phrase them neutrally.
2. Start the bands at "Under 25k".
3. Add inline error messages linked with `aria-describedby`, and focus the first invalid field.

### 17. British spellings and formats throughout (breach of rule 4)
**Pages:** many (Copy). **Viewport:** n/a.

**What's wrong.** Exact occurrences are listed in §4 below.

**Fix:** a US-English pass. Change licence→license, behaviour→behavior, summarised→summarized, optimised→optimized, organisations→organizations, categorisation→categorization, enquiry/enquiries→inquiry/inquiries, estate agents→real estate agents, letting agency→property management firm, and "27 November 2026"→"November 27, 2026".

### 18. "Products" wording contradicts the Prototypes label (rule 2 wording)
**Pages:** `/products/[slug]` (Copy 7), service pages. **Viewport:** n/a.

**What's wrong.** Prototype pages end with "All 11 products". Service and industry pages link prototypes with "See the product" (for example `services__rag-enterprise-search` lines 84, 90 and 96, and `services__voice-ai`). Calling a demo a product is the slip rule 2 guards against.

**Fix:** use "All 11 prototypes" and "See the prototype".

### 19. Phone numbers are hidden in the mobile header (rule 6 on phones)
**Pages:** all. **Viewport:** below 768.

**What's wrong.** The contact strip with both `tel:` links shows only from `md`. On phones the header bar has no phone link; the numbers appear only inside the collapsed menu.

**Fix:** add a phone icon button in the mobile bar that opens a two-number sheet, or show "Call" beside the menu button.

### 20. The Book page shows an empty placeholder
**Page:** `/book` (VH 7, Align 7). **Viewport:** 1024 and up.

**What's wrong.** The time column is a large dashed empty box ("Pick a date and a time…") until a day is chosen. With the defect-1 slots, the first click on most days fills it with night-time slots.

**Fix:** preselect the next available business day in the visitor's region, so times show on load.

### 21. The Careers layout leaves dead half-columns
**Page:** `/careers` (Align 6, VH 7). **Viewport:** 1440.

**What's wrong.**
- "How we work together" is a 2×2 block of two-line paragraphs with about 40% empty width per cell.
- "Open roles" puts the "Apply by email" button at the far right of a 1,400 px row.
- The copy uses internal jargon ("evals, observability and rollback").

**Evidence:** `R1/small/el_careers_1440.png`.

**Fix:** put the role cards in a two-column grid and tighten the values block to a measure-width list.

### 22. The VoxRoute hero screenshot is nearly blank
**Page:** `/products/voxroute` (VH 6). **Viewport:** all.

**What's wrong.** The hero device frame shows an almost white screen, so the only voice prototype looks unfinished.

**Evidence:** `R1/small/sheet_products__.png`.

**Fix:** replace it with a screen that has content (call list or transcript).

### 23. The same stock photos appear across many pages
**Pages:** site-wide (VH). **Viewport:** n/a.

**What's wrong.** Several photos recur across dozens of routes:

| Photo | Routes |
|---|---|
| `architecture-session-1200.webp` (whiteboard) | 32 |
| `ind-professional-services` | 27 |
| `ind-enterprise-it-and-workforce` | 25 |
| `ind-legal-tech` | 20 |

The same file-stack, Raspberry Pi and headset photos also recur, so the site feels template-built.

**Evidence:** `R1/img.mjs` output.

**Fix:** in related-link rows, use text-only links or small icons, and keep each photo for one hero.

### 24. Home LCP sits on the limit and the HTML is heavy
**Page:** `/` (Perf 8). **Viewport:** mobile.

**What's wrong.** Simulated LCP is 2.5 s, and the LCP element is the hero photo hidden under the LiveRun card. The HTML is 292 KB uncompressed.

**Fix:**
1. Remove the leaderboard data from home.
2. Make the hero photo `priority` with a smaller `sizes`, or make the H1 the LCP element by deferring the photo.

### 25. `/services/sovereign-ai` deviates from the service template
**Page:** `/services/sovereign-ai`. **Viewport:** n/a.

**What's wrong.** It has no "When this fits, and when it doesn't" section; it opens straight on "What we build". Its meta description is 165 characters.

**Fix:** add the fit/not-fit block and trim the description to 155 characters or fewer.

### 26. Minor content slips
**Pages:** various (Copy). **Viewport:** n/a.

| Page | Problem |
|---|---|
| `/services/agentic-ai` | A "fits if" item reads "A trial agent nobody will let near live customer data". |
| `/case-studies` | The secondary hero CTA is "What the six weeks include", which doesn't belong on a proof page. |
| `/services/agentic-ai` | Proof offered for business agents includes the consumer "MultiAgent Chatbot" concept and the "ALA" learning assistant. |
| `/blogs/jev-typed-decisions-not-text` | "Noul returns a probability" (unclear term). Vendor names (TypeSafe, GPT-5.6 Terra) can't be verified by the reader. |

**Fix:** rewrite each.

### 27. Small layout shift and slow reveal on slow 4G
**Pages:** `/`, `/industries/manufacturing`. **Viewport:** 390, slow 4G.

**What's wrong.** At 1 s only the H1 is visible. The subtitle and CTAs fade in by 2 s, then the CTAs shift about 3 px between 2 s and 3 s. CLS stays at about 0, so this is cosmetic.

**Evidence:** `R1/slow/strip_.png`, `R1/slow/strip_industries_manufacturing.png`.

**Fix:** render the hero copy and CTAs without a reveal, and keep the reveal below the fold only.

---

## 4. Rule breaches

### Rule 1: positioning
**Status:** no breach. "agency" appears only as "Recruitment agency (NDA)" and "a letting agency".

**Near-miss:** `/privacy` describes the company as one that "provides AI engineering services". Change it to consultancy wording.

### Rule 2: honesty and numbers

**Unsourced figures:**
- Home and `/services/inference-engineering`, model leaderboard. Per-model prices and scores carry no source or date. Examples:
  - "$3/$15 per million. Scores 61 on the index at around 110 output tokens a second"
  - "$0.10/$0.50 per million up to 100K tokens. Scores 36"
  - "Scores 31.6, and leads the open models on vendor-reported terminal coding"
  - "2.8T parameters, 104B active … 46.6"

  The only source named is "Artificial Analysis Intelligence Index" in one row, with no date. The section footer says "We haven't run these tests ourselves", which is honest but is not a source per figure.
- `/blogs` and the related-article lists on `/industries/saas-and-platform` and `/industries/consumer-ai`: "Cut LLM Bills 10–40% with Pareto First Enterprise Cost Optimization". The range has no source.
- `/blogs/jev-typed-decisions-not-text`: "70 to 500ms … $42 per billion input tokens … 193.6 times faster and 444.6 times cheaper". These are attributed to the vendor without a link or date.
- `/blogs/production-ready-ai-not-demos`: "quality dropped 4% last week" is a hypothetical. Acceptable, but label it as an example.

**Compliant:**
- The hero LiveRun ("$0.0044", "1.8 s") is labelled "Illustrative example".
- The scene results are labelled "Illustrative example, not a client result".
- The industry statistics are sourced with year, for example ifo Institute June 2026, US Census Bureau, Thomson Reuters and S&P Global 2025.

**Prototype wording:** "All 11 products" on every `/products/[slug]` page, and "See the product" links on service and industry pages (defect 18).

**No breach:** no invented clients, logos, testimonials or user counts were found. Each prototype states "It isn't for sale and has no customers".

### Rule 3: client names and theme
**Status:** no breach. No TriggerX, Grow9X or TechForge, and no dark theme or toggle.

### Rule 4: US English
| Spelling | Where |
|---|---|
| licence | home (×5), `/services/inference-engineering` (×5) |
| behaviour | home, `/services/inference-engineering`, `/blogs/ai-product-roadmap-startups` |
| summarised | `/industries/construction` |
| optimised | `/blogs/context-engineering-beat-prompting` |
| organisations | `/blogs/mcp-how-agents-reach-your-systems` |
| categorisation | `/blogs/agentic-ai-business-automation` |
| enquiries / enquiry | `/industries` (×2), `/industries/property-and-real-estate`, `/industries/public-sector`, `/industries/sales-and-revenue`, `/products/nurturhq`, `/services/no-code-automation` ("Enquiries"), `/privacy` ("enquiry") |
| British terms | "estate agents" (`/industries`, `/industries/property-and-real-estate`); "letting agency" (home) |
| UK date format | "27 November 2026" (`/privacy`, `/terms`); "2 December 2027" and "2 February 2025" (`/services/responsible-ai`) |

**Filler words:** none found.

**Text baked into images:** none found beyond natural UI in product screenshots and incidental whiteboard marks.

### Rule 5: interactive industry scenes
**Status:** compliant.
- All four pages show "Interactive illustration" at 768 and up.
- At 360, and under reduced motion at 1440, a still version renders with no running animations. It is labelled "Illustration", not "Interactive illustration". Acceptable, but confirm that this wording is what the owner intended.

### Rule 6: phone numbers
**Status:** partial breach.
- `tel:+13026653382` and `tel:+923196828506` are present in the header strip (768 and up), the footer and the contact page (twice).
- On phones (below 768) the header bar has no `tel:` link; the numbers are only inside the collapsed menu.
- The Pakistani number displays as "+92 319 682 8506", while the brief specifies "+92 319 6828506". The link is correct; the displayed grouping differs. Confirm which one the owner wants.

---

## 5. Keyboard, reduced-motion and slow-connection findings

### Keyboard, tested at 1440 and 360 (`R1/kb.log`)

**Works:**
- **Skip link:** the first Tab stop, with a visible focus ring.
- **Header:** every stop in tab order (phones, email, logo, Services, Industries, Case studies, Prototypes, About, Book) has a visible 2 px outline. On petrol, the outline switches to light.
- **Mega-menus (Services, Case studies, Prototypes, About):**
  - Enter opens the menu and sets `aria-expanded=true`.
  - Tab moves into the panel.
  - Escape closes the menu and returns focus to the trigger.
  - No trap and no lost focus.
- **FAQ accordion:** a native `<details>`. Enter and Space toggle it, and the focus ring is visible.
- **Model-comparison controls:**
  - The presets toggle `aria-pressed`.
  - The five sliders are labelled, focusable and show focus.
  - Tabs: see defect 13.
- **Manufacturing scene:**
  - Three controls ("Defect detection (off)", "Predictive maintenance (off)", "Pause") are reachable, show focus and toggle state with Enter.
  - An `aria-live` region announces changes.
- **Contact form:**
  - Fields are labelled, with correct `autocomplete` values (name, email, organization, tel).
  - The honeypot is hidden.
  - An empty submit moves focus to the first required field. Validation is native only (defect 16).
- **Booking calendar:**
  - Month navigation and day buttons are focusable, with visible focus.
  - After a day and time are chosen, Tab moves into name → email → company → phone → note → "Request this time".
  - No trap.

**Fails:** in the mobile menu, focus is trapped correctly but the Close button is excluded from the loop (defect 12). Escape closes the menu and returns focus to the "Open menu" button, and body scroll is restored.

**Volume:** home has about 115 tab stops, high because of the leaderboard.

### Reduced motion (`R1/rm/`)
- **Running animations:** 0 on home at 1440 and 360, and on the manufacturing, construction and property pages.
- **Scenes:** all render the still version.
- **Content visibility:** no content is left invisible at opacity 0.
- **Status:** pass.

### Slow 4G and 4x CPU, at 390 wide (`R1/slow/`)

| Page | First paint | LCP | DOMContentLoaded | load | Transfer |
|---|---|---|---|---|---|
| `/` | 1.7 s | 1.7 s (the H1) | 1.5 s | 3.1 s | 320 KB (225 KB JS) |
| `/industries/manufacturing` | 1.6 s | 1.6 s (the H1) | — | 4.7 s | 361 KB |

**What a visitor sees on home:**
- At 1 s: the petrol hero with only the H1.
- By 2 s: the eyebrow, subtitle and CTAs, which fade in.
- From 2 s to 3 s: a 2–3 px CTA nudge.
- After that: stable.

**What a visitor sees on the manufacturing page:** the same pattern. The still scene is served to phones, so no scene JavaScript loads on mobile.

**Verdict:** acceptable. Fixing defect 27 (render the hero copy without a reveal) would make the first second complete.
