# Review round 3: independent site review

Reviewed on 2026-11-29 against the production build at `http://localhost:3100`, covering all 81 sitemap routes. I scored the site before opening `docs/review-round-1.md`, `docs/review-round-2.md` or `docs/decisions.md`. I read them afterwards only to mark items as owner-level or carried over.

**The buyer test.** The reader is an owner or senior manager in the US, UK or Germany, often over 50, not technical, and wary of hype. Would they trust QentrixAI with a large project after 30 seconds? **Mostly, yes, up to the point where they look for proof.** The pages are calm, legible and honest, with no hype, no fake logos and every figure sourced. What holds trust back is mostly the absence of things the builders can't supply:
- case studies with a year or a figure;
- client work in the lead sectors;
- a German legal notice;
- any price.

The builder-side weaknesses are mainly empty "we haven't done this yet" panels, repetition, and a few phone-layout details.

**Method.**
- **Every route at 360 and 1440:** a full-page screenshot, axe-core (WCAG 2.0/2.1/2.2 A and AA plus best practice), an overflow check, console and network errors, the page height, tap targets, `tel:` links and the photos inside `<main>`.
- **17 key routes at 768, 1024 and 1920** (home, the hubs, contact, book, careers, privacy and one route per detail template): the same checks.
- **Other passes:** keyboard-only on six routes and the mobile menu; reduced motion against no-preference on home and the four scene pages; slow 4G (400 kb/s, 400 ms RTT, 4× CPU) on home and manufacturing; the booking calendar in four time zones; Lighthouse mobile on six routes.
- **Copy:** I read it on every page, from the extracted text of all 81 routes (about 59,500 words).
- **Where the evidence is:** scripts and evidence are in the session scratchpad (`review3/`), including screenshots in `review3/shots/` and the raw data in `crawl-*.json`, `deep.json` and `lh/*.json`.

## 1. Scores

Criteria:
- **Msg:** the message is clear in 5 seconds.
- **Hier:** visual hierarchy.
- **Align:** alignment and spacing.
- **Type:** type consistency.
- **Copy:** copy originality, plainness and credibility for this buyer.
- **Org:** content organisation, length and repetition.
- **Mob:** mobile layout.
- **Perf:** performance.
- **A11y:** accessibility.

| Page / template | Msg | Hier | Align | Type | Copy | Org | Mob | Perf | A11y | Avg |
|---|---|---|---|---|---|---|---|---|---|---|
| Home `/` | 9 | 8 | 8 | 8 | 8 | 6 | 7 | 8 | 9 | **7.89** |
| Services hub `/services` | 8 | 8 | 8 | 8 | 8 | 7 | 7 | 8 | 8 | **7.78** |
| Service detail `/services/[slug]` (19 routes) | 8 | 8 | 8 | 8 | 7 | 6 | 7 | 8 | 9 | **7.67** |
| ↳ deviates: `/services/sovereign-ai` | 8 | 7 | 7 | 8 | 7 | 5 | 8 | 8 | 9 | **7.44** |
| ↳ deviates: `/services/inference-engineering` | 8 | 8 | 8 | 8 | 7 | 5 | 7 | 8 | 9 | **7.56** |
| Industries hub `/industries` | 8 | 8 | 8 | 8 | 8 | 7 | 7 | 8 | 9 | **7.89** |
| Industry with scene (manufacturing, property-and-real-estate, professional-services, construction) | 8 | 8 | 8 | 8 | 7 | 7 | 7 | 8 | 9 | **7.78** |
| Industry without scene (15 routes) | 8 | 8 | 8 | 8 | 7 | 8 | 8 | 8 | 9 | **8.00** |
| Case studies hub `/case-studies` | 8 | 8 | 8 | 8 | 7 | 8 | 8 | 8 | 9 | **8.00** |
| Case study `/case-studies/[slug]` (6) | 8 | 8 | 8 | 8 | 7 | 7 | 8 | 8 | 9 | **7.89** |
| Prototypes hub `/products` | 8 | 8 | 8 | 8 | 8 | 8 | 7 | 8 | 9 | **8.00** |
| Prototype `/products/[slug]` (11) | 8 | 8 | 8 | 8 | 8 | 8 | 7 | 8 | 9 | **8.00** |
| About `/about` | 8 | 8 | 8 | 8 | 7 | 7 | 8 | 8 | 9 | **7.89** |
| Contact `/contact` | 9 | 8 | 8 | 8 | 7 | 8 | 8 | 8 | 9 | **8.11** |
| Book `/book` | 9 | 8 | 8 | 8 | 8 | 7 | 8 | 8 | 9 | **8.11** |
| Insights hub `/blogs` | 8 | 8 | 8 | 8 | 7 | 7 | 8 | 8 | 9 | **7.89** |
| Article `/blogs/[slug]` (12) | 8 | 8 | 8 | 8 | 8 | 8 | 8 | 8 | 9 | **8.11** |
| Careers `/careers` | 8 | 8 | 8 | 8 | 8 | 8 | 8 | 8 | 9 | **8.11** |
| Privacy `/privacy`, Terms `/terms` | 8 | 8 | 8 | 8 | 5 | 7 | 8 | 8 | 9 | **7.67** |
| **Column average (weighted by 81 routes)** | **8.04** | **7.99** | **7.99** | **8.00** | **7.31** | **7.22** | **7.52** | **8.00** | **8.99** | |

**The overall average is 7.89**, weighted by route. A plain mean of the rows gives 7.88.

**Excluding owner-only deductions.** This view rescores Copy as if the owner had supplied case-study years and figures, sector work, legal text and the company's track record. The changes are:
- Copy rises to 8 on case studies, industries, About and the legal pages.
- Org rises from 6 to 7 on service detail.

The overall average becomes **7.97**, with Copy 7.72 and Org 7.46. All other columns are unchanged. The rest of the gap to 8+ is builder work: Org and Mobile in particular.

**Compared with round 2 (7.88).** Round 3 is level overall:
- **Better:** the home page fell from 27 to 20 phone screens (15,577 px at 360). `/services/sovereign-ai` fell from 23 to 7. The Insights hub fell from 19 to 9. The share images no longer say "AI product studio". The industry heroes now say "See the closest work we've done".
- **Worse:** `/services/sovereign-ai` was cut so far that it is now the thinnest service page, although About lists it among the "four areas where we go deepest".

**Clean across all 81 routes at 360 and 1440, and the 17 key routes at 768, 1024 and 1920:**
- 0 axe violations;
- 0 horizontal overflow;
- 0 console errors, page errors or 4xx/5xx responses;
- 0 broken images.

**Page height at 360 px** (one screen is 780 px):

| Route | Height | Screens |
|---|---|---|
| `/` | 15,577 | 20 |
| `/services/ai-mvp-development` | 14,250 | 18 |
| `/industries` | 13,202 | 17 |
| `/services/voice-ai`, `/services/inference-engineering` | 12,948 / 12,674 | 16–17 |
| Other service detail pages | 10,100–12,300 | 13–16 |
| Case studies | 10,150–11,600 | 13–15 |
| Industry pages | 7,300–11,300 | 9–15 |
| Prototype pages | 6,000–8,900 | 8–11 |
| Articles | 6,050–7,550 | 8–10 |
| `/services/sovereign-ai` | 5,794 | 7 |
| `/book`, `/privacy`, `/terms` | 4,685 / 3,573 / 4,255 | 5–6 |

**Photo reuse** (images inside `<main>`, counted at 1440; there are 95 distinct images):
- **No stock photo appears on more than 4 routes.** `architecture-session`, `hero-engineering` and `ops-monitoring` are on 4 each. Ten more are on 3.
- **Product screenshots repeat more:**

| Screenshot | Routes |
|---|---|
| `documentai-1.webp` | 10 |
| `minutely-1` | 7 |
| `voxroute-hero` | 6 |
| `fintelia-1`, `neuromesh-1`, `ala-1`, `nurturhq-1` | 5 each |

- **Routes with no image:** `/book`, `/contact`, `/privacy` and `/terms`, which is appropriate.

## 2. Lighthouse (mobile, simulated throttling)

| Route | Perf | A11y | BP | SEO | LCP | TBT | CLS | FCP |
|---|---|---|---|---|---|---|---|---|
| `/` | 89 | 100 | 100 | 100 | 2.27 s | 48 ms | 0 | 0.94 s |
| `/services` | 89 | 100 | 100 | 100 | 2.19 s | 41 ms | 0 | 0.91 s |
| `/industries/manufacturing` | 88 | 100 | 100 | 100 | 2.34 s | 14 ms | 0 | 1.06 s |
| `/products` | 88 | 100 | 100 | 100 | **2.50 s** | 20 ms | 0 | 0.91 s |
| `/about` | 89 | 100 | 100 | 100 | 2.27 s | 29 ms | 0 | 0.91 s |
| `/contact` | 88 | 100 | 100 | 100 | 2.31 s | 32 ms | 0 | 0.91 s |

**The Perf score is held below 90 only by Speed Index.** Speed Index reads about 40 s on every route, which is the known trace-clock offset on this machine. LCP, TBT and CLS all pass.

**What the audits still flag:**
- **Render-blocking CSS:** 15–150 ms, with 153 ms on manufacturing.
- **LCP image not discoverable** (`lcp-discovery-insight` fails) on `/services`, `/products` and `/industries/manufacturing`, where the LCP element is an image.
- **Legacy JavaScript:** about 11 KB.
- **Home DOM size:** 906 nodes.

`/products` LCP sits exactly at the 2.5 s limit.

## 3. Defects below 8, ranked by trust cost

- **owner:** only the owner can fix it (facts, proof, legal text, prices, staffing, the company's history).
- **builder:** fixable in the code or copy.
- **carry-over:** the defect was already reported in round 2.

### 1. Case studies have no year, length or figure, from a company founded in 2026 (owner, carry-over)
- **Page:** `/case-studies` and all 6 `/case-studies/[slug]`, at every viewport.
- **Evidence:**
  - Each study ends "The figures are the client's to publish, and they haven't." No study gives a year or a length, and none says whether the work predates Qentrix, Inc.
  - `/about` says "A new company, founded in 2026", next to "6 client case studies".
  - A cautious buyer does the sum.
- **Fix (owner):**
  - Add the year and length to each study, and say when the work came before the company (for example, "delivered by our engineers in 2024").
  - Add one approved figure per study, or "Reference call available after an NDA".

### 2. Three of the four lead sectors have no client work (owner, carry-over)
- **Page:** 11 of the 19 `/industries/*` pages, including manufacturing, property-and-real-estate and construction.
- **Evidence:**
  - The hero facts row reads "Our work here: Taking first clients in this sector".
  - The lower section reads "We haven't done client work in this sector yet."
  - The home industry grid leads with exactly these sectors.
- **Fix (owner):** supply sector work, a pilot or a partner.
- **Fix (builder, interim):** order the home tiles so sectors with client work come first, while keeping all 19.

### 3. No German legal notice, and the privacy policy reads as a template (owner, carry-over)
- **Page:** `/privacy` and `/terms`.
- **Evidence:**
  - Privacy is 240 words. It says analytics are recorded "if enabled… (e.g. Plausible)".
  - It names no lawful basis and no retention periods.
  - It doesn't mention processing in Pakistan or any EU/UK representative.
  - There is no `/impressum` and no governing-law clause.
- **Fix (owner and lawyer):** complete the policy and add a legal-notice page. Decision #25 already records this.

### 4. Fourteen of 21 service pages announce that there is no case study, and still offer "See client case studies" (builder)
- **Page:** `/services/*`, at 360 and 1440. The 14 routes are:
  - managed-ai-services, inference-engineering, generative-ai, blockchain-web3, ai-strategy-consulting, edge-ai and data-science-ml;
  - model-training, cloud-devops-mlops, no-code-automation, nlp-document-ai, responsible-ai, sovereign-ai and aeo-and-geo.
- **Evidence:**
  - A whole band titled "Where we've done this before" holds a single box: "We haven't published a case study for this service yet…", next to empty space. This breaks DESIGN.md's "no dead halves" rule (screenshot `shots/services__sovereign-ai-1440.png`).
  - The hero's secondary button on the same page is "See client case studies".
- **Fix:** on these 14 pages, drop the band. Fill the space with the closest case study or prototype from a related service, under "The closest work we've done", as the industry pages already do. Change the hero's secondary action to "How a project runs".

### 5. `/services/sovereign-ai` is the thinnest service page but is billed as a speciality (builder)
- **Page:** `/services/sovereign-ai`, at 360 and 1440.
- **Evidence:**
  - The page is 397 words. Every other service page has 850–1,700.
  - It has no "When this fits", no "Problems this solves", no "What it costs" and no FAQ.
  - `/about` lists "Private AI on your own servers" first among the "Four areas where we go deepest".
  - The home services section also features it.
- **Fix:** give it the full service template with its own content: data residency, the GDPR and UK GDPR mapping, exit plan and hardware choices. Keep it shorter than inference-engineering.

### 6. The same messages repeat across the site, and the home page is still 20 phone screens long (builder; the radar is owner decision #24)
- **Page:**
  - `/` at 360 (15,577 px);
  - `/services/ai-mvp-development` (14,250 px);
  - `/about`.
- **Evidence:**
  - "Six weeks" or "six-week" appears 8 times on home.
  - The same 5-stage process with "You keep…" lines appears on `/about`, on `/services/ai-mvp-development` and in summary on 19 service pages.
  - The "What you keep at handover" list appears on home and on the pilot page.
  - The pilot page shows a 3-step "What we build" timeline and then the 5-stage "How a project runs" timeline, so the process appears twice on one page.
  - Each of the 21 service pages repeats the same three paragraphs of cost and FAQ boilerplate.
- **Fix:**
  - Keep the 5-stage process on `/about` only, and link to it elsewhere.
  - On the pilot page, keep the week-by-week timeline and drop the generic one.
  - On home, cut "six weeks" to about 3 mentions.
  - On phones, collapse "What you keep" into a single short list.

### 7. A redacted passport scan is the most-used product image, and product screenshots can't be read on phones (builder)
- **Page:** `documentai-1.webp` is used on 10 routes, including `/industries/manufacturing`, `/industries/property-and-real-estate`, `/products` and `/products/documentai`. It is worst at 360.
- **Evidence:**
  - The image is a Romanian passport with grey redaction boxes, and the cropped field list shows developer labels ("CountryRegion" twice, "DateOfExpiration").
  - At 360, the prototype thumbnails on industry, service and `/products` pages are about 320 px wide. That makes the text in them about 3 px high (`seg/prop360-01.png`).
  - For a 50+ owner, a blurred screenshot reads as filler.
- **Fix:**
  - Swap in an invoice or purchase-order example on manufacturing, property and logistics.
  - On phones, crop each screenshot to one readable region, or show a single labelled close-up instead of the full window.

### 8. Phone layout details in heroes and the stat strip (builder)
- **Page:** 360.
- **Evidence:**
  - On the 11 industry pages without sector work, the secondary hero button "See the closest work we've done" wraps onto two lines, left-aligned inside a full-width button (`seg/industries__manufacturing-360-00.png`).
  - The home proof strip breaks its headings to "NDA / first" and "US / contract" in a 2-column grid.
- **Fix:**
  - Shorten the hero label to "Our closest work".
  - Centre wrapped labels.
  - Show the proof strip in 1 column below 400 px, or keep each heading on one line with `text-wrap: balance` and a smaller size.

### 9. Prices are shown only in US dollars, and nowhere as a range (owner for the figures; builder for the currency)
- **Page:** `/contact`, every service page ("What it costs") and the FAQ.
- **Evidence:**
  - The contact form's only price field is "Budget range (USD)" ($25k bands).
  - No page gives even a "from" figure for the assessment or the pilot.
  - The UK and German buyer is asked to think in dollars.
- **Fix:**
  - **Builder:** offer a currency choice (USD/GBP/EUR) on the budget field, or word it as "Budget (any currency)".
  - **Owner:** a "typically from" figure for the assessment and the pilot.

### 10. The booking page repeats itself and shows US-style times to German visitors (builder)
- **Page:** `/book`, at all viewports.
- **Evidence:**
  - **Time zone said twice:** "Every time below is shown in your own time zone." appears, and two lines later "Times below are in your time zone (Central European Standard Time)."
  - **"Not a salesperson" said three times:** in the intro, in the "Your time" panel and in the H1 block.
  - **US time format:** in `Europe/Berlin` with `de-DE`, slots read "2:00 PM … 7:00 PM", because `toLocaleTimeString("en-US")` is hard-coded in `BookingCalendar.tsx`.
  - **Correct otherwise:** all four time zones show the correct 6 slots (New York 8 AM–1 PM, Los Angeles 5–10 AM, London 1–6 PM, Berlin 2–7 PM). There are no errors.
- **Fix:**
  - Say the time-zone line and the salesperson line once each.
  - Format times with the visitor's locale (24-hour for `de`).

### 11. Generic link and heading labels on the services pages (builder)
- **Page:** `/services` and the service detail pages.
- **Evidence:**
  - `/services` has 21 identical "What this involves" links. Axe passes, but a screen-reader links list is useless, and the 1440 tap-target check flags several as under 24 px high.
  - On detail pages, the heading "Problems this solves" sits over a column of buyer questions ("Could it run up a bill over a weekend?").
  - The FAQ ends with "More questions (1)".
- **Fix:**
  - Use "What [service] involves", or make the whole row the link.
  - Rename the band "Questions owners ask".
  - Show the last FAQ instead of a "(1)" link.

### 12. Off-site blog titles are SEO-style, and they are listed on our own hub (builder for the listing, owner for the titles; carry-over)
- **Page:** `/blogs`, section "On our blog (written for IT teams)".
- **Evidence:** "Cut LLM Bills 10–40% with Pareto First Enterprise Cost Optimization" and "Ship Enterprise CRM AI Integration in 6–12 Weeks With NIST Governance". These are the only hype-register lines on the site.
- **Fix:**
  - Show only our plain rewrites, and drop the "Published as …" originals.
  - Or move the list behind a link.

### 13. LCP sits at the limit, with render-blocking CSS and an LCP image that isn't discoverable (builder, carry-over)
- **Page:** `/products` (2.50 s); `/industries/manufacturing` (2.34 s, 153 ms of render-blocking CSS); `/services`.
- **Fix:**
  - Mark the hero or first product image as `priority` (`fetchPriority="high"`), so it is discoverable in the HTML.
  - Inline critical CSS, or split the global stylesheet.
  - Set a modern `browserslist` to drop the 11 KB of legacy JS.

### 14. One article's list renders as loose paragraphs (builder)
- **Page:** `/blogs/mcp-how-agents-reach-your-systems`, at 1440 and 360.
- **Evidence:** "In practice that means four things" is followed by four one-sentence paragraphs with no bullets or numbers (`seg/blogs__mcp-…-1440-00.png`).
- **Fix:** render them as an `<ol>`.

### 15. Prototype detail copy written for the wrong reader (builder)
- **Page:** `/products/neuromesh`.
- **Evidence:** under "Who a client version would suit", the first item is "Our own engineers on agent projects".
- **Fix:** name the buyer, for example "Firms with a multi-step back-office process that needs sign-offs".

### 16. Contact details aren't labelled consistently (builder)
- **Page:** `/contact` and `/book`, at every viewport.
- **Evidence:**
  - The US number is labelled "(United States)". The Lahore number has no label.
  - The footer lists both numbers without a country.
- **Fix:** add "(Pakistan, engineering hub)" or a short "Lahore" label everywhere the second number appears.

### 17. Share images and footer icons drift from the palette (builder)
- **Page:**
  - The share images for `/opengraph-image`, `/services`, `/about` and `/contact`;
  - the footer on every page.
- **Evidence:**
  - `/services`, `/about` and `/contact` reuse the home share image rather than their own.
  - The share-card footer band is a green (about #1F4D3E), not petrol (#0E2E33).
  - The footer's social icons use the platforms' own colours (LinkedIn blue, WhatsApp green, Instagram pink, Facebook blue) on petrol.
- **Fix:**
  - Use the petrol token in the share-image template, and add route images for the hubs.
  - Make the social icons monochrome `text-2` with a copper hover.

### 18. No people, no team size, no references (owner, carry-over)
- **Page:** `/about`, `/careers` and `/case-studies`.
- **Evidence:** "QentrixAI is a small team", "founded in 2026". There are no faces or names (an owner rule) and no offer of references.
- **Fix (owner):** give the team size and combined experience, but only if they can be sourced. Add "References available after an NDA", and any insurance or memberships.

### 19. Booking hours give the US West Coast 5–10 AM slots (owner, carry-over)
- **Page:** `/book` in `America/Los_Angeles`.
- **Evidence:** the page reads "That is 5–11 AM where you are". The first slot is 5:00 AM.
- **Fix (owner):** confirm whether 2–4 PM New York slots can be staffed, since that is midnight to 2 AM in Lahore. Decision #23 already covers this.

### Totals
- **19 defects below 8.**
- **Builder only (13):** #4, #5, #6, #7, #8, #10, #11, #12, #13, #14, #15, #16 and #17.
- **Owner only (5):** #1, #2, #3, #18 and #19.
- **Mixed (1):** #9 has an owner part (the figures) and a builder part (the currency).
- #2, #6 and #12 also have small parts on the other side. They are counted by their main fix.

## 4. Rule breaches

| Rule | Result | Notes |
|---|---|---|
| 1. Consultancy that also builds; no "AI agency/studio/solutions" | **Pass** | There are 0 matches across all 81 pages of text. I checked `/opengraph-image` and the route images for an industry, a case study, a prototype and an article. All of them say "AI consultancy that also builds" (the prototype image adds "Prototype, not for sale / Working demo"). |
| 2. Honesty: prototypes are demos; no invented clients or numbers; every number sourced or labelled | **Pass, with an owner caveat** | Prototypes are labelled "Working demo", "Prototype" or "Concept", with "None is for sale and none has customers" on the hub and on every detail page. Each market figure has a source and year: S&P Global 2025; ifo June 2026; JLL 2025; RSM 2026; Census Bureau and Minneapolis Fed May 2026; Distribution Strategy Group 2026. The figures on the home live-run card are labelled "Illustrative example". The inference-cost steps are labelled "Illustrative figures… not a measured client result". The model scores are labelled as our own assessment, with a dated sources line. **Caveat:** the case studies carry no year (defect 1, owner). |
| 3. No TriggerX, Grow9X or TechForge; light theme only | **Pass** | There are 0 matches. Under `prefers-color-scheme: dark` emulation the body stays `rgb(255,255,255)`. |
| 4. US English, no filler or hype, no text baked into images | **Pass** | 0 UK spellings and 0 of the listed hype words in the site's own copy. The only hype-register lines are quoted titles from the off-site blog (defect 12). The images hold no marketing text; the product screenshots show only their own interface. |
| 5. Interactive illustration on the four industry pages, with a still version on phones and under reduced motion | **Pass** | At 1440 with no motion preference, each of the four shows "Interactive illustration" and a Pause button, with controls: toggles (manufacturing), units (property), documents (professional services) and cards (construction). At 360, and at 1440 under reduced motion, the still version renders with the label "Illustration" and wording that describes rather than tells the visitor to click. Round 2's #13 is fixed. |
| 6. Both numbers as `tel:` links in the header (also on phones), footer and contact page | **Pass, with a caveat** | From 768 px up, the header contact strip has `tel:+13026653382` and `tel:+923196828506`. At 360 the header has a "Call" button (74 × 44) that opens both `tel:` links (270 × 52 each) in the header, and the mobile menu also lists both. That is one extra tap, but it complies. The footer and `/contact` (and `/book`) have both as direct links. The Lahore number is unlabelled (defect 16). |

## 5. Keyboard, reduced-motion and slow-connection findings

### Keyboard (1440: `/`, `/services`, `/industries/manufacturing`, `/contact`, `/book`, `/products/minutely`; 360: the mobile menu)
- **Tab order:**
  1. "Skip to content";
  2. both phone numbers;
  3. the email;
  4. the logo;
  5. the five navigation items;
  6. "Book a 30-minute call";
  7. the breadcrumb;
  8. the page actions.
- **Focus ring:** every stop in 40 tabs per route had a visible ring (2 px ink outline plus a 3 px white offset). None was invisible.
- **Mobile menu:**
  - **Open:** Enter opens it (`aria-expanded="true"`).
  - **Focus trap:** focus is held inside it. The order is Services, Industries, Case studies, Prototypes, About, Book, "Send a brief", both `tel:` links, "Close menu", then back round.
  - **Close:** Escape closes it and returns focus to "Open menu".
- **Contact form:**
  - An empty submit marks name, email and message `aria-invalid`, with inline messages ("Please enter your name.").
  - The inputs use the right types and autocomplete: `email`, `tel`, `name` and `organization`.
  - There is a honeypot field.
- **`/book`:**
  - **Order:** "Next month" → the first open day (30) → the time slots → the form, which is logical.
  - **Day buttons:** carried over from round 2, the day buttons announce only a number. This is not re-flagged because axe passes.

### Reduced motion (`/`, plus manufacturing, property-and-real-estate, professional-services and construction, at 1440 and 360)
- **Running animations:** with `reducedMotion: reduce` there are 0 on every route checked.
- **Scenes:** the four scenes don't load. Each page shows its still version, labelled "Illustration".
- **No preference:** at 1440 the scenes load, with a working Pause button. At 360 they stay still even without reduced motion, as DESIGN.md specifies.

### Slow 4G (400 kb/s, 400 ms RTT, 4× CPU, 360 px)

| Route | FCP = LCP | CLS | Load event | Transferred |
|---|---|---|---|---|
| `/` | 2.41 s | 0.058 | 6.2 s | about 255 KB over 19 requests |
| `/industries/manufacturing` | 2.34 s | 0.018 | 6.0 s | about 241 KB |

- After 3 s, the home page shows the header, eyebrow, H1, lede and both actions (`shots/x-slow-home-3s.png`). A visitor can act before the hero photo arrives.
- Home CLS of 0.058 is under the limit; it is most likely the font swap in the hero.

### Booking calendar time zones
All four time zones render with no errors, the zone named in words, and the right slots:
- **America/New_York:** 8:00 AM–1:00 PM.
- **America/Los_Angeles:** 5:00–10:00 AM, with the line "That is 5–11 AM where you are" (owner item, #19).
- **Europe/London:** 1:00–6:00 PM.
- **Europe/Berlin:** 2:00–7:00 PM, shown in US 12-hour format (#10).
