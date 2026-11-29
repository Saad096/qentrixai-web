/**
 * Articles on this site (/blogs).
 *
 * Written for owners and senior managers of established businesses, not
 * for engineers: plain words, technical names only where they help, and
 * explained when they appear. Rewritten on 2026-11-28 after review round 1
 * (defect 3); slugs and publication dates are unchanged, and `updated`
 * records the rewrite.
 *
 * Rules (CLAUDE.md, docs/decisions.md):
 * - No figure without a source and date. Sourced figures are attributed in
 *   the text and listed in `sources`, which the article page renders.
 * - No invented clients, results or authors. Articles are signed by the
 *   organization (no people are named on the site).
 *
 * `content` is a list of paragraphs. A paragraph starting "## " renders as
 * a subheading.
 *
 * `photo` is a slug in photos.ts, used on the article header, its card on
 * /blogs and in "More articles". Each article has its own, and none uses an
 * industry photo (those belong to the industry pages).
 */
export type Blog = {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  /** First publication, ISO date. */
  date: string;
  /** Last substantial edit, ISO date. */
  updated?: string;
  readingTime: string;
  cover: string;
  photo: string;
  author: string;
  content: string[];
  sources?: { label: string; url: string }[];
};

type Draft = Omit<Blog, "readingTime" | "author">;

/** Minutes to read at about 230 words a minute, never less than 3. */
function readingTime(content: string[]) {
  const words = content.join(" ").split(/\s+/).filter(Boolean).length;
  return `${Math.max(3, Math.round(words / 230))} min read`;
}

const REWRITTEN = "2026-11-28";

const drafts: Draft[] = [
  {
    slug: "jev-typed-decisions-not-text",
    title: "Why some AI should decide, not chat",
    category: "AI decisions",
    excerpt:
      "Many business tasks need one clear decision from AI, such as yes or no, or which team should handle this. A new kind of model returns only that decision, with a measure of how sure it is. Where that fits, and where it doesn't.",
    date: "2026-09-22",
    updated: REWRITTEN,
    cover: "/images/insights/jev-typed-decisions-not-text.webp",
    photo: "network",
    content: [
      "Ask most AI tools a question and you get a paragraph back. That suits a person reading the answer. It suits software much less. A large part of what AI does inside a business is make small decisions: is this email a complaint, should this invoice go to a person, which team should take this ticket? Each needs one clear answer, plus an honest sense of how sure the system is.",
      "## A model that only decides",
      "In September 2026 a company called TypeSafe AI released Jev, a model built for exactly that job. It can't write sentences. You give it the text to judge and a list of allowed answers, and it returns one of those answers with a confidence score. TypeSafe offers three kinds of question: pick one option from a list, place something on a scale, or answer yes or no.",
      "The company's own figures, from its launch announcement of September 15, 2026, are a response time of 70 to 500 milliseconds and a price of $42 per billion tokens of input (a token is roughly a short word or part of one), with nothing charged for the answer. TypeSafe also published much larger speed and cost comparisons against general-purpose models, and said itself that those sit at the high end of what users should expect. Treat any supplier's benchmark as a claim to test on your own work.",
      "## Why one clear answer matters",
      "Most of the AI systems we're asked to fix break at a decision, and the quality of their writing has little to do with it. A typical system asks a general-purpose model a yes-or-no question, gets back something like \"Yes, although it depends on the account type\", and then the software has to guess what that meant. That guess is the weakest link in many systems we review.",
      "A fixed list of answers removes the guess. A confidence score adds something more useful: a number you can set a threshold on. Above it, the system acts. Below it, the case goes to a person. You can tune that threshold over time, with a record of every case, instead of hoping the wording of a reply gives the uncertainty away.",
      "## The catch: where it runs",
      "At launch, Jev was available only as an online service run by TypeSafe. The company hadn't published the model itself or a way to run it on your own servers (MarkTechPost, September 19, 2026). For a business whose data must stay on its own premises or in a particular country, that rules it out, however fast or cheap it is.",
      "That trade-off comes up in most of our projects. A cheaper or faster service only helps if your rules allow the data to go there.",
      "## Where we'd use it, and where we wouldn't",
      "We'd consider a model like this for high-volume sorting and routing in a system that already uses online AI services: tagging incoming email, routing support tickets, flagging documents for review. These are small, well-defined decisions where speed matters to the person waiting.",
      "We wouldn't use it inside a network that can't send data out, or for a decision that has to be explained in words to a regulator or a customer. A confidence score can be logged and audited, but it doesn't explain itself.",
      "## What to take from this",
      "Whether Jev itself succeeds is a separate question. The pattern is sound. Sorting, scoring, routing and picking out a single value are decisions, and many businesses pay general-purpose writing models to make them.",
      "If your AI system mostly answers yes or no, or picks from a short list, it's worth measuring what a smaller decision-only model would cost and how accurate it would be on your own cases. We run that comparison as part of our work on AI running costs.",
    ],
    sources: [
      {
        label: "TypeSafe AI, \"Introducing System One Models & Jev\", September 15, 2026",
        url: "https://typesafe.ai/blog/introducing-system-one-models-and-jev",
      },
      {
        label: "MarkTechPost, \"TypeSafe AI Releases Jev\", September 19, 2026",
        url: "https://www.marktechpost.com/2026/09/19/typesafe-ai-releases-jev/",
      },
    ],
  },
  {
    slug: "mcp-how-agents-reach-your-systems",
    title: "MCP: how AI agents connect to your systems",
    category: "Connecting your systems",
    excerpt:
      "The Model Context Protocol has become the common way for AI tools to reach business systems such as your CRM, files and ticketing. What it is, what changed in 2026, and the security questions to ask before you switch it on.",
    date: "2026-07-15",
    updated: REWRITTEN,
    cover: "/images/insights/mcp-how-agents-reach-your-systems.webp",
    photo: "architecture-session",
    content: [
      "An AI assistant is only as useful as the systems it can reach. To look up an order, update a customer record or file a ticket, it needs a connection to the software where that information lives. Until recently, every AI tool built those connections its own way, so each new tool meant new integration work.",
      "The Model Context Protocol, usually shortened to MCP, is a shared standard for those connections. A business system offers an MCP \"server\": a small piece of software that lists what an AI may do there, such as search orders or create a ticket. Any AI tool that supports MCP can then use it, within the limits that server sets.",
      "## Why it matters to a business",
      "Anthropic created MCP and, in December 2025, handed it to the Agentic AI Foundation, part of the Linux Foundation, so that no single AI company controls it. At that point Anthropic counted more than 10,000 active public MCP servers and over 97 million monthly downloads of the official developer kits. ChatGPT, Gemini and Microsoft Copilot had all adopted it (Anthropic, December 9, 2025).",
      "For you, that means two things. Many of the software products you already pay for offer an MCP server or are likely to. And an AI system built on MCP is less tied to one AI supplier, because its connections can be reused if you change supplier.",
      "## What changed in 2026",
      "Two changes make MCP more practical for established businesses. In June 2026, a feature called Enterprise-Managed Authorization became stable. It lets your IT team decide which staff can use which AI connections through the same sign-in system they already use for email and other work tools, and remove that access in one place when someone leaves (MCP blog, June 18, 2026).",
      "In July 2026 the specification was revised so that each request stands on its own (MCP blog, July 28, 2026). In plain terms, AI connections can now pass through the same gateways, limits and monitoring your IT team uses for other web traffic. That makes them easier to run reliably and easier to watch.",
      "## Every connection is a door",
      "An MCP server is a way into a business system. If it lets an AI tool read every customer record or issue refunds, then anyone who can steer that AI tool can try to do the same. It deserves the same care as any other way into your systems.",
      "Our advice to clients is to treat every MCP connection as part of your live systems. In practice that means four things.",
      "1. Sign-in goes through your own identity system, so access follows the person's role and ends when they leave.",
      "1. Each connection offers only the actions the task needs. An assistant that answers order questions has no need to issue refunds.",
      "1. Anything that moves money, changes records or contacts a customer waits for a person's approval.",
      "1. Every call is logged, so you can see later what the AI did and on whose behalf.",
      "## When to use it",
      "MCP is worth using when an AI system needs to reach several of your systems, or when you expect to change AI supplier. For one fixed connection to one system, an ordinary integration can be simpler. We help clients choose, then build and review the connections with the safeguards above.",
    ],
    sources: [
      {
        label: "Anthropic, \"Donating the Model Context Protocol and establishing the Agentic AI Foundation\", December 9, 2025",
        url: "https://www.anthropic.com/news/donating-the-model-context-protocol-and-establishing-of-the-agentic-ai-foundation",
      },
      {
        label: "MCP blog, \"Enterprise-Managed Authorization: Zero-touch OAuth for MCP\", June 18, 2026",
        url: "https://blog.modelcontextprotocol.io/posts/enterprise-managed-auth/",
      },
      {
        label: "MCP blog, \"The 2026-07-28 Specification\", July 28, 2026",
        url: "https://blog.modelcontextprotocol.io/posts/2026-07-28/",
      },
    ],
  },
  {
    slug: "context-engineering-beat-prompting",
    title: "Context engineering beat prompt engineering",
    category: "AI agents",
    excerpt:
      "Good answers from AI depend mostly on the information the model has in front of it when it answers. What \"context engineering\" means, and why it decides whether an AI assistant works in your business.",
    date: "2026-07-02",
    updated: REWRITTEN,
    cover: "/images/insights/context-engineering-beat-prompting.webp",
    photo: "code-desk",
    content: [
      "For the first few years of business AI, much of the advice was about prompts: the exact wording of the instructions you give the model. Courses taught phrasing tricks, and new job titles appeared for people who wrote them.",
      "That advice has aged. Today's models follow plain instructions well. What decides whether an answer is right is what the model can see at the moment it answers: which documents, which customer details, which earlier steps, which tools. Getting that right is what the industry now calls context engineering.",
      "## What the model sees",
      "A model has no memory of your business. Each time it answers, it works only from what it's given: the instructions, the conversation so far, anything fetched from your documents, and the list of actions it may take. Together these are its context. If the price list in that context is last year's, the answer will quote last year's prices, however well the instructions are worded.",
      "## Four habits that make most of the difference",
      "The work is unglamorous, and it pays.",
      "Keep long conversations short. Over a long session, old messages pile up and crowd out what matters now. A good system summarizes earlier steps and drops what's no longer needed.",
      "Show only the tools the task needs. An assistant that answers delivery questions has no use for the action that changes a customer's bank details. Fewer choices mean fewer wrong ones.",
      "Separate what should be remembered from what's only needed now. A customer's preferred delivery day may be worth keeping; a draft email from an hour ago usually isn't. Decide deliberately what earns a place in each.",
      "Fetch information at the moment it's needed. Looking up the current order status when the customer asks works better than loading every order into the conversation at the start.",
      "## The system around the model",
      "The software around the model matters as much as the model. Permissions, checks on answer quality, records of what happened and a way to improve the system over time all sit outside the model itself. In our experience, that surrounding system is where business AI projects succeed or fail.",
      "## A test we use",
      "When an AI assistant gets something wrong, we open the record of that conversation and ask one question: what could the model actually see at the step where it went wrong?",
      "In most cases we review, the model was capable, and the information in front of it was wrong, missing or out of date. Fixing that is usually cheaper than paying for a larger model.",
    ],
  },
  {
    slug: "computer-use-agents-narrow-work",
    title: "Computer-use AI agents are ready for narrow work",
    category: "AI agents",
    excerpt:
      "AI that clicks, types and reads a screen the way a person does can now handle narrow, repeated tasks in software that has no other way in. Where it helps, where it fails and how to supervise it.",
    date: "2026-06-18",
    updated: REWRITTEN,
    cover: "",
    photo: "hero-engineering",
    content: [
      "Some AI agents can now work a computer the way a person does. They look at the screen, move the pointer, click buttons and type into fields. They're usually called computer-use agents.",
      "They've improved quickly. In our view they're now dependable enough for some real work, provided the job is narrow and someone is watching.",
      "## Where they fit",
      "Most businesses have software that nothing else can connect to: an old desktop accounts package, a supplier portal, a government website that has to be filled in by hand. Staff spend hours copying information into these screens.",
      "That's where a computer-use agent earns its place. If a system offers a proper connection, use the connection, because it's faster, cheaper and more reliable. Working through the screen is the option of last resort, and it's now a workable one.",
      "## Scope decides whether it works",
      "A computer-use agent doing one rehearsed task, with a clear start, a clear finish and a person checking before anything that can't be undone, is a dependable worker. Give the same agent a vague goal and an open desktop and, sooner or later, it will do something nobody intended.",
      "So we write the task down first, step by step, the way you'd brief a temp: which screens, which fields, what counts as finished, and what to do when the screen looks different from usual. If the task can't be written down that clearly, it isn't ready for an agent.",
      "## How to supervise it",
      "We run these agents the way we run any AI agent. Every session is recorded, so you can replay exactly what the agent saw and clicked. We test how often it completes the task correctly before it goes live, and keep measuring afterward. We also track how often it stops and hands the work to a person.",
      "The recording matters most. If you can't replay why the agent clicked what it clicked, you aren't ready to let it do more.",
      "## What to expect",
      "Computer-use agents are slower than a direct connection and cost more per task. A screen redesign, a pop-up or a slow website can throw them. For the right task, such as filling in the same portal many times a day, they still save real staff time, and they let you automate work in software you'll never be allowed to connect to properly.",
    ],
  },
  {
    slug: "production-ready-ai-not-demos",
    title: "Why AI pilots stall before production",
    category: "AI strategy",
    excerpt:
      "A good demo proves very little. What separates an AI pilot that reaches daily use from one that stalls: real data, a way to check quality, someone who owns it and a plan for when it goes wrong.",
    date: "2026-04-22",
    updated: REWRITTEN,
    cover: "",
    photo: "ops-monitoring",
    content: [
      "Many AI pilots impress in a meeting and never reach daily use. The demo works on a handful of hand-picked examples. Then it meets real customers, real documents and a real Monday morning, and the project quietly stops.",
      "In the projects we're asked to rescue, the cause is usually the work around the model. Nobody planned the path from a working demo to a service people rely on every day.",
      "## What ready for daily use means",
      "A pilot is ready when four things are in place.",
      "1. Real data, flowing reliably. The system reads the same messy emails, scans and spreadsheets your staff deal with, and someone is alerted when that flow breaks.",
      "1. A way to check quality on every change. A set of real test cases runs each time the system, its instructions or the AI model changes, so a drop in quality is caught before customers see it.",
      "1. Monitoring after launch. AI suppliers update their models, your data changes and new kinds of request arrive. The system needs to show when answers are getting worse or costs are rising.",
      "1. A rehearsed way back. If an update makes things worse, you can return to the previous version in minutes, and someone has practiced doing it.",
      "## A simple test",
      "Ask your team or your supplier: if answer quality dropped last week, how would we know, and how long would it take to find out? Suppose, as an example, that the share of correct answers fell by a few points. Would anyone see it?",
      "If the honest answer is that nobody would notice until customers complained, the pilot isn't ready.",
      "## Someone has to own it",
      "Every system in daily use needs an owner on your side: someone who knows the process, decides what \"good\" means and approves changes. Pilots without an owner drift. Nobody knows whether a strange answer is a fault or intended, and nobody has the authority to fix it.",
      "## What we do about it",
      "We treat the quality tests, the monitoring and the written instructions for running the system as part of what we deliver, from the first week. They're agreed at the start and handed over at the end, with the code.",
      "It's the unexciting part of the work, and it's what lets a pilot survive its first busy month.",
    ],
  },
  {
    slug: "agentic-ai-business-automation",
    title: "How AI agents are changing business automation",
    category: "AI agents",
    excerpt:
      "AI agents can now work through multi-step tasks across your email, CRM and back-office systems. Where they work today, where they still struggle, and how to keep a person in charge.",
    date: "2026-04-08",
    updated: REWRITTEN,
    cover: "",
    photo: "vision-camera",
    content: [
      "Older automation follows fixed rules: if an invoice arrives from this supplier, put it in this folder. It's reliable, and it breaks the moment something arrives that the rules didn't expect.",
      "An AI agent works differently. It's software that can plan the steps of a task, choose which system to use, take an action, look at the result and decide what to do next, keeping track as it goes. That lets it handle work with some variety in it: an email that asks two things at once, or an order with a missing reference.",
      "## Where agents work today",
      "Agents do best on routine operational work where there's a clear way to tell whether the job was done right. Good examples are routing new leads to the right salesperson, sorting support tickets, first-round screening of job applicants and putting expenses into the right categories.",
      "Each of these has many cases a day, a right answer for most of them, and a person who can check the unusual ones.",
      "## Where they still struggle",
      "Agents are weak at open-ended creative or strategic work with no agreed right answer. Don't put an agent in charge of your brand's voice or your pricing strategy. Put it in charge of work where a person could look at the result and say whether it's correct.",
      "## How we design them safely",
      "Most of a reliable agent is ordinary software. Steps that follow fixed rules stay as rules, and the AI is used only where judgment is needed. That keeps the system cheaper, faster and easier to fix.",
      "Each action the agent can take has clear limits: what it may change, how much it may spend and how many times it may retry. The limits are enforced in the software, so they hold even if the AI misreads its instructions.",
      "A person approves anything that can't be undone, such as paying a supplier, emailing a customer or changing an account. Routine, reversible steps run on their own.",
      "Every run is recorded from start to finish: what the agent saw, what it decided and what it did. When something goes wrong, you can see exactly why.",
      "## Where to start",
      "Pick one procedure your team already follows from a written checklist, that runs many times a week and that takes real staff time. That's usually the best first candidate.",
      "If the procedure isn't written down yet, writing it down is the first step. It often shows which parts need AI and which need only a simple rule.",
    ],
  },
  {
    slug: "rag-enterprise-knowledge-search",
    title: "AI search for company knowledge: what actually works",
    category: "Document search",
    excerpt:
      "AI that answers questions from your own documents can spare staff a lot of searching, or give confident wrong answers. What makes the difference: how documents are read in, how search works and how answers are tested.",
    date: "2026-03-26",
    updated: REWRITTEN,
    cover: "",
    photo: "documents",
    content: [
      "Most established businesses hold years of knowledge in documents: contracts, procedures, product manuals, policies, past proposals. Staff spend time hunting for answers that are already written down somewhere.",
      "AI search over your own documents promises to fix that. You ask a question in plain words and get an answer with a link to the passage it came from. The technical name is retrieval-augmented generation, or RAG: the system first finds the relevant passages, then has the AI write an answer from them.",
      "Done well, it works. Done carelessly, it gives confident wrong answers that look checked.",
      "## Measure it, or you can't trust it",
      "The first question to ask of any document search system is how good its search is today compared with last week, in numbers. If nobody can say, there's no way to know whether a change made things better or worse.",
      "We build a set of test questions on day one, with the right answer and the right source passage for each. A hundred or so real questions from your staff is enough to start. Every change to the system is checked against that set before it goes live.",
      "## Search by meaning and by exact words",
      "Many AI search systems find passages only by meaning. That handles loosely worded questions well and misses exact ones: a contract number, a clause reference, a part code, a rare technical term. In legal, financial and engineering documents, those exact lookups are much of what staff ask.",
      "In our experience, combining search by meaning with traditional search by exact words, then ranking the results together, works better on business documents than either method alone.",
      "## How documents are read in matters most",
      "Before any search happens, documents are split into passages. Split them carelessly, into equal-sized pieces, and a clause gets cut in half or a table loses its heading. The system then can't find or quote it correctly.",
      "We split documents along their own structure: sections, clauses and headings. Each passage keeps a note of the document and heading it came from, so every answer can point to its source.",
      "## Permissions and freshness",
      "Two more things decide whether staff can rely on it. The system must respect who may see what, applying access rules before the AI reads anything, so a passage someone isn't allowed to open never reaches their answer.",
      "And the library must stay current. When a policy changes, the search should reflect it soon after, without waiting for a scheduled refresh.",
      "We've built this for a regulated client, with every answer tied to its source and tested against a question set built with the client. The case study describes what we built and the choices we made.",
    ],
  },
  {
    slug: "voice-ai-call-centers",
    title: "Voice AI for call centers and customer support",
    category: "Phone answering",
    excerpt:
      "AI voice agents can now hold real phone conversations. What makes callers accept them (quick replies, letting people interrupt, handing over at the right moment) and what to measure.",
    date: "2026-03-12",
    updated: REWRITTEN,
    cover: "",
    photo: "voice-calls",
    content: [
      "Phone menus that ask callers to press 1 or 2 have frustrated people for decades. AI voice agents offer something different: the caller says what they need in their own words, and the agent answers, books, updates or passes the call on.",
      "They now work well enough for real customer calls. Three things had to come together for that.",
      "## What makes a call feel natural",
      "The agent has to start understanding while the caller is still speaking, reply quickly, and stop talking when the caller interrupts. Without all three the call feels like talking to a machine, and callers hang up or press zero.",
      "Speed matters most. A pause nobody would notice in a chat sounds like a dropped line on the phone.",
      "## Phone lines are messy",
      "Phone audio is poor compared with a studio recording. It's compressed, it drops out, and callers ring from cars, kitchens and building sites. A system tested on clean recordings will disappoint on a real line.",
      "We test on recordings from the phone line the system will actually run on, with the accents and background noise your callers bring.",
      "## A good handover matters more than a confident answer",
      "A voice agent that says \"Let me put you through to a colleague\" at the right moment is worth more than one that sounds sure of itself and gets the answer wrong. We design the handover first: which call types the agent handles, what makes it pass a call on, and what the person picking up receives.",
      "Callers hate repeating themselves. When a call is transferred, the member of staff should see the transcript and the reason for the call before they say hello.",
      "## What to measure",
      "Three numbers tell you whether it's working: the share of calls resolved without a person, by call type; caller satisfaction; and the cost of each call. An AI voice agent should beat your old phone menu on all three.",
      "Also watch how often callers press zero or ask for a person. It's the honest check on the first number, because a system can look good on resolved calls simply by making it hard to reach anyone.",
      "We replaced a call center's press-1 menu with a voice agent that answers known requests and passes the rest to staff with the details attached. The case study covers how we designed and tested it.",
    ],
  },
  {
    slug: "mlops-observability-llm-systems",
    title: "Monitoring AI systems after launch",
    category: "Running AI",
    excerpt:
      "An AI system that worked at launch can get worse as your data, your customers and the supplier's model change. What to watch once AI is live: answer quality, cost, failures and supplier updates.",
    date: "2026-02-28",
    updated: REWRITTEN,
    cover: "",
    photo: "datacentre",
    content: [
      "Ordinary software, once tested, behaves the same way until someone changes it. AI systems don't. Their answers depend on the AI model, the instructions it's given and the information it reads, and all three change over time, sometimes without anyone on your side touching anything.",
      "Your AI supplier updates its model. Your product range changes, so last year's documents are out of date. Customers start asking about something new. Each can make answers worse without a single error message.",
      "## What to keep a record of",
      "Treat the instructions given to the AI as a document with versions, like a contract template. When they change, record what changed and why, and check the results.",
      "Record every step the system takes: what it was asked, what it looked up, which tools it used and what it answered. When something goes wrong, that record shows where.",
      "Check the answers. Some checks can be automatic, such as whether an answer cites a source or follows the required format. Others need a person to grade a sample, especially where a wrong answer is costly.",
      "## Watch the costs from day one",
      "Most AI services charge by use, so a feature that becomes popular can multiply the bill within days. The businesses that get surprised are the ones that only look at spending when the invoice arrives. A simple dashboard of cost per day, per feature and per customer, with alerts, avoids that.",
      "## Two kinds of monitoring",
      "You need two views side by side. One shows how the AI is doing: answer quality, cost and how often it hands over to a person. The other shows how the system is running: speed, errors and outages.",
      "Specialist tools exist for each, such as Langfuse for the first and Grafana for the second. Your IT team may already run the second kind. Together they answer the two questions an owner asks after launch: is it still giving good answers, and is it still running reliably?",
      "## Who watches",
      "Someone has to look at these dashboards and act on them. That can be your own team, using the written instructions and dashboards handed over at the end of a project, or a supplier on a support agreement.",
      "Either way, decide who it is before launch. The first customer complaint is a poor time to start the conversation.",
    ],
  },
  {
    slug: "build-ai-mvp-safely",
    title: "How to run a first AI project safely",
    category: "First projects",
    excerpt:
      "A first AI project should be small, built on your real data and judged by a test agreed at the start. A six-week plan, the risks to watch, and what you should own at the end.",
    date: "2026-02-14",
    updated: REWRITTEN,
    cover: "",
    photo: "mobile-app",
    content: [
      "The biggest risks in a first AI project have little to do with the technology. Choose the wrong problem, or define success loosely, and you'll spend months on something nobody uses. Keep it small, real and measurable, and the first project becomes the foundation for the next.",
      "Here is the six-week shape we use, and what each stage is for.",
      "## Week 1: agree what success means",
      "The first week is for questions. Who will use the system, and for what? What does success look like, in terms your business already tracks? What data exists, where does it live and who may see it? What could go wrong, and what would that cost?",
      "Skip this and you'll be rebuilding in week six. Problems in first projects often trace back to a goal nobody wrote down.",
      "## Weeks 2 to 4: build in complete slices",
      "Then build one complete piece at a time: the screen staff use, the connection to your systems, the AI step and the setup it runs on, all working together from the start. Each piece can be shown to real users and judged.",
      "Avoid the common trap of building all the plumbing first and adding the AI at the end. You learn whether the idea works only when real people use a working piece.",
      "## Week 5: make it dependable",
      "This week turns a working demo into something you can rely on: monitoring, spending limits, safe storage of passwords and keys, a tested way to undo updates, and written instructions for running it.",
      "It's the work that separates a demo from a system in daily use. It's also the work most often cut to save time, and a common reason pilots stall later.",
      "## Week 6: hand it over",
      "Keep the last week for handing over: the written instructions, the quality tests, the code and a recorded walkthrough. Your team, or another supplier, should be able to run and change the system without us. A clean handover is what makes a supplier worth hiring for a second project.",
      "## What you should own at the end",
      "At the end of a first project you should own the working system, set up in your own accounts, along with the code, the quality tests and their results, and the instructions for running it. If a supplier's contract doesn't say you keep these, ask why.",
    ],
  },
  {
    slug: "ai-product-roadmap-startups",
    title: "An AI roadmap from first idea to daily use",
    category: "AI strategy",
    excerpt:
      "A practical order for bringing AI into an established business: one painful process first, proof that it works, then the next. A six-month outline any business can adapt.",
    date: "2026-01-30",
    updated: REWRITTEN,
    cover: "",
    photo: "product-sprint",
    content: [
      "Many businesses start with AI by buying licenses for a general chatbot and hoping staff find uses for it. Some do, but few of those uses change how the business runs. A more reliable route is to pick one process, prove AI helps there, and grow from that.",
      "## Month 1: one process, one small group",
      "Choose one process that hurts and that your team understands thoroughly: quotes that take days, invoices typed in by hand, the same customer questions answered all day. Build the simplest AI system that could help, and give it to a handful of the people who do that work.",
      "Keeping it simple is deliberate. You're testing whether AI helps with this process at all, before paying for polish.",
      "## Months 2 and 3: measure it",
      "Record how the system is used and where it goes wrong. Build a set of real test cases, so you can tell whether each change makes it better or worse. Talk to the people using it every week.",
      "Agree the measure that matters to the business, such as hours spent, turnaround time or errors caught, and measure it before and after.",
      "## Month 4: decide on the next step",
      "Only add a second use once the first has moved that measure. It's tempting to add features that look good in a demo. Leave out anything you can't measure.",
      "If the first process didn't improve, find out why before moving on. Sometimes the data was the problem; sometimes the process itself needed fixing first. Both are useful findings.",
      "## Months 5 and 6: make it part of daily work",
      "Now make it dependable enough for everyone who does that work: sign-in through your company accounts, access rules, monitoring, a tested way to undo updates and written instructions for running it. Train the wider team, and decide who owns the system.",
      "By this point you have the evidence to plan bigger steps, and you know what an AI project in your business really takes.",
      "## Adapting the plan",
      "Six months is a guide. A simple process can move faster; one with sensitive data or many connected systems takes longer. The order matters more than the timing: one process, proof, then scale.",
    ],
  },
  {
    slug: "edge-ai-when-cloud-isnt-enough",
    title: "Edge AI: when the cloud isn't fast or private enough",
    category: "On-site AI",
    excerpt:
      "Sometimes AI should run on the device or on your own site instead of in the cloud: for speed, for privacy or because the connection is unreliable. When that makes sense, and how it's done.",
    date: "2026-01-16",
    updated: REWRITTEN,
    cover: "",
    photo: "edge-device",
    content: [
      "Most business AI runs in the cloud. Your data travels to a data center, is processed there, and the answer comes back. For most uses that's fine. For some it's too slow, too risky, or impossible because the connection isn't there.",
      "Edge AI means running the AI model close to where the data is created: on a phone, a camera, a kiosk, a machine on the factory floor or a server in your own building.",
      "## Three reasons to choose it",
      "Speed. Some decisions have to be made in a fraction of a second, such as spotting a defect on a moving production line or a hazard on a safety camera. A round trip to the cloud can take too long.",
      "Privacy and compliance. If images, voices or records must not leave a site, processing them where they're captured removes most of the risk. Face recognition for attendance is a common example.",
      "Unreliable or costly connections. Farms, building sites, ships and remote warehouses often have weak signal. A system that depends on the cloud stops when the signal does.",
      "## How it's done",
      "The models that run in large data centers are too big for most devices. Models for the edge are made smaller and faster, simplified in ways that keep most of their accuracy, and then tested on the actual hardware. Established tools exist for each kind of device, from phones to small industrial computers; your IT team may know them as ONNX Runtime, TensorRT, OpenVINO, Core ML and TensorFlow Lite.",
      "The key is to test on the device that will be installed, in the lighting, noise and conditions of the real site. A model that works on a laptop can behave very differently on a small camera in a dim warehouse.",
      "## Usually, a mix",
      "In practice most systems combine the two. Quick, routine decisions happen on the device. Heavier work, such as weekly reports or retraining the model, happens in the cloud or on a central server when the connection and your data rules allow.",
      "The device keeps working when the connection drops, and catches up when it returns.",
      "We built on-device face recognition for attendance across several sites, with no readable face data leaving the device. The case study explains the design.",
    ],
  },
];

export const blogs: Blog[] = drafts.map((d) => ({
  ...d,
  author: "QentrixAI Engineering",
  readingTime: readingTime(d.content),
}));

export function getBlog(slug: string): Blog | undefined {
  return blogs.find((b) => b.slug === slug);
}
