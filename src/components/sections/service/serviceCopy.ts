/**
 * Page copy for /services/[slug] that serviceDetail.ts doesn't carry, in
 * the order of the service-page template (research/keywords-2026.md §4.2):
 *
 *   h1        the primary keyword for the page (§1.2)
 *   notFit    "when it doesn't fit", with the page to read instead
 *   problems  the buyer's own questions (§2 buyer language) and our answer
 *   cost      what drives the cost. No prices and no invented figures.
 *   faqs      extra page-specific questions, added to serviceDetail's two
 *   mvp       the secondary hero action points at the six-week MVP
 *   steps     an engagement shape for services that don't follow the
 *             five build phases (staffing, operations, strategy)
 *
 * "When it fits" reuses serviceDetail `signals`. Shared facts (phases,
 * handover, buyer-risk FAQ) keep their single source elsewhere.
 */
export type ServiceCopy = {
  h1: string;
  notFit: { text: string; href?: string; link?: string }[];
  problems: { q: string; a: string }[];
  cost: string[];
  faqs: { question: string; answer: string }[];
  mvp?: boolean;
  steps?: { title: string; body: string }[];
};

/** How cost stays visible on every engagement. Shared, said once per page. */
export const COST_VISIBLE = [
  "The build is priced in writing after a scoping call, before any work starts.",
  "Monthly running cost is estimated during design, from your expected volume.",
  "Token, GPU and storage spend each get a ceiling and an alert.",
  "Cost is tracked per route and per model from the first release.",
];

export const LAST_UPDATED = "November 2026";

export const serviceCopy: Record<string, ServiceCopy> = {
  "generative-ai": {
    h1: "Generative AI development services",
    notFit: [
      { text: "The job is mainly taking actions across your systems. That's an agent.", href: "/services/agentic-ai", link: "Agentic AI development" },
      { text: "You need answers from a large document library, with sources.", href: "/services/rag-enterprise-search", link: "RAG development" },
      { text: "A rules engine or a search box would do the job. We'll say so on the first call." },
    ],
    problems: [
      { q: "Our chatbot makes things up. How do we stop it?", a: "We define a correct answer on your real inputs, ground the model in your data and test the refusal paths. A made-up answer becomes an eval case that fails the build next time." },
      { q: "Prompt changes fix one case and break two others. Why?", a: "Nothing is measuring the trade-off. An eval set built from your inputs scores every prompt change before it merges." },
      { q: "Our token bill is one line on an invoice. What is it paying for?", a: "We trace cost per call and per route, so you can see which feature spends the money and send easy requests to a cheaper model." },
    ],
    cost: [
      "Requests per day, and how long each prompt and answer is",
      "Whether answers need retrieval over your data, and how much data",
      "The accuracy bar: a stricter bar needs a larger eval set and often a larger model",
      "Integrations: sign-in, admin views and the systems it reads from",
    ],
    faqs: [
      { question: "How much does an AI chatbot cost to run each month?", answer: "It depends on traffic, prompt length and the model that clears your accuracy bar. We estimate it from your expected volume during design, set a ceiling with an alert, and show you the number before the build starts." },
      { question: "Do we need an LLM app or an AI agent?", answer: "If it answers or drafts, an LLM app. If it takes actions across systems in several steps, an agent. Many products start as the first and grow into the second." },
    ],
  },

  "agentic-ai": {
    h1: "AI agent development company",
    notFit: [
      { text: "The process is fixed rules with no judgement. A workflow tool is cheaper.", href: "/services/no-code-automation", link: "AI workflow automation" },
      { text: "Nobody has written down how the work is done today. Start by deciding what to automate.", href: "/services/ai-strategy-consulting", link: "AI strategy consulting" },
      { text: "You want an agent that spends money or contacts customers with no human approval. We won't build that." },
    ],
    problems: [
      { q: "What happens when the agent picks the wrong tool?", a: "Every tool has a typed contract and a permission scope, and the graph decides what happens on failure. A bad call is retried, escalated or stopped, and the trace shows which." },
      { q: "Can an agent run up a bill over a weekend?", a: "Step budgets and a cost ceiling per run are enforced in code. A supervisor ends any run whose retries are spent." },
      { q: "How do we let it near production data?", a: "Reversible steps run unattended. Anything that spends money, contacts a customer or changes a record waits for a person, and each approval is logged." },
    ],
    cost: [
      "How many steps and tools a run needs, and how many need a model's judgement",
      "Run volume, and how many runs a person must approve",
      "The systems it connects to, and whether they have usable APIs",
      "Whether the agent also needs retrieval over your documents",
    ],
    faqs: [
      { question: "How much does it cost to build an AI agent in 2026?", answer: "It depends on the number of tools, the systems behind them and the accuracy bar for the judgement steps. One well-scoped workflow fits our six-week MVP. We price in writing after a scoping call, before any build starts." },
      { question: "How long does it take to build an AI agent?", answer: "One workflow with its tools, approvals and tracing usually fits six weeks. Multi-agent systems across several teams take longer, so we phase them and each phase ships on its own." },
      { question: "Do you build MCP servers?", answer: "Yes. We expose your systems to agents through MCP servers with typed tools and scoped permissions, so any compatible client can use them and you aren't tied to one agent framework." },
    ],
  },

  "rag-enterprise-search": {
    h1: "RAG development company",
    notFit: [
      { text: "You need fields pulled out of documents into a system of record.", href: "/services/nlp-document-ai", link: "Document AI" },
      { text: "The model has to learn a format or a tone, not look facts up.", href: "/services/model-training", link: "LLM fine-tuning" },
      { text: "Most of your documents are out of date. We'd audit the knowledge base before building on it." },
    ],
    problems: [
      { q: "Our chatbot is right most of the time. Why is the last 10% so hard?", a: "Usually retrieval found the wrong passage and the model wrote a fluent answer over it. We measure retrieval recall separately, so you can see which half failed." },
      { q: "Can it respect who is allowed to see what?", a: "Yes. Results are filtered at retrieval against your identity provider, so a passage someone can't open never reaches the model." },
      { q: "Nobody uses our current search. Why would this be different?", a: "Hybrid keyword and vector search with re-ranking finds passages by meaning and by exact term. Every answer links to its source, so people can check it." },
    ],
    cost: [
      "Corpus size, file formats and how often documents change",
      "Scans, tables and handwriting, which need heavier ingestion",
      "The permission model: one access level or per-document rules",
      "Query volume and the model that clears your accuracy bar",
    ],
    faqs: [
      { question: "RAG or fine-tuning: which do we need?", answer: "RAG when answers depend on facts that change or must be cited. Fine-tuning when the model needs a format, tone or narrow skill. Most teams need RAG first, and some add fine-tuning later." },
      { question: "How long does a RAG build take?", answer: "A first release over one document set, with citations, permissions and an eval suite, fits our six-week MVP. Larger estates with many sources are phased." },
    ],
  },

  "nlp-document-ai": {
    h1: "AI document processing and data extraction",
    notFit: [
      { text: "You want people to ask questions across a document library.", href: "/services/rag-enterprise-search", link: "RAG development" },
      { text: "Every document uses one fixed template. A template OCR tool may be enough, and we'll say so." },
      { text: "Nobody can review uncertain fields. Extraction without a review queue fails quietly." },
    ],
    problems: [
      { q: "Extraction breaks every time a layout changes. Why?", a: "Templates and regex depend on position. We extract by meaning, score each field's confidence and send uncertain values to a reviewer." },
      { q: "Can it read scans, tables and handwriting?", a: "Yes, with accuracy measured per field on your own documents, bad scans included. You see the numbers before go-live." },
      { q: "We still copy values into spreadsheets. Where would they go?", a: "Straight into the system your team already uses, each with a link back to the page it came from." },
    ],
    cost: [
      "Document types, and how much their layouts vary",
      "Pages per month, and how fast results are needed",
      "The accuracy bar per field, and how much goes to review",
      "The systems the values are written into",
    ],
    faqs: [
      { question: "OCR, IDP or an LLM: what's the difference?", answer: "OCR turns pixels into text. Intelligent document processing turns that text into named fields with checks. We combine OCR, layout models and an LLM where each is strongest, and measure the result per field." },
      { question: "Should we use Textract or Google Document AI instead?", answer: "Often yes for standard forms, and we'll say so. We build custom when your documents vary too much for them, or when you need per-field accuracy and a review queue they don't give you." },
    ],
  },

  "voice-ai": {
    h1: "AI voice agent development company",
    notFit: [
      { text: "Most callers need a person: complaints, negotiations, bad news. A voice agent would frustrate them." },
      { text: "Your telephony can't stream audio yet. That gets fixed first." },
      { text: "You want an off-the-shelf receptionist with no integrations. A hosted platform will cost less." },
    ],
    problems: [
      { q: "The bot keeps cutting callers off. Is that latency?", a: "Partly. Turn-taking matters as much: when to stop listening and when to let the caller interrupt. We tune both and measure them on your phone line." },
      { q: "What if it quotes a wrong price or invents an appointment?", a: "Prices, stock and slots come from your systems through tools, never from the model's memory. Below a confidence threshold, the call goes to a person." },
      { q: "Can it hand over without the caller repeating themselves?", a: "Yes. The transfer carries the transcript and the caller's intent to whoever picks up." },
    ],
    cost: [
      "Call minutes per month, and the share handled end to end",
      "Your telephony provider and how the audio reaches the agent",
      "Speech recognition and synthesis vendors, which charge per minute",
      "Integrations: CRM, calendar, booking or ATS",
    ],
    faqs: [
      { question: "How much does an AI voice agent cost?", answer: "Build cost depends on the call flows and integrations. Running cost is mostly per-minute speech and model fees, which we estimate from your call volume during design and track per call after launch." },
      { question: "Vapi or Retell, or a custom build?", answer: "A platform is faster to start. A custom loop gives you control of latency, turn-taking and cost per minute. We recommend one after looking at your call volume and flows." },
    ],
  },

  "computer-vision": {
    h1: "Computer vision development company",
    notFit: [
      { text: "The cameras can't see what you care about. Placement comes before a model." },
      { text: "Results must come in milliseconds on a device with no network.", href: "/services/edge-ai", link: "Edge AI" },
      { text: "There's no way to collect footage from your real sites. Accuracy can't be measured without it." },
    ],
    problems: [
      { q: "Can it run on the cameras we already have?", a: "Often, yes. We test on footage from your cameras, in your lighting, before recommending new hardware." },
      { q: "It worked in the demo and fails at night. Why?", a: "Demo footage is clean. We measure accuracy on night, glare and blocked views, and alert when a camera degrades." },
      { q: "How do we stop someone fooling face recognition with a photo?", a: "Liveness and anti-spoofing checks run before a match is accepted, and every event is logged for audit." },
    ],
    cost: [
      "Number of cameras and sites",
      "How much labelled footage exists, and how much must be labelled",
      "Edge or cloud inference, and the hardware that implies",
      "The accuracy bar and how errors are reviewed",
    ],
    faqs: [
      { question: "Edge or cloud inference?", answer: "Edge when the network is unreliable, latency matters or footage can't leave the site. Cloud when you need heavier models and the bandwidth is there. Many systems use both." },
    ],
  },

  "ai-saas-and-mobile": {
    h1: "AI SaaS and mobile app development company",
    mvp: true,
    notFit: [
      { text: "You haven't put the idea in front of users yet. Start smaller.", href: "/services/ai-mvp-development", link: "6-week AI MVP" },
      { text: "The model is the whole product and the app is a thin shell.", href: "/services/generative-ai", link: "LLM application development" },
    ],
    problems: [
      { q: "We started in Cursor or Bolt and got stuck at 80%. Can you finish it?", a: "Yes. We review the code first, keep what holds up and say what has to be rebuilt before we quote." },
      { q: "How do we bill customers for AI usage?", a: "Tenancy, roles and metered billing go into the data model from day one, so usage is counted per customer before the first invoice." },
      { q: "Will the app work on a bad mobile connection?", a: "We build an offline cache and conflict-safe sync, and test on throttled networks before release." },
    ],
    cost: [
      "Platforms: web, iOS, Android or all three",
      "The billing model and the number of roles",
      "Offline needs and how complex the sync is",
      "The AI features and their running cost per user",
    ],
    faqs: [
      { question: "How much does it cost to build an AI app?", answer: "It depends on platforms, roles, billing and the AI features. We scope it in writing after a call, and give you the running cost per user of the AI features alongside the build price." },
    ],
  },

  "ai-mvp-development": {
    h1: "AI MVP development in six weeks",
    mvp: true,
    notFit: [
      { text: "You need the full product, with billing and several platforms.", href: "/services/ai-saas-and-mobile", link: "AI SaaS and mobile" },
      { text: "You can't yet name the one workflow to start with.", href: "/services/ai-strategy-consulting", link: "AI strategy consulting" },
      { text: "There's no data to test it on yet. We'd help you collect it first." },
    ],
    problems: [
      { q: "Agencies keep showing us polished demos. How is this different?", a: "The MVP is deployed in your cloud with an eval suite in your CI and a runbook. Your team can redeploy it without us." },
      { q: "Who decides what better looks like?", a: "We agree the success metric in writing in week one, with the number it starts at. Every weekly demo is measured against it." },
      { q: "What happens after week six?", a: "You keep everything. Your team runs it, we continue the build, or someone else does. The repo and the decision record make each option practical." },
    ],
    cost: [
      "Fixed scope: one workflow, one user group, one deployment",
      "The integrations that workflow needs on day one",
      "Data preparation, if the data isn't ready",
      "Where it's deployed, and the security review that needs",
    ],
    faqs: [
      { question: "What does an AI MVP cost?", answer: "The scope is fixed, so the price is agreed in writing before week one and only moves if the scope does. We quote after a scoping call." },
      { question: "Can a startup with no data team do this?", answer: "Yes. We audit the data you have in week one and say what's missing before the build starts." },
    ],
  },

  "ai-strategy-consulting": {
    h1: "AI strategy consulting services",
    mvp: true,
    notFit: [
      { text: "You already know the use case and have the data. Go straight to a build.", href: "/services/ai-mvp-development", link: "6-week AI MVP" },
      { text: "You need a deck to justify a decision already made. We write down what the data supports, even when the answer is no." },
    ],
    problems: [
      { q: "Which AI project should we start with?", a: "The one with a clear number to move and data that supports it. We rank candidates on both and test the riskiest assumption first." },
      { q: "Do we even need AI for this?", a: "Sometimes not. If a rule, a report or a search box solves it, the document says so." },
      { q: "Should we build or buy?", a: "Each call is written down with the options we rejected and why, so the decision survives a change of team." },
    ],
    cost: [
      "The number of candidate use cases to assess",
      "How many data sources must be audited",
      "How many people we interview",
      "Whether a vendor review for build-or-buy is included",
    ],
    steps: [
      { title: "Interview", body: "We talk to the people who would use each candidate system and the people who own its data." },
      { title: "Audit the data", body: "What you actually have, checked against what each use case needs." },
      { title: "Rank and decide", body: "Candidates ranked by value and feasibility, with each build-or-buy call written down." },
      { title: "Hand over the roadmap", body: "A sequenced plan with the riskiest assumption first. You own it and can build with anyone." },
    ],
    faqs: [
      { question: "What does an AI readiness assessment cover?", answer: "Your data, the systems it lives in, the skills on your team and the governance you'd need. Each finding is tied to a candidate use case." },
    ],
  },

  "hire-ai-engineers": {
    h1: "Hire senior AI developers",
    notFit: [
      { text: "You want someone else to own the outcome. A scoped project fits better.", href: "/services/ai-mvp-development", link: "6-week AI MVP" },
      { text: "You need a large team fast at the lowest rate. A marketplace will be cheaper." },
    ],
    problems: [
      { q: "How fast can engineers start?", a: "After a scoping call we propose engineers and a start date. They commit to your repo in their first week." },
      { q: "Will the knowledge leave when they do?", a: "They write decision records as they go and end every rotation with a written handover." },
      { q: "Will they work our hours?", a: "We agree overlap hours with your team before anyone starts, so standups and reviews happen live." },
    ],
    cost: [
      "The number of engineers and their mix of skills",
      "How long the engagement runs",
      "The overlap hours your team needs",
      "Any time on site",
    ],
    steps: [
      { title: "Scope the role", body: "We agree the skills, the overlap hours and what done looks like." },
      { title: "Meet the engineers", body: "You meet the people we propose before they start." },
      { title: "Work in your process", body: "Your repo, your CI, your standup and your review rules." },
      { title: "Hand over", body: "A written handover at the end of each rotation. Team size changes at a month's notice." },
    ],
    faqs: [
      { question: "Can we turn it into a project later?", answer: "Yes. Some engagements start with one engineer and become a scoped build once the work is clear." },
    ],
  },

  "inference-engineering": {
    h1: "Reduce LLM inference costs",
    notFit: [
      { text: "Your monthly model bill is small. The engineering time would cost more than it saves." },
      { text: "Nobody measures quality today. Evals come first, so cheaper doesn't quietly mean worse.", href: "/services/responsible-ai", link: "Evals and governance" },
    ],
    problems: [
      { q: "How do we cut our OpenAI or Anthropic bill without losing quality?", a: "Send easy requests to a small model and escalate when it fails, cache what repeats, and let the eval suite decide whether quality held." },
      { q: "When does self-hosting beat the API?", a: "When your GPUs stay busy enough. We measure your traffic and show where the break-even sits before you buy hardware." },
      { q: "Why do users complain when the dashboard says latency is fine?", a: "Dashboards show the median. Users feel the slowest requests, so we budget and track p99." },
    ],
    cost: [
      "Request volume, and how evenly it arrives through the day",
      "Prompt and answer lengths",
      "API, self-hosted or hybrid serving",
      "How much quality headroom the eval suite allows",
    ],
    faqs: [
      { question: "What's usually the fastest way to lower the bill?", answer: "Model routing: a small model for the requests that don't need a large one. It's measured against the eval suite before it ships." },
    ],
  },

  "cloud-devops-mlops": {
    h1: "MLOps and LLMOps consulting services",
    notFit: [
      { text: "You'd rather we ran it after launch.", href: "/services/managed-ai-services", link: "Managed AI services" },
      { text: "Nothing is in production yet. Build first, then wire the operations around it." },
    ],
    problems: [
      { q: "How do we know a model upgrade didn't break anything?", a: "An eval suite gates every merge in CI, so a change that drops quality fails before it ships." },
      { q: "When an answer goes wrong, can anyone explain why?", a: "Every model and tool call is traced and searchable, next to the usual logs and metrics." },
      { q: "Can our own team deploy and roll back?", a: "Yes. Before handover your engineers run both while we watch." },
    ],
    cost: [
      "The number of services and environments",
      "Your cloud provider and existing CI",
      "Observability tools you already pay for",
      "How many traces you need to keep, and for how long",
    ],
    faqs: [
      { question: "LLMOps or MLOps: what's the difference?", answer: "MLOps covers training and serving models you own. LLMOps adds prompts, retrieval, evals of free-text output and token cost. Most production AI systems need both." },
    ],
  },

  "managed-ai-services": {
    h1: "Managed AI services for production systems",
    notFit: [
      { text: "Your team wants to run it themselves. We'd set that up instead.", href: "/services/cloud-devops-mlops", link: "MLOps and LLMOps" },
      { text: "The system has no tracing or evals. Those come first, or we'd be operating blind." },
    ],
    problems: [
      { q: "Who fixes the agent when an upstream API changes?", a: "We do, inside the agreed response time. Scheduled evals and traces usually show the break before users do." },
      { q: "The agency that built it has gone. Can you take it over?", a: "Yes. We review the system first and say what we'd change before taking the on-call." },
      { q: "How do we know quality isn't slipping?", a: "A monthly eval and cost review, with the numbers attached." },
    ],
    cost: [
      "How many systems, and how critical each one is",
      "The response time you need",
      "How often evals and monitoring run",
      "How much change work is included each month",
    ],
    steps: [
      { title: "Review", body: "We read the code, traces and evals, and list what must change before we take it on." },
      { title: "Instrument", body: "Tracing, scheduled evals and cost alerts, where they're missing." },
      { title: "Operate", body: "On-call within the agreed response time, with drift and spend reviewed monthly." },
      { title: "Hand back when you want", body: "The runbook stays current, so your team can take it in-house." },
    ],
    faqs: [
      { question: "What's in a monthly retainer?", answer: "On-call within an agreed response time, scheduled evals, a cost review and an agreed amount of change work. Each is written into the retainer." },
    ],
  },

  "edge-ai": {
    h1: "Edge AI development services",
    notFit: [
      { text: "The network is reliable and latency isn't critical. Cloud inference is simpler to run." },
      { text: "The model you need won't fit on any device you can deploy. We test that early, before you commit." },
    ],
    problems: [
      { q: "On-device or cloud: which do we need?", a: "On-device when the network drops, latency matters or data can't leave. We test the model on the target hardware before committing." },
      { q: "What happens when the device goes offline?", a: "It keeps working. Results sync when the connection returns, and model updates are signed." },
      { q: "Will a smaller model be accurate enough?", a: "We quantise behind a quality gate. If accuracy drops below your bar, it doesn't ship." },
    ],
    cost: [
      "The target hardware, and how many devices",
      "Model size and the accuracy bar",
      "Updating and managing the device fleet",
      "Offline storage and sync",
    ],
    faqs: [
      { question: "Can a language model run on a phone?", answer: "Small ones can, for narrow tasks. We test candidate models on your target devices and report speed and accuracy before you commit." },
    ],
  },

  "model-training": {
    h1: "Custom LLM development and fine-tuning",
    notFit: [
      { text: "The answers depend on facts that change. Retrieval is cheaper and easier to update.", href: "/services/rag-enterprise-search", link: "RAG development" },
      { text: "There's little labelled data and no way to create it." },
    ],
    problems: [
      { q: "Can we fine-tune an LLM on our own data?", a: "Yes, when the goal is a format, a tone or a narrow skill. We prove it on a held-out test set against a prompted baseline first." },
      { q: "Who owns the weights?", a: "You do, with the training data, the eval sets and the training code." },
      { q: "Can a fine-tuned small model match a large one?", a: "For a narrow task it often can. The eval suite decides, and you see the comparison." },
    ],
    cost: [
      "How much labelled data exists, and how much must be created",
      "Base model size and GPU hours",
      "Evaluation and red-teaming effort",
      "Where the model is served afterwards",
    ],
    faqs: [
      { question: "Which base models do you fine-tune?", answer: "Open-weight models such as Llama, Mistral and Qwen, chosen for the task, the licence and the hardware you'll serve on." },
    ],
  },

  "data-science-ml": {
    h1: "Demand forecasting AI and data science",
    notFit: [
      { text: "There's too little history to cover your seasons. A model won't beat your planners yet." },
      { text: "You need written answers, not numbers.", href: "/services/generative-ai", link: "LLM application development" },
    ],
    problems: [
      { q: "Will machine learning beat our spreadsheet forecast?", a: "We back-test against your current method on your own history and show the difference before anything goes live." },
      { q: "How much history do we need?", a: "Enough to cover the patterns you plan around, including full seasonal cycles. We check in the first week." },
      { q: "Can planners see why a forecast changed?", a: "Yes. Each forecast shows the drivers behind it." },
    ],
    cost: [
      "The number of products, locations or series",
      "Data sources, and how clean they are",
      "Forecast horizon and refresh frequency",
      "Where the results are delivered",
    ],
    faqs: [
      { question: "How accurate is ML forecasting?", answer: "It depends on your data. We report accuracy from a back-test on your own history, against the method you use today." },
    ],
  },

  "responsible-ai": {
    h1: "AI governance and LLM evaluation",
    notFit: [
      { text: "You need a certificate rather than engineering. An accredited auditor issues ISO 42001." },
      { text: "There's no system to evaluate yet. Governance is cheapest when it's built in from the start." },
    ],
    problems: [
      { q: "How do we test an LLM app before launch?", a: "With an eval suite built from your real inputs, red-team cases and a release gate in CI." },
      { q: "What does the EU AI Act require of us, and when?", a: "It depends on each system's risk class. We map your systems to the obligations and to the evidence each one needs." },
      { q: "Can we explain a bad answer to an auditor?", a: "Traces record every prompt, source and output, so you can show what happened and why." },
    ],
    cost: [
      "The number of systems in scope",
      "Their risk class under the rules that apply",
      "How deep the red-teaming goes",
      "The evidence and reporting you need",
    ],
    faqs: [
      { question: "Should we pursue ISO 42001?", answer: "If customers or regulators ask for it, yes. We build the practices and evidence it expects. The certificate itself comes from an accredited auditor." },
    ],
  },

  "aeo-and-geo": {
    h1: "Generative engine optimization (GEO) and AEO services",
    notFit: [
      { text: "Your site has little that a buyer would quote. Content comes before structure." },
      { text: "You need a guaranteed ranking or citation. Nobody can honestly promise one." },
    ],
    problems: [
      { q: "How do we get cited by ChatGPT and Perplexity?", a: "Plain answers to the questions buyers ask, structured data, crawlers allowed, and the same facts about you everywhere they appear." },
      { q: "Why does AI cite our competitor and not us?", a: "We audit which pages answer engines cite for your topics and what those pages do that yours don't." },
      { q: "Does llms.txt work?", a: "No measured effect so far. We spend the effort where the evidence is." },
    ],
    cost: [
      "The number of pages and topics",
      "Content you have against content to write",
      "Technical fixes on the site",
      "How many answer engines and queries we track",
    ],
    faqs: [
      { question: "AEO, GEO or SEO: which do we need?", answer: "They overlap. SEO gets pages ranked. AEO and GEO get your facts quoted in AI answers. The groundwork is shared, so we do them together." },
    ],
  },

  "no-code-automation": {
    h1: "AI workflow automation services",
    notFit: [
      { text: "The work needs judgement across many steps and systems.", href: "/services/agentic-ai", link: "Agentic AI development" },
      { text: "Nobody owns the workflow. An automation will break and nobody will notice." },
    ],
    problems: [
      { q: "Zapier, Make or n8n: which should we use?", a: "Zapier for simple, low-volume flows. Make for visual branching. n8n when you want self-hosting and code. We choose for your volume and data rules." },
      { q: "When do we outgrow no-code?", a: "When flows need state, retries and tests. We tell you when you've reached it and move only those flows to code." },
      { q: "What happens when a step fails at 2am?", a: "Errors are caught, retried and alerted, with a log you can read in the morning." },
    ],
    cost: [
      "The number of workflows and steps",
      "Run volume and the tool's pricing tier",
      "Self-hosted or cloud",
      "AI steps and their model cost",
    ],
    faqs: [
      { question: "n8n or LangGraph?", answer: "n8n for connecting tools with a few AI steps. LangGraph when the model decides what happens next across many steps. Some systems use both." },
    ],
  },

  "blockchain-web3": {
    h1: "Smart contract development company",
    notFit: [
      { text: "One organisation controls the data. A database with a signed audit log is cheaper and safer." },
      { text: "You want to launch something holding real value without an external audit. We'll insist on one." },
    ],
    problems: [
      { q: "How do we avoid a bug that loses money?", a: "Small, readable contracts, property-based and fork tests, and an external audit before anything holds value." },
      { q: "Can we tokenise real-world assets?", a: "Yes, once the legal structure is in place. We build the contracts and the platform around them, and your lawyers own the legal side." },
      { q: "Which chain should we use?", a: "The one your users, partners and regulators already accept. We compare fees, finality and tooling for your case." },
    ],
    cost: [
      "The number and complexity of contracts",
      "The chain and its tooling",
      "The external audit, budgeted as its own line",
      "The app and back office around the contracts",
    ],
    faqs: [
      { question: "How much does smart contract development cost?", answer: "It depends on the number of contracts, their complexity and the audit. We scope it in writing, with the external audit listed separately." },
    ],
  },
};

/** Local articles mapped to the service they support (external posts carry their own). */
export const BLOG_SERVICE: Record<string, string> = {
  "jev-typed-decisions-not-text": "inference-engineering",
  "mcp-how-agents-reach-your-systems": "agentic-ai",
  "context-engineering-beat-prompting": "generative-ai",
  "computer-use-agents-narrow-work": "agentic-ai",
  "production-ready-ai-not-demos": "cloud-devops-mlops",
  "agentic-ai-business-automation": "agentic-ai",
  "rag-enterprise-knowledge-search": "rag-enterprise-search",
  "voice-ai-call-centers": "voice-ai",
  "mlops-observability-llm-systems": "cloud-devops-mlops",
  "build-ai-mvp-safely": "ai-mvp-development",
  "ai-product-roadmap-startups": "ai-strategy-consulting",
  "edge-ai-when-cloud-isnt-enough": "edge-ai",
};
