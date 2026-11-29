# Competitor research: AI product studios and engineering firms (2026-11-27)

Input for Phase 3 (positioning, IA) and Phase 4 (design). Read-only research. Every claim cites the page it came from. "Not found" means I looked and couldn't verify it; nothing is estimated.

**Method.** I scraped each competitor's homepage with Firecrawl (`markdown,links,branding`). The `branding` format returns the computed palette, fonts and button styles. I then scraped one level deeper: case studies, blog index, how-we-work, pricing and product pages. Schema types come from `application/ld+json` blocks in the raw homepage HTML (curl, 2026-11-27). Fonts and hex values come from Firecrawl branding plus the CSS in that HTML. Offices come from each firm's contact or about page, or its LinkedIn page. Where a homepage count-up animation scraped as garbage (for example Devsinc's "114+ years"), I left the number out.

**Not covered.** Motion was checked only where the scraped DOM showed it, such as "Pause logos" controls, a "Replay" button or count-up artifacts. There was no video capture. Leanware was dropped because Cloudflare blocked the scrape. Netguru, STX Next and Uptech were screened and dropped: their homepages lead with general software development, not production AI (netguru.com: "Software Development Company"; stxnext.com: "AI/ML, Data, and AI-Augmented Software Development Company"; uptech.team: "Custom Software Development Company"; titles from raw HTML). Systems Ltd was dropped: it sells enterprise transformation at listed-company scale ("Enabling a digital tomorrow", systemsltd.com title).

---

## 1. The competitor set

| # | Firm | Why it competes with QentrixAI |
|---|---|---|
| 1 | **Vstorm** (Wrocław) | It's the closest match. It builds agentic AI, RAG, MCP and evals, sells "sovereign by design", and runs its own product (AgenticOS). It has US, EU and Saudi clients. https://vstorm.co/ |
| 2 | **Markovate** | It says "We run our own AI products", which is our claim. It also runs 4–6 week pilots and builds document and drawing AI. https://markovate.com/ |
| 3 | **Tribe AI** (NY, SF, Lisbon) | It's the US benchmark for "AI that ships to production" with forward-deployed engineers. https://www.tribe.ai/ |
| 4 | **deepsense.ai** | It covers the same service set: agents, enterprise RAG, LLM evaluation, MLOps, computer vision and edge. It sells to the US and EU and promises "built for internal ownership". https://deepsense.ai/ |
| 5 | **LeewayHertz** (part of The Hackett Group) | It's an AI development company with its own platform (ZBrain) and NDA-first selling, and it sells to US enterprises and startups. https://www.leewayhertz.com/ |
| 6 | **Azumo** | It sells "the software development company for AI" to US buyers with published prices. It's the price anchor buyers will compare against. https://azumo.com/ |
| 7 | **10Clouds** (Poland) | It builds agentic AI with a "what you receive" delivery method and its own agent platform (AIConsole). It now focuses on financial services. https://10clouds.com/ |
| 8 | **Neurons Lab** | It builds custom agents from pilot to production for regulated buyers, with forward-deployed engineers. It's financial-services-only. https://neurons-lab.com/ |
| 9 | **Tkxel** (Reston VA + Lahore) 🇵🇰 | It has the same cost structure as us (US entity, Lahore delivery, Saudi office) and an "AI-native" pitch. https://tkxel.com/ |
| 10 | **Devsinc** (Lahore HQ, US/UAE/KSA) 🇵🇰 | It pitches "AI native teams", lists its own products, and has offices in Lahore and the Gulf. https://devsinc.com/ |
| 11 | **Arbisoft** (Lahore base, Plano TX, Riyadh, Doha) 🇵🇰 | It runs a venture studio and says "We Run Them Ourselves". It's Lahore-based and sells to the US and the Gulf. https://arbisoft.com/ |
| 12 | **10Pearls** (Vienna VA HQ, Karachi/Lahore/Islamabad, Riyadh) 🇵🇰 | It sells an "AI-Native Global Digital Engineering Partner" pitch to the US and KSA from Pakistani delivery centres. https://10pearls.com/ |

Pakistan offices are verified on each firm's own page. Tkxel lists Lahore, Reston, Dammam and Lisbon at https://tkxel.com/contact-us/. Devsinc gives "Lahore Head Office", San Jose, Dubai and Al Khobar at https://www.devsinc.com/contact-devsinc and https://devsinc.com/about-us/. Arbisoft says "Our engineering base is in Lahore" and lists Plano, Berlin, Riyadh, Doha and Karachi at https://arbisoft.com/about and https://arbisoft.com/. 10Pearls lists a Washington DC HQ plus Karachi, Lahore, Islamabad and Riyadh at http://10pearls.com/locations.

---

## 2. Profiles

### 2.1 Vstorm — https://vstorm.co/
- **Positioning (own words):** "Applied agentic AI engineering, sovereign by design." (meta description). H1: "Agentic AI Development Company". Sub: "Through the TriStorm methodology, we take one real workflow from strategy to a live system your team owns. Sovereign by design." (https://vstorm.co/)
- **Ideal customer:** "Trusted by mid-market and enterprise teams in Europe and the US." (homepage). Gulf work is listed too: "Saudi Arabia, Government, Public Sector — 13 Amanas unified Arabic reporting" and an "EN + AR" agent for ARIJ (https://vstorm.co/how-we-work/).
- **Proof:**
  - Named clients with before/after metrics: Mixam "~20% → ~40% conversion", Synera "2 hrs → 3 min", Schmitt-Thompson "42% → 98%".
  - Named testimonials (Lucian Puca, Mixam; Nabil al-Masri, ARIJ).
  - Awards: AAIF "Open Agentic AI Innovation Award" 2026 and "Deloitte Technology Fast 50 Central Europe Laureate 2024".
  - Partnerships: "OpenAI Select Partner", "Anthropic Claude Certified Services Partner", "Pydantic implementation partner".
  - Open source: "33 public repositories".
  - Mentions "enterprises like Mercedes" and "50+ workflows agentified". (https://vstorm.co/)
- **CTAs:** primary "Talk to us"; secondary "Talk to our bot". The nav has "Contact us". The How-we-work page uses "Book a discovery call" and "See the process". (https://vstorm.co/, https://vstorm.co/how-we-work/)
- **Engagement / pricing:** TriStorm has three phases (Strategize → Build → Transform) with "documented go/no-go gates". There are three service lines: "Agentic AI engineering", "Stalled pilot recovery" and "Engineering-led advisory". No public prices. The AgenticOS demo UI shows "Budget €100 per month" per agent, which is a model-spend cap, not a fee. (https://vstorm.co/how-we-work/, https://vstorm.co/agenticos/)
- **Palette / mood:** light. Background #FAFBFD, ink #0A0F1A, body #5A5F6E, one red accent #FB3640, pill buttons (radius 9999px), per Firecrawl branding. Clean, engineered, a little "dev-tool".
- **Type:** Inter (Firecrawl branding; CSS uses `var(--font-display)`).
- **Motion:** auto-scrolling logo and quote strip with a "Pause logos" control (homepage DOM).
- **Content depth:**
  - 16 service pages plus AgenticOS in the mega-menu.
  - 24 unique case-study URLs on https://vstorm.co/case-studies/.
  - Resources hub: blog, open source, ebooks, videos, events, tools, AI glossary, papers.
  - Last 3 posts: Nov 25, Nov 24 and Nov 20, 2026 (https://vstorm.co/ai-blog-news/).
- **Schema:** Organization, WebSite, WebPage, Service, OfferCatalog, Person, ContactPoint, PostalAddress, ImageObject, PropertyValue, QuantitativeValue.
- **Section names:** "Case studies", "How we work", "Solutions → Use cases", "AgenticOS" (product), "Open source".

### 2.2 Markovate — https://markovate.com/
- **Positioning:** H1 "Intelligence, Engineered for Impact." Meta: "custom AI development company building AI agents, LLM apps and drawing intelligence that automate enterprise workflows."
- **Ideal customer:** enterprises in manufacturing, construction, healthcare, insurance and real estate (homepage case tiles and the solutions nav).
- **Proof:**
  - Metrics on case tiles: "70% Faster BOM Extraction", "90% Accuracy in Construction Takeoffs", "40% Faster Medical Claim Processing".
  - Named testimonials: "Jason Porter, COO, MPP Innovation" and "David V., CEO, CodmanAI".
  - Certifications: "ISO 9001:2015 & ISO/IEC 27001:2022".
  - Stats: "300+ Projects Delivered" and "20+ Years of AI Experience". (https://markovate.com/)
- **CTAs:** "Book a Consultation" (the final band reads "Book a Strategy Call to Make Your Workflows AI-Powered"). On the product: "Request a Demo".
- **Engagement / pricing:** "Focused Pilot in 4–6 Weeks", plus "Forward Deployed Engineers" as a service. The FAQ says "Every project is scoped… After a discovery call you get a written scope and estimate." No public prices.
- **Own products (overlaps our claim):** the Why-us block says "4. We run our own AI products. We build and operate the Drawing Intelligence Platform ourselves". The product is labelled "Featured Product | Powered by CADIAM™", "AI Blueprint Classifier". (https://markovate.com/)
- **Palette / mood:** dark. Background #060606, white text, blues #0056A7, #1863DC and #2EA3F2 (branding), plus some #6714CC purple in the CSS. Standard "dark tech" look.
- **Type:** Nunito Sans, Graphik, Open Sans.
- **Motion:** product animation with a "↻ Replay" control.
- **Content depth:**
  - 7 service blocks on the homepage.
  - At least 14 case studies on https://markovate.com/work/ ("AI Solutions We've Engineered Across Industries").
  - Last 3 posts: Nov 22, Nov 9 and Oct 22, 2026 (https://markovate.com/blog/).
  - Has a free tool: "openai-llm-api-pricing-calculator".
- **Schema:** Organization, LocalBusiness, WebSite, FAQPage, Question, Answer, SoftwareApplication, OfferCatalog, Person, PostalAddress.
- **Section names:** "Work", "Featured Product", "Our Blogs".

### 2.3 Tribe AI — https://www.tribe.ai/
- **Positioning:** "AI that ships, scales, and compounds." / "We embed. We build. We don't stop until it's in production." / "Tribe takes enterprise AI from ambition to production." (homepage, meta)
- **Ideal customer:** large enterprises. "We work on the hardest AI problems for the largest enterprises in the world." (https://www.tribe.ai/case-studies). Its suggested-prompt links ask "What does Tribe AI do for Fortune 1000 enterprises?" (homepage).
- **Proof:**
  - Named case studies: Galley, Kyruus Health, Sumo Logic and MyFitnessPal, with time metrics such as "from hours to under a minute".
  - Anonymised consulting-firm cases with metrics ("3-5 days to under 6 hours").
  - Compliance: "SOC 2 Type II certified, Microsoft SSPA compliant".
  - "Deep partnerships with the frontier" labs, and news of joining "Google Cloud's Gemini Enterprise for Legal and Financial Services". (https://www.tribe.ai/, /case-studies)
- **CTAs:** "Start a conversation" is the only primary CTA, repeated in hero, nav and footer. Secondary: "View all insights", "Join us".
- **Engagement:** "Map → Build → Activate", with "forward-deployed engineers who own the problem end to end". No pricing found.
- **Palette / mood:** light, warm, editorial. Background #FAFAF8, ink #06141B, warm greige #C7BDB2, cyan accent #0A99C3 (branding), and an orange #FF7C0F in the HTML. 6px radius. The "quiet luxury off-white" lane.
- **Type:** custom "Tribe Sans" (body) and "Tribe Serif" (headings).
- **Motion:** not found in scrape.
- **Content depth:**
  - Very lean: the nav is About, Insights, Newsroom, Careers. No service pages.
  - 7 case studies.
  - Last 3 posts: Nov 11, Sep 23 and Aug 25, 2026 (homepage "Notes from the field").
- **Schema:** none found (no ld+json in raw HTML).
- **AEO tactic worth noting:** an "Ask an AI about Tribe" footer with prefilled ChatGPT, Claude, Perplexity, Gemini and Grok links.
- **Section names:** "Work" (eyebrow on /case-studies), "Insights", "Notes from the field", "In the news".

### 2.4 deepsense.ai — https://deepsense.ai/
- **Positioning:** H1 "Empowering Clients to Unlock the Full Potential of AI". Sub: "We design, build, and operationalize AI agents, enterprise knowledge systems, and AI infrastructure – integrated with core data, evaluated against business requirements, and built for internal ownership."
- **Ideal customer:** enterprises in pharma, healthcare, financial and insurance, private equity, manufacturing, and software.
- **Proof:**
  - "180 commercial AI projects", "108 AI experts", "10 years".
  - Named testimonials: Brian S. Raymond (Founder & CEO, Unstructured) and Kostis Manolitzas (Sky).
  - Metric case studies ("84% Response Quality Rate", "96.3% Average GPU Utilization").
  - Partner logos and "Open-source" (/rd-hub/).
- **CTAs:** "Discuss Your AI Program" / "Explore Case Studies".
- **Engagement:** "Move from uncertainty to an executable program". One case is "a 6-week AI Advisory project" (homepage). No pricing.
- **Palette / mood:** light. White, #1A1A1A, blue #1B54FF, navy #12217C, square buttons (radius 0). Corporate.
- **Type:** Outfit + Source Serif 4.
- **Motion:** not found.
- **Content depth:**
  - About 100 unique /case-studies/ URLs linked from https://deepsense.ai/case-studies/.
  - Industry hubs.
  - Last 3 posts: 18 Nov, 2 Nov and 29 Oct 2026 (https://deepsense.ai/blog/).
- **Schema:** Organization, WebSite, WebPage, BreadcrumbList, Person, SearchAction, ImageObject.
- **Section names:** "Case Studies", "View Our Projects", "Showcasing Our State-of-the-Practice", "Open-source".

### 2.5 LeewayHertz — https://www.leewayhertz.com/
- **Positioning:** H1 "AI development company enabling innovation and rapid development". "We build cutting-edge AI solutions for startups and enterprises."
- **Ideal customer:** startups to Fortune 500.
- **Proof:**
  - News: "The Hackett Group Announces Strategic Acquisition of… LeewayHertz®".
  - "Named Among Top AI Consulting Firms by Forbes".
  - "Representative Vendor in Gartner's 2024 Hype Cycle".
  - Named-executive testimonials, mostly about mobile apps.
  - Case studies mix AI with old non-AI work ("World's First IoT-enabled Chai-Maker").
- **CTAs:** "Get in touch". The form promises "We will send you an NDA before we talk."
- **Engagement:** "Dedicated Development Team", "Team Extension", "Project-based Model". No prices.
- **Palette / mood:** light. White, blue #1B54F8, #2EA3F2, grey text #565662, orange #F26A21. WordPress/Divi template look.
- **Type:** Open Sans, Georgia, Roboto.
- **Content depth:**
  - 11 items on https://www.leewayhertz.com/case-studies/.
  - Large SEO library of "AI in X" articles (https://www.leewayhertz.com/insights/).
  - Post dates not shown on the index: **not found**.
- **Schema:** WebSite, WebPage, BreadcrumbList, SearchAction only. No Organization.
- **Section names:** "Our Work" (which includes the **ZBrain®** "governance-first agentic AI platform") and "Insights".

### 2.6 Azumo — https://azumo.com/
- **Positioning:** H1 "The Software Development Company for AI". "Get More Velocity. Get More Value. Get More Sleep." / "We design, build, and staff AI driven web, mobile and data solutions. SOC 2 compliant. U.S. time zone aligned."
- **Ideal customer:** US companies, "startups to the Fortune 500". The model is nearshore.
- **Proof:** "SOC 2 Certified", "4.9 stars on Clutch", and a named timeline: Twitter 2016, Meta 2020, Omnicom 2023, Centegix 2025.
- **CTAs:** "Book a Call" / "See Pricing".
- **Pricing (public):** "Software and AI development at $499–$899 per Delivery Unit" (https://azumo.com/get-pricing).
- **Palette / mood:** light. White, pure blue #0000FF, ink #101828. Utilitarian.
- **Type:** Cerebri Sans Pro.
- **Content depth:**
  - 6 service lines, including game development and staff augmentation.
  - Last posts: Nov 4, 2026 (three that day) and Oct 29, 2026 (https://azumo.com/insights).
- **Schema:** Service, OfferCatalog, Offer, FAQPage, ContactPoint, PostalAddress.
- **Section names:** "AI Case Studies", "Portfolio / Satisfied Clients", "Tools".

### 2.7 10Clouds — https://10clouds.com/
- **Positioning:** H1 "We help build agentic financial institutions". "From credit automation to agentic commerce, we deliver production-ready AI for banks, insurers and fintechs."
- **Proof:**
  - "4.9/5 Clutch rating", "2009 Building software since", "120+ AI deployments", "72 NPS".
  - "#1 from Poland in Deloitte's Companies to Watch".
  - "Select partner in the Claude Partner Network Services Track", "Mastercard Start Path", PZU.
  - 8 named testimonials.
- **CTAs:** "Get in touch" / "Discuss your process" / "Explore the work".
- **Engagement:** four stages, each listing "What you receive", for example "A prioritised use case, process map, evidence sources, risks and evaluation criteria" (https://10clouds.com/how-we-work). Productised as "Packaged offer: Credit Process". No prices.
- **Palette / mood:** light. Navy #081735, deep teal #29555E, mint #D3E3D8. Calm and financial.
- **Type:** Fustat.
- **Motion:** testimonial carousel with a "Pause stories" control.
- **Content depth:**
  - About 28 case-study slugs linked from the homepage.
  - Post dates not shown on the blog index: **not found** (https://10clouds.com/blog).
- **Schema:** Organization, ProfessionalService, AggregateRating, PostalAddress.
- **Section names:** "Our impact", "Case studies", "AI Labs" (R&D unit, https://10clouds.com/ai-labs), "AIConsole, our agent platform", "Packaged offer".

### 2.8 Neurons Lab — https://neurons-lab.com/
- **Positioning:** H1 "Agentic AI Adoption for Financial Services". Meta: "helps financial institutions move from AI-curious to AI-enabled… AI training programs and custom AI agents designed for regulated environments — from pilot to production".
- **Proof:** named case studies for HSBC ("aligns 50+ senior leaders") and Visa ("9+ markets"), "AWS AI Competency in the Agentic AI Category", and "OpenAI Select Partner 2026" (homepage, /articles).
- **CTAs:** "Get in touch" / "Book an intro call".
- **Engagement:** Discovery → Pilot → Production → Expansion, with forward-deployed engineers and training tracks (https://neurons-lab.com/howwework). No prices.
- **Palette / mood:** light, black on white with electric blue #0038FF. Swiss-editorial.
- **Type:** Neue Haas Grotesk Display Pro + Reckless Neue (serif).
- **Content depth:** last 3 articles 2026-10-28, 2026-09-28 and 2026-09-06 (https://neurons-lab.com/articles).
- **Schema:** WebSite, WebPage, BreadcrumbList only.
- **Section names:** "Cases" / "Customer Success Stories".

### 2.9 Tkxel 🇵🇰 — https://tkxel.com/
- **Positioning:** title "AI-Native Technology Partner for Growing Businesses". H1 "Reimagine your business with AI." LinkedIn: "We don't just advise on AI, we build it."
- **Proof:**
  - Named case: "driving 25% faster sales for Signal".
  - Metrics tiles ("50% faster discovery…").
  - Inc. 5000 and TITAN Platinum AI & Automation (LinkedIn).
  - Testimonials from ABB and Knowles (https://tkxel.com/contact-us/).
- **CTAs:** "Explore AI services" / "Let's talk" / "See our work in AI".
- **Engagement / pricing signals:** "Dedicated team", "Fixed-price", "Hybrid delivery", "Offshore development center", and "Cut engineering costs by 2–4x with a dedicated offshore team" (https://tkxel.com/engagement-models/). Also sells "AI Pods".
- **Palette / mood:** light. White, blue #0755E9, near-black #020816, lime #E4FFAD.
- **Type:** Plus Jakarta Sans + IBM Plex Mono.
- **Content depth:**
  - About 69 service and solution URLs linked from the homepage.
  - Webinars, podcast, white papers.
  - Last posts: 2026-11-23, 2026-11-10 and Aug 12, 2026 (https://tkxel.com/blogs/).
- **Schema:** Organization, WebSite, WebPage, Product, AggregateRating, Brand, VideoObject, Person.
- **Section names:** "Our customers" (case studies live at /our-customers/), "AI Agents, Workflows & Agentic OS".

### 2.10 Devsinc 🇵🇰 — https://devsinc.com/
- **Positioning:** "AI native teams. Enterprise outcomes, shipped today." / "We pair AI-native engineering with enterprise delivery discipline to ship outcomes, not just software."
- **Proof:** named clients in press releases (IGI Insurance, Packages Group), "ISO 9001:2015", "ISO/IEC 27001", "Clutch Global 2026", and "1,200+ Global experts", "23+ Countries supported" (https://devsinc.com/about-us/).
- **CTAs:** "Talk to an Expert" / "Read all case studies".
- **Engagement:** a "Buy outcomes" vs "Buy capacity" comparison that claims work is "Priced and measured against the business outcome" (homepage). No public prices.
- **Palette / mood:** light. Teal #18BCB7, deep ink #051824.
- **Type:** DM Sans + Hikasami. Built on Astro.
- **Content depth:** blog has one dated post found, Aug 24, 2026. Last 3: **not found** (https://devsinc.com/blog).
- **Schema:** Organization, WebSite, Person, QuantitativeValue.
- **Section names:** "Products". Its page "Where Our Culture of Innovation Ships Its Own Products" lists Voosha, UnumPay and "Twelve apps we ship on the Shopify App Store" (https://devsinc.com/products).

### 2.11 Arbisoft 🇵🇰 — https://arbisoft.com/
- **Positioning:** H1 "Engineering Software Solutions Since 2007". "design-led thinking, open-source expertise, and AI-accelerated engineering."
- **Proof:**
  - Named clients and testimonials: Paul English (Co-Founder, KAYAK), Ed Zarecor (edX). Logos include Careem, The World Bank and MIT.
  - "3000+ Pull Requests" to Open edX.
  - "Clutch 4.9/5", ISO 9001, ISO 27701 (https://arbisoft.com/about, https://arbisoft.com/contact).
- **CTAs:** "Book a Free Discovery Call" / "Get a Free Consultation". "Request NDA: We'll send a mutual NDA before the discovery call."
- **Pricing signal:** the contact form budget field starts at "Less than USD 50,000" and goes up to "Above USD 500,000". Engagements start with "a scoped discovery period — typically two to four weeks" (https://arbisoft.com/about).
- **Own products:** "We Build Products. We Back Them. We Run Them Ourselves… operate them long after launch" (Edly, ilmX, Schoolgram; https://arbisoft.com/about/venture-studio).
- **Palette / mood:** light. Blue #0A76DB, navy #05193B, orange #F37224.
- **Type:** Inter + Nunito.
- **Motion:** count-up stats (scraped as "19+0+").
- **Content depth:** last 3 posts Nov 23, Nov 20 and Nov 18, 2026 (https://arbisoft.com/blogs).
- **Schema:** the richest in the set. Organization, WebSite, WebPage, Service, OfferCatalog, BreadcrumbList, Brand, EducationalOccupationalCredential and more.
- **Section names:** "Success Stories", "Venture Studio ('We build for ourselves')", "Insights".

### 2.12 10Pearls 🇵🇰 — https://10pearls.com/
- **Positioning:** title "AI-Native Software Development Company". H1 "AI-Native Global Digital Engineering Partner".
- **Proof:** awards (Financial Times fastest-growing 2022, EY Entrepreneur of the Year, NVTC AI 50) and portfolio case studies (https://10pearls.com/casestudies/).
- **CTAs:** "LET'S CONNECT" / "LEARN MORE".
- **Engagement:** "10Pearls ValuePath for AI-Native Transformation" and managed services. No prices.
- **Palette / mood:** light. Primary #6366F1 (Firecrawl branding; this is Tailwind's default `indigo-500`), lime #D4FF27, black.
- **Type:** Figtree.
- **Content depth:** the blog index shows no dates. Image upload paths put the two newest posts in 2026/11 and the next ones in 2026/10 (https://10pearls.com/news-insights/). Exact dates: **not found**.
- **Schema:** Organization, Service, OfferCatalog, WebPage.
- **Section names:** "Case studies", "Portfolio", "10Pearls Labs". The Labs page is NFT galleries, metaverse marketplaces and a crypto vault, which reads dated (https://10pearls.com/10pearls-labs/).

---

## 3. Matrix

| Firm | Lead message (short) | Proof type | Primary CTA | Pricing signal | Base / accent | Display + text type | Schema richness | "Own software" label |
|---|---|---|---|---|---|---|---|---|
| Vstorm | Agentic, sovereign, you own it | Named clients + metrics, awards, OSS, lab partnerships | Talk to us | None (gated phases) | Light / red #FB3640 | Inter | High | AgenticOS (in Solutions), Open source |
| Markovate | Engineered intelligence | Metrics, named quotes, ISO | Book a Consultation | 4–6 wk pilot, scoped | **Dark** / blue #1863DC | Nunito Sans, Graphik | High (FAQ, SoftwareApplication) | Featured Product |
| Tribe AI | Ships, scales, compounds | Named enterprise cases, SOC 2 | Start a conversation | None | Warm off-white / cyan #0A99C3 | Tribe Serif + Tribe Sans | None | (none) |
| deepsense.ai | Operationalised AI, owned internally | 180 projects, named quotes | Discuss Your AI Program | 6-wk advisory example | Light / blue #1B54FF | Outfit + Source Serif 4 | Medium | Open-source (R&D hub) |
| LeewayHertz | AI development company | Forbes, Gartner, acquisition | Get in touch | 3 engagement models | Light / blue #1B54F8 | Open Sans | Low | ZBrain under "Our Work" |
| Azumo | Software company for AI | SOC 2, Clutch 4.9 | Book a Call | **$499–$899 / Delivery Unit** | Light / blue #0000FF | Cerebri Sans | Medium (FAQ) | (none) |
| 10Clouds | Agentic financial institutions | Clutch, NPS, Deloitte, Anthropic | Get in touch | Packaged offers | Light / teal #29555E | Fustat | Medium | AI Labs, AIConsole |
| Neurons Lab | Agentic AI for FS | HSBC, Visa, AWS | Get in touch | None | Light / blue #0038FF | Neue Haas + Reckless | Low | (none) |
| Tkxel 🇵🇰 | AI-native partner | Named case, Inc. 5000 | Let's talk | 2–4× cheaper, fixed-price, ODC | Light / blue #0755E9 | Plus Jakarta + IBM Plex Mono | High | Agentic OS (service) |
| Devsinc 🇵🇰 | AI-native teams, outcomes | ISO, Clutch, headcount | Talk to an Expert | "Priced against outcome" | Light / teal #18BCB7 | DM Sans | Low | **Products** |
| Arbisoft 🇵🇰 | Engineering since 2007 | KAYAK, edX, OSS, Clutch | Book a Free Discovery Call | Budget field from <$50k | Light / blue #0A76DB | Inter + Nunito | Highest | **Venture Studio** |
| 10Pearls 🇵🇰 | AI-native engineering partner | Awards | LET'S CONNECT | None | Light / indigo #6366F1 | Figtree | Medium | 10Pearls Labs |

---

## 4. Gaps we can own

### Per competitor

| Competitor | What they own | Where QentrixAI can be different |
|---|---|---|
| Vstorm | "Sovereign by design", OSS credibility, TriStorm gates, metrics on named clients, Arabic/KSA work | Don't lead with "sovereign"; Vstorm owns the word in the EU. Lead with **operating our own products** (their one product is a framework) and with **inference cost**, which they bury as "Performance Optimization". Match their gate-based process, but name the handover artifacts. |
| Markovate | "We run our own AI products" and a 4–6 week pilot. **This is our claim, said first.** | They run one vertical product (drawings). We run several across voice, meetings, sales and documents. Show breadth *and* depth: live status, what broke, what it costs to run. Don't use their phrasing. |
| Tribe AI | Enterprise trust, minimal design, forward-deployed engineers | Tribe sells to the Fortune 1000 with no service pages or schema. We can win the mid-market and founder buyer with specific capability pages and a fixed-scope MVP. Borrow the "Ask an AI about us" idea for AEO. |
| deepsense.ai | Volume of proof (about 100 cases), research pedigree | We can't win on volume. Win on depth: fewer, deeper write-ups of systems we run, plus eval and handover packs. |
| LeewayHertz | SEO volume, a big-parent brand | Their homepage reads as generic and template-driven (Divi, "cutting-edge", old mobile-app testimonials). A clear, current, senior voice beats it. |
| Azumo | Public pricing, US time zone | The only firm with public prices. We can publish what a 6-week MVP includes and a starting price or range (**owner decision**). |
| 10Clouds | "What you receive" per stage | Good pattern to match. We can go further and name the exact artifacts: eval suite, runbook, cost dashboard, code ownership. |
| Neurons Lab | FS-only focus, training | We serve more verticals. Their single focus makes them sharper there; don't fight them in banking. |
| Tkxel 🇵🇰 | "2–4× cheaper" offshore message, many services | Same cost base as us. Don't sell on cost. Sell on senior, small, product-operating teams vs headcount pools (Tkxel lists 1,419 employees on LinkedIn). |
| Devsinc 🇵🇰 | "Products" page, Gulf offices, ISO | Their products are Shopify apps and marketplaces. **None are AI systems in production**, so our product section is the stronger proof if it shows AI-specific operation. |
| Arbisoft 🇵🇰 | "We Run Them Ourselves" venture studio, Open edX OSS, Gulf offices | Their run-it-ourselves proof is edtech, not AI. Ours is AI-native. Their budget dropdown (<$50k floor) is a useful pattern for qualification. |
| 10Pearls 🇵🇰 | Big US HQ brand, KSA office | Its "Labs" is NFT and metaverse work. We look current where they look dated. |

### Overall: three gaps worth owning
1. **Evidence from systems we run ourselves, not client numbers.** Five firms say they run their own software (Markovate, Arbisoft, Devsinc, Vstorm, LeewayHertz). None shows how its AI products actually behave in production: latency, eval pass rates, cost per task, incidents, model swaps. QentrixAI can't publish client outcome numbers (NDA), but it can publish its *own* products' operating data. That's a proof type nobody in this set uses, and it fits the "eval-first" pillar.
2. **Inference cost engineering as a headline.** It appears only as a side item: Vstorm's "Performance Optimization: Faster, cheaper, more accurate", deepsense's GPU-utilisation case, Tkxel's FinOps webinar and Markovate's LLM pricing calculator. Nobody leads with "we make it cheap to run". For CFO-adjacent buyers in the US, EU and Gulf, cost per conversation or per document is a sharp, checkable promise.
3. **A named, fixed-scope engagement with a published handover.** Only Azumo publishes prices. Only 10Clouds lists deliverables per stage. Markovate (4–6 weeks) and Arbisoft (2–4 week discovery) give timeframes. A "6-week MVP" page listing exactly what ships (code in your repo, eval suite, runbook, cost dashboard, model-swap plan) and how to start would be the most concrete offer in the set.

**Not differentiators.** Don't lead with these:
- **"US entity + Lahore delivery."** Tkxel, Devsinc, Arbisoft and 10Pearls all have exactly that, plus Gulf offices.
- **"Production, not demos."** Tribe, Markovate, Vstorm, Neurons Lab and Devsinc all say it.
- **"Forward-deployed engineers."** Tribe, Markovate and Neurons Lab all say it.
- **"You own the code."** Vstorm and deepsense both say it.
- **"Sovereign."** Vstorm owns it.

These are table stakes. Say them once, as facts, not as the headline.

**Constraints to handle honestly.** With only three nameable clients (TriggerX, Grow9X, TechForge) and no outcome numbers, we can't match Vstorm, Markovate or deepsense on metric case studies. Use our own products' operating data for metrics. Use the three named clients for testimonials and logos only if they agree. Keep NDA cases framed by problem, system and artifact rather than results. Most competitors show named people (Tribe and deepsense quote founders; Devsinc lists its leadership). With no named people, a "team" section is weak; let real systems carry the trust instead.

---

## 5. Visual landscape

Data is the 12 homepages above (Firecrawl branding plus CSS). See also `research/brand-landscape.md`.

**Overused (avoid):**
- **Saturated corporate blue as the brand colour: 7 of 12.** deepsense #1B54FF, LeewayHertz #1B54F8, Markovate #1863DC, Azumo #0000FF, Neurons Lab #0038FF, Tkxel #0755E9, Arbisoft #0A76DB. 10Pearls uses Tailwind `indigo-500` #6366F1.
- **Light white base: 11 of 12.** Only Markovate is dark, and it's generic near-black with blue.
- **Neutral geometric or grotesk sans for everything.** Inter (Vstorm, Arbisoft), Outfit, Figtree, DM Sans, Plus Jakarta Sans, Nunito/Nunito Sans, Open Sans, Fustat, Cerebri.
- **Count-up stat strips, logo marquees and auto-advancing testimonial carousels.** Vstorm "Pause logos", 10Clouds "Pause stories", Arbisoft count-ups.
- **Partner-badge proof.** "OpenAI Select", "Anthropic partner", "AWS competency" appear on Vstorm, 10Clouds, Neurons Lab and Tkxel. It's becoming wallpaper.
- **Warm off-white editorial (Tribe).** It's elegant, but it's the "quiet luxury" lane the brand-landscape research already flags as crowded.

**Under-used (room to own):**
- **Red, vermillion and other warm signal accents.** Only Vstorm uses one (#FB3640). Ochre, amber and copper: none.
- **Deep greens and teals as a base, not an accent.** 10Clouds and Devsinc use teal only as accent or mint. No one uses a dark green or petrol base.
- **Monospace as a voice.** Only Tkxel loads IBM Plex Mono. Monospace for metrics, trace or log snippets and product status would read as an engineering studio and stay rare.
- **Editorial serif display.** Only Tribe (custom), deepsense (Source Serif 4) and Neurons Lab (Reckless Neue) use one.
- **Real product UI as the hero visual.** Only Vstorm's AgenticOS page and Markovate's product block show product UI. No one shows live operating telemetry.

---

## 6. What to call the section for software we built and run ourselves

### What others use

| Company | Label | Source |
|---|---|---|
| Devsinc | **"Products"** ("Where Our Culture of Innovation Ships Its Own Products") | https://devsinc.com/products |
| Arbisoft | **"Venture Studio"** ("We build for ourselves"; "We Run Them Ourselves") | https://arbisoft.com/about/venture-studio |
| Markovate | **"Featured Product"** on the home page; why-us item "We run our own AI products" | https://markovate.com/ |
| Vstorm | Product name as nav item (**"AgenticOS"**) under Solutions, plus **"Open source"** | https://vstorm.co/agenticos/ |
| LeewayHertz | Folded into **"Our Work"** (ZBrain®) | https://www.leewayhertz.com/ |
| 10Clouds | **"AI Labs"** (R&D unit) + "AIConsole, our agent platform" | https://10clouds.com/ai-labs |
| 10Pearls | **"10Pearls Labs"** (experiments: NFT, metaverse) | https://10pearls.com/10pearls-labs/ |
| Tribe, Azumo, Neurons Lab, deepsense | No own-product section (deepsense has "Open-source") | homepages |
| 37signals | No section. Products are the brand ("designed, built, and backed by 37signals, the people behind HEY and Fizzy") | https://basecamp.com/ |
| Pioneer Square Labs | **"Studio"**, **"Ventures"**, **"Companies"** | https://psl.com/ |
| Fractal | **"Products"** (fractal.ai/products/cogentiq) and "suite of businesses" | https://fractal.ai/about-us/media/fractal-launches-cogentiq-an-agentic-ai-platform-to-drive-enterprise-performance/ |
| Qure.ai | **"Products"** | https://www.qure.ai/about-us |
| ustwo | Only **"Work"** today (client work) | https://ustwo.com/ |
| thoughtbot | **"Case Studies"** + **"Open Source"** | https://thoughtbot.com/ |

### What these labels signal
- **"Labs"** reads as experiments, not production. 10Pearls Labs is NFT and metaverse work; 10Clouds AI Labs is R&D. That's the opposite of what we want to prove.
- **"Ventures" / "Studio" / "Companies"** read as investing and spinouts (PSL, Arbisoft). A buyer may wonder whether we're distracted from client work.
- **"Work"** is already the conventional label for client case studies (Tribe, Markovate, ustwo). Using it for our products would blur two kinds of proof.
- **"Products"** is the plainest and most searchable label, used by Devsinc, Fractal and Qure.ai. Its weakness is that it doesn't say *we run them*, and a buyer may assume they're for sale.

### Recommendation (pick one; owner decides)
1. **"Products" in the nav, with the section H2 "Running in production" (or "Products we run").** Keep the `/products` URL (the keep-URLs decision stands). The nav label stays plain and searchable, and the heading makes the claim. Markovate and Arbisoft *say* they run their products; we'd show it with status, stack and operating notes on each product page. **Recommended.**
2. **"In production"** as the nav label itself, with `/products` unchanged underneath. It's the most distinctive option and says exactly what's different. The risk is that it's less obvious as a nav term, so test whether first-time visitors understand it.
3. **"Built by us"** as the section eyebrow, if the product set includes things not yet live. It's honest about authorship without claiming operation.

**Avoid:** "Labs", "Ventures", "Studio", "Innovation", and "Our Work" for products.

**Open question for the owner:** are Minutely, NeuroMesh, SalesPire and the others sold to customers, or internal and demo only? If they're sold, "Products" is right. If they only run internally, "In production" or "Built by us" is more honest. Don't claim live operation for any product that isn't live.
