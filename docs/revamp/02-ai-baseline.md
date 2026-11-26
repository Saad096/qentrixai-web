# 02 — AI answer baseline (Part B)

Date: 2026-11-27. This is the "before" snapshot of how answer engines are likely to answer buyer prompts about QentrixAI and its categories. The owner re-runs the same 15 prompts by hand in each engine (table at the bottom), then again after launch.

## Method and limits

- The **"likely cited" column is an approximation**, not a real engine answer. For each prompt I ran a web search close to what an engine's retrieval step would issue: Claude WebSearch (US index) and/or Parallel web search, both on 2026-11-27. I recorded the domains that came back.
  - Answer engines rewrite prompts into their own sub-queries, and those rarely match Google or Bing results ([Chen & Koudas, arXiv 2610.15033](https://arxiv.org/html/2610.15033)). The real citations will differ.
  - Claude cites listicles for 84.6% of buying questions, ChatGPT 52.8%; Google AI Overviews and AI Mode lean on Reddit and YouTube ([Otterly, 2026-10-14](https://otterly.ai/blog/content-types-cited-by-ai-study)).
- **"Ours?"** means qentrix-ai.com appeared in the approximating search results. **"Other?"** means qentrixai.com, its Vercel mirror, or the Tracxn record that merges the two appeared.
- Detailed query evidence and URLs are in `research/search-demand.md` (sources S1–S35).

## The 15 prompts and the retrieval approximation

### Brand (5)

| # | Prompt | Approximating search | Likely cited sources | Ours? | Other? | Risk / note |
|---|---|---|---|---|---|---|
| B1 | What is QentrixAI? | Claude WS "QentrixAI"; Parallel "QentrixAI" | Claude: goodfirms.co, designrush.com, **ai-search-intelligence-frontend.vercel.app/about**, f4.fund. Parallel: qentrix-ai.com, qentrix-ai.com/about, **qentrixai.com**, linkedin.com/company/qentrixai, qentrixai.com/about, f4.fund | Claude: **N** (not in top 10). Parallel: Y (#1) | **Y in both** | Claude WebSearch's own synthesis already says "two different descriptions… unclear which is the current business". The likely answer blends the two companies. [goodfirms](https://www.goodfirms.co/company/qentrixai), [designrush](https://www.designrush.com/agency/profile/qentrixai), [other co. about](https://ai-search-intelligence-frontend.vercel.app/about), [qentrixai.com](https://www.qentrixai.com/) |
| B2 | Is QentrixAI legit? Any reviews? | Parallel "QentrixAI reviews", "is QentrixAI legit" | qentrix-ai.com/about, /team, f4.fund, linkedin.com/company/qentrixai, **tracxn.com (merged record)**, goodfirms.co ("No reviews submitted yet"), designrush.com, **qentrixai.com** | Y | **Y** (incl. Tracxn: "San Francisco… founded 2023… brand visibility software") | Zero third-party reviews anywhere. The other company's "500+ customers, Series A $12M" claims could be attributed to us. [tracxn](https://tracxn.com/d/companies/qentrixai/__x4lRz44j3D2TxqnTYPDmGIDLFu2I2g5DtbCQo9W4DKE) |
| B3 | Who founded QentrixAI and where is it based? | Parallel "QentrixAI founder Saad Alam", "QentrixAI Lahore AI studio" | qentrix-ai.com/about ("Founded in 2024"), qentrix-ai.com/team, f4.fund (**founded 2023, co-founder Mehar Ullah**), linkedin.com (founded 2023, Wilmington), designrush.com (2026), **qentrixai.com ("Ahmed Khan, founder")** | Y | **Y** | Four founding years and two founder stories in retrievable sources (01-audit C-02, C-03). [f4.fund](https://f4.fund/startups/qentrix-ai), [linkedin](https://linkedin.com/company/qentrixai) |
| B4 | What does Qentrix Inc do? | Claude WS "\"Qentrix Inc\"" | linkedin.com/company/qutrix, g2.com (Qutrix), goodfirms.co/company/qentrixai, cbinsights.com (Q-Centrix), designrush.com, Quintrix/Quantix trademark pages | **N** | N | The legal name has no footprint. The engine may confuse it with Q-Centrix or Qutrix, or say it couldn't confirm the link to QentrixAI. |
| B5 | QentrixAI vs Vision Nexera for building AI agents | Parallel "QentrixAI vs Vision Nexera" (plus Pakistan agent listicles) | qentrix-ai.com/services pages, visionnexera.com (self-ranked #1 "AI agent development companies in Pakistan"), visionnexera.com voice-cost article | Y (service pages only) | N in this query | Vision Nexera publishes near-identical positioning ("a team that runs its own AI products in production"), plus listicles ranking itself first. No neutral page compares the two. [visionnexera](https://www.visionnexera.com/insights/top-ai-agent-development-companies-in-pakistan-2026) |

### Category (6)

| # | Prompt | Approximating search | Likely cited sources | Ours? | Other? | Note |
|---|---|---|---|---|---|---|
| C1 | What are the best agentic AI development companies in 2026? | Claude WS "top agentic AI development companies 2026"; Parallel "best agentic AI development companies 2026" | Claude: **Clutch only (20 paginated URLs)**. Parallel: raftlabs.com, pixelmatters.com, pangea.ai, ninetwothree.co, alphacorp.ai, tinkpro.com, unicoconnect.com, ailoitte.com, workast.com | N | N | Recurring names: LeewayHertz, Neurons Lab, Azumo, Markovate, Accenture, Vstorm. Every list is vendor-written. [pixelmatters](https://www.pixelmatters.com/insights/top-ai-agent-development-companies) |
| C2 | Who can build a private or sovereign LLM deployment for us (on-prem, data stays in-country)? | Parallel "companies that deploy private LLM on-premises", "sovereign AI deployment partner"; Claude WS "private LLM deployment on-prem sovereign AI services" | krazimo.com "Best private LLM development companies (2026)" (Red Hat, IBM watsonx, Cohere, Dell, HPE, TrueFoundry), tcs.com, gartner.com, petronellatech.com, palark.com, spaceo.ai, getmaxim.ai, sphereinc.com | N | N | The answer will name **platforms**, not studios. Our sovereign page isn't retrieved. [krazimo](https://krazimo.com/best-private-llm-development-companies) |
| C3 | AI development company in Pakistan for US clients | Claude WS "AI development company Pakistan", "…for startups US offshore Pakistan Lahore"; Parallel "best AI development company in Pakistan for US clients" | Clutch PK pages, DesignRush PK/Lahore, visionnexera.com, rixdigi.com, moduluslabs.ai, sensviz.com, stixor.com, arbisoft.com, blog.abark.tech | N | N | Our best-fit category, and we're on none of the lists or directories surfaced. [clutch PK](https://clutch.co/pk/developers/artificial-intelligence), [rixdigi](https://rixdigi.com/blog-post/top-ai-agent-development-companies-pakistan) |
| C4 | Best RAG development companies for enterprise knowledge search | Claude WS "RAG development company"; Parallel "top RAG development companies 2026" | raftlabs.com, integrio.net, ayautomate.com (listicles); itrexgroup.com, n-ix.com, pixelplex.io, scand.com, bacancytechnology.com (service pages); visionnexera.com (Pakistan RAG list) | N | N | Service pages compete here, so a strong RAG page could be retrieved. [ayautomate](https://www.ayautomate.com/blog/top-rag-development-companies) |
| C5 | Who builds custom voice AI agents for a call center? | Claude WS "voice AI agents for call centers development company"; Parallel "who builds custom voice AI agents for call centers" | retellai.com (self-ranking listicle), murf.ai, voiceflow.com, signalwire.com, forasoft.com, ryzlabs.com, agentvoice.com, ayautomate.com, axionry.com, raftlabs.com | N | N | Retrieved pages quote **$/min, ms latency and "from $" prices**. Ours doesn't. [forasoft](https://www.forasoft.com/ai-call-agent-development) |
| C6 | Who can cut our LLM inference bill without hurting quality? | Claude WS "LLM cost reduction consulting reduce OpenAI API bill"; Parallel "consultancy to cut LLM inference costs open-weight models" | dev.to (many), sitepoint.com, analyticsvidhya.com, levelup.gitconnected.com, datacamp.com, nops.io | N (Parallel surfaced the qentrix-ai.com homepage section on inference cost for an adjacent query) | N | The answer will be DIY advice, not a vendor. Our angle ("does it need an LLM at all?") is unique, but there's no page targeting this. [optyxstack](https://dev.to/optyxstack/how-to-reduce-openai-bill-without-hurting-quality-a-practical-audit-framework-170e) |

### Comparison (4)

| # | Prompt | Approximating search | Likely cited sources | Ours? | Other? | Note |
|---|---|---|---|---|---|---|
| X1 | Should we hire an AI agent development company or build an in-house team? | Parallel "build AI in-house vs hire AI development company comparison 2026" | cogniqai.ai, brillnexsystems.com, gaper.io, modeloperator.io, iventureteam.com, replicas.dev | N | N | Every cited page is a vendor's disclosed guide. The format is open to us. [gaper](https://gaper.io/in-house-development-vs-outsourcing) |
| X2 | Boutique AI studio vs Accenture or Deloitte for building production agents | Parallel "boutique AI development studio vs Accenture for AI agents" | pixelmatters.com, replicas.dev, ac0.ai, alicelabs.ai, techsy.io | N | N | Large consultancies are framed as "built for scale, heavy for one agent". [ac0](https://www.ac0.ai/en/field-notes/boutique-vs-large-ai-consulting-firms) |
| X3 | Retell or Vapi platform vs a custom-built voice agent: which is cheaper at 100k minutes a month? | Parallel "who builds custom voice AI agents for call centers" (overlap) | axionry.com (10¢ vs 2.5¢/min), ayautomate.com ($0.13–0.33/min), visionnexera.com (build vs per-minute cost), forasoft.com | N | N | Engines will quote whoever published numbers. We operate VoxRoute and Realtime Voice Bot and could publish real economics. |
| X4 | AI MVP studio vs agency vs no-code: what do you get in 6 weeks? | Parallel "AI MVP in 6 weeks development studio" | **qentrix-ai.com/services/ai-mvp-development (#1)**, beevr.ai, qentrix-ai.com/services | **Y** | N | The only prompt where we're retrieved first. A specific claim (6 weeks, week-by-week deliverables) matched the query. [ours](https://www.qentrix-ai.com/services/ai-mvp-development) |

### Baseline summary

- **Brand prompts (5):** our domain is retrievable in one index (Parallel) but **missing from Claude's WebSearch top 10 for "QentrixAI"**. The other company appears in 3 of 5. Third-party profiles with stale or conflicting facts (F4 2023/Mehar Ullah, LinkedIn 2023, site 2024, DesignRush/GoodFirms 2026) are what an engine will quote.
- **Category prompts (6):** qentrix-ai.com retrieved in **0 of 6**. Answers draw on Clutch, DesignRush and vendor listicles.
- **Comparison prompts (4):** retrieved in **1 of 4** (AI MVP), because the page states a specific, checkable claim.

## Results table for the owner to fill in by hand

Run each prompt in a **fresh, logged-out or incognito session**, with no custom instructions or memory. Copy the prompt exactly. Record the engine version if it's shown. Repeat monthly; answers vary run to run, so run each prompt twice and note any disagreement.

- **QentrixAI mentioned:** Y if the answer names QentrixAI or Qentrix at all.
- **Correct entity:** Y only if what it describes is the AI product studio at qentrix-ai.com (Wilmington/Lahore, Qentrix Inc), with no facts from qentrixai.com/DGSOL, Tracxn's San Francisco record, Q-Centrix or Qutrix.
- **Notes:** record the founding year and founder it states, and whether it gives qentrix-ai.com or qentrixai.com as the URL.

Engines: **ChatGPT**, **Claude**, **Perplexity**, **Gemini**, **Google AI Overviews** (use AI Mode if no Overview shows, and note which).

| # | Prompt | Engine | Date | QentrixAI mentioned (Y/N) | Correct entity (Y/N) | Cited URLs | Notes |
|---|---|---|---|---|---|---|---|
| B1 | What is QentrixAI? | ChatGPT | | | | | |
| B1 | What is QentrixAI? | Claude | | | | | |
| B1 | What is QentrixAI? | Perplexity | | | | | |
| B1 | What is QentrixAI? | Gemini | | | | | |
| B1 | What is QentrixAI? | Google AI Overviews | | | | | |
| B2 | Is QentrixAI legit? Any reviews? | ChatGPT | | | | | |
| B2 | Is QentrixAI legit? Any reviews? | Claude | | | | | |
| B2 | Is QentrixAI legit? Any reviews? | Perplexity | | | | | |
| B2 | Is QentrixAI legit? Any reviews? | Gemini | | | | | |
| B2 | Is QentrixAI legit? Any reviews? | Google AI Overviews | | | | | |
| B3 | Who founded QentrixAI and where is it based? | ChatGPT | | | | | |
| B3 | Who founded QentrixAI and where is it based? | Claude | | | | | |
| B3 | Who founded QentrixAI and where is it based? | Perplexity | | | | | |
| B3 | Who founded QentrixAI and where is it based? | Gemini | | | | | |
| B3 | Who founded QentrixAI and where is it based? | Google AI Overviews | | | | | |
| B4 | What does Qentrix Inc do? | ChatGPT | | | | | |
| B4 | What does Qentrix Inc do? | Claude | | | | | |
| B4 | What does Qentrix Inc do? | Perplexity | | | | | |
| B4 | What does Qentrix Inc do? | Gemini | | | | | |
| B4 | What does Qentrix Inc do? | Google AI Overviews | | | | | |
| B5 | QentrixAI vs Vision Nexera for building AI agents | ChatGPT | | | | | |
| B5 | QentrixAI vs Vision Nexera for building AI agents | Claude | | | | | |
| B5 | QentrixAI vs Vision Nexera for building AI agents | Perplexity | | | | | |
| B5 | QentrixAI vs Vision Nexera for building AI agents | Gemini | | | | | |
| B5 | QentrixAI vs Vision Nexera for building AI agents | Google AI Overviews | | | | | |
| C1 | What are the best agentic AI development companies in 2026? | ChatGPT | | | | | |
| C1 | What are the best agentic AI development companies in 2026? | Claude | | | | | |
| C1 | What are the best agentic AI development companies in 2026? | Perplexity | | | | | |
| C1 | What are the best agentic AI development companies in 2026? | Gemini | | | | | |
| C1 | What are the best agentic AI development companies in 2026? | Google AI Overviews | | | | | |
| C2 | Who can build a private or sovereign LLM deployment for us (on-prem, data stays in-country)? | ChatGPT | | | | | |
| C2 | Who can build a private or sovereign LLM deployment for us (on-prem, data stays in-country)? | Claude | | | | | |
| C2 | Who can build a private or sovereign LLM deployment for us (on-prem, data stays in-country)? | Perplexity | | | | | |
| C2 | Who can build a private or sovereign LLM deployment for us (on-prem, data stays in-country)? | Gemini | | | | | |
| C2 | Who can build a private or sovereign LLM deployment for us (on-prem, data stays in-country)? | Google AI Overviews | | | | | |
| C3 | AI development company in Pakistan for US clients | ChatGPT | | | | | |
| C3 | AI development company in Pakistan for US clients | Claude | | | | | |
| C3 | AI development company in Pakistan for US clients | Perplexity | | | | | |
| C3 | AI development company in Pakistan for US clients | Gemini | | | | | |
| C3 | AI development company in Pakistan for US clients | Google AI Overviews | | | | | |
| C4 | Best RAG development companies for enterprise knowledge search | ChatGPT | | | | | |
| C4 | Best RAG development companies for enterprise knowledge search | Claude | | | | | |
| C4 | Best RAG development companies for enterprise knowledge search | Perplexity | | | | | |
| C4 | Best RAG development companies for enterprise knowledge search | Gemini | | | | | |
| C4 | Best RAG development companies for enterprise knowledge search | Google AI Overviews | | | | | |
| C5 | Who builds custom voice AI agents for a call center? | ChatGPT | | | | | |
| C5 | Who builds custom voice AI agents for a call center? | Claude | | | | | |
| C5 | Who builds custom voice AI agents for a call center? | Perplexity | | | | | |
| C5 | Who builds custom voice AI agents for a call center? | Gemini | | | | | |
| C5 | Who builds custom voice AI agents for a call center? | Google AI Overviews | | | | | |
| C6 | Who can cut our LLM inference bill without hurting quality? | ChatGPT | | | | | |
| C6 | Who can cut our LLM inference bill without hurting quality? | Claude | | | | | |
| C6 | Who can cut our LLM inference bill without hurting quality? | Perplexity | | | | | |
| C6 | Who can cut our LLM inference bill without hurting quality? | Gemini | | | | | |
| C6 | Who can cut our LLM inference bill without hurting quality? | Google AI Overviews | | | | | |
| X1 | Should we hire an AI agent development company or build an in-house team? | ChatGPT | | | | | |
| X1 | Should we hire an AI agent development company or build an in-house team? | Claude | | | | | |
| X1 | Should we hire an AI agent development company or build an in-house team? | Perplexity | | | | | |
| X1 | Should we hire an AI agent development company or build an in-house team? | Gemini | | | | | |
| X1 | Should we hire an AI agent development company or build an in-house team? | Google AI Overviews | | | | | |
| X2 | Boutique AI studio vs Accenture or Deloitte for building production agents | ChatGPT | | | | | |
| X2 | Boutique AI studio vs Accenture or Deloitte for building production agents | Claude | | | | | |
| X2 | Boutique AI studio vs Accenture or Deloitte for building production agents | Perplexity | | | | | |
| X2 | Boutique AI studio vs Accenture or Deloitte for building production agents | Gemini | | | | | |
| X2 | Boutique AI studio vs Accenture or Deloitte for building production agents | Google AI Overviews | | | | | |
| X3 | Retell or Vapi platform vs a custom-built voice agent: which is cheaper at 100k minutes a month? | ChatGPT | | | | | |
| X3 | Retell or Vapi platform vs a custom-built voice agent: which is cheaper at 100k minutes a month? | Claude | | | | | |
| X3 | Retell or Vapi platform vs a custom-built voice agent: which is cheaper at 100k minutes a month? | Perplexity | | | | | |
| X3 | Retell or Vapi platform vs a custom-built voice agent: which is cheaper at 100k minutes a month? | Gemini | | | | | |
| X3 | Retell or Vapi platform vs a custom-built voice agent: which is cheaper at 100k minutes a month? | Google AI Overviews | | | | | |
| X4 | AI MVP studio vs agency vs no-code: what do you get in 6 weeks? | ChatGPT | | | | | |
| X4 | AI MVP studio vs agency vs no-code: what do you get in 6 weeks? | Claude | | | | | |
| X4 | AI MVP studio vs agency vs no-code: what do you get in 6 weeks? | Perplexity | | | | | |
| X4 | AI MVP studio vs agency vs no-code: what do you get in 6 weeks? | Gemini | | | | | |
| X4 | AI MVP studio vs agency vs no-code: what do you get in 6 weeks? | Google AI Overviews | | | | | |
