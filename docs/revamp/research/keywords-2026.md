# Keywords, buyer language and messaging (2026)

Date: 2026-11-27. Research only. This file extends `search-demand.md` (category demand, who ranks, AI-citation evidence) and `../02-research.md` (competitor synthesis). It doesn't repeat them: where a finding is already there, it's cited as [SD-A1 #n] or [SD-C] and not re-argued.

## How this was measured

- **No keyword-volume tool.** Demand is **relative** (High / Med / Low) and rests on three signals:
  1. **Google autocomplete**, two batches of about 135 seed queries, fetched 2026-11-27 from `https://suggestqueries.google.com/complete/search?client=firefox&hl=en&gl=us&q=<query>` [AC]. When Google suggests a commercial modifier ("company", "services", "cost", "in usa") that counts as a demand signal. An empty list means too little volume to predict.
  2. **Who ranks and what format wins.** From [SD-A1] plus Parallel web search on 2026-11-27.
  3. **Third-party volumes**, only where [SD] already quoted them, and labelled as that source's claim.
- **"People also ask" boxes can't be seen** with these tools. The buyer questions below come from (a) question-form autocomplete ("how much does…", "… vs …", "how to …") [AC], (b) Reddit and HN threads quoted in §2, and (c) FAQ blocks on competitor pages that rank (§4). They're **PAA-style**, not scraped PAA.
- Every autocomplete string quoted below is reproducible with the URL above.

### Five signals that change the plan

| # | Signal | Evidence | So what |
|---|---|---|---|
| 1 | **"AI product studio" is the wrong search label.** Autocomplete completes it to photo and video tools: "ai product studio free", "ai studios product to video", "ai product photography studio", "google ai product studio". | [AC] | Keep "studio" in the brand voice. The **category keyword in titles and H1s should be "AI development"** ("AI development company", "custom AI development"). These carry commercial modifiers in every geography. |
| 2 | **Cost questions are a real query class, with the year in them.** Google suggests "how much does it cost to build an ai agent in 2026", "ai agent development cost in 2026 / in usa", "ai voice agent development cost", "mcp server development cost", "ai mobile app development cost", "rwa tokenization platform development cost". | [AC] | Every service page needs a "What it costs" H2 with ranges, or with the cost drivers if there are no ranges. Explicit prices also help a page get cited first [SD-C, C5]. |
| 3 | **The Gulf is a search geography in its own right.** Commercial AI-dev queries get Gulf modifiers more often than EU ones: "generative ai development company in dubai", "hire ai engineers in saudi arabia / in dubai", "custom ai development company in qatar", "ai mobile app development company in saudi arabia", "ai development services in saudi arabia", "ai consulting firms in saudi arabia". Europe appears only as "uk" and "london". | [AC] | One honest "Serving the Gulf" section, on About or Contact, that states delivery hours, Arabic support (if true) and data residency. Thin per-city doorway pages are not the answer. |
| 4 | **"Pilot to production" is now a searched phrase.** Google suggests "ai pilot to production gap", plus "ai agents in production reddit / book / course" and "llm evaluation in production". | [AC] | It's the natural H2 for the homepage "gap" section, and it matches the buyer's own words (§2.6). |
| 5 | **MCP has crossed into commercial search.** Google suggests "mcp server development services", "… company", "… cost", "… best practices". | [AC] | This is an open opportunity. There's no MCP page today. Add MCP as a named block on the Agentic AI page, and later as its own page if demand holds. |

---

## 1. Keyword map

**Legend.** Demand is relative (H / M / L) from [AC] and [SD]. Intent: **C** = commercial, **I** = informational, **N** = navigational, **T** = transactional or hire. ★ marks the 10 best opportunities for a young studio (ranked in §1.3).

### 1.1 Hubs

| Page | Primary keyword | Secondary / long-tail | Buyer questions (H2 / FAQ) | Intent | Winning format |
|---|---|---|---|---|---|
| **Home** `/` | **AI development company** (H, with geo modifiers "in usa", "in dubai", "in uk", "in australia" [AC]) | custom AI development company [AC]; AI agent development company usa [AC]; AI development services for startups [AC]; AI implementation partner (suggested only as "agentic ai implementation partner" [AC]); ★ AI pilot to production (gap) [AC] | Why do AI pilots stall after the demo? · What does a 6-week AI MVP include? · Who owns the code and the models? · Can you run it after launch? · Do you work with US, EU and Gulf companies? | C | Category homepage: answer-first hero, proof, service index, case studies, process and an FAQ. Head term is dominated by Clutch and listicles [SD-A1 #1, #9]. Home ranks for the brand plus long-tail; the off-site work is where the head term is won [SD-C]. |
| **About** `/about` | **QentrixAI** (brand; disambiguation from qentrixai.com and Q-Centrix [SD-A3]) | Qentrix Inc; AI development company in Pakistan ★ [AC: "ai development company in pakistan", "ai software development company in pakistan", "top ai companies in pakistan"]; AI software house Lahore [SD-A1 #13]; US entity, Lahore engineering | Who is behind QentrixAI? · Where are you based, and which time zones do you cover? · How is Qentrix, Inc. related to QentrixAI? · Is QentrixAI the same company as qentrixai.com? (answer plainly) | N + C | Entity home: legal name, founding year (2026), registered office, hub city, an `Organization` schema with `sameAs`. No people named (owner rule). |
| **Case studies** `/case-studies` | **AI case studies** (H generic; modifiers "in business", "in banking", "in healthcare", "in manufacturing", "2026" [AC]) | AI agent case study; RAG case study; voice AI case study; AI in healthcare / fintech / logistics examples [AC: "ai in healthcare examples", "ai in fintech examples"] | What did the system replace? · How was accuracy measured? · What did it cost to run? · How long did the first release take? | I → C | An index filterable by service and industry. Each study uses a fixed problem → build → result → stack layout. Vstorm's metric-first cards ("44% → 98%", "2 hrs → 3 min") are the benchmark [V2]. Our outcomes stay qualitative until the owner supplies figures (`[NEEDS: …]`). |
| **Industries** `/industries` | **AI for [industry]** (pattern) | ai for logistics companies / optimization; ai agents for logistics; ai for legal documents / research; ai for real estate; ai consulting for healthcare; ai in fintech examples; ai development services for healthcare [AC] | What does AI do well in [industry] today? · What's regulated, and what isn't? · What data do you need from us? | I + C | The hub links to the 16 industry pages. Each industry page pairs a use-case list with the service page that delivers it, and stays distinct (no page removal or merging). |
| **Services hub** `/services` | **AI development services** (H [AC: "ai development services for startups / for healthcare / in usa / in saudi arabia"]) | custom AI development services [AC]; generative AI development services [AC, SD #9]; AI consulting for startups / for smb [AC] | Which service do I need: agent, RAG, or fine-tuning? · How do engagements work, and how are they priced? | C | An index grouped by buyer job (Build / Run / Advise). Each group gets one-line outcomes. Comparable to Vstorm's "which kind of agent fits" chooser [V1]. |

### 1.2 The 21 service pages

| # | Page (slug) | Primary keyword | Secondary / long-tail (3–6) | Top buyer questions (H2 / FAQ) | Intent | Winning format |
|---|---|---|---|---|---|---|
| 1 | LLM application development (`generative-ai`) | **generative AI development services** (H; geo modifiers incl. dubai, usa [AC]) | llm app development company [AC]; generative ai development company in usa [AC]; ai chatbot development cost [AC: "how much does ai chatbot development cost"]; llm in production [AC]; ai agent vs chatbot [AC] | How much does an AI chatbot cost per month? [AC] · LLM app or AI agent: which do we need? [AC "ai agent vs chatbot"] · How do you stop it making things up? [§2.1] | C | A hub-style service page linking to the Agent, RAG and Voice spokes. Hardest head term [SD #9]. |
| 2 | Agentic AI development (`agentic-ai`) | **AI agent development company** (H [AC; SD #1–2]) | agentic ai development services [AC]; ★ ai agent development cost in 2026 [AC]; ★ mcp server development services [AC]; langgraph agent development [AC]; ai agent for customer support / customer service [AC]; multi-agent system development [SD #17] | How much does it cost to build an AI agent in 2026? [AC] · How long does it take to build an AI agent? [AC] · Agentic AI vs RPA / vs a chatbot? [AC] · LangGraph vs CrewAI vs n8n? [AC] · What happens when the agent is wrong? [§2.1] | C | Service page plus a cost section and an architecture chooser (single agent / multi-agent / workflow). Clutch and listicles hold the head term [SD #1]. |
| 3 | RAG development and enterprise search (`rag-enterprise-search`) | ★ **RAG development company** (M-H; Clutch absent from the SERP [SD #3]) | rag development services [AC]; rag chatbot architecture [AC]; ★ how to reduce hallucinations in rag [AC]; how to evaluate rag accuracy / performance [AC]; enterprise ai search platform [AC]; rag vs fine tuning (when to use) [AC] | RAG vs fine-tuning: which, and when? [AC] · How do you evaluate RAG accuracy? [AC] · Why does our chatbot give wrong answers? [§2.1] · Can it respect document permissions? [§2.1 warranty thread] · How long does a RAG build take? (PixelPlex FAQ answers 4–6 wk PoC [P1]) | C | **Best organic opening** [SD #3]. A deep service page with a retrieval architecture diagram, an eval method, a permissions section and an FAQ. |
| 4 | Document AI and data extraction (`nlp-document-ai`) | **AI document processing** (M; suggested modifiers "services", "pipeline", "platform", "open source" [AC]) | intelligent document processing (IDP) [AC; SD #11]; pdf data extraction using ai [AC]; document extraction ai agent [AC]; ocr vs llm / ocr vs idp / ocr vs vlm [AC]; invoice data extraction (no autocomplete, so low) [AC] | OCR vs LLM vs IDP: what's the difference? [AC] · How accurate is AI on scanned PDFs and tables? [§2.5] · Textract / Google Document AI, or custom? [SD #11] · What happens to low-confidence fields? [§2.5] | Mixed (platform-led) | A "custom IDP when the platforms fall short" page. Show per-field accuracy and a human-review queue. Compare named platforms honestly. |
| 5 | AI voice agent development (`voice-ai`) | ★ **AI voice agent development company** (H, rising [AC; SD #5]) | ai voice agent development cost [AC]; ai voice agent pricing [AC]; voice ai agent latency / low latency [AC]; ai receptionist for small business / medical office [AC; SD #5 "ai receptionist" about 301k by Rising Trends' figure]; ai voice agent for healthcare / real estate [AC]; voice ai agent architecture [AC] | How much does an AI voice agent cost? [AC] · What latency feels human? [§2.4] · Vapi / Retell, or a custom build? [§2.4; SD #5] · Can it hand off to a person? [Fora Soft FAQ, F1] · Does it work in Arabic? [§2.4 Najdi thread] | C | A service page that puts **latency (ms) and cost per minute** up front, the way Fora Soft does ("under 800 ms", "from $29,000" in the hero [F1]). VoxRoute and Realtime Voice Bot are the proof, with honest status. |
| 6 | Computer vision development (`computer-vision`) | **computer vision development company** (L-M; "computer vision development" returns no autocomplete [AC; SD #10]) | computer vision quality control / quality inspection in manufacturing [AC]; computer vision for industrial inspection [AC]; computer vision for medical imaging [AC]; yolo object detection model / training [AC] | Can CV run on our existing cameras? · How many labelled images do we need? · Edge or cloud inference? | C | A use-case-led page (quality inspection, safety, ID verification). Lower priority. |
| 7 | AI SaaS and mobile app development (`ai-saas-and-mobile`) | **AI SaaS development company** (M [AC]) | ai saas development services / agency [AC]; ai saas product development [AC]; ai mobile app development company / cost [AC]; ai app development company [AC]; ai saas ideas 2026 (I, founder-top-of-funnel) [AC] | How much does it cost to build an AI app? [AC] · Can you finish an app we started with Cursor / Bolt? [§2.6 "finish AI-generated apps"] · Who owns the code? | C | Service page plus a founder-oriented cost section. Avoid the "ai powered" phrasing even though it's a suggested keyword (banned word). |
| 8 | 6-week AI MVP development (`ai-mvp-development`) | ★ **AI MVP development** (L-M, but we already rank #1 in one index for the long-tail [SD #8]) | ai mvp builder [AC]; ai development services for startups [AC]; best ai development company for startups [AC]; how long does it take to build an ai agent [AC]; ai startup MVP cost | What ships in 6 weeks? · What does it cost? · What do we own at the end? · What happens after week 6? | C/T | A fixed-scope offer page with a week-by-week deliverables table and a handover list [02-research gap 3]. "ai mvp" alone completes to NBA MVP [AC]; always pair it with "development". |
| 9 | AI strategy consulting (`ai-strategy-consulting`) | **AI strategy consulting services** (M [AC]) | ai consulting for startups / smb / small businesses [AC]; ai readiness assessment (framework, template) [AC]; ai roadmap 2026 [AC]; ai consulting firms (geo) [AC] | Do we need an AI strategy before building? · What does an AI readiness assessment cover? [AC] · Which use case first? | C | Short service page plus a downloadable readiness checklist. This is the "talk you out of AI when it's unnecessary" angle, which buyers explicitly want [§2.6]. |
| 10 | Hire senior AI engineers (`hire-ai-engineers`) | **hire AI developers** (H; geo-heavy: "in usa", "in dubai", "in uae", "in india" [AC]) | hire ai engineers in saudi arabia / dubai [AC]; hire generative ai developers [AC]; hire ai agent developers [AC]; hire ai development team [AC]; hire langgraph developers [SD #17] | How fast can engineers start? · Which time zone overlap? · Monthly rate? · Can we convert to a project later? | T | Staff-augmentation page with rates or ranges and overlap hours. Marketplaces dominate [SD #17], so it's a lower-value page. |
| 11 | Private and sovereign AI deployment (`sovereign-ai`) | ★ **on-premise LLM deployment** (M [AC; SD #6]) | private llm hosting [AC]; self hosted llm cost / hardware / docker [AC]; how to deploy llm on prem / on aws / on azure [AC]; on premise llm architecture [AC]; sovereign ai infrastructure (frame only; head term is investor intent [SD #6]) | Is it cheaper to self-host an LLM? (empty autocomplete, but a constant Reddit question [§2.3]) · What hardware do we need? [AC] · Which open models are good enough? [§2.3] · Data residency vs sovereignty? [SD #6] | Mixed | A guide-style page with a reference architecture, a hardware sizing table and a break-even table. Reddit answers centre on utilisation ("if you can keep them 60–80% busy…") [§2.3]. |
| 12 | LLM inference cost optimisation (`inference-engineering`) | **reduce LLM costs** ("how do you reduce llm cost" [AC]) | llm inference cost comparison / per token / calculator [AC]; llm inference optimization techniques [AC]; gpu inference cost / pricing [AC]; vllm vs ollama / vs sglang [AC]; llm gateway (litellm, vs openrouter) [AC] | How do we cut our OpenAI / Anthropic bill without losing quality? [§2.3] · When does model routing pay off? [§2.3 "$288 → $60"] · What does a runaway agent cost? [§2.3 "$450 in a weekend"] | I | **Data-rich guide plus a calculator** [SD #7]. The commercial query barely exists. Convert from the guide. |
| 13 | MLOps and LLMOps (`cloud-devops-mlops`) | **MLOps consulting services** (L-M [AC]) | llmops vs mlops [AC]; llm observability tools / langfuse / datadog [AC]; llm evaluation in production [AC]; llm gateway architecture [AC] | What's the difference between LLMOps and MLOps? [AC] · Which observability stack? [AC] · How do we know a model upgrade didn't break things? | C/I | Service page with a "what we set up" checklist (tracing, evals, cost alerts, rollbacks). |
| 14 | Managed AI services (`managed-ai-services`) | **AI managed services provider** [AC] | ai managed services companies [AC]; ai operations (roles dominate: "analyst", "specialist" [AC]); AI agent monitoring and maintenance; "agents break in 90 days" [§2.6] | Who fixes the agent when an upstream API changes? [§2.6] · What's in a monthly run contract? · Response times? | C | Offer page with SLA tiers and what's monitored. The Reddit "who owns it at month 3" pain is the hook [§2.6]. |
| 15 | Edge AI (`edge-ai`) | **edge AI development services** (L-M [AC]) | edge ai development company [AC]; on device ai vs cloud ai [AC]; on device llm android / ios [AC]; small language model vs llm [AC]; small language models for agentic ai [AC] | On-device or cloud: which, and when? [AC] · Which models fit on a phone or a Jetson? · Offline behaviour? | C/I | Use-case page plus a comparison explainer. |
| 16 | LLM fine-tuning and custom models (`model-training`) | **custom LLM development services** [AC] (H-adjacent; "llm fine tuning services" has no autocomplete) | custom llm development company [AC]; fine tune llm on your own data / custom dataset [AC]; fine tuning llama 3.1 8b / llama 4 [AC]; rag vs fine tuning (when to use) [AC] | When is fine-tuning worth it over RAG? [AC] · How much data do we need? · Who owns the weights? | C/I | Service page with a decision table (prompting → RAG → fine-tune). The buyer phrase is "on your own data". |
| 17 | Data science and ML forecasting (`data-science-ml`) | **demand forecasting AI** (M [AC]) | demand forecasting ai software / models / agent [AC]; demand planning ai [AC]; machine learning forecasting time series [AC]; predictive analytics consulting → collapses to "data analytics consulting" [AC] | How accurate is ML forecasting vs our spreadsheet? · How much history do we need? | C/I | Use-case page with a back-test method. |
| 18 | Responsible AI: evals and governance (`responsible-ai`) | **AI governance framework** (H, mixed: jobs, certification [AC]) | eu ai act compliance checklist / requirements / timeline [AC]; iso 42001 certification [AC]; llm evaluation framework / metrics [AC]; red teaming llm applications [AC]; ai evals for engineers [AC] | What does the EU AI Act require of us, and when? [AC] · How do you test an LLM app before launch? [AC] · Should we pursue ISO 42001? [AC] | I → C | A practical "evals and governance" page plus an EU AI Act checklist (a link magnet). Buyers want evals at the vetting stage [§2.6]. |
| 19 | AEO and GEO (`aeo-and-geo`) | **generative engine optimization agency** [AC] | answer engine optimization services [AC]; ai search optimization agency [AC]; how to get cited by chatgpt / perplexity / in ai overviews [AC]; ai visibility audit / checker [AC]; how to rank in chatgpt 2026 [AC] | How do we get cited by ChatGPT? [AC] · AEO vs GEO vs SEO? [AC] · Does llms.txt work? [SD-C: no measured effect] | C/I | Service page backed by our own research (Part C of `search-demand.md` is publishable as a study). The name collision with qentrixai.com is sharpest here [SD-A3]. |
| 20 | AI workflow automation (`no-code-automation`) | **AI workflow automation services** [AC] | n8n automation agency / companies [AC]; zapier vs n8n vs make (pricing, which is better) [AC]; n8n vs langgraph [AC]; ai automation agency pricing [AC] | Zapier, Make or n8n: which? [AC] · When do we outgrow no-code? [AC "n8n vs langgraph"] · What does an automation agency charge? [AC] | C/I | Comparison-led page. The "vs" query is the traffic, and comparisons get more brand mentions in AI answers [SD-C, C9]. |
| 21 | Blockchain and smart contracts (`blockchain-web3`) | **smart contract development company** (H, geo-heavy [AC]) | smart contract development cost [AC]; ★-adjacent: rwa tokenization platform development (company / cost) [AC]; asset tokenization platform development [AC]; blockchain development company in usa / uae [AC] | How much does smart contract development cost? [AC] · Do you audit contracts? · Which chain? | C | Service page. It sits outside the AI core, so it stays separate and quiet. RWA tokenization is the live 2026 niche [AC]. |

### 1.3 The 10 best opportunities for a young studio

Ranked by **commercial intent × winnability**. Winnability means service pages, not Clutch, hold the SERP, or the query is new enough that nobody owns it, or we already rank.

| Rank | Term | Page | Why it's winnable |
|---|---|---|---|
| 1 | **RAG development company / services** | RAG | Service pages dominate and Clutch is absent [SD #3]. |
| 2 | **AI MVP development** (+ "6-week") | MVP | We already rank #1 in one index for the long-tail [SD #8]. Protect it and deepen it. |
| 3 | **AI voice agent development company / cost** | Voice | Demand is rising [SD #5]. Competitors win by publishing ms and $ figures, and we have voice products [F1]. |
| 4 | **AI agent development cost (2026)** | Agentic + an Insights article | Google suggests the "in 2026" form [AC]. Price info helps a page get cited first [SD-C, C5]. |
| 5 | **MCP server development services / cost** | Agentic (section), later its own page | A new commercial suggestion with no entrenched owner seen [AC]. |
| 6 | **On-premise LLM deployment / self-hosted LLM cost** | Sovereign | The SERP is guides and platform listicles, not studios [SD #6]. Reddit asks the cost question constantly [§2.3]. |
| 7 | **How to reduce hallucinations in RAG / AI chatbot** | Insights → RAG | The most common buyer pain in §2.1, and suggested in 10 variants [AC]. |
| 8 | **AI pilot to production (gap)** | Home H2 + an Insights article | A new suggestion [AC]. Matches survey evidence: half of enterprises shipped an agent that passed evals and then failed customers [R4]. |
| 9 | **AI development company in Pakistan** | About + directories | Niche but high intent. The SERP is self-published lists we could join [SD #13]. |
| 10 | **Zapier vs n8n vs Make** (and "n8n vs LangGraph") | Automation | High-volume comparison [AC]. Comparisons earn brand mentions in AI answers [SD-C, C9]. Converts the "outgrown no-code" buyer. |

Next tier, not ranked: EU AI Act compliance checklist (link magnet), "LLM inference cost calculator" (tool) [SD #7], and Gulf-modified "AI development company in Dubai / Saudi Arabia" (only with real Gulf delivery facts).

---

## 2. Buyer language: how buyers describe the problem

These are verbatim quotes, trimmed with "…". Reddit authors are pseudonymous, so we cite the thread rather than the user. The "Use it as" column turns each quote into copy or an FAQ. **Don't paste the quotes onto the site.** They show the vocabulary, not the copy.

### 2.1 "Our chatbot makes things up"

| Quote | Source | Use it as |
|---|---|---|
| "the answers are factually grounded in our internal docs 90% of the time—that remaining 10% is killing us." | r/automation, "How do you handle hallucinations in RAG-based chatbots serving real customers?" https://www.reddit.com/r/automation/comments/1o5lrx2/how_do_you_handle_hallucinations_in_ragbased | RAG page H2: "Why the last 10% of answers is the hard part" |
| "Last month a customer got told their return window was 90 days when our policy is 30. The agent confidently made it up. We lost that customer and got a chargeback." | r/aiagents, "AI hallucinations killing customer trust" https://www.reddit.com/r/aiagents/comments/1s5nenx/ai_hallucinations_killing_customer_trust_how_do | FAQ: "What happens when the agent doesn't know?" |
| "a customer sent a screenshot where the bot told him accidental damage was covered under warranty … It isn't and we don't." Reply: "Your RAG system should only retrieve agreements that the customer has purchased." | r/LocalLLaMA, "ours promised free repairs" https://www.reddit.com/r/LocalLLaMA/comments/1x8f7cc/how_do_teams_catch_ai_chatbots_giving_customers/ | RAG section: permission-aware retrieval |
| "We deployed a support AI agent and it's hallucinating turns out the problem was not the AI it was our knowledge base" | r/CustomerSuccess https://www.reddit.com/r/CustomerSuccess/comments/1tiwyji/we_deployed_a_support_ai_agent_and_its/ | Process step: "knowledge-base audit before build" |
| "Out of 340 articles: 40% referenced outdated policies." | r/CustomerSuccess https://www.reddit.com/r/CustomerSuccess/comments/1t0u9zl/our_knowledge_base_was_40_stale_no_wonder_the_ai/ | Same |
| "It often quotes wrong prices or tells customers that a product exists when it's completely out of stock" | r/SaaS https://www.reddit.com/r/SaaS/comments/1u8q08l/need_help_ai_agent_getting_confused_hallucinating | Agent page: "prices and stock come from tools, never from memory" |
| "In production, silence is far less damaging than confident nonsense." | r/automation (same thread as row 1) | Voice line for the "gap" section (paraphrase, don't quote) |

### 2.2 "We need an agent to handle support tickets"

| Quote | Source | Use it as |
|---|---|---|
| "Most of our tickets are things like onboarding questions, account setup issues, feature explanations, pricing questions, and stuff that's already documented somewhere." | r/AI_Agents, "best AI customer support agent tools that actually reduce ticket volume?" https://reddit.com/r/AI_Agents/comments/1uevw3y/what_are_the_best_ai_customer_support_agent_tools | Agent page use case: "Answer the documented 60%, hand off the rest" |
| "the real problem isnt finding a tool its figuring out which tickets are actually repetitive vs which ones just LOOK repetitive." | same thread | Discovery step: "ticket audit" |
| "I want to use a complete back history of customer support tickets … to train an AI that can suggest answers to my support agents" | r/LLMDevs https://www.reddit.com/r/LLMDevs/comments/1be3pi1/train_ai_to_suggest_answers_to_support_tickets/ | FAQ: "Should we train on old tickets?" (short answer: usually no) |

### 2.3 "We want to self-host Llama" / "our API bill is out of control"

| Quote | Source | Use it as |
|---|---|---|
| "Ideally, we don't want to send internal documents to external APIs. … we're considering self-hosting an LLM instead of using something like OpenAI or Anthropic." | r/LocalLLaMA, "Is self hosted LLM worth it for company knowledge base?" https://www.reddit.com/r/LocalLLaMA/comments/1rotz04/is_self_hosted_llm_worth_it_for_company_knowledge | Sovereign page opener (buyer's words) |
| "We are looking into self hosting mainly to be sure company data/IP isn't going anywhere else." | r/sysadmin https://www.reddit.com/r/sysadmin/comments/1kvsxya/anyone_using_self_hosted_llm_for_corporate_use/ | Same |
| "Clients need guarantees that their datas stay in this country" | r/LocalLLaMA, "At what point does owning GPUs become cheaper than LLM APIs?" https://www.reddit.com/r/LocalLLaMA/comments/1ped5p2/at_what_point_does_owning_gpus_become_cheaper | EU / Gulf data-residency FAQ |
| "If you can keep them 60–80%+ busy, self-hosting starts to beat API costs." | r/LocalLLaMA https://www.reddit.com/r/LocalLLaMA/comments/1mpw2un/what_would_the_usage_be_so_that_selfhost_llm/ | Break-even H2: "When self-hosting is cheaper" |
| "stop treating it as 'self-host vs API' and decide which requests are allowed to go where." | r/mlops https://www.reddit.com/r/mlops/comments/1trkvfy/anybody_ran_the_numbers_and_decided_self_hosting/ | Hybrid-routing positioning (the honest answer) |
| "went from $288/mo to ~$60/mo in AI API costs … Model routing was the biggest win" | r/selfhosted https://www.reddit.com/r/selfhosted/comments/1rg7z7s/went_from_288mo_to_60mo_in_ai_api_costs_heres | Inference page: routing as lever #1 |
| "How a smart AI agent cost us $450 in a weekend." | r/LocalLLaMA https://www.reddit.com/r/LocalLLaMA/comments/1r9goek/my_wake_up_call_how_a_smart_ai_agent_cost_us_450 | FAQ: "Can an agent run up a bill?" → budgets and kill switches |

### 2.4 "Voice agent latency" / "it keeps interrupting"

| Quote | Source | Use it as |
|---|---|---|
| "the bot keeps cutting people off mid-sentence. … We're losing ~40% of callers in the first 30 seconds." (on Vapi, 800 ms turn-end default) | r/AI_Agents https://www.reddit.com/r/AI_Agents/comments/1lpaks4/voice_agents_keep_interrupting_users_midsentence | Voice page H2: "Turn-taking, not only latency" |
| "latency is the entire game. … anything under ~700ms feels human. anything over a second feels like a robot reading a script." | r/AIReceptionists https://www.reddit.com/r/AIReceptionists/comments/1tdjho2/25_years_building_voice_ai_and_1k_calls_a_day/ | Voice page target number (state ours only if measured) |
| "on a call, the agent confidently quotes a wrong price or invents an appointment slot and the call is over." | same | Voice guardrails section |
| "I got tired of the latency and high costs of Vapi / Retell" | r/voiceagents https://www.reddit.com/r/voiceagents/comments/1si9y9r/i_got_tired_of_the_latency_and_high_costs_of_vapi/ | FAQ: "Platform or custom build?" |
| Independent benchmark of 499 calls: p50 time-to-first-audio 1,302–1,738 ms across Telnyx, ElevenLabs, Bland, Vapi and Retell; "the p99 turn is the one the caller remembers." | r/voiceagents https://www.reddit.com/r/voiceagents/comments/1vjdwxj/independent_open_source_benchmark_of_voice_agent/ | Cite when explaining p50 vs p95 |
| "Arabic voice agent stuck at ~2.1s response time, hard requirement is 1.5s max." | r/VoiceAutomationAI https://www.reddit.com/r/VoiceAutomationAI/comments/1xe7le6/arabic_voice_agent_stuck_at_21s_response_time/ | Gulf proof point: Arabic voice is a live, unsolved buyer need |

### 2.5 "Extracting data from PDFs breaks"

| Quote | Source | Use it as |
|---|---|---|
| "i'm using claude/gemini but it's making mistakes and I run out of credits like super fast. … the documents aren't standardized. Some are scans, some have tables, some are 20+ pages" | r/automation https://www.reddit.com/r/automation/comments/1wdokwx/ocr_extraction_help/p97nauw | Document AI page opener |
| "Regex works until layouts change. Basic OCR gives you text but not necessarily usable structure." | r/n8n https://www.reddit.com/r/n8n/comments/1xcf0vb/how_are_you_handling_the_document_extraction_step | "Why templates and plain OCR fail" H2 |
| "these five together accounted for aprox 78% of all rework … even though they're maybe 10-15% of total document volume." | r/AI_Agents https://www.reddit.com/r/AI_Agents/comments/1t3jtdm/the_five_document_types_that_quietly_break/ | "The long tail decides your ROI" |
| "Tried to use Adobe PDF API, but have to pay $25K upfront!" / "Complex layout tables, tables that span multiple pages … Handwritten text … Checkboxes" | HN, "Ask HN: What are you using to parse PDFs for RAG?" https://news.ycombinator.com/item?id=41072632 | Document AI "what we handle" list |
| "I'm honestly over copying stuff into spreadsheets." | r/automation https://www.reddit.com/r/automation/comments/1m0oydy/whats_a_solid_way_to_autoextract_invoice_data/ | Plain-English outcome line |

### 2.6 "We tried an agency / the pilot stalled"

| Quote | Source | Use it as |
|---|---|---|
| "The agency builds a slick agent demo. Three months later it quietly stops working, and nobody on the client side can fix it." | r/AI_Agents, "'AI agencies' are selling prompt wrappers that break in 90 days" https://www.reddit.com/r/AI_Agents/comments/1wtpi55/ai_agencies_are_selling_prompt_wrappers_that | Managed AI page; handover promise |
| "nobody ever wrote down what a correct output looks like, so it runs wrong for weeks before anyone notices." | same thread | Evals pillar, in the buyer's words |
| "I'm trying to find someone to help build an AI SaaS MVP, and I honestly can't tell what's real anymore. … half of it sounds like vague strategy, polished demos, or ChatGPT glued to a dashboard." | r/SaaS, "Are AI development companies actually useful, or is everyone just selling wrappers now?" https://www.reddit.com/r/SaaS/comments/1x7b9zm/are_ai_development_companies_actually_useful_or/ | Homepage FAQ: "How do we know you're not a wrapper shop?" |
| "The red flag is when they can't explain evals, failure cases, data flow, per-user cost, or what happens when the model is wrong." | same thread | **The vetting checklist buyers use.** Make every item visible on service pages. |
| "Request a small paid pilot with explicit baseline metrics, test cases, ownership of code and credentials, and an exit plan." | r/AiAutomations, "How to spot a bullshitter when hiring an 'AI automation agency'" https://www.reddit.com/r/AiAutomations/comments/1x4vfhf/how_to_spot_a_bullshitter_when_hiring_an_ai/ | MVP offer structure |
| "I would add whether they talk you out of AI when it's necessary." | same thread | Strategy page; matches the LinkedIn line "Not every problem needs an LLM" [SD-A3] |
| "the handoff and maintenance were where things started to wobble." | r/AiAutomations, "Has anyone actually hired an AI agency before?" https://www.reddit.com/r/AiAutomations/comments/1ueu57m/has_anyone_actually_hired_an_ai_agency_before/ | Handover section |
| "pilot is too vague unless you write down the boring parts: what data is the source of truth; what the assistant is allowed to answer versus escalate…" | r/EntrepreneurRideAlong https://www.reddit.com/r/EntrepreneurRideAlong/comments/1wj9dmi/agency_owners_a_paid_ai_pilot_hit_messy_client | MVP week-0 scoping document |
| "got stuck at 80%" (apps started in Bolt, Cursor or Replit) | r/SaaS https://www.reddit.com/r/SaaS/comments/1ltbo99/we_keep_getting_hired_to_finish_aigenerated_apps | AI SaaS page: "finish what you started" |

### 2.7 What the 2026 surveys say buyers are buying (context for emphasis)

| Finding | Source |
|---|---|
| Enterprise AI deployment spend reached $177B by Sep 2026, up from $33B. Coding ($34.0B) and chatbots ($25.0B) are 76% of the app market. Open source is 4% of spend against 19% of usage. | Menlo Ventures, "2026: The State of Enterprise AI", 2026-11-03 [R1] https://menlovc.com/perspective/2026-the-state-of-enterprise-ai |
| 66% of B2B agent buyers have agents in limited or scaled production. 45% say oversight and rework eat more than a quarter of the expected gains (the "Distrust Tax"). Before production, 52% require human quality review and 48% security testing. | G2, 2026 AI Agents Insight Report, 2026-10-14 [R2] https://sell.g2.com/g2-2026-ai-agents-insight-report ; https://www.prnewswire.com/news-releases/new-g2-research-ai-agents-have-moved-from-pilot-to-production-but-oversight-comes-at-a-cost-302908654.html |
| RAG is used by 76% of large enterprises and agent frameworks by 67%. Integration (50%) and data (49%) are the top challenges. The median expectation is that 50% of pilots convert. The "95% of pilots fail" (MIT NANDA) figure is methodologically disputed, **so don't cite it on-site**. | Wing VC, State of AI in the Enterprise, 2026-01-11 [R3] https://docs.wing.vc/content/the-state-of-ai-in-the-enterprise |
| Half of enterprises shipped an agent that passed internal evals and then caused a customer-facing failure. 57% traced a confident wrong answer to their own missing or stale business context. 21% can't stop a runaway agent before the bill arrives. | VentureBeat Research, 2026-07-24 and 2026-08-12 [R4] https://venturebeat.com/ai/venturebeat-research-where-enterprise-ai-agent-governance-hasnt-caught-up ; https://venturebeat.com/resources/agentic-orchestration-enterprise-ai-organizations-know-how-to-govern-agents-but-still-cant-meter-what-they-cost |
| 40% of large organisations (above $1B revenue) report scaling agents, against 22% of smaller ones. | McKinsey, State of AI 2026, 2026-08-25 [R5] https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai |

**Reading.** The 2026 buyer's problems are *wrong answers, stale knowledge, runaway cost, and nobody owning it after launch*. Our three pillars (evals, cost visibility, handover) map one-to-one onto the survey pain [R2][R4] and onto the Reddit vetting checklist (§2.6).

---

## 3. Messaging recommendations

Constraints applied: no banned words (cutting-edge, seamless, unlock, transform, revolutionary, leverage, empower, next-generation, AI-powered, robust); no "it's not X, it's Y"; only facts already on the site (6-week MVP, 25+ systems, 12 geographies, products and their real status); no invented numbers.

### 3.1 Homepage H1 (≤ 10 words; contains the category keyword and an outcome)

| # | H1 | Words | Why (one line, with evidence) |
|---|---|---|---|
| **A (recommended)** | **Custom AI agents your team can run, audit and afford.** | 9 | "custom AI development" and "AI agent development" are both suggested commercial terms [AC]. "Run, audit, afford" answers the three vetting questions buyers ask: ownership, evals, per-user cost [§2.6, r/SaaS thread]. |
| B | AI agents and RAG search, first release in six weeks. | 9 | Two of the top-demand categories [SD #1, #3] plus our one hard fact (the 6-week MVP). The risk is that it reads MVP-only. |
| C | AI development for agents, voice and document work. | 8 | Most keyword-dense ("AI development" [AC, signal 1]). The outcome is weaker, so use it only if SEO is weighted over conversion. |

### 3.2 Subhead options (pair with H1-A)

1. "QentrixAI is an AI development studio. We build agents, RAG search, voice and document AI for startups and mid-market teams, with evals, cost tracking and the code in your repo. First release in six weeks."
   *Why:* Puts the "what we do" entity sentence at the top for answer engines [SD-C, C1]. It also names the three things the r/SaaS buyer said wrapper shops can't explain.
2. "Agents that answer from your data, hand off when unsure, and report what each task costs. Built in six-week releases by a senior team in Wilmington and Lahore."
   *Why:* "Hand off when unsure" mirrors the most-voted fix in the hallucination threads [§2.1]. Cost per task answers the runaway-bill fear [§2.3][R4].
3. "We design, build and run AI agents, RAG search and voice AI. You get tested releases, a cost dashboard and full ownership of the code."
   *Why:* The shortest. Ownership plus tests is the exit-plan checklist buyers ask agencies for [§2.6, r/AiAutomations].

### 3.3 Navigation labels (5 + CTA)

| Label | URL | Why |
|---|---|---|
| Services | /services | Matches the query vocabulary ("AI development services" [AC]). Already decided in `03-strategy.md` §2.1. |
| Case studies | /case-studies | It's the word buyers type ("ai case studies …" [AC]). |
| **Products** (rename from "Built by us") | /products | Plain and searchable. `02-research.md` §7 recommended it as the nav label, with "Built by us" kept as the eyebrow. **Flag for owner:** the current nav uses "Built by us". |
| Insights | /blogs (URL kept) | Standard. Holds the cost, hallucination and pilot articles from §1.3. |
| About | /about | Entity home, and the disambiguation page [SD-A3]. |
| **CTA: Book a strategy call** | /book | Keep it. It's already used consistently in 13 places (`03-strategy.md`), and peers use the same verb ("Book a free consultation" [V1], "Schedule a free call" [P1], "Book a discovery call" [V2]). |

### 3.4 CTA labels

| Role | Label | Why |
|---|---|---|
| Primary (hero, nav, footer) | **Book a strategy call** | Same as above. One wording everywhere. |
| Secondary (hero) | **See case studies** | A low-commitment proof step, and what buyers ask to see ("Ask them to show couple of their agents" [§2.6 r/AiAutomations]). |
| Secondary (MVP and service pages) | **See what ships in six weeks** | Turns the deliverables list into the click. Buyers want scope written down [§2.6 r/EntrepreneurRideAlong]. |
| Service-page tertiary (optional) | **Get a cost range** | Only if the owner publishes ranges. Cost queries are a real class [AC, signal 2]. Don't use it otherwise. |

### 3.5 Homepage section headings (10 sections)

| # | Section | H2 (eyebrow → heading) | Why |
|---|---|---|---|
| 1 | Hero | H1-A + subhead 1 | §3.1–3.2 |
| 2 | Proof strip | "25+ AI systems shipped across 12 countries" | Site facts only. Proof sits within the first two viewports (CLAUDE.md §3.2). |
| 3 | The gap | **"Why AI pilots stall after the demo"** | Matches the suggested query "ai pilot to production gap" [AC]. Survey evidence [R2][R4]. The anti-demo message is said once, here. |
| 4 | Services | **"AI development services: what we build"** | Puts the head term in an H2 [AC]. Grouped Build / Run / Advise, linking to all 21 pages. |
| 5 | Case studies | "Case studies: the problem, the build, the result" | A fixed layout that answer engines can extract [SD-C, C1]. |
| 6 | Process | **"How a six-week AI MVP works"** | Question-matched title. Our #2 opportunity term [§1.3]. |
| 7 | Products | "Products we build and run" (eyebrow: Built by us), with status chips | `02-research.md` §7. Status stays honest. |
| 8 | Handover / why us | **"What you own when we hand over"** (code, eval suite, runbook, cost dashboard) | Answers "who fixes it at month 3" [§2.6] and the "Distrust Tax" [R2]. |
| 9 | Industries | "Industries we build for" (top 6 + all) | Links to all 16 industry pages. None removed. |
| 10 | FAQ + CTA | **"Questions to ask any AI development company"** → Book a strategy call | Turns the Reddit vetting checklist into our FAQ: evals, failure cases, data flow, per-user cost, IP, data residency, model lock-in [§2.6]. The `FAQPage` schema is an across-site factor [SD-C]. |

Insights can sit as a strip inside section 10, or after section 8, if the page needs 11 sections.

### 3.6 One-sentence "what we do" for AI answer engines

> **QentrixAI (Qentrix, Inc., founded 2026, Wilmington, Delaware, with an engineering hub in Lahore, Pakistan) is an AI development studio that designs, builds and runs AI agents, RAG search, document AI, voice agents and private LLM deployments for startups and mid-market companies in the US, Europe and the Gulf.**

*Why:* It holds the entity facts that disambiguate us from qentrixai.com and Q-Centrix [SD-A3], names the category and the services, and names the buyer and the geography. Use it verbatim in the meta description (trimmed), the `Organization.description`, the About first paragraph, llms.txt, and every directory profile (Clutch, GoodFirms, DesignRush), because third-party pages carry niche brands into AI answers [SD-C, C1].

---

## 4. How strong AI studio service pages are structured (structure only)

### 4.1 Examples

| Site / page | Section order observed | Note |
|---|---|---|
| **Vstorm, AI agent development company** https://vstorm.co/ai-agent-development-company [V1] | Breadcrumb → **H1 = query** ("AI agent development company") + one-line outcome subhead + 2 CTAs (consult / client results) → architecture diagram ("your code, your data, your logic") → **metric-led case strip** → "Which kind of AI agent fits your workflow" chooser (single / multi-agent / RAG / chatbot, each with "fits when / watch out") → case studies → "Ways to start" (one workflow / redesign / **stalled pilot recovery** / advisory) → stack ("model kept replaceable") → FAQ → CTA | The strongest model for us. The "watch out" lines read as honesty. Vstorm also has a separate "Stalled AI Pilot Recovery" page. |
| **Vstorm, RAG development services** https://vstorm.co/rag-development-service/ [V2] | H1 = query + outcome subhead + CTA pair → client logo/metric strip → "What RAG unlocks" (3 numbered benefits) → "Five things a RAG engagement covers" → why us → proof (3 metric cards) → retrieval engineering specifics (hybrid search, reranking, access at query time, benchmarked before launch) → related reading → FAQ (tooling, healthcare, how RAG works) → CTA "Ready to test RAG on your own documents?" | The engineering-specifics block is what makes it citable. |
| **PixelPlex, RAG development company** https://pixelplex.io/services/rag-development-company [P1] | H1 + promise + CTAs (free call / cases) → **"Challenges we solve"** (problem questions such as "Tired of AI confidently inventing facts?") → service list (pipeline, agentic RAG, optimisation) → mid-page "Not sure which fits? Talk to an expert" → FAQ with **timeline** ("PoC or MVP in 4 to 6 weeks; enterprise 2 to 4 months") | Problem-as-question headings follow buyer language. |
| **Fora Soft, AI phone agent developer** https://www.forasoft.com/ai-call-agent-development [F1] | H1 = query → hero states **latency (under 800 ms), starting price (from $29,000) and a scale proof** → stack list (tool calling + MCP, RAG, warm transfer, SOC 2/HIPAA patterns, consented recording) → "How much, and how you pay" (4 engagement models) → FAQ → scope note pointing to a sibling page → CTA | Numbers in the hero. That's the pattern for our voice and MVP pages, gated on owner-approved figures. |
| **LeewayHertz, AI agent development company** https://www.leewayhertz.com/ai-agent-development-company [L1] | H1 + paragraph + CTA → logo and counter strip → "Services we offer" grid → "Why partner with us" → FAQ (long, definitional) | The generalist SEO pattern. Wide but thin, and it has no numbers or prices. Use as the contrast case. |
| **N-iX, RAG development services** https://www.n-ix.com/rag-development-services/ [N1] | Breadcrumb under the parent service → H1 + problem-first subhead → services (consulting, knowledge base engineering, agentic RAG) → **named expert quote** → leadership → compliance and security approach | Named-expert blocks are an E-E-A-T pattern [SD-C, C4]. **Not usable for us** (no people named on the site). Substitute a "how we test" method block. |

### 4.2 Recommended service-page template for QentrixAI

Derived from §4.1. The order is fixed so answer engines and buyers find the same thing in the same place.

1. Breadcrumb (Services → page), with `BreadcrumbList` schema
2. **H1 = primary keyword** (e.g. "RAG development company") + one-sentence outcome subhead + Book a strategy call / See case studies
3. "When this fits / when it doesn't" (Vstorm's "fits when / watch out" pattern [V1]). This is the "talks you out of AI" signal buyers ask for [§2.6].
4. Problems we solve, phrased as the buyer's questions (PixelPlex pattern [P1]; wording from §2)
5. What we build: scope blocks with engineering specifics (retrieval, evals, permissions, latency)
6. Proof: a case study or product with real status. Qualitative unless figures exist (`[NEEDS: …]`).
7. How the engagement runs: week-by-week, and what you own at handover
8. **What it costs**: ranges or cost drivers [AC signal 2; SD-C, C5]
9. Stack, with "model kept replaceable" (the lock-in answer)
10. FAQ, 5–7 questions from §1.2, with `FAQPage` schema
11. Related services, industries and insights, then the CTA
12. A visible "Last updated" date [SD-C, C4]

---

## Sources

**[AC] Google autocomplete.** `https://suggestqueries.google.com/complete/search?client=firefox&hl=en&gl=us&q=<query>`, two batches, about 135 seeds, fetched 2026-11-27. The raw output was captured in session. Every string quoted above is reproducible with this URL.

**[SD] Earlier pass.** `docs/revamp/research/search-demand.md` (A1 rows #1–21, A3 brand, Part C citation evidence with its own sources C1–C16) and `docs/revamp/02-research.md`.

**Industry reports.**
- [R1] Menlo Ventures, "2026: The State of Enterprise AI", 2026-11-03, https://menlovc.com/perspective/2026-the-state-of-enterprise-ai
- [R2] G2, "2026 AI Agents Insight Report", 2026-10-14, https://sell.g2.com/g2-2026-ai-agents-insight-report ; press release https://www.prnewswire.com/news-releases/new-g2-research-ai-agents-have-moved-from-pilot-to-production-but-oversight-comes-at-a-cost-302908654.html
- [R3] Wing VC, "The State of AI in the Enterprise", 2026-01-11, https://docs.wing.vc/content/the-state-of-ai-in-the-enterprise
- [R4] VentureBeat Research, 2026-07-24, https://venturebeat.com/ai/venturebeat-research-where-enterprise-ai-agent-governance-hasnt-caught-up ; 2026-08-12, https://venturebeat.com/resources/agentic-orchestration-enterprise-ai-organizations-know-how-to-govern-agents-but-still-cant-meter-what-they-cost
- [R5] McKinsey, "The state of AI in 2026", 2026-08-25, https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai
- Cross-report reconciliation (why "95% fail" is a narrow measure): https://rainvent.ai/the-state-of-enterprise-ai-late-2026-what-the-reports-agree-on-and-where-they-contradict-each-other

**Service-page structure examples** (fetched or searched 2026-11-27).
- [V1] https://vstorm.co/ai-agent-development-company ; https://vstorm.co/agentic-ai-development-company
- [V2] https://vstorm.co/rag-development-service/
- [P1] https://pixelplex.io/services/rag-development-company ; https://pixelplex.io/services/agentic-ai-development-company
- [F1] https://www.forasoft.com/ai-call-agent-development
- [L1] https://www.leewayhertz.com/ai-agent-development-company
- [N1] https://www.n-ix.com/rag-development-services/

**Buyer-language threads.** Linked inline in §2. They're all Reddit or Hacker News, collected with Parallel web search on 2026-11-27. Dates range from 2024-07 (HN PDF thread) to 2026-11, and most are from 2026.

## Limits

- Relative demand only. Autocomplete presence isn't volume, and its absence doesn't mean zero demand.
- PAA boxes, ads and AI Overviews weren't observable. The questions are PAA-style, built from autocomplete, threads and competitor FAQs.
- Reddit skews toward builders and small businesses. Mid-market buyer language is inferred from the survey sources [R2–R5] as much as from threads.
- No QentrixAI performance figures were used. Any latency, accuracy or cost number on our pages needs owner-supplied data (`[NEEDS: …]`).
