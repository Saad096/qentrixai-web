# 02 — Research (Phase 2)

Date: 2026-11-27. This is the synthesis. Every claim is sourced in the working files below.

| File | What it holds |
|---|---|
| `research/competitors.md` | 12 competitor profiles, the matrix, gaps, visual landscape, section naming |
| `research/search-demand.md` | Category and brand query demand, who ranks, winning content type, what gets cited by AI answers |
| `research/brand-landscape.md` | How AI and B2B brands choose colour and type in 2026 |
| `02-ai-baseline.md` | 15 test prompts and the by-hand results table for ChatGPT, Claude, Perplexity, Gemini and AI Overviews |

Limits:
- No paid keyword-volume tool was available. Demand is rated relative (high/medium/low) from autocomplete, who ranks, and labelled third-party figures.
- Google SERP features and Trends could not be seen.
- AI-assistant answers were approximated by web retrieval; the owner runs the real prompts by hand.

## 1. Competitor set

Twelve firms, each with evidence of selling the same work to the same buyers (`competitors.md` §1–2):

| Group | Firms |
|---|---|
| Closest on positioning | **Vstorm**, **Markovate** |
| US enterprise benchmark | **Tribe AI** |
| Same service set, more proof | **deepsense.ai** |
| SEO-volume generalists | **LeewayHertz**, **Azumo** |
| Financial services specialists | **10Clouds**, **Neurons Lab** |
| Pakistan-based, US entity, same cost base | **Tkxel**, **Devsinc**, **Arbisoft**, **10Pearls** |

Also seen in search: **Vision Nexera** (Pakistan), which uses near-identical "runs its own AI products" positioning (`search-demand.md` A1).

### Matrix (summary; full table in `competitors.md` §3)

| Dimension | What the 12 do | Implication for QentrixAI |
|---|---|---|
| Positioning | "Production, not demos" (5 firms), "forward-deployed engineers" (3), "you own the code" (2), "sovereign" (Vstorm), "we run our own AI products" (Markovate, said first) | These are table stakes. Say each once, as a fact. |
| Proof | Named enterprise logos plus metrics (Vstorm, Neurons Lab, deepsense with about 100 cases), SOC 2/ISO, Clutch ratings, partner badges | We can't win on volume or named metrics (NDA, 3 nameable clients, no figures). Win on a proof type nobody uses (gap 1). |
| CTA | "Talk to us", "Get in touch", "Book a call/consultation" | "Book a strategy call" is at parity. The offer behind it is what differs. |
| Pricing | Only Azumo publishes prices. Markovate and deepsense give timeframes. 10Clouds lists deliverables per stage. | A fixed-scope MVP page with a published handover list is open ground. |
| Palette | 7 of 12 saturated corporate blue, 11 of 12 white base, 1 indigo | Blue and white are the most crowded lane in this exact set. |
| Type | Inter, Outfit, Figtree, DM Sans, Plus Jakarta Sans (ours and Tkxel's), Nunito, Open Sans | Generic geometric sans is the norm. |
| Motion | Count-up stats, logo marquees, auto-advancing carousels | Avoid all three. |
| Schema | From none (Tribe) to rich (Arbisoft, Markovate with FAQ and SoftwareApplication) | Rich, accurate schema is achievable parity, not a gap. |
| Content depth | deepsense about 100 cases; LeewayHertz high SEO volume; Tribe minimal | Depth per page beats page count for us (fewer, merged, deeper pages). |

## 2. Gaps QentrixAI can own

1. **Operating evidence from our own products.** Five firms say they run their own software. None shows how its AI behaves in production: latency, eval pass rate, cost per task, incidents, model swaps. That gives us metrics without breaking any client NDA. It needs real figures from the product teams: `[NEEDS: per-product operating metrics, e.g. p95 latency, eval pass rate, cost per call/document, with a measurement date]`. Without them, the section shows status, stack and architecture honestly.
2. **Inference cost as a headline, not a footnote.** Every competitor buries cost engineering ("performance optimisation", a calculator, a webinar). The existing InferenceEconomics work is a head start. Its figures are labelled illustrative and must stay so until real data exists.
3. **A named, fixed-scope engagement with a published handover.** It would list what a 6-week MVP ships: code in your repo, eval suite, runbook, cost dashboard, model-swap plan. A starting price is optional and is an owner decision.

**Not differentiators** (say once, never as the headline): US entity plus Lahore delivery (all four Pakistani firms have it), production-not-demos, forward-deployed engineers, code ownership, sovereign.

## 3. Search demand

| Query | Relative demand | Intent | Who wins today | What it takes |
|---|---|---|---|---|
| agentic AI development company | High | Commercial | Clutch (all top 17 in one index), vendor "Top N 2026" lists | Clutch listing plus a strong service page. A listicle placement is the realistic route to page 1. |
| AI agent development services | High | Commercial | Service pages, Clutch, explainers | Service page with process, artifacts and FAQ |
| RAG development company | Medium-high | Commercial | Service pages; **Clutch absent** | **Best organic opening.** A deep RAG service page. |
| AI voice agent development / call centers | High, rising | Commercial | Platform self-rankings (Retell, Murf), service pages quoting $/min and latency | Voice page with latency and cost figures (from VoxRoute / Realtime Voice Bot, if measured) |
| AI development company in Pakistan | Medium (niche) | Commercial | Clutch/DesignRush pages, self-ranking lists from Pakistani studios | Directory listings and a page that answers "Pakistan delivery, US contract" |
| on-premise / private LLM deployment | Medium | Mixed | Guides and listicles naming platforms (Red Hat, Cohere) | A guide-style page, not a pitch |
| AI MVP development | Low-medium | Commercial | Fixed-scope service pages; **ours ranks #1 in Parallel for "AI MVP in 6 weeks"** | Protect and deepen the page we already have |
| LLM inference cost | Informational | Informational | Practitioner posts, calculators | An article plus the inference-economics explainer. It's a citation magnet, not a lead page. |

### Brand queries (`search-demand.md` A3)

| Query | What ranks |
|---|---|
| "QentrixAI" (Claude's index) | GoodFirms, DesignRush, the other company's /about page and F4. **qentrix-ai.com isn't in the top 10.** |
| "QentrixAI" (Parallel) | Us #1, qentrixai.com #3 |
| "Qentrix Inc" | No footprint at all |
| "qentrix" | Mixes us with Q-Centrix and Qutrix; autocomplete suggests "qentrix stock" |

Search engines still show two different homepage titles for us, and the stray `#@$` text.

## 4. What gets cited by AI answers (`search-demand.md` Part C)

Proven or well-evidenced:
- **Retrieval relevance dominates.** Titles and paragraphs that match the buyer's question explain about 32% of citation variation, against 2.8% for page-level properties.
- **Third-party pages carry small brands.** On ChatGPT, small brands are named mainly through other sites (×39.7). Listicles are 66.6% of AI citations, and Claude cites one for 84.6% of buying questions.
- **Freshness and attribution help:** a recent timestamp, a last-updated date, an author box, and specific prices.
- **Google's position:** no special requirements for AI features, but blocking at the host or CDN counts against you. That makes our Vercel 429 bot challenge directly relevant (audit H-01).

Speculative:
- **llms.txt** has no measured effect. Add it because it costs nothing, and say so.

**Implication.** The on-site work (question-matched titles, answer-first summaries, dated facts, consistent entity data) is necessary but not enough. The largest lever is **off-site**: Clutch, GoodFirms and DesignRush with corrected facts, and placement in "Top N" lists. That belongs on the owner's off-site checklist.

## 5. AI answer baseline

There are 15 prompts in `02-ai-baseline.md`: 5 brand, 6 category, 4 comparison. In approximated retrieval, qentrix-ai.com surfaced for **0 of 6 category prompts** and **1 of 4 comparisons**. The other company appears on the brand prompts. The owner fills in the results table by hand in ChatGPT, Claude, Perplexity, Gemini and AI Overviews, before launch and again 30 days after.

## 6. Visual landscape (`competitors.md` §5, `brand-landscape.md`)

| Overused (avoid) | Under-used (room to own) |
|---|---|
| Saturated blue (7 of 12), white base (11 of 12) | Warm signal accents: vermillion, ochre, amber, copper (only Vstorm uses a red) |
| Purple-to-cyan gradients (94% of 60 AI sites) | Dark green or petrol as a **base**, not an accent (nobody) |
| The warm off-white "quiet luxury" lane (Tribe, Anthropic, Cursor) | Monospace as a voice for metrics and status, kept rare (only Tkxel) |
| Inter, Geist, Space Grotesk, Plus Jakarta Sans | Editorial or expressive display faces (only 3 of 12) |
| Count-ups, logo marquees, carousels, partner badges | Real product UI and **live operating telemetry** as the visual (nobody) |

## 7. Naming the section for our own products

| Label | Who uses it | What it signals | Verdict |
|---|---|---|---|
| Labs | 10Pearls (NFT/metaverse), 10Clouds (R&D) | experiments | avoid |
| Ventures / Studio / Companies | PSL, Arbisoft | investing, spinouts | avoid |
| Our Work | LeewayHertz, ustwo, Tribe | client case studies | avoid; it blurs two kinds of proof |
| Products | Devsinc, Fractal, Qure.ai | plain, searchable; implies "for sale" | **nav label** |
| Running in production / In production | nobody yet | the claim itself | heading, only where true |
| Built by us | — | authorship without claiming operation | eyebrow when status is mixed |

**Recommendation.** Nav **"Products"** (URL `/products` unchanged). Section heading **"Products we build and run"** plus a per-product status chip (Live, Beta, Pilot, Internal) that states each product's true status. The catalogue is mixed today: 2 Live, 3 Beta, 2 MVP, 2 Client delivery, 1 Internal framework, 1 Concept (`audit/copy.md` #3). So "Running in production" may only head the subset that is live. Hidden products (e.g. RoseNode) stay hidden.

## 8. What Phase 3 takes from this

1. **Positioning angle:** studio that builds AI systems *and* runs its own, proven by operating evidence and cost engineering, not by client logos.
2. **IA:** merge thin services and industries (21 → about 14, 16 → about 8) and deepen the pages that match real queries (RAG, agentic, voice, MVP, private LLM). Add a fixed-scope MVP offer page and an About page that serves as the entity home.
3. **Identity:** leave both the blue-on-white lane and the beige lane. Candidate bases: dark green or petrol, or a cool mineral light. Candidate accents: one warm signal hue with one job. Display face distinctive and licence-clean; monospace limited to metrics.
4. **Off-site:** directory corrections and listicle outreach go on the owner's checklist; they are the biggest AI-citation lever.

## Owner decisions raised in Phase 2

1. **Products:** sold to customers, internal only, or a mix? This decides the status chips and the wording.
2. **Per-product operating metrics:** can the product teams supply latency, eval pass rate and cost per task, with dates? This is the proof type no competitor has.
3. **MVP offer:** publish a starting price or range for the 6-week MVP, or only the handover list?
