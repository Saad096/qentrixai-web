# Final report: the consultancy redesign (round 3)

Branch `revamp/v2`, 2026-11-29. **Nothing is pushed or deployed.** Every phase is committed (about 20 commits since the audit at `ceea73f`).

## 1. What changed

**Positioning and content**
- **Positioning:** QentrixAI is now "an AI consultancy that also builds", written for owners and senior managers of established businesses in the US, UK and Germany. "Studio", "agency" and "solutions" are gone from the pages, the SEO defaults, `llms.txt` and the share images.
- **Copy:** every page is rewritten in plain US English. UK terms such as "estate agents" and "solicitors" appear only where they name the UK market.
- **Market figures:** every one carries its source and year. Each was checked against the primary source: ifo, JLL, DSIT, RSM, Thomson Reuters, Distribution Strategy Group, Census/Minneapolis Fed, Bitkom, Destatis, S&P Global and the British Chambers of Commerce.
- **Removed:** the three client names and the unverified counts (5+ years, 25+ systems, 12 geographies). The proof strip now holds four checkable facts.
- **Prototypes:** the work section is now called "Prototypes" (URL unchanged). Each prototype is labeled Working demo, Prototype or Concept, with no customers claimed.
- **New industry pages:** Manufacturing, Property and Real Estate, and Construction. Professional Services and Logistics are broadened. No page was removed.
- **Articles:** all 12 on-site articles are rewritten for owners, with every figure sourced or removed. The 11 blog.qentrix-ai.com posts are kept in their own section, "On our blog".

**Design**
- **Theme:** light only. The dark theme and its toggle are removed completely.
- **Header:** a flat masthead on the 1440 grid, with a contact strip above it carrying both phone numbers as `tel:` links. On phones a "Call" button lists both numbers.
- **Model radar:** kept on the home page and on the running-cost page.
  - The empty left column is fixed.
  - Labels are in plain language, prices are per million words, and a sources line shows the check date.
  - The list shows the top two models per tier, with "Show all".
  - On phones it folds behind "Compare AI models".
  - It has proper tab keyboard handling and announces when the shortlist changes.
- **Industry scenes:** four interactive illustrations (Manufacturing, Property, Professional Services, Construction), each labeled "Interactive illustration".
  - Phones and reduced-motion visitors get a still version; the interactive one loads separately on wider screens.
  - Each scene is under 5 KB gzipped.
- **Photos:** one hero photo per page, and no photo on more than 5 routes (the worst was on 28). Three licensed photos were added for the new industries (`docs/assets.md`).
- **Shorter pages:** home at 360 px went from 29,554 to about 15,200 px. Service pages repeat the process and handover blocks once at most, and the footer collapses on phones.

**Booking and forms**
- **Booking:** slots are 13:00–19:00 UTC on weekdays: 8 AM–2 PM New York, 1–7 PM London, 2–8 PM Berlin. They are shown in the visitor's own time zone. The API payload is unchanged.
- **Contact form:** the budget can be given in USD, GBP or EUR. Errors appear under each field and are announced, and focus moves to the first one.

**Technical SEO**
- **Titles and descriptions:** each follows `docs/seo-plan.md`.
- **Schema:**
  - `Organization`: legal name Qentrix, Inc., founded 2026, with both phone numbers as contact points.
  - `Service`: on service and industry pages.
  - `CreativeWork`: for prototypes.
  - `Article`, `FAQPage` and `BreadcrumbList`.
- **Share images:** every page has its own, and the seven hubs have their own design.
- **Sitemap:** all 81 routes, including the new industries.
- **Crawlers:** AI crawlers are allowed.
- **Crawl result:** all 81 URLs pass on the production build: one H1 each, titles of 60 characters or fewer, descriptions of 70–160 characters, canonical URLs, valid JSON-LD, alt text on every image, and no duplicated titles or descriptions.

**Production bug fixed:** `/services/sovereign-ai` was being overwritten in the production build by the generic service template.

## 2. Scores, before and after

Scale 1–10. Before: `docs/audit.md` (2026-11-28). After: independent review round 3 (`docs/review-round-3.md`), scored before the final fix pass, which then cleared all 13 builder defects it raised.

| Criterion | Before | Round 1 | Round 2 | Round 3 |
|---|---|---|---|---|
| Message in 5 s | 5.8 | | | 8.04 |
| Visual hierarchy | 6.8 | | | 7.99 |
| Alignment and spacing | 6.5 | | | 7.99 |
| Type consistency | 6.9 | | | 8.00 |
| Copy originality | 5.5 | | | 7.31 (7.72 without owner items) |
| Content organisation | 6.2 | | | 7.22 (7.46 without owner items) |
| Mobile layout | 6.8 | | | 7.52 |
| Performance | 9.8 | | | 8.00 * |
| Accessibility | 8.9 | | | 8.99 |
| **Overall** | **about 7.0** | **7.5** | **7.88** | **7.89** (7.97 without owner-only deductions) |

\* The performance column isn't comparable across rounds. The later reviewers scored the Lighthouse number (87–89), which is held down by a Speed Index of about 40 s on every route, a trace-clock fault on this machine. The measured values are good: LCP 2.2–2.5 s, TBT 14–48 ms, CLS 0. Lighthouse Accessibility, Best Practices and SEO are 100 on all six measured routes. Re-run Lighthouse on the Vercel preview.

| Page | Before | Round 3 |
|---|---|---|
| Home | 6.1 | 7.89 |
| `/services` | 6.8 | 7.78 |
| Service detail | 6.9 | 7.67 |
| `/industries` | 6.7 | 7.89 |
| Industry detail | 6.8 | 7.78–8.00 |
| `/case-studies` | 7.3 | 8.00 |
| Case study | 7.4 | 7.89 |
| `/products` | 7.0 | 8.00 |
| Prototype | 7.0 | 8.00 |
| `/about` | 6.2 | 7.89 |
| `/blogs` | 6.8 | 7.89 |
| Article | 7.2 | 8.11 |
| `/careers` | 7.6 | 8.11 |
| `/contact` | 7.2 | 8.11 |
| `/book` | 7.2 | 8.11 |
| Privacy / Terms | 7.7 | 7.67 (owner: legal text) |

Most of what still sits below 8 is proof and legal content that only the owner can supply (section 4).

## 3. Keyword map

From `docs/seo-plan.md`; titles, descriptions and H1s are implemented. No search volumes are claimed. Demand evidence is Google autocomplete and competitor pages (method in the plan). Secondary terms such as "custom AI solutions for business" are search phrases to rank for; the site's own copy doesn't describe us that way.

| Page | Primary keyword | Secondary keywords | Intent |
|---|---|---|---|
| `/` | AI consultancy for established businesses | AI consultant for business; AI implementation partner; custom AI solutions for business; AI consultancy UK / US | Commercial |
| `/about` | QentrixAI | Qentrix Inc; AI consultancy Wilmington Delaware; AI engineering team Lahore | Navigational |
| `/contact` | contact AI consultant | AI consultancy contact; talk to an AI consultant | Transactional |
| `/book` | book AI consultation | free AI consultation; AI strategy call | Transactional |
| `/careers` | AI engineer jobs Lahore | AI consultant jobs; remote AI engineering jobs | Navigational |
| `/services` | AI consulting services | AI implementation services; custom AI development for business; AI automation services | Commercial |
| `/services/generative-ai` | custom AI chatbot for business | ChatGPT for business; AI assistant trained on your data; LLM application development | Commercial |
| `/services/agentic-ai` | AI agents for business | AI agent development; AI agents for business processes; AI agent development cost | Commercial |
| `/services/rag-enterprise-search` | AI search for company documents | AI chatbot trained on your data; enterprise search; RAG development company | Commercial |
| `/services/nlp-document-ai` | automate document processing | automate invoice processing; AI data extraction from PDFs; intelligent document processing | Commercial |
| `/services/voice-ai` | AI phone answering for business | AI receptionist; AI voice agent development; AI call answering service | Commercial |
| `/services/computer-vision` | AI visual inspection | AI quality control in manufacturing; computer vision development; camera-based defect detection | Commercial |
| `/services/ai-saas-and-mobile` | AI app development | AI mobile app development; AI software development company; custom AI software | Commercial |
| `/services/ai-mvp-development` | AI proof of concept | AI pilot project; AI MVP development; AI prototype development | Commercial |
| `/services/ai-strategy-consulting` | AI strategy consulting | AI readiness assessment; AI roadmap for business; AI consultant for small business | Commercial |
| `/services/hire-ai-engineers` | hire AI developers | dedicated AI development team; hire AI engineers; AI staff augmentation | Commercial |
| `/services/sovereign-ai` | private AI for business | private LLM for business; on-premise AI; GDPR compliant AI | Commercial |
| `/services/inference-engineering` | reduce AI running costs | LLM cost optimization; AI API costs; cut OpenAI bill | Commercial |
| `/services/cloud-devops-mlops` | AI monitoring and operations | MLOps consulting; LLMOps; AI system monitoring | Commercial |
| `/services/managed-ai-services` | AI support and maintenance | managed AI services; AI managed services provider; AI system maintenance | Commercial |
| `/services/edge-ai` | edge AI development | on-device AI; offline AI for factories; edge AI for IoT | Commercial |
| `/services/model-training` | train AI on your own data | fine-tune LLM on your own data; custom AI model development; custom LLM development | Commercial |
| `/services/data-science-ml` | AI demand forecasting | sales forecasting with AI; predictive analytics consulting; machine learning forecasting | Commercial |
| `/services/responsible-ai` | AI governance for business | EU AI Act compliance; AI policy for companies; AI risk assessment | Commercial |
| `/services/aeo-and-geo` | get cited by ChatGPT | AI search visibility; generative engine optimization; AI visibility audit | Commercial |
| `/services/no-code-automation` | AI workflow automation | workflow automation consultant; n8n consultant; Zapier and Make automation | Commercial |
| `/services/blockchain-web3` | blockchain development company | smart contract development; asset tokenization development; blockchain consulting | Commercial |
| `/case-studies` | AI case studies in business | AI implementation examples; AI consulting case studies | Informational to commercial |
| `/case-studies/multi-agent-ai-platform` | AI automation of back-office work | AI agents back office case study; multi-agent AI example | Informational to commercial |
| `/case-studies/enterprise-document-intelligence` | AI document search case study | RAG case study; AI for regulated document search | Informational to commercial |
| `/case-studies/voice-recruitment-automation` | AI voice screening calls | AI recruitment calls; voice AI case study | Informational to commercial |
| `/case-studies/meeting-intelligence-platform` | AI meeting minutes case study | meeting notes AI case study; AI minutes with approval | Informational to commercial |
| `/case-studies/ai-ivr-platform` | AI call centre IVR replacement | voice AI call centre; replace IVR with AI | Informational to commercial |
| `/case-studies/computer-vision-systems` | on-device face recognition attendance | computer vision case study; edge AI attendance system | Informational to commercial |
| `/products` | AI prototypes | AI demo examples; AI proof of concept examples | Informational |
| `/products/minutely` | AI meeting minutes prototype | AI meeting notes with approval; Minutely | Informational |
| `/products/neuromesh` | AI agent framework | AI agents with approvals and tracing; NeuroMesh | Informational |
| `/products/salespire` | AI sales assistant prototype | AI lead research; SalesPire | Informational |
| `/products/ala` | AI learning assistant with sources | sourced AI answers; ALA | Informational |
| `/products/multiagent-chatbot` | multi-agent AI assistant concept | AI agents sharing context; MultiAgent Chatbot | Informational |
| `/products/documentai` | AI document search prototype | cited answers from documents; DocumentAI | Informational |
| `/products/voxroute` | AI IVR replacement | voice agent call routing; VoxRoute | Informational |
| `/products/voicebot` | realtime voice AI prototype | interruptible voice assistant; Realtime Voice Bot | Informational |
| `/products/medaculous` | AI clinical learning companion | AI for medical study; Medaculous | Informational |
| `/products/nurturhq` | AI call answering and booking | AI receptionist for trades; NurtureHQ | Informational |
| `/products/fintelia` | financial planning workspace | investment planning calculators; Fintelia | Informational |
| `/industries` | AI consulting by industry | AI for manufacturers; AI for property management; AI for professional services firms | Commercial |
| `/industries/manufacturing` | AI consulting for manufacturing | AI for manufacturers; AI quality control in manufacturing; AI for small manufacturers | Commercial |
| `/industries/property-and-real-estate` | AI for property management | AI for property management companies; AI for estate agents; AI receptionist for property management | Commercial |
| `/industries/customer-operations` | AI for customer service | AI phone answering; AI customer support automation | Commercial |
| `/industries/healthcare` | AI consultant for healthcare | AI for medical practices; HIPAA and GDPR AI | Commercial |
| `/industries/financial-services` | AI for financial services firms | AI for wealth management; AI document processing finance | Commercial |
| `/industries/regulated-industries` | AI for regulated industries | compliant AI; AI audit trail | Commercial |
| `/industries/professional-services` | AI for professional services firms | AI consultant for accountants; AI for consulting firms; AI for engineering firms | Commercial |
| `/industries/sales-and-revenue` | AI for sales teams | AI lead generation; AI CRM automation | Commercial |
| `/industries/enterprise-it-and-workforce` | AI for IT and HR teams | AI IT helpdesk; AI for HR processes | Commercial |
| `/industries/consumer-ai` | AI features for consumer apps | AI app for customers; AI personalisation | Commercial |
| `/industries/public-sector` | AI for public sector | AI for local government; AI for councils | Commercial |
| `/industries/agriculture-and-agritech` | AI in agriculture | agritech AI; AI crop and farm data | Commercial |
| `/industries/education-and-learning` | AI for education and training | AI for training providers; AI tutor development | Commercial |
| `/industries/saas-and-platform` | add AI to your software product | AI features for SaaS; AI integration for software companies | Commercial |
| `/industries/ai-automation` | AI business process automation | AI automation for small business; business process automation | Commercial |
| `/industries/legal-tech` | AI for law firms | AI consultant for law firms; AI for solicitors UK; AI contract review | Commercial |
| `/industries/insurance-tech` | AI for insurance | AI claims processing; AI for insurance brokers | Commercial |
| `/industries/logistics` | AI for logistics companies | AI for wholesale distributors; AI order processing; AI agents for logistics | Commercial |
| `/industries/construction` | AI consultant for construction | AI for construction companies; AI for construction estimating; AI for building contractors | Commercial |
| `/blogs` | AI for business insights | practical AI advice for business owners; AI articles | Informational |
| `/blogs/jev-typed-decisions-not-text` | AI for structured decisions | reliable AI outputs; AI decisions not text | Informational |
| `/blogs/mcp-how-agents-reach-your-systems` | what is MCP | Model Context Protocol for business; connect AI to your systems | Informational |
| `/blogs/context-engineering-beat-prompting` | context engineering | prompt engineering vs context engineering; better AI answers | Informational |
| `/blogs/computer-use-agents-narrow-work` | computer use AI agents | AI that uses software; AI agents for data entry | Informational |
| `/blogs/production-ready-ai-not-demos` | AI pilot to production | why AI pilots fail; AI projects that stall | Informational |
| `/blogs/agentic-ai-business-automation` | AI agents for business automation | agentic AI examples; AI agents vs RPA | Informational |
| `/blogs/rag-enterprise-knowledge-search` | how AI document search works | RAG explained; AI knowledge base for business | Informational |
| `/blogs/voice-ai-call-centers` | AI voice agents for call centres | AI phone answering; AI receptionist | Informational |
| `/blogs/mlops-observability-llm-systems` | AI monitoring | LLM observability; keeping AI reliable | Informational |
| `/blogs/build-ai-mvp-safely` | AI pilot project | AI proof of concept; how to start an AI project | Informational |
| `/blogs/ai-product-roadmap-startups` | AI roadmap | AI strategy roadmap; AI implementation plan | Informational |
| `/blogs/edge-ai-when-cloud-isnt-enough` | edge AI | on-device AI vs cloud; offline AI | Informational |

The three new industry pages target "AI consulting for manufacturers", "AI for property management and real estate" and "AI consulting for construction companies" (plan rows marked NEW).

## 4. Needs you (updated 2026-11-29 after the owner's decisions 31–37)

**Done since the first version of this report:**
- **Booking:** open 24/7, including weekends.
- **Prices:** 5k–300k+.
- **Manufacturing and property:** they say we've built MVPs for companies in those sectors, under NDA.
- **Case studies:** each has an anonymized client profile.
- **New content:** the home section on reliability, evaluation, governance, cost and confidentiality, and the "Standards we hold ourselves to" block on About.
- **Legal pages:** privacy, terms and /ai-governance are written in full.
- **Email sign-up:** the timed prompt is live on the site.
- **The qentrixai.com lines** are removed.
- **Phone numbers:** they share one aligned layout.
- **EU AI Act dates:** verified against Regulation (EU) 2026/1744 and the AI Act Service Desk.

**Still for you:**
1. **Impressum** for German visitors. It usually names the legal representative, which conflicts with the no-names rule. Decide whether to name one.
2. **Make the legal pages true before launch.** They state these as fact:
   - no analytics scripts are on (check `NEXT_PUBLIC_GA_ID` / `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` on Vercel)
   - the forms inbox is Google-hosted (change it if not)
   - the retention periods (inquiries 24 months, contracts 6 years, unconfirmed sign-ups 30 days)
   - SCCs plus the UK Addendum with the Lahore team
   - written terms with each processor
   - honoring Global Privacy Control
3. **Email sign-ups:** send a confirmation email (double opt-in) before any marketing, especially to German addresses.
4. **Calendly:** the embed hides Calendly's cookie banner. Have a lawyer check that and the US$100 liability cap.
5. **Case-study figures.** Real outcome ranges, a year or duration, or one reference, if you can share them. We don't invent them.
6. **Smaller confirmations:**
   - Medaculous's audience.
   - Two tool tags (LlamaIndex, LangGraph) and the category "Business process agents".
   - The illustrative figures in the scenes.
   - Retitling the blog.qentrix-ai.com posts on the blog itself.
7. **Housekeeping:**
   - Purge the unredacted screenshots from git history (destructive; needs your approval).
   - Check that Vercel Bot Protection doesn't block crawlers.
   - Fix the off-site profiles and the blog subdomain ("104 systems", "Qentrix" variants, the "— Dominik" signature).
   - Redraw the logo as a vector.
   - Re-run Lighthouse on the Vercel preview, and test the scenes in Safari and Firefox.

## 5. Where things are

- **Decision log:** `docs/decisions.md` (decisions 1–30).
- **Research and SEO:** `docs/research-2026-11.md`, `docs/seo-plan.md`.
- **Reviews:** `docs/audit.md` (baseline), `docs/review-round-1.md`, `docs/review-round-2.md`, `docs/review-round-3.md`.
- **Assets:** `docs/assets.md`, `docs/revamp/06-images.md`.
- **Design:** `DESIGN.md`, with the project rules in `CLAUDE.md`.
