# Competitor research, round 2: startup AI studios (2026-11-27)

This replaces the large-firm set in `competitors.md` as the primary comparison, at the owner's request. The firms here are young (founded 2020–2026), small, AI-native studios. They sell agent, RAG, voice and LLM builds, plus AI MVPs, to startups and mid-market buyers. Pakistani and South-Asian studios that sell to the US, EU and Gulf are included.

**Method.**
- **Discovery.** Web search (Parallel) for "agentic AI development studio", "AI product studio", "AI agent development company in Pakistan", "AI voice agent development" and "RAG development company". I also used two Pakistani listicles that rank these firms: https://www.visionnexera.com/insights/top-ai-agent-development-companies-in-pakistan-2026 and https://rixdigi.com/blog-post/top-ai-agent-development-companies-pakistan.
- **Homepage data.** Each homepage was scraped with Firecrawl (`--format branding,markdown`, 2026-11-27). Colours, fonts and button radii come from the computed branding output. Hero copy and CTA labels are quoted from the scraped markdown.
- **Founding year and size.** These come from the firm's own site, LinkedIn or Dealroom, each cited.
- **Gaps in the evidence.** "Not found" means I looked and could not verify. Motion was not recorded on video; it is noted only where the scraped DOM shows it (duplicated marquee text, "Rendering" placeholders, live counters).

**Inclusion test:** AI-native and studio-positioned, founded 2020 or later, about 150 people or fewer, selling custom builds rather than only a SaaS product.

---

## 1. The set

| # | Studio | Base | Founded | Size signal | Why it's a direct competitor |
|---|---|---|---|---|---|
| 1 | **Vision Nexera** 🇵🇰 | Lahore (+ Doha) | 2024 | LinkedIn "11-50", "8 employees" listed | Lahore, AI agents/RAG/voice, sells to US/UK/GCC, runs its own product. It ranks for "AI development company in Pakistan". This is the closest analogue to QentrixAI. |
| 2 | **Codantrix Labs** 🇵🇰 | Lahore | 2023 (registered 2025) | "One founder, contractors on demand"; "3 engagements at once, max" | Lahore agent studio, US/EU hours, publishes prices and evals |
| 3 | **Tezeract** 🇵🇰 | Karachi | 2021 (LinkedIn); "since Dec 2020" (site) | LinkedIn "11-50", 30 employees; site "25+" | Pakistani AI-first agency selling to the US, EU and KSA, SMB to enterprise |
| 4 | **Paisol Technology** 🇵🇰 | Lahore | 2024 | Not found (claims "200+ projects") | Lahore AI-agent shop, US/UK/CA/KSA, publishes hourly rates |
| 5 | **HashHorizon** 🇮🇳 | Bangalore | 2023 | Not found ("7 of 20+ projects" shown) | South-Asian "AI-first engineering studio" selling to US, UK, UAE and EU founders |
| 6 | **Moqa Studio** 🇫🇷 | Paris | End of 2023 | 2 co-founders shown | EU senior agent studio with fixed-price entry offers |
| 7 | **Fractional AI** 🇺🇸 | San Francisco | 2024 | Dealroom "11-50"; LinkedIn 11 | US benchmark for a young engineering-led AI studio. Acquired May 2026 to become the core of "Ode with Anthropic". |
| 8 | **Itamih** | Not stated (dental client in Secunderabad, India) | 2026 | Not found | Brand-new "forward-deployed AI" studio: RAG, agents, voice, on-prem LLMs |
| 9 | **The Frontier Labs** 🇩🇪 | Berlin | 2024 | Founder-led ("small studio") | EU solo-founder studio: agents, RAG, fine-tuning, cost optimisation, published prices |
| 10 | **AIAgentCafe** | Not stated | 2023 | "Senior AI engineers & strategists" (no count) | "Applied AI studio": agents, agentic RAG, voice AI, 6-week median to production |

**Screened and kept as an appendix (§5):** Vega Labs (London, 2026), YDG Tech (Hyderabad), Trontra (2026, pivoted to a platform), Nexariza AI (Lahore, 2024), RTC League (Lahore/Delaware, voice), Agentry, Zippix, Oneiros.

---

## 2. Profiles

### 2.1 Vision Nexera — https://www.visionnexera.com/
- **Founded / size:** 2024, "11-50 employees", "View all 8 employees", HQ Lahore, type "Partnership" (https://linkedin.com/company/110320467). Lists Lahore and Doha and is "Registered in Pakistan with the SECP and in Qatar" (https://www.visionnexera.com/insights/top-ai-voice-agent-companies-pakistan-2026).
- **Positioning:** H1 "AI product engineering, end to end." Sub: "We design, build, and run AI-powered software: agents, RAG systems, and full products. We know it works because we ship our own." (homepage). LinkedIn tagline: "AI agents and product engineering for startups and SaaS teams in the US, UK and GCC".
- **Services:** AI Agents, RAG & LLM Applications, AI Integration, Custom Software Development, plus AI development and web development (homepage). Voice agents are built "on Vapi, Twilio, ElevenLabs and Deepgram" (insights article).
- **Ideal customer:** "founders shipping a first AI product, teams turning a stalled pilot into a working system, and enterprises in fintech, healthcare, e-commerce and SaaS" (LinkedIn).
- **Proof:** its own product NexeraHR ("an AI-powered ATS … in production"), Repo Fixer (an autonomous coding agent, per LinkedIn), the client build RocketJob, and "Registered in Pakistan (SECP)". The trust copy reads "Numbers with receipts … The absence of inflated stats on this site is itself the credential." There are no named testimonials on the homepage.
- **SEO play:** it publishes self-ranked "Top AI agent / voice agent companies in Pakistan 2026" listicles that put itself first (URLs above). That is why it ranks.
- **CTA:** "Book a scoping call →" (hero) and "Book a call" (nav). Secondary: "See our work →".
- **Pricing:** published bands at https://www.visionnexera.com/pricing.

  | Engagement | Duration | Price |
  |---|---|---|
  | AI readiness audit | 1 wk | $1.5k–3k |
  | Architecture sprint | 1–3 wks | $5k–15k |
  | AI pilot | 2–8 wks | $20k–60k |
  | Full product build | 6 wks–6 mo+ | $50k–250k+ |
  | Retainer | rolling | monthly, scoped |

  There is also an interactive estimator, and payment is accepted "payable in PKR or QAR".
- **Visual identity (Firecrawl):**
  - Colours: light; background #F7F6F3 (warm paper), ink #0E1116, brand #6B4A17 (dark bronze/brown), link blue #2F52D6.
  - Buttons: primary is a black #0E1116 square (0px radius).
  - Fonts: Geist Sans and Geist Mono.
  - Imagery: animated SVG "reference architecture" diagrams in a terminal-path frame (`~/vision-nexera / reference-architecture.svg`, with a "Rendering" state), and a ⌘K search.
  - Motion: diagram render-in (the DOM shows a "Rendering" placeholder).
- **Own-product section:** "Our product · In production" ("We run an AI-powered ATS. That changes how we build yours.").

### 2.2 Codantrix Labs — https://labs.codantrix.com/
- **Founded / size:** "Studio · Since 2023 … Registered as Codantrix Labs in 2025". "One founder, contractors on demand … Three engagements running at once, maximum." (https://labs.codantrix.com/studio/)
- **Positioning:** "The open-book agent studio. Small on purpose." The homepage H1 is "Work orders. Tenant tickets. Dispatch. Handled by agents." Eyebrow: "Production AI agents for property and field-service operations".
- **Services:** two fixed engagements, First Agent and Production System (multi-agent orchestration, evals, observability, dashboard, 30-day support).
- **Ideal customer:** "operations leaders at property and field-service companies". Working hours are set to "overlapping US and EU business hours by default" (studio page).
- **Proof:** "5 systems shipped", plus an "Open book" section that publishes prices, method and evals. There's a stack strip (Python, LangGraph, pgvector, Claude, OpenAI, Cloudflare Workers, Next.js, AWS). No named clients on the homepage.
- **CTA:** "Book a 30-min call" (hero). Secondary: "Read the open book".
- **Pricing:** "First Agent $8K–15K · 4–6 weeks" and "Production System $15K–30K · 6–10 weeks". "No hourly billing." (homepage)
- **Anti-positioning:** "Who we're not for": hourly-rate shopping, work where no-code already fits, chatbot requests (studio page).
- **Visual identity:**
  - Colours: dark; background #0B0A08 (warm near-black), text #A39D8E / #EDE5D6 (warm bone), accent #FF6B35 (orange).
  - Buttons: pill (999px), with an orange glow shadow `rgba(255,107,53,.35)`.
  - Fonts: Poppins (body), Outfit (headings).
  - Imagery: worked-example workflow diagrams ("A maintenance request, handled").
  - Motion: not observed.
- **Own-product section:** none. The "Open book" section is used as proof instead.

### 2.3 Tezeract — https://tezeract.ai/
- **Founded / size:** LinkedIn gives "Founded 2021", "11-50 employees", "View all 30 employees", HQ Karachi (https://linkedin.com/company/tezeract). The site says "25+ AI engineers … since Dec 2020".
- **Positioning:** H1 "The Result-Driven AI Development Company That Acts as Your Growth Engine." Eyebrow: "Stop Guessing. Start Growing with AI That Actually Works".
- **Services:** custom AI products, AI agents, generative AI, predictive models, computer vision, plus web and mobile. Partnership models are "Enterprise Technology Partner" and "AI-native Technology Partner".
- **Ideal customer:** "SMBs, growth-stage companies, and global enterprises … healthcare, finance, and retail". Markets: US, UK, Saudi Arabia, Canada, UAE, Australia, Germany.
- **Proof:**
  - "300+ delivered projects".
  - Named founder testimonials (Randel Griff, Doozoo; Suleman Niazi, Konnect; David Milward, Metadataworks).
  - Case metrics ("70% manual document updates automated").
  - Claims ROI "within the first two quarters".
- **CTA:** "Book Your Free 30-minute scoping call". There is also a "complimentary AI Strategic Session (worth $1000)".
- **Pricing:** not published.
- **Visual identity:**
  - Colours: light; background #FFFFFF, primary #004861 (deep petrol), secondary #24B2C5 / accent #52C8D2 (cyan), text #3A3A3C.
  - Buttons: square cyan primary, grey pill secondary.
  - Fonts: Ubuntu Sans throughout.
  - Imagery: stock and tool logos (Figma, Canva, Photoshop logos appear in the tech grid).
  - Motion: not observed.
  - It reads as the most "agency template" of the set.
- **Own-product section:** none found.

### 2.4 Paisol Technology — https://paisoltechnology.com/
- **Founded / size:** "founded in 2024 by Najeeb Ullah … Lahore". Team size not found. It claims "200+ projects delivered, 100+ clients, 15+ countries, 98% client satisfaction" (homepage).
- **Positioning:** H1 "AI Agents and Automation That Take Real Work Off Your Team". Sub: "We build AI agents, workflow automation and LLM apps for US, UK, Canadian and Saudi teams."
- **Services:** AI agents (autonomous, voice, support), AI automation, chatbots, voice AI, custom software, SaaS, staff augmentation.
- **Ideal customer:** US, UK, Canada, Saudi Arabia and the GCC, with "4 to 8 hours overlap". It contracts and invoices in USD.
- **Proof:**
  - "5.0 out of 5, 6 Reviews on Clutch".
  - A big-tech logo wall titled "Technologies and platforms we build with" (Microsoft, NVIDIA, SAP and others). These are tool logos, not clients.
  - It admits "The case studies on this site are products Paisol designed and built in-house, not client work."
- **CTA:** "Book a Free Strategy Call" (used 3× above the fold).
- **Pricing:** "$50–$99 per hour, minimum project $1,000", "fixed-scope pilot".
- **Visual identity:**
  - Colours: light; background #EAF1F8 (cool blue-grey), navy #0A2A66 / #081B3C, sky-cyan #32C1F2 / #27B6F6.
  - Buttons: pill (50px).
  - Fonts: Mona Sans throughout.
  - Imagery: stock photo ("Illustrative photo of a ship at sea at sunset") and decorative patterns.
  - Motion: a page preloader ("0%" in DOM) and a looping icon strip (the "Growth / Leadership / Enterprise" row repeats 4×).
- **Own-product section:** none labelled; in-house products appear inside "Case Studies / Portfolio".

### 2.5 HashHorizon — https://hashhorizon.in/
- **Founded / size:** "Bangalore … Engineering studio, founded 2023". Team size not found; the work section shows "7 of 20+ projects".
- **Positioning:** eyebrow "AI-FIRST ENGINEERING STUDIO · AGENTIC AI · WEB3 · PRODUCT". H1 "Intelligent software, built to ship."
- **Services:** 12 services across 3 tracks: Agentic AI (agents, multi-agent, tool-calling via MCP, RAG, voice), Blockchain/Web3, and Web/Mobile/Cloud. There's also an "Agentic CMS".
- **Ideal customer:** founders and product teams in North America, Europe, the Middle East and APAC (client cities listed: NYC, SF, Austin, Toronto, London, Dubai, Sydney, Berlin, Singapore). "Contracts in your jurisdiction."
- **Proof:** project cards (e.g. "Self-hosted RAG agent over Notion, Slack, Drive, and GitHub … no data leaving the client's infra"), a core-stack strip, and a Products nav item.
- **CTA:** "Start a project ↗" (nav and primary), "Explore Agentic AI →", "Book a call".
- **Pricing:** not found.
- **Visual identity:**
  - Colours: dark; background #000000, accent #E94B26 (red-orange). The secondary surface is a light "paper" #FAF8F2 with border #D6D3C9 and ink #161614.
  - Fonts: Helvetica Neue (headings), DejaVu Sans Mono.
  - Typographic devices: "§ 01" numbering, ✦-separated marquee ("SHIPPED, NOT SHELVED"), terminal line `$npm run agent:start --graph=ops-supervisor`.
  - Motion: an infinite text marquee (duplicated in DOM).
- **Own-product section:** "Products" (nav item 05).

### 2.6 Moqa Studio — https://moqa.studio/
- **Founded / size:** "We started Moqa Studio in Paris at the end of 2023." Two co-founders are shown (Augustin Abelé, Robin Champsaur). Their backgrounds: Lead AI Engineer at Pigment; Founder/CTO at Spimed-AI; Yoobic.
- **Positioning:** H1 "AI agents built for your business". Sub: "We audit what AI can really do for you, build systems for your exact workflows, and make your engineering team agent-native."
- **Services:** Custom AI Systems (Build), AI Developer Experience (Enable: coding-agent harnesses and workshops), AI Audit & Due Diligence (for PE/VC).
- **Ideal customer:** "Startups, scale-ups, VC and PE funds, governmental institutions, and Big 4 consulting firms".
- **Proof:** named success stories (Blackfin technical DD on fintech targets, and Pigment), plus founder pedigree. There's a newsletter ("The Build Up" on Substack).
- **CTA:** "Schedule a discovery call" (hero); "Get in touch" (nav).
- **Pricing:** three fixed-price entry offers.

  | Offer | Duration | Price |
  |---|---|---|
  | AI Roadmap | 5 days | €7,900 / US$9,900 |
  | DevEx Baseline | 5 days | €6,500 / US$7,900 |
  | AI Due Diligence | 6 days | €5,900 / US$6,900 |

  "No open-ended engagements."
- **Visual identity:**
  - Colours: light; background #FFFFFF, brand #2376FF (bright blue), secondary #D9E0C5 (sage), dark button #373935, ink #18181B.
  - Buttons: pill (30px).
  - Fonts: Plus Jakarta Sans (headings), Inter (body), JetBrains Mono.
  - Bilingual EN/FR.
  - Imagery: client logos and founder photos.
  - Motion: not observed.
- **Own-product section:** none ("Moqa Stories" is content).

### 2.7 Fractional AI — https://www.fractional.ai/
- **Founded / size:** 2024, San Francisco, "11-50 people" (https://app.dealroom.co/companies/fractional_ai). LinkedIn shows employee count 11. $5M seed in Jan 2024 (https://www.getclera.com/companies/fractional-ai).
- **Acquisition:** acquired in May 2026, and it became "the founding operational centerpiece for Ode with Anthropic" (https://linkedin.com/company/fractional-ai; https://startups.rip/company/fractional-ai).
- **Positioning:** H1 "AI Transformation — Powered by engineering excellence". "Our elite San Francisco engineering team …"
- **Services:** custom AI agents (API integration builder, voice, data structuring, developer, information analysis, content moderation), plus a PE-focused practice ("For Private Equity").
- **Ideal customer:** enterprises and private-equity portfolio companies.
- **Proof:**
  - Named clients and metrics: Zapier ("Reducing Hallucinations by Over 80%"), Change.org, Airbyte, Superintelligent.
  - Named testimonials (Danny Moldovan, Change.org; Ian Meyers, Sincera).
  - White papers, a dev blog and an Applied AI newsletter.
- **CTA:** "Get Started" (plus "Join Our Team").
- **Pricing:** not published.
- **Visual identity:**
  - Colours: dark; background #070719 (blue-black navy), surface #10102D, accent #1D90F9 / button #6AB8FF (sky blue).
  - Buttons: square primary, pill secondary.
  - Fonts: Manrope (headings), Avenir / Questa Sans (body).
  - Imagery: client logos and SVG agent tiles.
  - Motion: agent-name carousel (the list is duplicated in the DOM).
- **Own-product section:** none.
- **Why it matters:** it shows the endgame for a senior, engineering-led young studio. It was acquired within ~2 years by an Anthropic-backed services venture.

### 2.8 Itamih — https://itamih.com/
- **Founded / size:** "Forward-deployed AI · founded 2026". Team size and location are not stated on the homepage.
- **Positioning:** H1 "Production AI systems for small businesses". Sub: "a consulting studio that builds and ships AI software end to end. RAG, agents, voice, and custom Claude Code stacks — deployed on-prem or in the cloud".
- **Services:** RAG and agents; voice and customer-facing assistants; on-prem and cloud LLM deployment ("open-weights models on your hardware"); custom Claude Code stacks; full-stack product engineering.
- **Ideal customer:** small businesses, family offices and foundations.
- **Proof:**
  - Named engagements with numbers: Secunderabad Dental Hospital ("~36K patients and ~102K visits migrated"), Holding & David.ai, WhiteLens Foundation / FundLens ("10K+ foundations").
  - An own venture that was candidly "wound down" (Atlas, a CRE agent platform). Saying so publicly is unusual and builds trust.
- **CTA:** "Start a conversation". Secondary: "See selected work".
- **Pricing:** not found.
- **Visual identity:**
  - Colours: light; background #FAF8F5 (warm paper), ink and button #111827 (near-black), muted text #9CA3AF. There is effectively no brand hue; the site is monochrome.
  - Buttons: 4px radius.
  - Fonts: DM Serif Display (headings), DM Sans (body). It is the only editorial-serif display face in the set.
  - Imagery: none beyond case metrics.
  - Motion: not observed.
- **Own-product section:** shown inside "Selected work", tagged "Own venture".

### 2.9 The Frontier Labs — https://thefrontierlabs.dev/
- **Founded / size:** "started in Berlin in 2024". Founder-led by Shubham Pratap Singh, "who stays hands-on with every project". "We're a small studio and we don't pretend otherwise." (https://thefrontierlabs.dev/about)
- **Positioning:** H1 "Most AI never makes it past the demo. The systems we build do." Sub: "a small AI engineering studio in Berlin … for small teams that need them running on real data, every day."
- **Services:** "five core services": autonomous AI agents, RAG and knowledge systems, fine-tuning and custom models, workflow automation, and inference cost optimisation. Advisory sits around them (audits, workshops).
- **Ideal customer:** small teams.
- **Proof:** a live "systems tracked" panel of the studio's own shipped apps (travelcargo, extractade, reelnotes, resumeai: "4 verified · 0 pending"). "Every capability on this site maps to a shipped system you can try yourself."
- **CTA:** "Book a 30-min call →". Secondary: "See the work".
- **Pricing:**
  - "Fixed-price builds from €2,400".
  - Audits "from €1,200".
  - Workshops "from around €1,800".
  - "no NDA, no pricing games".
- **Visual identity:**
  - Colours: dark; background #060708, text #F1F2F0, accent #22C99B (mint-emerald), deep green #115543, border #22262A.
  - Buttons: 6px radius.
  - Fonts: Cabinet Grotesk (headings), Inter (body), JetBrains Mono.
  - Imagery: a CLI frame (`❯tfl --verify --capabilities`).
  - Motion: infinite capability/stack marquee (duplicated in the DOM).
- **Own-product section:** "Projects" (nav), presented as "systems tracked".

### 2.10 AIAgentCafe — https://aiagentscafe.com/
- **Founded / size:** "Founded 2023". Team: "Senior AI engineers & strategists" (no count). The founder runs an "Agentic AI Bootcamp on Maven" (https://aiagentscafe.com/about).
- **Positioning:** H1 "Ship intelligent agents that actually move revenue." Sub: "an applied AI studio designing, building, and deploying production agents, agentic RAG, and voice AI for ambitious teams."
- **Services:** AI Agents, Agentic RAG, Voice AI ("sub-400ms response latency"), LLM Apps, AI Strategy, Responsible AI. Each is tagged "ship in 2–6 wk".
- **Ideal customer:** banking, retail, agritech, trading (meta description and about page).
- **Proof:** stats "40+ Production deploys · 12 Countries shipped · 6wk Median time to prod", a stack marquee, and a "capability index" with percentage bars. No named clients on the homepage.
- **CTA:** "Start a project" (hero), "Book a call →" (nav), "Book a discovery call" (footer CTA).
- **Pricing:** engagement types listed: "PoC, Build, Retainer, Advisory". No prices found.
- **Visual identity:**
  - Colours: light; background #EFF2F5 (cool grey), accent #00E2ED (electric cyan), tint #DEFCFD.
  - Buttons: square (0px).
  - Fonts: Space Grotesk (headings), DM Sans (body), JetBrains Mono.
  - Imagery: code frames (`→ agent.invoke("plan")`, `agent.graph.live ● online`).
  - Motion: infinite stack marquee and animated bars.
- **Own-product section:** none.

---

## 3. Matrix

| Studio | Founded | Size | Ground | Brand / accent | Display / text / mono | Primary CTA | Prices public? | Own products? | Named clients? |
|---|---|---|---|---|---|---|---|---|---|
| Vision Nexera | 2024 | 8 on LinkedIn | Light warm #F7F6F3 | Bronze #6B4A17, black buttons #0E1116, link #2F52D6 | Geist / Geist / Geist Mono | Book a scoping call | Yes (bands + estimator) | Yes ("Our product": NexeraHR) | 1 client build (RocketJob) |
| Codantrix Labs | 2023 | 1 founder + contractors | Dark warm #0B0A08 | Orange #FF6B35 | Outfit / Poppins / – | Book a 30-min call | Yes ($8K–30K) | No ("Open book") | No |
| Tezeract | 2020/21 | 25–30 | White #FFFFFF | Petrol #004861 + cyan #24B2C5/#52C8D2 | Ubuntu Sans | Book Your Free 30-minute scoping call | No | No | Yes (testimonials) |
| Paisol | 2024 | not found | Cool #EAF1F8 | Navy #0A2A66 + sky #32C1F2 | Mona Sans | Book a Free Strategy Call | Hourly $50–99 | In-house "case studies" | No (Clutch reviews) |
| HashHorizon | 2023 | not found | Black #000000 + paper #FAF8F2 | Red-orange #E94B26 | Helvetica Neue / system / DejaVu Mono | Start a project | No | Yes ("Products") | No (cities only) |
| Moqa Studio | 2023 | 2 founders | White #FFFFFF | Blue #2376FF + sage #D9E0C5 | Plus Jakarta / Inter / JetBrains Mono | Schedule a discovery call | Yes (€5.9–7.9K entry offers) | No | Yes (Blackfin, Pigment) |
| Fractional AI | 2024 | 11–50 | Navy-black #070719 | Sky blue #1D90F9/#6AB8FF | Manrope / Avenir / – | Get Started | No | No | Yes (Zapier, Change.org, Airbyte) |
| Itamih | 2026 | not found | Light warm #FAF8F5 | Ink only #111827 | DM Serif Display / DM Sans / – | Start a conversation | No | Yes ("Own venture" tag) | Yes (dental hospital, foundation) |
| The Frontier Labs | 2024 | founder-led | Dark #060708 | Mint #22C99B | Cabinet Grotesk / Inter / JetBrains Mono | Book a 30-min call | Yes (from €2,400) | Yes ("Projects", systems tracked) | No |
| AIAgentCafe | 2023 | not found | Cool #EFF2F5 | Electric cyan #00E2ED | Space Grotesk / DM Sans / JetBrains Mono | Start a project | No (models only) | No | No |

---

## 4. Synthesis

### 4.1 Visual landscape among AI-native startup studios

**Grounds.**
- Warm off-white "paper" is now the default light ground for this cohort: Vision Nexera #F7F6F3, Itamih #FAF8F5, HashHorizon's paper surface #FAF8F2, and in the appendix Trontra #FBFAF5 and YDG #FAFAF7. A cream ground no longer differentiates on its own.
- Near-black is the dark default: Frontier #060708, HashHorizon #000000, Vega #000000, and Codantrix #0B0A08 (warm).
- Fractional's navy-black #070719 is the only blue-black.
- Cool blue-grey grounds (#EAF1F8 Paisol, #EFF2F5 AIAgentCafe) read as the older "agency" register.

**Hues.**
- **Orange / red-orange is the crowded accent:**
  - Codantrix #FF6B35
  - HashHorizon #E94B26
  - Trontra #CF3B18
  - Vstorm #FB3640, from the large set
- **Blue is the second crowd:**
  - Moqa #2376FF
  - Fractional #1D90F9
  - YDG #1D4FD7
  - Vision Nexera's link #2F52D6
- **Cyan / teal is the third:**
  - AIAgentCafe #00E2ED
  - Paisol #32C1F2
  - Tezeract #24B2C5 / #52C8D2
  - The Frontier Labs' mint #22C99B sits next to it.
- **Monochrome ink with no brand hue:** Itamih #111827 and Vega (white on black). Vision Nexera is nearly in this group (black buttons, bronze only as a minor token).

**Empty or near-empty:**
- **Deep, saturated green** (bottle, forest or racing green) as a primary on a light ground. Frontier uses mint, and only on black.
- **Oxblood, wine or garnet.**
- **Ochre, mustard or saffron** as the brand hue. YDG has #E8A317 only as a secondary.
- **Ultramarine or cobalt on warm paper.** Blue is used, but on white.
- **A deliberate dual theme.** Every site in the set commits to a single theme.

**Type.**
- **Neo-grotesk and geometric sans dominate:** Geist (2), Inter (3), Plus Jakarta (2), Manrope (2), DM Sans (2), Space Grotesk, Outfit/Poppins, Ubuntu Sans, Mona Sans, Helvetica Neue.
- **Monospace accents are everywhere:** JetBrains Mono (3), Geist Mono (2), DejaVu Mono, IBM Plex Mono.
- **Serif display is almost empty.** Only Itamih uses one (DM Serif Display), and it pairs it with no mono.
- **Nobody combines an editorial serif, a humanist text face and a mono.**

**Motifs.** The **terminal / CLI frame is the new cliché** of this cohort:
- `~/vision-nexera / reference-architecture.svg`
- `❯tfl --verify --capabilities` (The Frontier Labs)
- `$npm run agent:start` (HashHorizon)
- `→ agent.invoke("plan")` (AIAgentCafe)
- `// AI-NATIVE SOFTWARE STUDIO` (YDG)
- `$vnscope --write` (Vision Nexera)

Other recurring devices are section numbering ("§ 01", "/02", "01 —"), infinite stack marquees (Frontier, HashHorizon, AIAgentCafe, YDG, Paisol) and square or pill buttons. Hand-built architecture diagrams appear at only one firm (Vision Nexera), and they are its strongest visual asset.

**Brand-decision takeaway.** Paper ground + black ink + orange accent + Geist/Inter + terminal motif describes the median 2024–2026 AI studio. A distinct identity could pair:
- an editorial serif display with a sober sans and restrained mono,
- a deep green, oxblood or cobalt brand hue on warm paper (or a true dual theme),
- system diagrams in place of terminal chrome.

### 4.2 Messaging that is now table stakes (and therefore not a differentiator)
- **"Not a demo."** This appears at Vision Nexera ("systems that do work, not demos"), Codantrix ("Demo-ware dazzles"), The Frontier Labs ("never makes it past the demo"), AIAgentCafe ("We don't sell demos"), YDG ("Shipped, not slideware"), HashHorizon ("SHIPPED, NOT SHELVED"), Vega ("no demoware") and Fractional ("not just flashy demos"). QentrixAI's "ships not demos" refrain is the most common line in the category.
- **"We run our own products."** Vision Nexera, The Frontier Labs, HashHorizon, Itamih, YDG and Vega all say it. Each shows 1–4 products.
- **Published prices and fixed scope.** Vision Nexera, Codantrix, Moqa, The Frontier Labs and Paisol all publish. For startup studios, this is becoming the norm.
- **Senior, small, founder-led.** Codantrix ("Small on purpose"), AIAgentCafe ("Small on purpose"), The Frontier Labs, Moqa, Itamih.
- **Evals, guardrails and human-in-the-loop.** Every studio mentions them.

### 4.3 Positioning gaps QentrixAI could own
1. **US contract, Lahore engineering, US/EU/Gulf delivery in one entity.** Vision Nexera is SECP and Qatar-registered with no US entity. Codantrix and Paisol are Lahore-only. Fractional and Moqa have no offshore cost structure. Qentrix, Inc. (Delaware) with a Lahore hub is not stated this cleanly by any studio here. (RTC League has a Delaware HQ but is a voice and WebRTC infrastructure firm, not a studio.)
2. **Private/self-hosted LLMs and inference cost as a lead offer, with numbers.**
   - Only Itamih (on-prem open-weights) and The Frontier Labs ("inference cost optimisation", one item of five) touch this, and neither leads with it.
   - Vision Nexera argues *against* invoicing for tokens.
   - "Your data stays in your VPC, and here is what it costs per 1,000 calls" is unclaimed. It speaks directly to EU (GDPR) and Gulf (data-residency) buyers.
3. **Depth of the own-product portfolio as working evidence.** Competitors show 1–4 small apps. QentrixAI has six named products (Minutely, NeuroMesh, SalesPire, ALA, MultiAgent Chatbot, DocumentAI) across meetings, agents, sales, voice and document AI. Presented as a product lab ("one product per service line"), each with a working demo, that beats any single-product claim.
4. **A defined 6-week MVP with a public artifact list.** AIAgentCafe claims a "6wk median" and Codantrix a "4–6 weeks" First Agent. Nobody lists exactly what a 6-week AI MVP contains (eval set, observability, handover docs, cost model) as a standard deliverable sheet.
5. **Voice AI with published latency.** Only AIAgentCafe quotes "sub-400ms". Vision Nexera lists vendors (Vapi, Twilio, ElevenLabs, Deepgram) without numbers. A measured voice benchmark from QentrixAI's own product would be rare proof.
6. **Visual:** editorial-serif and saturated non-orange, non-blue identity, and diagrams in place of terminal chrome (§4.1).

### 4.4 How this set differs from the large-firm set (`competitors.md`)

| Dimension | Large firms (Arbisoft, 10Pearls, LeewayHertz, Devsinc…) | Startup studios (this file) |
|---|---|---|
| Proof | Logo walls, headcount, awards, years in business | Founder pedigree, 1–4 own products, a few named builds, candid failures (Itamih) |
| Pricing | Hidden ("Contact us"), except Azumo | Often published: bands, fixed entry offers, "from €2,400" |
| Offer shape | Teams, staff augmentation, transformation programmes | Fixed-scope pilots (1–10 weeks), audits, "First Agent" |
| CTA | "Contact us" / "Let's talk" | "Book a 30-min call" / "Book a scoping call", with the time-box stated |
| Voice | Corporate, breadth-first, many industries | First person, opinionated, "who we're not for" sections |
| Visual | Inter, white or navy, blue or red brand, stock photography | Paper or near-black grounds, orange/blue/cyan accents, Geist/Inter + mono, terminal motifs, marquees |
| SEO | Big service-page trees, schema-rich | Thin sites, but some (Vision Nexera) win Pakistani "top X companies" queries with self-ranked listicles |
| Scale signal | Hundreds to thousands of people | 1–30 people. "Small on purpose" is sold as a feature. |

QentrixAI should be priced and positioned against this set. A buyer comparing Vision Nexera or Codantrix will expect a published range and a fixed first engagement.

---

## 5. Appendix: screened studios

- **Vega Labs** (London): "Est. 2026 — AI Product Studio", H1 "We build AI agents & agentic platforms for B2B & B2C teams". Section "Built in house": its own apps CIVILIAN and BIDCAP. CTA "Start a Project". Dark #000000 ground, white only. Fonts: Chivo (headings), Manrope, IBM Plex Mono. Uses "N 51.5714° W 0.1063°" coordinate chrome. https://vegalabs.co.uk/
- **YDG Tech** (Hyderabad): "// AI-NATIVE SOFTWARE STUDIO · HYDERABAD", H1 "Build with AI that actually ships." Named clients: Mona Motors, Nine Medic, EIM. Own product: AlphaLoop. Paper #FAFAF7, blue #1D4FD7, ochre secondary #E8A317. Fonts: Plus Jakarta Sans and Inter. Infinite ✳ marquee. Founding year not found. https://ydgtech.com/
- **Trontra**: LinkedIn says "Founded 2026", "2-10 employees", "production-grade MVPs and AI Agents … first call to first ship in 30 days" (https://linkedin.com/company/146701290). The live site has pivoted to a self-serve platform ("Software development, completely agentic", products Crawrix, PeopleCite and Speakelle), so it is excluded as a studio. Paper #FBFAF5, red-orange #CF3B18, Geist and Geist Mono, square buttons. https://trontra.com/
- **Nexariza AI** (Lahore): "founded in 2024 by Ahmad Yasin", "7–9 person in-house engineering team … plus 50+ vetted freelance specialists", PSEB-registered. It's broad (agents, CRM/ERP, IoT, student projects), which is too generalist to be a direct match. https://nexariza.com/about
- **RTC League** (Delaware + Lahore): founded 2020, 51–200 people. A voice-AI and WebRTC infrastructure specialist with its own products TelEcho and HintMint. It's a voice competitor only. https://linkedin.com/company/rtc-league
- **Agentry** (jawadamir.space): "AI engineering studio · Startups & mid-size teams", H1 "Make your product agentic." Claims "60–70% LLM cost cut, in production". Founding year not found. https://jawadamir.space/
- **Zippix**: "AI-first product studio … Building since 2022". https://www.zippix.co/
- **Oneiros** (Delhi NCR): founded 2026, a one-founder studio with its own platform "Agentic Workflow". https://oneiros.consulting/

---

## 6. Homepage URLs (for palette extraction)

https://www.visionnexera.com/, https://labs.codantrix.com/, https://tezeract.ai/, https://paisoltechnology.com/, https://hashhorizon.in/, https://moqa.studio/, https://www.fractional.ai/, https://itamih.com/, https://thefrontierlabs.dev/, https://aiagentscafe.com/
