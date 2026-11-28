/**
 * Page copy for /services/[slug] that serviceDetail.ts doesn't carry, in
 * the order of the service-page template:
 *
 *   h1        the page H1 and title source, from docs/seo-plan.md
 *   notFit    "when it doesn't fit", with the page to read instead
 *   problems  questions owners and managers actually ask, and our answer
 *   cost      what drives the cost. No prices and no invented figures.
 *   faqs      extra page-specific questions, added to serviceDetail's two
 *   mvp       the secondary hero action points at the six-week pilot
 *   steps     an engagement shape for services that don't follow the
 *             five build phases (staffing, operations, strategy)
 *
 * "When it fits" reuses serviceDetail `signals`. Shared facts (phases,
 * handover, buyer FAQ) keep their single source elsewhere.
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

/**
 * How cost stays visible on every engagement. Shared, said once per page,
 * in two sentences (review round 1, defect 5: it was a four-item list
 * repeated on every service page).
 */
export const COST_SUMMARY =
  "The build is priced in writing after a scoping call, and the monthly running cost is estimated from your expected volume before we build. AI, hosting and storage each get a monthly spending limit with an alert, and cost is reported per feature from the first release.";

export const LAST_UPDATED = "November 2026";

export const serviceCopy: Record<string, ServiceCopy> = {
  "ai-strategy-consulting": {
    h1: "AI strategy: where it pays, and where it doesn't",
    mvp: true,
    notFit: [
      { text: "You already know the process to start with and have the data. Go straight to a pilot.", href: "/services/ai-mvp-development", link: "Six-week AI pilot" },
      { text: "You need a report to justify a decision already made. We write down what the evidence supports, even when the answer is no." },
    ],
    problems: [
      { q: "Where should we start with AI?", a: "With the process that has a clear cost today and data that can support a change. We rank the candidates on both and test the riskiest assumption first." },
      { q: "Do we even need AI for this?", a: "Sometimes not. If a rule, a report or a better search box solves it, the plan says so." },
      { q: "Should we buy a tool or have something built?", a: "Often a tool. Each call is written down with the options we rejected and why, so the decision survives a change of staff." },
      { q: "Our staff already use ChatGPT on their own. Is that a problem?", a: "It can be, if customer or employee data goes into it. The assessment records which tools are in use and what a safe policy would allow." },
    ],
    cost: [
      "How many possible uses we assess",
      "How many systems and data sources we check",
      "How many people we interview, and in how many locations",
      "Whether a comparison of off-the-shelf tools is included",
    ],
    steps: [
      { title: "Interview", body: "We talk to the people who would use each idea and the people who own its data." },
      { title: "Check the data", body: "What you actually have, checked against what each idea needs." },
      { title: "Rank and decide", body: "Ideas ranked by value and by how practical they are, with each buy-or-build call written down." },
      { title: "Hand over the plan", body: "A sequenced plan with the riskiest assumption tested first. You own it and can build with anyone." },
    ],
    faqs: [
      { question: "What does an AI readiness assessment cover?", answer: "Your data, the systems it lives in, the skills on your team and the rules you work under. Each finding is tied to a specific possible use." },
      { question: "Can you run it in person?", answer: "The interviews can run on video across US, UK and European hours. If you need on-site workshops, we agree the travel in the scope before we start." },
    ],
  },

  "ai-mvp-development": {
    h1: "A working AI pilot in six weeks",
    mvp: true,
    notFit: [
      { text: "You need full software, with billing and several platforms.", href: "/services/ai-saas-and-mobile", link: "AI apps and software" },
      { text: "You can't yet name the one process to start with.", href: "/services/ai-strategy-consulting", link: "AI strategy and readiness assessment" },
      { text: "There's no data to test it on yet. We'd help you collect it first." },
    ],
    problems: [
      { q: "We've seen polished demos before. How is this different?", a: "The pilot runs in your own accounts, on your real data, with your staff using it by week six. Your team can run it without us." },
      { q: "Who decides whether it worked?", a: "We agree the measure in writing in week one, with today's figure beside it. Every weekly walk-through is judged against that measure." },
      { q: "What happens after week six?", a: "You keep everything. Your staff run it, we extend it, or another firm does. The code and the written decisions make each option practical." },
    ],
    cost: [
      "Fixed scope: one process, one group of users, one setup",
      "The systems that process needs to connect to on day one",
      "Data preparation, if the data isn't ready",
      "Where it's hosted, and the security review that requires",
    ],
    faqs: [
      { question: "What does a six-week pilot cost?", answer: "The scope is fixed, so the price is agreed in writing before week one and only moves if the scope does. We quote after a scoping call." },
      { question: "Can a business with no IT team do this?", answer: "Yes. We check the data you have in week one, say what's missing, and leave instructions written for the people who'll use it." },
    ],
  },

  "hire-ai-engineers": {
    h1: "Hire senior AI engineers",
    notFit: [
      { text: "You want someone else to be accountable for the result. A scoped project fits better.", href: "/services/ai-mvp-development", link: "Six-week AI pilot" },
      { text: "You need a large team quickly at the lowest rate. A freelance marketplace will be cheaper." },
    ],
    problems: [
      { q: "How fast can engineers start?", a: "After a scoping call we propose engineers and a start date. They're working in your systems in their first week." },
      { q: "Will the knowledge leave when they do?", a: "They write down decisions as they go and finish every assignment with a written handover." },
      { q: "Will they work our hours?", a: "We agree the overlap with your team before anyone starts, so meetings and reviews happen live in your time zone." },
    ],
    cost: [
      "The number of engineers and their mix of skills",
      "How long the assignment runs",
      "The overlap hours your team needs",
      "Any time on site",
    ],
    steps: [
      { title: "Agree the role", body: "The skills, the overlap hours and what finished looks like." },
      { title: "Meet the engineers", body: "You meet the people we propose before they start." },
      { title: "Work your way", body: "Your tools, your meetings and your review rules." },
      { title: "Hand over", body: "A written handover at the end of each assignment. Team size changes at one month's notice." },
    ],
    faqs: [
      { question: "Can it turn into a project later?", answer: "Yes. Some assignments start with one engineer and become a scoped project once the work is clear." },
    ],
  },

  "ai-saas-and-mobile": {
    h1: "AI apps and software, built for your business",
    mvp: true,
    notFit: [
      { text: "You haven't put the idea in front of real users yet. Start smaller.", href: "/services/ai-mvp-development", link: "Six-week AI pilot" },
      { text: "The assistant is the whole product and the app is a thin shell.", href: "/services/generative-ai", link: "Custom AI assistants" },
    ],
    problems: [
      { q: "Someone started building it and got stuck. Can you finish it?", a: "Often, yes. We review the code first, keep what holds up and say what has to be rebuilt before we quote." },
      { q: "How do we charge customers for AI usage?", a: "Customer accounts, roles and usage-based billing go into the design from day one, so usage is counted per customer before the first invoice." },
      { q: "Will the app work on a poor mobile signal?", a: "We build it to keep working offline and catch up later, and test it on slow connections before release." },
    ],
    cost: [
      "Platforms: web, iPhone, Android or all three",
      "How customers are billed, and how many user roles there are",
      "How much has to work offline",
      "The AI features and their running cost per user",
    ],
    faqs: [
      { question: "How much does an AI app cost to build?", answer: "It depends on the platforms, roles, billing and AI features. We scope it in writing after a call and give you the running cost per user alongside the build price." },
    ],
  },

  "agentic-ai": {
    h1: "AI agents that do the repeat work, with approval steps",
    notFit: [
      { text: "The process is fixed rules with no judgment. A workflow tool is cheaper.", href: "/services/no-code-automation", link: "Workflow automation" },
      { text: "Nobody has written down how the work is done today. Start by deciding what to automate.", href: "/services/ai-strategy-consulting", link: "AI strategy and readiness assessment" },
      { text: "You want an agent that spends money or contacts customers with no human approval. We won't build that." },
    ],
    problems: [
      { q: "What happens when the agent does the wrong thing?", a: "Each action has limits and a permission level, and the design says what happens on failure. A bad step is retried, passed to a person or stopped, and the log shows which." },
      { q: "Could it run up a bill over a weekend?", a: "No more than the limits allow. The number of steps and the spend per task are capped in the software." },
      { q: "How do we let it near live customer data?", a: "Routine steps run on their own. Anything that spends money, contacts a customer or changes a record waits for a person, and each approval is logged." },
      { q: "How is this different from the automation we already have?", a: "Older automation follows fixed rules and stops at anything unexpected. An agent can read an email, decide what it's asking for and pick the next step, within the limits you set." },
    ],
    cost: [
      "How many steps a task has, and how many need judgment",
      "How many tasks run, and how many need a person's approval",
      "The systems it connects to, and whether they can be connected easily",
      "Whether it also needs to search your documents",
    ],
    faqs: [
      { question: "How long does it take to build an AI agent?", answer: "One process with its approvals and logging usually fits our six-week pilot. Larger systems across several teams are split into phases, and each phase goes live on its own." },
      { question: "What is MCP, and do we need it?", answer: "MCP (Model Context Protocol) is a common standard for connecting AI agents to systems such as your CRM, files or ERP. We use it where it helps, so you aren't tied to one AI supplier." },
    ],
  },

  "voice-ai": {
    h1: "AI voice agents that answer your phones",
    notFit: [
      { text: "Most of your callers need a person: complaints, negotiations, bad news. A voice agent would frustrate them." },
      { text: "Your phone system can't pass live audio to another service yet. That gets fixed first." },
      { text: "You want a simple answering service with no connections to your systems. An off-the-shelf product will cost less." },
    ],
    problems: [
      { q: "Callers say the bot cuts them off. Why?", a: "Partly speed, and partly turn-taking: knowing when the caller has finished and letting them interrupt. We tune both and measure them on your phone line." },
      { q: "What if it quotes a wrong price or books a slot that doesn't exist?", a: "Prices, stock and free slots come from your systems at the time of the call, never from the AI's memory. When it isn't sure, the call goes to a person." },
      { q: "Can it pass a call over without the caller repeating themselves?", a: "Yes. The transfer carries the transcript and the reason for the call to whoever picks up." },
      { q: "Is it legal to record and transcribe calls?", a: "Usually, with the right disclosure, and the rules differ between US states, the UK and Germany. We build in the announcement and retention settings your adviser specifies." },
    ],
    cost: [
      "Call minutes per month, and the share it handles end to end",
      "Your phone provider and how the audio reaches the agent",
      "Speech services, which charge per minute",
      "Connections to your CRM, calendar or booking system",
    ],
    faqs: [
      { question: "How much does an AI voice agent cost to run?", answer: "Building it depends on the call types and connections. Running it is mostly per-minute speech and AI fees, which we estimate from your call volume during design and track per call after launch." },
      { question: "Should we use a platform such as Vapi or Retell, or a custom build?", answer: "A platform is quicker to start. A custom build gives you more control of speed, call flow and cost per minute. We recommend one after looking at your call volume and call types." },
    ],
  },

  "nlp-document-ai": {
    h1: "Automate document processing",
    notFit: [
      { text: "You want staff to ask questions across a library of documents.", href: "/services/rag-enterprise-search", link: "Company document search" },
      { text: "Every document uses one fixed template. A standard scanning tool may be enough, and we'll say so." },
      { text: "Nobody can check the doubtful values. Without a reviewer, mistakes slip through unseen." },
    ],
    problems: [
      { q: "Our current tool breaks whenever a supplier changes its invoice layout. Why?", a: "Template tools read by position on the page. We read by meaning, score each field's confidence and send doubtful values to a reviewer." },
      { q: "Can it read scans, tables and handwriting?", a: "Yes, with accuracy measured field by field on your own documents, poor scans included. You see the figures before go-live." },
      { q: "Where would the values go?", a: "Straight into the system your team already uses, such as your ERP, accounting package or a spreadsheet, each with a link back to the page it came from." },
    ],
    cost: [
      "The types of document, and how much their layouts vary",
      "Pages per month, and how quickly results are needed",
      "The accuracy needed for each field, and how much goes to review",
      "The systems the values are written into",
    ],
    faqs: [
      { question: "What's the difference between scanning software and this?", answer: "Scanning software (OCR) turns a picture of text into text. Document processing turns that text into named fields, such as invoice number and total, and checks them. We combine both with AI where each works best." },
      { question: "Should we use an off-the-shelf product instead?", answer: "Often yes for standard forms, and we'll say so. We build custom when your documents vary too much for them, or when you need field-by-field accuracy and a review step they don't offer." },
    ],
  },

  "no-code-automation": {
    h1: "AI workflow automation for everyday processes",
    notFit: [
      { text: "The work needs judgment across many steps and systems.", href: "/services/agentic-ai", link: "AI agents for business processes" },
      { text: "Nobody owns the process. An automation will break and nobody will notice." },
    ],
    problems: [
      { q: "Zapier, Make or n8n: which should we use?", a: "Zapier for simple, low-volume tasks. Make for workflows with many branches. n8n when you want to host it yourself. We choose for your volume and your data rules." },
      { q: "When do we outgrow these tools?", a: "When workflows need to remember where they were, retry safely and be tested. We tell you when you've reached that point and move only those workflows to custom software." },
      { q: "What happens when a step fails at 2 a.m.?", a: "The error is caught, retried and reported, with a log you can read in the morning." },
    ],
    cost: [
      "The number of workflows and steps",
      "How often they run, and the tool's pricing tier",
      "Self-hosted or the tool's own cloud",
      "AI steps and their running cost",
    ],
    faqs: [
      { question: "Can our office staff change the automations themselves?", answer: "Yes, for most changes. We build them in tools your team can open and read, and document each one in plain language." },
    ],
  },

  "computer-vision": {
    h1: "Computer vision for inspection, counting and safety",
    notFit: [
      { text: "The cameras can't see what you care about. Camera placement comes before any AI." },
      { text: "Results must arrive instantly on a machine with no network.", href: "/services/edge-ai", link: "Edge AI on site and offline" },
      { text: "There's no way to collect footage from your real site. Accuracy can't be measured without it." },
    ],
    problems: [
      { q: "Can it use the cameras we already have?", a: "Often, yes. We test on footage from your cameras, in your lighting, before recommending new hardware." },
      { q: "It worked in the demo and fails at night. Why?", a: "Demo footage is clean. We measure accuracy at night, in glare and with blocked views, and alert you when a camera degrades." },
      { q: "How do we stop someone fooling face recognition with a photo?", a: "Liveness checks run before a match is accepted, and every event is logged for audit." },
    ],
    cost: [
      "The number of cameras and sites",
      "How much footage is already labeled, and how much needs labeling",
      "Processing on site or in the cloud, and the hardware that needs",
      "The accuracy needed, and how mistakes are reviewed",
    ],
    faqs: [
      { question: "On site or in the cloud?", answer: "On site when the network is unreliable, speed matters or footage can't leave. Cloud when you need heavier models and have the bandwidth. Many systems use both." },
    ],
  },

  "rag-enterprise-search": {
    h1: "Search your company's documents and get cited answers",
    notFit: [
      { text: "You need values pulled out of documents into another system.", href: "/services/nlp-document-ai", link: "Document processing automation" },
      { text: "The AI has to learn a format or a tone, rather than look facts up.", href: "/services/model-training", link: "Custom AI models" },
      { text: "Most of your documents are out of date. We'd help you tidy the library before building on it." },
    ],
    problems: [
      { q: "Our chatbot is usually right. Why is the rest so hard to fix?", a: "Usually it found the wrong passage and wrote a fluent answer from it. We measure the finding step separately, so you can see which half failed." },
      { q: "Can it respect who is allowed to see what?", a: "Yes. Results are filtered against your existing logins, so a passage someone can't open never reaches their answer." },
      { q: "Nobody uses our current search. Why would this be different?", a: "It finds passages by meaning and by exact terms such as part numbers. Every answer links to its source, so staff can check it in one click." },
    ],
    cost: [
      "How many documents, in which formats, and how often they change",
      "Scans, tables and handwriting, which take more work to read",
      "Access rules: one level for everyone, or per document",
      "How many questions a day, and the model that passes your accuracy test",
    ],
    faqs: [
      { question: "Is this the same as Microsoft Copilot over our files?", answer: "It's similar in idea. Copilot can be the right choice if you're already on Microsoft 365. We build custom when you need sources shown on every answer, measured accuracy or documents outside Microsoft." },
      { question: "How long does it take?", answer: "A first release over one set of documents, with sources, access rules and accuracy tests, fits our six-week pilot. Larger libraries with many sources are phased." },
    ],
  },

  "generative-ai": {
    h1: "Custom AI assistants for your business",
    notFit: [
      { text: "The job is mainly taking actions across your systems. That's an agent.", href: "/services/agentic-ai", link: "AI agents for business processes" },
      { text: "You need answers from a large library of documents, with sources.", href: "/services/rag-enterprise-search", link: "Company document search" },
      { text: "A set of rules or a search box would do the job. We'll say so on the first call." },
    ],
    problems: [
      { q: "Our chatbot makes things up. How do we stop it?", a: "We define a correct answer using your real questions, make it answer from your own documents and test the cases where it should refuse. Each made-up answer becomes a test case." },
      { q: "We already pay for ChatGPT. Why build anything?", a: "Often you shouldn't. A custom assistant pays when it must answer from your own records, work inside your systems or meet rules on where data goes." },
      { q: "What is our AI bill actually paying for?", a: "We track cost per feature, so you can see which use spends the money and send easy questions to a cheaper model." },
    ],
    cost: [
      "Questions per day, and how long each question and answer is",
      "Whether answers must come from your documents, and how many",
      "The accuracy needed: a stricter target needs more testing and often a larger model",
      "Connections: sign-in, admin screens and the systems it reads from",
    ],
    faqs: [
      { question: "Do we need an assistant or an agent?", answer: "If it answers questions or drafts text, an assistant. If it takes actions across systems in several steps, an agent. Many projects start as the first and grow into the second." },
    ],
  },

  "data-science-ml": {
    h1: "AI demand forecasting, tested against your spreadsheet",
    notFit: [
      { text: "There's too little history to cover your seasons. A model won't beat your planners yet." },
      { text: "You need written answers, not numbers.", href: "/services/generative-ai", link: "Custom AI assistants" },
    ],
    problems: [
      { q: "Will this beat our spreadsheet forecast?", a: "We test it against your current method on your own past months and show you the difference before anything goes live. If it doesn't beat it, we say so." },
      { q: "How much history do we need?", a: "Enough to cover the patterns you plan around, including full seasons. We check in the first week." },
      { q: "Can planners see why a forecast changed?", a: "Yes. Each forecast shows the main factors behind it." },
    ],
    cost: [
      "The number of products, locations or customers to forecast",
      "Where the data lives, and how clean it is",
      "How far ahead you forecast, and how often it refreshes",
      "Where the results are delivered: ERP, spreadsheet or dashboard",
    ],
    faqs: [
      { question: "How accurate will it be?", answer: "It depends on your data. We report accuracy from a test on your own history, side by side with the method you use today." },
    ],
  },

  "model-training": {
    h1: "AI models trained on your own data",
    notFit: [
      { text: "The answers depend on facts that change. Document search is cheaper and easier to update.", href: "/services/rag-enterprise-search", link: "Company document search" },
      { text: "There's little labeled data and no way to create it." },
    ],
    problems: [
      { q: "Can we train an AI on our own data?", a: "Yes, when the goal is a format, a tone or a narrow skill. We first prove it beats a simpler option on a test set kept aside." },
      { q: "Who owns the trained model?", a: "You do, with the training data, the test sets and the training code." },
      { q: "Can a small trained model match a large general one?", a: "For a narrow task it often can. The tests decide, and you see the comparison." },
    ],
    cost: [
      "How much labeled data exists, and how much must be created",
      "The size of the starting model and the computing time",
      "How much testing the result needs",
      "Where the model runs afterwards",
    ],
    faqs: [
      { question: "Which models do you start from?", answer: "Openly licensed models such as Llama, Mistral and Qwen, chosen for the task, the license terms and the hardware you'll run on." },
    ],
  },

  "aeo-and-geo": {
    h1: "Get your business cited by AI answers",
    notFit: [
      { text: "Your site has little a buyer would want to quote. Content comes before structure." },
      { text: "You need a guaranteed ranking or citation. Nobody can honestly promise one." },
    ],
    problems: [
      { q: "How do we get mentioned by ChatGPT and Perplexity?", a: "Plain answers to the questions buyers ask, structured data, pages that AI crawlers can read, and the same facts about you everywhere they appear." },
      { q: "Why does AI mention our competitor and not us?", a: "We check which pages the assistants cite for your topics and what those pages do that yours don't." },
      { q: "Does an llms.txt file help?", a: "No measured effect so far. We spend the effort where the evidence is." },
    ],
    cost: [
      "The number of pages and topics",
      "Content you have, against content to write",
      "Technical fixes on the site",
      "How many assistants and questions we track",
    ],
    faqs: [
      { question: "Do we need this as well as ordinary SEO?", answer: "They share most of the groundwork. SEO gets pages ranked, and this gets your facts quoted in AI answers, so we do them together." },
    ],
  },

  "blockchain-web3": {
    h1: "Blockchain and smart contract development",
    notFit: [
      { text: "One organization controls the data. A database with a signed audit log is cheaper and safer." },
      { text: "You want to launch something holding real value without an independent audit. We'll insist on one." },
    ],
    problems: [
      { q: "How do we avoid a mistake that loses money?", a: "Small, readable contracts, thorough automated tests, and an independent audit before anything holds value." },
      { q: "Can we put real-world assets on a blockchain?", a: "Yes, once the legal structure is in place. We build the contracts and the software around them, and your lawyers own the legal side." },
      { q: "Which blockchain should we use?", a: "The one your customers, partners and regulators already accept. We compare fees, speed and tooling for your case." },
    ],
    cost: [
      "The number and complexity of contracts",
      "The blockchain and its tools",
      "The independent audit, budgeted as its own line",
      "The app and back office around the contracts",
    ],
    faqs: [
      { question: "How much does smart contract development cost?", answer: "It depends on the number of contracts, their complexity and the audit. We scope it in writing, with the independent audit listed separately." },
    ],
  },

  "responsible-ai": {
    h1: "AI governance and EU AI Act readiness",
    notFit: [
      { text: "You need a certificate rather than practical work. ISO 42001 certificates come from accredited auditors." },
      { text: "You want a written guarantee of legal compliance. That sign-off belongs to your legal adviser." },
    ],
    problems: [
      { q: "What does the EU AI Act require of us, and when?", a: "It depends on how each system is used. Staff AI-literacy duties have applied since February 2, 2025, and the rules for high-risk uses such as hiring are now scheduled from December 2, 2027. We map your uses to the duties and the records each needs." },
      { q: "Does it apply to us if we're in the US or UK?", a: "It can, if your AI is used in the EU or its output affects people there. The assessment sets out which of your uses are in scope." },
      { q: "How do we test an AI system before launch?", a: "With tests built from your real cases, deliberate attempts to make it misbehave, and a rule that it can't go live until it passes." },
      { q: "Can we explain a bad answer to an auditor?", a: "Logs record every question, source and answer, so you can show what happened and why." },
    ],
    cost: [
      "The number of AI systems and tools in scope",
      "How each one is used, and the duties that brings",
      "How deep the testing goes",
      "The records and reports you need",
    ],
    faqs: [
      { question: "Do we need an AI policy for staff?", answer: "If staff use AI tools at work, yes. A British Chambers of Commerce survey in November 2026 found 48% of UK firms describe their AI use as ad hoc and 50% don't monitor it at all." },
      { question: "Should we pursue ISO 42001?", answer: "If customers or regulators ask for it, yes. We help build the practices and records it expects. The certificate itself comes from an accredited auditor." },
    ],
  },

  "cloud-devops-mlops": {
    h1: "Keep AI systems reliable after launch",
    notFit: [
      { text: "You'd rather we ran it after launch.", href: "/services/managed-ai-services", link: "Managed AI support" },
      { text: "Nothing is live yet. Build first, then set up the operations around it." },
    ],
    problems: [
      { q: "How do we know an update didn't break anything?", a: "Quality tests run before every change, so a change that makes answers worse is stopped before it goes live." },
      { q: "When an answer goes wrong, can anyone explain why?", a: "Every AI request, source and answer is logged and searchable, next to the usual system logs." },
      { q: "Can our own team update it and undo an update?", a: "Yes. Before handover your engineers do both while we watch." },
    ],
    cost: [
      "The number of systems and environments",
      "Your cloud provider and existing tools",
      "Monitoring tools you already pay for",
      "How long logs must be kept",
    ],
    faqs: [
      { question: "What do you monitor in an AI system that's different from normal software?", answer: "Answer quality, cost per request and changes in what users ask, as well as the usual uptime and errors. A system can be up and still giving worse answers." },
    ],
  },

  "managed-ai-services": {
    h1: "We run it for you after launch",
    notFit: [
      { text: "Your team wants to run it themselves. We'd set that up instead.", href: "/services/cloud-devops-mlops", link: "Monitoring and operations for AI" },
      { text: "The system has no logs or quality tests. Those come first, or we'd be running it blind." },
    ],
    problems: [
      { q: "Who fixes it when an AI supplier changes its model?", a: "We do, within the agreed response time. Scheduled tests and logs usually show the problem before users do." },
      { q: "The firm that built it has gone. Can you take it over?", a: "Yes. We review the system first and say what we'd change before we take on the support." },
      { q: "How do we know quality isn't slipping?", a: "A monthly review of quality and cost, with the figures attached." },
    ],
    cost: [
      "How many systems, and how critical each one is",
      "The response time you need",
      "How often tests and monitoring run",
      "How much change work is included each month",
    ],
    steps: [
      { title: "Review", body: "We read the code, logs and tests, and list what must change before we take it on." },
      { title: "Add checks", body: "Logs, scheduled quality tests and cost alerts, wherever they're missing." },
      { title: "Run it", body: "Cover within the agreed response time, with quality and spend reviewed monthly." },
      { title: "Hand back when you want", body: "The instructions stay current, so your team can take it in-house." },
    ],
    faqs: [
      { question: "What's in a monthly support agreement?", answer: "Cover within an agreed response time, scheduled quality tests, a cost review and an agreed amount of change work. Each is written into the agreement." },
    ],
  },

  "inference-engineering": {
    h1: "Lower the running cost of your AI",
    notFit: [
      { text: "Your monthly AI bill is small. Our time would cost more than it saves." },
      { text: "Nobody measures answer quality today. That comes first, so cheaper doesn't quietly mean worse.", href: "/services/responsible-ai", link: "AI governance" },
    ],
    problems: [
      { q: "How do we cut our OpenAI or Anthropic bill without worse answers?", a: "Send easy questions to a small model and pass hard ones up, reuse answers to repeated questions, and let the quality tests decide whether answers held up." },
      { q: "When is running our own model cheaper than paying per request?", a: "When your hardware would stay busy enough. We measure your use and show where the break-even sits before you buy anything." },
      { q: "Why do users complain when the dashboard says speed is fine?", a: "Dashboards show the typical request. Users feel the slowest ones, so we measure and target those." },
    ],
    cost: [
      "Request volume, and how evenly it arrives through the day",
      "How long the questions and answers are",
      "Paying per request, running your own, or a mix",
      "How much room the quality tests leave for cheaper options",
    ],
    faqs: [
      { question: "What's usually the quickest saving?", answer: "Sending the requests that don't need a large model to a small one. It's checked against the quality tests before it goes live." },
    ],
  },

  "edge-ai": {
    h1: "AI that runs on your devices, on site",
    notFit: [
      { text: "The network is reliable and speed isn't critical. Cloud AI is simpler to run." },
      { text: "The model you need won't fit on any device you can install. We test that early, before you commit." },
    ],
    problems: [
      { q: "On site or in the cloud: which do we need?", a: "On site when the network drops, speed matters or data can't leave. We test the model on the actual hardware before you commit." },
      { q: "What happens when a device goes offline?", a: "It keeps working. Results sync when the connection returns, and updates are signed so only approved software installs." },
      { q: "Will a smaller model be accurate enough?", a: "We shrink it in steps and test each one. If accuracy falls below your target, it doesn't ship." },
    ],
    cost: [
      "The target hardware, and how many devices",
      "Model size and the accuracy needed",
      "Updating and managing the devices",
      "Offline storage and syncing",
    ],
    faqs: [
      { question: "Can an AI language model run on a tablet or phone?", answer: "Small ones can, for narrow tasks. We test candidate models on your actual devices and report speed and accuracy before you commit." },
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
