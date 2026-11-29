# Review round 2: independent site review

Reviewed 2026-11-29 against the production build at `http://localhost:3100` (all 81 sitemap routes). I scored the site before opening `docs/review-round-1.md` or `docs/decisions.md`. I read them afterwards only to mark owner-level items and items that carry over from round 1.

**The buyer test.** An owner or senior manager in the US, UK or Germany, often 50+, not technical, who distrusts hype. Would they trust QentrixAI with a large project after 30 seconds?

**Short answer.** Nearly. The first 30 seconds are good. The headline is plain, the four promises ("6 weeks", "NDA first", "Yours", "US contract") are concrete, and there is no hype. Trust drops on the second and third minute. The six case studies have no year, length or figure, from a company that says it was founded in 2026. The same eight stock photos repeat across dozens of pages. Off-site blog headlines read like SEO bait. And every social-share card still says "AI product studio".

Scratch evidence (screenshots, axe JSON, Lighthouse JSON, scripts) is in
`/tmp/claude-1000/-home-saad-alam-Documents-assignments-QentrixAI-portfolio/62982c58-9b52-49f6-86af-790c58158309/scratchpad/review2/` (it is cleared on reboot):
`shots/` (all routes at 360 and 1440), `mw/` (key routes at 768, 1024 and 1920), `sheets/` (contact sheets), `results-360-1440.json`, `results-768-1024-1920.json`, `lh/*.json`, and `text/*.txt` (the rendered copy of every route).

**Clean results across all 81 routes at 360 and 1440, and the 16 key routes at 768, 1024 and 1920:**
- 0 axe violations (WCAG 2.0/2.1/2.2 A and AA plus best practice).
- 0 horizontal overflow.
- 0 console errors.
- 0 broken images.
- One H1 per page, with unique titles.
- The site stays light under `prefers-color-scheme: dark`.
- No banned client names. No banned hype words in rendered copy, titles, meta or JSON-LD.
- Every market figure has a source and year. Illustrative figures are labelled.
- Every prototype says "isn't for sale and has no customers".

---

## 1. Scores

Criteria: **Msg** = message in 5 s · **Hier** = visual hierarchy · **Align** = alignment and spacing · **Type** = type consistency · **Copy** = copy originality, plainness and credibility for this buyer · **Org** = content organisation, length and repetition · **Mob** = mobile layout · **Perf** = performance · **A11y** = accessibility.

| Page / template | Msg | Hier | Align | Type | Copy | Org | Mob | Perf | A11y | Avg |
|---|---|---|---|---|---|---|---|---|---|---|
| Home `/` | 9 | 8 | 8 | 8 | 7 | 6 | 7 | 8 | 8 | **7.67** |
| Services hub `/services` | 8 | 8 | 8 | 8 | 8 | 8 | 7 | 8 | 9 | **8.00** |
| Service detail `/services/[slug]` (19 routes) | 8 | 8 | 8 | 8 | 7 | 6 | 7 | 8 | 9 | **7.67** |
| ↳ deviates: `/services/sovereign-ai` | 8 | 8 | 8 | 8 | 7 | 5 | 6 | 8 | 8 | **7.33** |
| ↳ deviates: `/services/inference-engineering` | 8 | 8 | 8 | 8 | 6 | 5 | 6 | 8 | 9 | **7.33** |
| Industries hub `/industries` | 8 | 8 | 8 | 8 | 8 | 7 | 7 | 8 | 9 | **7.89** |
| Industry with scene (manufacturing, property-and-real-estate, professional-services, construction) | 8 | 8 | 8 | 8 | 7 | 7 | 7 | 8 | 8 | **7.67** |
| Industry without scene (15 routes) | 8 | 8 | 8 | 8 | 7 | 8 | 8 | 8 | 9 | **8.00** |
| Case studies hub `/case-studies` | 8 | 8 | 8 | 8 | 7 | 8 | 8 | 8 | 9 | **8.00** |
| Case study `/case-studies/[slug]` (6) | 8 | 8 | 7 | 8 | 7 | 8 | 8 | 8 | 9 | **7.89** |
| Prototypes hub `/products` | 8 | 8 | 8 | 8 | 8 | 8 | 8 | 8 | 9 | **8.11** |
| Prototype `/products/[slug]` (11) | 8 | 8 | 7 | 8 | 8 | 8 | 8 | 8 | 9 | **8.00** |
| About `/about` | 8 | 8 | 6 | 8 | 7 | 7 | 8 | 8 | 9 | **7.67** |
| Contact `/contact` | 9 | 8 | 8 | 8 | 8 | 8 | 8 | 8 | 9 | **8.22** |
| Book `/book` | 9 | 8 | 8 | 7 | 8 | 9 | 8 | 8 | 8 | **8.11** |
| Insights hub `/blogs` | 7 | 8 | 8 | 8 | 6 | 6 | 7 | 8 | 9 | **7.44** |
| Article `/blogs/[slug]` (12) | 8 | 8 | 8 | 8 | 8 | 8 | 8 | 8 | 9 | **8.11** |
| Careers `/careers` | 8 | 8 | 8 | 8 | 7 | 8 | 8 | 8 | 9 | **8.00** |
| Privacy `/privacy`, Terms `/terms` | 8 | 8 | 8 | 8 | 5 | 7 | 8 | 8 | 9 | **7.67** |
| **Column average (weighted by route count)** | 8.0 | 8.0 | 7.8 | 8.0 | 7.3 | 7.3 | 7.6 | 8.0 | 8.9 | |

**Overall average: 7.88** when weighted by the 81 routes, or 7.83 as a plain mean of the rows above.

The weakest columns are **Copy (7.3)** and **Organisation (7.3)**. The cause is credibility and length, not wording. Sentence-level copy is plain, US English, and has no hype.

Page height at 360 px (screens of 780 px):

| Route | Height at 360 | Screens |
|---|---|---|
| `/` | 20,892 | 27 |
| `/services/sovereign-ai` | 18,284 | 23 |
| `/services/inference-engineering` | 15,999 | 21 |
| `/services/ai-mvp-development` | 14,617 | 19 |
| `/blogs` | 14,500 | 19 |
| `/industries` | 13,202 | 17 |
| Other service detail pages | 10,600–13,800 | 14–18 |
| Industry pages | 7,900–11,900 | 10–15 |
| Articles | 6,600–8,100 | 9–10 |
| `/book` | 4,685 | 6 |

## 2. Lighthouse (mobile, simulated throttling)

| Route | Perf | A11y | Best pr. | SEO | FCP | LCP | TBT | CLS | SI | LCP element |
|---|---|---|---|---|---|---|---|---|---|---|
| `/` | 88 | 100 | 100 | 100 | 0.9 s | 2.3 s | 50 ms | 0 | 40.8 s ⚠ | hero lede `<p>` |
| `/services` | 88 | 100 | 100 | 100 | 0.9 s | 2.3 s | 50 ms | 0 | 40.8 s ⚠ | hero whiteboard photo |
| `/industries/manufacturing` | 87 | 100 | 100 | 100 | 1.1 s | 2.4 s | 80 ms | 0 | 40.6 s ⚠ | hero pipes photo |
| `/products` | 89 | 100 | 100 | 100 | 0.9 s | 2.3 s | 60 ms | 0 | 40.1 s ⚠ | Minutely screenshot |
| `/about` | 88 | 100 | 100 | 100 | 0.9 s | 2.4 s | 50 ms | 0 | 40.7 s ⚠ | hero lede `<p>` |
| `/contact` | 88 | 100 | 100 | 100 | 0.9 s | 2.3 s | 100 ms | 0 | 40.5 s ⚠ | hero lede `<p>` |

⚠ **The Speed Index can't be right.** About 40 s on every route, with FCP at 0.9 s, matches the known trace clock offset on this machine. The Performance scores of 87–89 come almost entirely from this distorted SI.

Read the real metrics instead:
- FCP, TBT and CLS are green everywhere.
- **LCP is 2.3–2.4 s, just under the 2.5 s limit.**
- Opportunities Lighthouse flags on every route: render-blocking CSS, legacy JavaScript, image delivery, and LCP discovery (on the routes whose LCP is a photo).

Slow-4G pass (CDP: 562 ms RTT, 1.4 Mbit/s, CPU ×4, 360 px):
- `/`: FCP and LCP at 1.58 s, CLS 0, about 357 KB transferred, of which 234 KB is JS.
- `/industries/manufacturing`: FCP and LCP at 1.59 s, CLS 0, about 373 KB.
- On both, the hero H1, lede and both CTAs are readable at 1.5 s.
- With JS disabled, no section is left invisible: 0 reveal elements stay at opacity 0.

---

## 3. Defects below 8, ranked by trust cost

"owner" = only the owner can fix it (facts, proof, legal text, staffing). Everything else is fixable by us.

### 1. Case studies have no year, length or figure, and the company says it was founded in 2026 (owner)
- **Pages:** `/case-studies`, all 6 `/case-studies/[slug]`, the home "Work we've done for clients" section.
- **Viewport:** all.
- **Evidence:**
  - `/about` says "A new company, founded in 2026" and "Much of our engineers' past work was fixing systems…".
  - The six case studies give no date, project length, team size or result figure. A grep of `text/case-studies__*.txt` for any year finds only the footer copyright.
  - Each study says only "The figures are the client's to publish, and they haven't."
  - A 50+ owner does the sum: six client projects inside one year, with no dates. That is the single biggest credibility gap on the site.
- **Fix:**
  - The owner confirms, for each study, the year, the length, and whether the work predates Qentrix, Inc. (for example, "delivered by our engineers in 2024, before Qentrix, Inc. was formed").
  - We then add a "When / How long / Team" row beside "Client" and "Service" in the detail hero, and on each card.
  - If the owner can offer a reference call after an NDA, say so on each study.

### 2. Every social-share image says "AI product studio" (breaks rule 1)
- **Pages:** every route. There are 81 `opengraph-image` outputs, all drawn by one file.
- **Viewport:** n/a. This is what LinkedIn, email and WhatsApp previews show.
- **Evidence:** `src/lib/og.tsx:63` has `const tagline = "AI product studio";`, rendered at line 154. See `review2/og-svc.png` (bottom right of the card).
- **Fix:** change the tagline to "AI consultancy that also builds", the hero eyebrow. Re-check two or three cards.

### 3. The same stock photos repeat across dozens of pages (carried over from round 1, #23)
- **Pages:** site-wide.
- **Viewport:** all.
- **Evidence:** counted from server HTML across all 81 routes:

  | Photo | Routes |
  |---|---|
  | `documents-1200.webp` (paper stacks) | 24 |
  | `ops-monitoring-1200.webp` (control room) | 19 |
  | `product-sprint-1200.webp` (sticky notes) | 18 |
  | `mobile-app-1200.webp` | 15 |
  | `architecture-session-1200.webp` (whiteboard) | 15 |
  | `hero-engineering-1200.webp` | 11 |
  | `datacentre-1200.webp` | 10 |
  | `voice-calls-1200.webp` (headset), `edge-device-1200.webp` (Raspberry Pi) | 9 each |

  - The control room is the hero of `/industries` and `/services/agentic-ai`, and also a card on home, `/services`, `/case-studies`, `/blogs` and articles.
  - The whiteboard is the hero of `/services` and `/about`, and illustrates "Why AI pilots stall" and the manufacturing "What we build" block.
  - The buyer sees the same photos within three clicks, and the site reads as template-built.
- **Fix:**
  - Allow one photo per hero.
  - Make "related" rows, the article cards, the "More case studies" cards and the home services cards text-only, or use small line icons.
  - Use the product screenshots or the industry scenes in place of stock where a visual is needed.

### 4. Off-site blog headlines are SEO-style jargon, surfaced on our own pages
- **Pages:**
  - `/blogs`: the "On our blog" section, 11 cards.
  - The "Related … articles" lists on service and industry pages, for example `/industries/manufacturing`, `/services/agentic-ai`, `/services/sovereign-ai`, `/industries/saas-and-platform` and `/industries/consumer-ai`.
- **Viewport:** all.
- **Evidence:** the exact titles include:
  - "Cut LLM Bills 10–40% with Pareto First Enterprise Cost Optimization"
  - "Audit Rights and Local Inference Make Enterprise Zero Data Retention Verifiable"
  - "Ship Enterprise CRM AI Integration in 6-12 Weeks With NIST Governance"
  - "Tech & Ops: 7 Step Reconcile or Refuse Bank Statement Parsing"
  - "Breakeven Rules and NIST Governance for Enterprise On Premise LLMs"
  - "Deploy HIPAA Compliant AI in Healthcare IT in 12 Steps"

  They use title case, acronyms and unsourced numbers in a headline. That is the opposite of the plain voice of the 12 on-site articles. They point to `blog.qentrix-ai.com`.
- **Fix:**
  - Keep off-site posts out of the "Related articles" lists. Link only on-site articles there.
  - On `/blogs`, show at most three off-site posts, under the label "Technical notes for IT teams".
  - Write each card title here in sentence case and plain English. For example, "How to cut a growing AI bill" in place of "Cut LLM Bills 10–40%…".
  - (Rewriting the posts on the blog subdomain is an owner decision.)

### 5. Six sector pages with no client work still say "See client case studies" in the hero
- **Pages:** `/industries/manufacturing`, `property-and-real-estate`, `construction`, `logistics`, `agriculture-and-agritech`, `public-sector`.
- **Viewport:** all.
- **Evidence:** the hero says "Our work here: Taking first clients in this sector", and the secondary button beside it says "See client case studies". The sector pages that do have prototypes use "See the closest work we've done". The four lead sectors in the brief are three of these six.
- **Fix:** use "See the closest work we've done" on every sector with zero client studies. This is data-driven: it applies whenever the sector's case-study count is 0.

### 6. Three of the four lead sectors have no client work (owner)
- **Pages:**
  - `/industries/manufacturing`, `/industries/property-and-real-estate`, `/industries/construction`.
  - The `/industries` cards, where "No client work in this sector yet" appears on 11 of 19.
  - The home industry tiles, which lead with those sectors.
- **Evidence:** the closest work offered to a manufacturer is "On-device face recognition for attendance".
- **Fix (owner):** supply any real sector work, a pilot, or a named partner. Failing that, accept this as honest and reorder the home tiles so sectors with client work (customer operations, professional services, legal) come first.

### 7. The home page is 27 phone screens long, and the model comparison uses vendor jargon
- **Page:** `/`.
- **Viewport:** all; worst at 360.
- **Evidence:**
  - Height is 20,892 px at 360 and 13,206 px at 1440, with 12 sections.
  - The model comparison (owner kept it on home, decision #24) still says:
    - "$3 in, $15 out"
    - "Scores 61 on the index"
    - "Scores 31.6"
    - "A smaller version under an MIT license"
    - "the license has revenue conditions"
    - "Text prices are US dollars per million tokens"
  - Model names like "Gemini 3.8 Flash" and "GLM-5.3" mean nothing to this buyer.
- **Fix (ours):**
  - Translate the prices to one buyer unit, for example "about $0.02 per page read and answered" (state the assumption in the sources line).
  - Drop the raw index scores from the cards. The fit bar already carries them.
  - Replace the license notes with "Free to run yourself" or "Licence limits commercial use".
  - At under 768 px, collapse the radar behind a "Compare AI models" disclosure.
  - Cut the six photo cards in "What we're asked to build most" to a text list at under 768 px. They take about 2,000 px.
- **Owner:** whether the radar stays on home at all.

### 8. Privacy and Terms are generic, and there is no German legal notice (owner)
- **Pages:** `/privacy`, `/terms`.
- **Evidence:**
  - Privacy:
    - No lawful basis.
    - No mention of processing in Pakistan or the transfer safeguards.
    - No retention periods.
    - No EU or UK representative.
    - No right to complain to a supervisory authority.
    - The analytics are described as "if enabled… (e.g. Plausible)".
    - "within a reasonable timeframe" (GDPR sets one month).
  - Terms:
    - Lists "payment processors" the site doesn't use.
    - The anti-scraping clause ("including by giving this Site to a generative tool…") reads defensive.
    - No governing law.
  - The site targets German businesses but has no Impressum (§5 DDG).
  - Already listed as owner in decision #25. It remains the largest trust gap for the German buyer.
- **Fix (owner and lawyer):** complete the policy, add governing law, and add `/impressum` (or a legal-notice section) with the entity, address, contact and registration.

### 9. Service detail pages are long and repeat the same blocks
- **Pages:** all 21 `/services/[slug]`; worst are `/services/sovereign-ai` and `/services/inference-engineering`.
- **Viewport:** 360 and 768.
- **Evidence:**
  - At 360, pages run 10,600–18,300 px. Sovereign AI has 13 sections; inference engineering has 21 screens.
  - The "How a project runs" block repeats verbatim on 23 routes.
  - "Related services, industries and articles" and a full FAQ block follow on every page.
- **Fix:**
  - Replace "How a project runs" with a one-line link under "What it costs".
  - Cap the FAQ at 3 questions with a "More questions" link.
  - On sovereign-ai, merge "Where it can run" and the comparison table into one block.
  - On inference-engineering, collapse the four-step cost chart to its summary figure on phones.

### 10. Case-study cards show only the problem, not what changed
- **Pages:** `/case-studies` (6 cards), the "More case studies" rows on detail pages, and the "closest work" cards on industry and service pages.
- **Viewport:** all.
- **Evidence:** each card reads like "An operations team ran the same multi-step procedures… A person carried the details from one system to the next by hand." There is no result line. A scanning buyer sees six problems and no outcomes.
- **Fix:** add a one-line "Now:" under each card, taken from the existing "The result" text. Qualitative is fine. For example: "Now: the procedures run through agents, with a person approving the important steps."

### 11. No price indication anywhere (owner)
- **Pages:** `/services/*` ("What it costs: … so there's no rate card"), the home FAQ, `/contact`.
- **Evidence:** the contact form's budget field starts at "Under $25k", but nowhere does the site say what an assessment or the six-week pilot typically costs. Owners of established firms expect a range before a call.
- **Fix (owner):** publish "from" prices or typical ranges for the assessment and the six-week pilot, in USD, GBP and EUR.

### 12. No people, no references, and a new company (owner)
- **Pages:** `/about`, `/case-studies`.
- **Evidence:** "A small team", "founded in 2026", no faces or names (an owner rule), and no reference offer.
- **Fix (owner):** without naming people, add the team size and years of experience (only if they can be sourced), "References available after an NDA", and any memberships or insurance (for example, professional indemnity cover).

### 13. On phones and under reduced motion, the industry scenes still tell visitors to click
- **Pages:** the 4 scene industries.
- **Viewport:** 360, and reduced motion at any width.
- **Evidence:**
  - The still versions are correctly labelled "Illustration" and have no controls. The ledes above them still say:
    - Manufacturing: "Switch either one off and watch what changes."
    - Property: "Select a unit to see what was handled for it…"
    - Construction: "…select a card to see the summary and the suggested next step."
    - Professional services: "Watch it get sorted…"
  - Screenshot: `review2/sheets/scenes-360.jpg`.
- **Fix:** give the still variant its own lede ("Here's one shift on the line: …"), or hide the instruction sentence when the fallback renders.

### 14. On /about, "The tools we build with" is an empty band
- **Page:** `/about`.
- **Viewport:** 1024–1920.
- **Evidence:** a full-width section holds only an H2, one line, and a collapsed "Show the tools, layer by layer" button. That is about 250 px of mostly empty band between two dense sections. See `review2/sheets/1024.jpg`.
- **Fix:** move the disclosure under "Company facts", or into "Four areas where we go deepest" as a text link "For your IT team: the tools we use".

### 15. On case-study pages, the "What we built" step cards are nearly empty
- **Pages:** all 6 `/case-studies/[slug]`.
- **Viewport:** 1024–1920.
- **Evidence:** four cards hold only "Answer / reason for call", "Resolve / known requests", "Confirm / read it back" and "Hand over / with details". About 70% of each card is blank, which reads as thin right where the buyer looks for substance.
- **Fix:** write one sentence per step, or render the four steps as a single inline sequence under the lede.

### 16. Insights hub: two blogs mixed together, out of date order, 19 phone screens
- **Page:** `/blogs`.
- **Viewport:** all.
- **Evidence:** the featured card says "Latest", dated Sep 22, 2026. The off-site cards below are dated Oct 1–8, 2026. There are 23 cards, and the page is 14,500 px at 360.
- **Fix:** label the feature "Latest here", or sort everything together. Cap the off-site cards at 3 (see #4). Show 6 on-site cards, then "More articles".

### 17. Prototype pages: "More screens, with demo data" can't be read
- **Pages:** all 11 `/products/[slug]`.
- **Viewport:** all; worst at 360.
- **Evidence:** full app screenshots are shrunk into about 560 px frames (about 300 px on phones). The UI text is unreadable and there is no way to enlarge them.
- **Fix:** add click-to-enlarge (a dialog with the full image), or crop each to the one panel the caption talks about, at 1:1.

### 18. LCP sits just under the limit, with render-blocking CSS and legacy JS
- **Pages:** all six Lighthouse routes.
- **Viewport:** mobile.
- **Evidence:**
  - LCP is 2.3–2.4 s against a 2.5 s target.
  - On `/`, `/about` and `/contact`, the LCP element is the hero paragraph, so it is gated by CSS and fonts.
  - "render-blocking-resources" and "legacy-javascript" fail on every route.
  - 234 KB of JS (transfer) on home.
- **Fix:**
  - Preload the display and text fonts used above the fold.
  - Check whether the global CSS can be split, or critical CSS inlined.
  - Set a modern `browserslist` so Next stops shipping legacy polyfills.
  - Add `priority` and a tighter `sizes` on the industry and service hero photos (the LCP on `/services` and `/industries/manufacturing`).

### 19. Booking hours: early slots for the US West Coast, and Lahore staffing (owner)
- **Page:** `/book`.
- **Evidence:** slots shown per visitor time zone (Playwright `timezoneId`):

  | Visitor | Slots shown |
  |---|---|
  | America/New_York | 8:00 AM–1:00 PM |
  | America/Los_Angeles | 5:00–10:00 AM |
  | Europe/London | 1:00–6:00 PM |
  | Europe/Berlin | 2:00–7:00 PM |

  - Los Angeles visitors are offered 5 AM and 6 AM calls.
  - The slots are 6 PM–midnight in Lahore. Decision #23 already asks the owner to confirm staffing.
- **Fix (owner):** confirm the hours. If possible, add 2–4 PM New York slots (11 AM–1 PM Pacific) so the West Coast gets office-hour slots.

### 20. The model comparison doesn't announce when the shortlist reorders
- **Page:** `/` ("How we choose an AI model") and `/services/inference-engineering`.
- **Viewport:** all.
- **Evidence:**
  - The sliders and presets are keyboard-operable. ArrowLeft on "Answer quality" took it from 100 to 90, and the list reordered (Gemini 4 Neon dropped below Gemini 3.8 Flash).
  - But the page has no `aria-live` or `role=status` region for the result. The only live region found belongs to the hero LiveRun card, and it is `aria-live=off`. This fails WCAG 4.1.3.
- **Fix:** add a polite status line, for example "Shortlist updated. Top pick: Gemini 3.8 Flash".

### 21. Stat blocks are read twice by screen readers
- **Page:** `/services/sovereign-ai` (the three Destatis and Bitkom stats). The same pattern is likely in other stat rows.
- **Viewport:** all.
- **Evidence:** the markup is `<dt class="sr-only">of German firms … data-protection concerns</dt><dd><span>61%</span><span>of German firms … data-protection concerns</span>`. The visible span has no `aria-hidden`.
- **Fix:** add `aria-hidden="true"` to the visible label span, or drop the sr-only `dt` and use the visible label as the `dt`.

### 22. Booking calendar day buttons are named only by number
- **Page:** `/book`.
- **Evidence:** the enabled day button's accessible name is "30", with no month or weekday. The slot buttons ("6:00 PM") don't carry the date either.
- **Fix:** add `aria-label="Monday, November 30"` to the day buttons and `aria-describedby` from the slot group to the "Pick a time on Monday, November 30, 2026" heading.

### 23. The /book H1 breaks across a hyphen
- **Page:** `/book`.
- **Viewport:** 1440 (and 1920).
- **Evidence:** the H1 wraps as "Book a 30- / minute AI / consultation".
- **Fix:** wrap "30-minute" in a `whitespace-nowrap` span, or use `text-wrap: balance`.

### 24. Home services on phones: six full-width photo cards
- **Page:** `/`.
- **Viewport:** 360–768.
- **Evidence:** "What we're asked to build most" stacks six cards with 16:9 photos, about 2,000 px. Most of the photos are the repeated stock from #3.
- **Fix:** below `md`, render a text list (title, one line, arrow) without photos.

### 25. The footer email splits mid-address on phones
- **Pages:** all.
- **Viewport:** 360.
- **Evidence:** the "Talk to us" column breaks the address as "talk@qentrix- / ai.com".
- **Fix:** let the "Talk to us" column span both footer columns below `sm`, or insert `<wbr>` after the "@".

### 26. The manufacturing scene label overlaps its icon on phones
- **Page:** `/industries/manufacturing`.
- **Viewport:** 360 (the still version).
- **Evidence:** the "Camera check" text runs into the camera glyph. See `review2/sheets/scenes-360.jpg`, first panel.
- **Fix:** move the label above the camera, or shorten it to "Camera" on small widths.

### 27. Careers: a vague "upside" promise
- **Page:** `/careers`.
- **Evidence:** "Senior engineers and product operators can share in project-level upside on partnership-style engagements." It isn't clear what is meant, and it reads like a pitch.
- **Fix:** state it plainly, or cut it. Owner to confirm whether this is real.

### 28. One "AI solution" in an article
- **Page:** `/blogs/ai-product-roadmap-startups`.
- **Evidence:** "Build the simplest AI solution that could help…".
- **Fix:** "Build the simplest version that could help…".

**Totals:**
- 28 defects: **22 fixable by us** and **6 owner-only** (#1, #6, #8, #11, #12, #19).
- #7 and #27 each have an owner-only part: whether the model comparison stays on home, and whether the careers "upside" is real.
- On the score table, 34 cells are below 8. Every one maps to at least one defect above.

---

## 4. Rule breaches

| Rule | Status | Exact text and location |
|---|---|---|
| 1. Consultancy that also builds; never "AI agency", "AI studio", "AI solutions" or similar | **Breach** | "AI product studio": `src/lib/og.tsx:63`, rendered in the footer bar of every Open Graph image (all 81 routes). |
| 1. | Minor | "Build the simplest AI solution that could help": `/blogs/ai-product-roadmap-startups`. Generic use, not positioning, but the rule says "or similar". |
| 2. Honesty: prototypes, no invented proof, numbers sourced or labelled | Pass, with a credibility gap | Every market figure has a source and year (home, 4 industry pages, sovereign-ai, the inference chart is labelled "Illustrative figures"). Every prototype says "isn't for sale and has no customers". The hero LiveRun card is labelled "Illustrative example". Gap: the case studies have no year (defect #1). The off-site card "Cut LLM Bills 10–40%…" carries its own disclaimer, but the headline number is unsourced where it appears in related lists (defect #4). |
| 3. No TriggerX, Grow9X, TechForge; light theme only | Pass | No hits in rendered copy, meta or JSON-LD. Under `prefers-color-scheme: dark`, the body and inputs stay `rgb(255,255,255)`. |
| 4. US English; UK terms only for the UK market | Pass | "estate agents in the UK" (`/industries/property-and-real-estate`) and "solicitors' practices in the UK" (`/industries/legal-tech`) are correctly scoped. No `-ise` or `-our` spellings found in rendered copy. |
| 4. Hype words | Pass | None of seamless, cutting-edge, unlock, transform, leverage, empower, revolutionary, robust, game-changing or elevate in rendered text. "Transform" appears only as a CSS property in the source. |
| 4. No text baked into images | Pass, with note | The OG cards are text images by design, but they carry the rule 1 breach above. Product screenshots contain UI text by nature. No marketing copy is baked into photos. |
| 5. Scenes labelled "Interactive illustration", still version on phones and reduced motion | Pass | All 4 pages show "Interactive illustration" at 1440, with 3–13 controls and running animation. At 360, and under `reducedMotion: reduce` at 1440, they show a still labelled "Illustration", with 0 controls and 0 animations. Copy mismatch: defect #13. |
| 6. Both phones as `tel:` links in header (including phones), footer and contact | Pass | Desktop top bar: `tel:+13026653382` and `tel:+923196828506`, 40 px tall. At 360 the header "Call" button (`aria-expanded`, `aria-controls="call-menu"`) opens both numbers as 52 px links. The footer has both at 44 px, and so does `/contact` main. At 768 and 1024 the top bar with both numbers is visible. |

---

## 5. Keyboard, reduced-motion and slow-connection findings

**Keyboard (Playwright, Tab, Enter, Space, arrows and Escape only).** Every focus stop showed a visible 2 px solid outline.

**Desktop header (1440).**
- Tab order: Skip to content → US phone → Lahore phone → email → logo → Services ▾ → Industries → Case studies ▾ → Prototypes ▾ → About ▾ → CTA.
- Enter on "Services" opens the panel (`aria-expanded=true`, 25 links), and Tab moves into it.
- Escape closes it and returns focus to the trigger.
- Arrow keys don't move between panel links. That's acceptable, because Tab works.

**Mobile header (360).**
- Tab order: Skip → logo → Call → Open menu.
- Call menu: Enter opens it. Tab reaches "United States +1 302 665 3382", then "Lahore, Pakistan +92 319 6828506". Escape closes it and returns focus to "Call".
- Mobile menu: Enter opens it with focus on "Services". 40 Tabs cycle 10 unique targets, with the "Close menu" button inside the trap. Escape closes it and returns focus to "Open menu".

**FAQ (`/`, `/contact`).** Native `<details>` and `<summary>`. Enter toggles.

**Model comparison (`/`).**
- The Text, Voice and Images tabs are `role=tab`, and ArrowRight moves the selection.
- The presets are `aria-pressed` buttons.
- The 5 range inputs are labelled ("Answer quality", "Low running cost" and so on). The arrow keys change the values and the shortlist reorders.
- Missing: a live announcement of the new order (defect #20).

**Industry scene (`/industries/manufacturing`).**
- "Defect detection (on)" → Space → "Defect detection (off)", with `aria-pressed` updating.
- Tab then reaches "Predictive maintenance (on)" and "Pause".

**Contact form.**
- Fields are labelled, with `autocomplete` (name, email, organization, tel), `type=email` and `type=tel` with `inputmode`. The honeypot is present.
- An empty submit moves focus to the first invalid field and shows "Please enter your name.", "Please enter your work email, so we can reply." and "Please describe the problem in a sentence or two.", with `aria-invalid` set.
- I didn't send a real submission.

**Booking calendar.**
- Tab order: Next month → day "30" → six slot buttons (`aria-pressed`) → form fields → "Request this time".
- The disabled past days aren't focusable, which is correct.
- The day name lacks month and weekday (defect #22).

**Reduced motion (`reducedMotion: reduce`).**
- Home after a full scroll: 0 running animations, and 0 elements with transitions over 0.3 s. Without the setting: 1 animation (`photo-settle`) and 41 long transitions.
- The 4 industry scenes switch to stills with no animation (see rule 5).
- No autoplay video anywhere.

**Slow connection (slow-4G profile above).**
- The hero is readable and actionable at 1.5 s on home and manufacturing, with CLS 0.
- Above-the-fold photos arrive later, without shifting the layout.
- The page doesn't depend on JS for visibility.
