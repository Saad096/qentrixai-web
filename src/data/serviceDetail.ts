/**
 * Page-length copy for /services/[slug].
 *
 * Four fields, in the order a buyer reads them:
 *
 *   problem  -- what goes wrong without this, in the owner's terms
 *   signals  -- how they know this is the page they wanted
 *   stages   -- what the work is, in sequence
 *   faqs     -- the two questions specific to this service
 *
 * Written for owners and senior managers who are not technical
 * (docs/decisions.md #5). Where a technical term is unavoidable it is
 * explained in plain words once.
 *
 * Only page-specific content lives here. Shared facts have one source each:
 * the five phases (company.ts), the stack (services.ts `technologies`), and
 * the buyer FAQ (faqs.ts: ownership, cost, data location, time zones). A page
 * FAQ that repeats one of those is replaced by a question only this page can
 * answer.
 *
 * Sovereign AI is absent on purpose: it has its own page at
 * /services/sovereign-ai.
 *
 * Nothing here states a client result or an unsourced number.
 */
export type ServiceDetail = {
  problem: string;
  signals: string[];
  stages: { title: string; body: string }[];
  faqs: { question: string; answer: string }[];
};

export const serviceDetail: Record<string, ServiceDetail> = {
  "ai-strategy-consulting": {
    problem:
      "The costly mistake is spending two quarters on the wrong project. It usually happens because nobody wrote down what the project had to change, and by how much. Without that target, nobody can say it isn't working until the budget is gone.",
    signals: [
      "The board wants \"something with AI\" and nobody has named a problem",
      "Several ideas on the table and no fair way to compare them",
      "An earlier AI project that quietly stopped",
    ],
    stages: [
      {
        title: "Put a number on the problem",
        body: "What has to change, and by how much, for the work to be worth paying for. If nobody can write that down, that's the first finding.",
      },
      {
        title: "Check the data and the rules",
        body: "What data you have, where it sits, where it may be processed and what that rules out. This is where most plans get shorter.",
      },
      {
        title: "Rank, then sequence",
        body: "The cheapest test of the riskiest idea goes first. Every option we turn down is written down with the reason.",
      },
    ],
    faqs: [
      {
        question: "Do we have to build with you afterwards?",
        answer:
          "No. You own the plan and can hand it to your own staff or another firm. Advice that only works if we get the build contract isn't advice.",
      },
      {
        question: "How long does an assessment take?",
        answer:
          "Usually two to three weeks. If it needs longer, the decision is waiting on something other than analysis, and we'll say what.",
      },
    ],
  },

  "ai-mvp-development": {
    problem:
      "Most AI pilots are demonstrations that never reach daily use. S&P Global reported in 2025 that 42% of companies had abandoned most of their AI initiatives before production. A pilot should be small, and it should still be built to be used.",
    signals: [
      "A board meeting or budget decision with a date on it",
      "An idea that needs real staff on real work to prove it",
      "People in your business who will own it afterwards",
    ],
    stages: [
      {
        title: "Weeks 1 and 2: agree the target",
        body: "The measure of success agreed in writing, the data checked and the design chosen. Scope gets cut here, while cutting is cheap.",
      },
      {
        title: "Weeks 3 and 4: build against the target",
        body: "A weekly walk-through on your real data, with the result measured against the target each time.",
      },
      {
        title: "Weeks 5 and 6: put it to work",
        body: "Set up in your accounts with monitoring, spending limits and written instructions. You finish with a system in use and people who can run it.",
      },
    ],
    faqs: [
      {
        question: "What isn't in a six-week pilot?",
        answer:
          "Breadth. We build one process properly. Extra admin screens, second integrations and rare cases are cut first, and we tell you which in week one.",
      },
      {
        question: "What do you need from us?",
        answer:
          "Access to real data in week one, one person who can make decisions on scope, and that person at the weekly walk-through. Most pilots that slip are waiting on one of those three.",
      },
    ],
  },

  "hire-ai-engineers": {
    problem:
      "Hiring an experienced AI engineer can take months, and many candidates have never run a system that real staff depend on. Bringing in outside engineers fixes the timing. It only helps if what they know stays with your team when they leave.",
    signals: [
      "A plan that's clear but stuck for lack of people",
      "A senior role that has been open for a quarter",
      "An in-house team that can build software but not the AI part",
    ],
    stages: [
      {
        title: "Size the gap",
        body: "What the work needs, which may be less than you planned. Sometimes that's one senior engineer for eight weeks, and we'll say so.",
      },
      {
        title: "Work your way",
        body: "Your tools, your reviews and your meetings. Engineers who work apart from your team leave work your team inherits but doesn't understand.",
      },
      {
        title: "Hand over as you go",
        body: "Working in pairs, written decisions, and a list from week one of what your team will own.",
      },
    ],
    faqs: [
      {
        question: "How senior is senior?",
        answer:
          "Engineers who have run AI systems that people rely on every day. The people who scope the work are the people who do it.",
      },
      {
        question: "What happens when the assignment ends?",
        answer:
          "Your team keeps the code, the written decisions and the instructions. If the knowledge didn't transfer, we count the assignment as a failure.",
      },
    ],
  },

  "ai-saas-and-mobile": {
    problem:
      "In most AI software, the AI is the part that works. Projects fail on everything around it: sign-in, billing, usage limits, screens that stay responsive, and a phone app on a weak signal. That's ordinary software work, and it's most of the build.",
    signals: [
      "A working pilot and no proper software around it",
      "A web or mobile app that needs AI as one feature",
      "Customers you plan to charge by usage",
    ],
    stages: [
      {
        title: "Foundations first",
        body: "Sign-in, separate customer accounts, roles, billing and usage limits. These shape everything else, and adding them later means a rewrite.",
      },
      {
        title: "Screens that show progress",
        body: "Answers that appear as they're written, a cancel button and a clear error message. An eight-second wait is fine if the screen shows what's happening.",
      },
      {
        title: "Mobile that copes with a bad signal",
        body: "The app keeps working offline and catches up later. We build in Flutter or React Native, whichever your team can maintain.",
      },
    ],
    faqs: [
      {
        question: "Flutter or React Native?",
        answer:
          "Whichever your team can maintain after we leave. If nobody in-house has mobile experience, we'll recommend one and explain why.",
      },
      {
        question: "We already have a first version. Can you build on it?",
        answer:
          "Usually, yes. We start with a short review of the code and say which parts we'd keep and which need rebuilding before paying customers rely on them.",
      },
    ],
  },

  "agentic-ai": {
    problem:
      "An AI agent is software that works through a multi-step task the way a member of staff would: read the email, check the order system, update the record, draft the reply. Most agent projects stall at the same point. The normal case works, then a step fails or the agent picks the wrong action, and nobody knows what should happen next.",
    signals: [
      "A process with simple steps and a complicated sequence",
      "Work that already follows a written procedure",
      "A trial agent that works in testing but isn't yet trusted with live customer data",
    ],
    stages: [
      {
        title: "Map the process before writing instructions",
        body: "Each step, each decision and who makes it. Fixed rules stay as ordinary software, and the AI is asked only where judgment is needed.",
      },
      {
        title: "Give every action clear limits",
        body: "Each action the agent can take has defined inputs, a permission level and protection against doing the same thing twice.",
      },
      {
        title: "Keep a record of every run",
        body: "Every decision, action and result is logged and can be replayed. When it surprises you, you read the log and see why.",
      },
    ],
    faqs: [
      {
        question: "How do you stop it running up a bill?",
        answer:
          "A limit on the number of steps and a spending cap for each task. Both are enforced in the software, so they hold even if the AI's instructions are ignored.",
      },
      {
        question: "Where does a person sit in this?",
        answer:
          "At the actions with consequences. Routine, reversible steps run on their own. Anything that spends money, contacts a customer or changes an account waits for approval, and the approval is logged.",
      },
    ],
  },

  "voice-ai": {
    problem:
      "On a phone call, speed is everything. A pause nobody would notice in a chat window sounds like a dropped line. An agent that can't be interrupted feels like a phone menu with a bigger vocabulary, so most voice projects fail on the rhythm of the conversation.",
    signals: [
      "A phone line where most calls are one of a handful of requests",
      "A press-1 menu that callers skip by pressing zero",
      "Booking, screening or intake calls that follow a script",
    ],
    stages: [
      {
        title: "Set a speed target for every step",
        body: "Hearing the caller, deciding the answer and speaking it, each with a time limit. Everything streams, because waiting for the caller to finish uses up the time.",
      },
      {
        title: "Plan for interruptions",
        body: "Callers talk over the agent, change their mind and repeat themselves. Handling that well is most of what makes a call feel like a conversation.",
      },
      {
        title: "Design the handover",
        body: "When the agent is unsure, it transfers the call to a person with the transcript and the reason for the call attached.",
      },
    ],
    faqs: [
      {
        question: "How fast will it respond?",
        answer:
          "It depends on the AI model, where it's hosted and your phone provider. We measure it on your own line during design and give you that figure before you commit.",
      },
      {
        question: "Does it work with our phone system?",
        answer:
          "Usually yes, through a provider such as Twilio or a standard SIP connection into what you run today. Your numbers and phone system stay as they are.",
      },
    ],
  },

  "nlp-document-ai": {
    problem:
      "Document tools usually report one accuracy figure, and that figure hides the problem. A high average across twenty fields can mean nineteen are perfect and one is a coin toss. It's always the one that matters, such as the VAT number or the delivery date.",
    signals: [
      "Staff typing values from PDFs into another system",
      "Invoices, orders or forms in formats you don't control",
      "A scanning tool that only copes with the clean documents",
    ],
    stages: [
      {
        title: "Score every field separately",
        body: "Accuracy and confidence for each field, so the weak one is visible on day one and not discovered in an audit.",
      },
      {
        title: "Send the doubtful ones to a person",
        body: "Low-confidence values wait for a check before anything moves on. The review screen is designed for speed, because it's part of the job.",
      },
      {
        title: "Keep a test set of your documents",
        body: "A set of your own documents with the correct answers. Any change that makes a field worse is caught before it goes live.",
      },
    ],
    faqs: [
      {
        question: "Can it read scans and phone photos?",
        answer:
          "Yes, and they're often most of the volume. The test set includes poor scans and photos on purpose, so the accuracy figures reflect them.",
      },
      {
        question: "What accuracy can we expect?",
        answer:
          "We can't quote it honestly before seeing your documents. During design we measure on a sample of your paperwork and give you the figure for each field before you commit to the build.",
      },
    ],
  },

  "no-code-automation": {
    problem:
      "Some work is too small for a project and too repetitive to keep doing by hand: copying orders between two systems, the weekly report, the email that always goes to the same person. Custom software is overkill for it. Leaving it manual costs hours nobody counts.",
    signals: [
      "A procedure in a shared document that someone follows every week",
      "Two systems someone copies data between",
      "Requests too small to get onto anyone's project list",
    ],
    stages: [
      {
        title: "Map what really happens",
        body: "The real process, including the exceptions people handle without writing them down. That's usually where the time goes.",
      },
      {
        title: "Automate the fixed steps",
        body: "Workflow tools for the steps that follow rules, and AI only where judgment is needed. Most of this work needs no AI at all.",
      },
      {
        title: "Make failures obvious",
        body: "Alerts and a manual fallback. An automation that fails without telling anyone is worse than the manual process it replaced.",
      },
    ],
    faqs: [
      {
        question: "Will this need rebuilding later?",
        answer:
          "Some of it may, and that's fine. It shows what the process should be before larger sums are spent. We mark which parts are temporary as we build them.",
      },
      {
        question: "Which tools do you use?",
        answer:
          "Whatever your team already pays for, where possible. Adding a new platform for one workflow is how companies end up paying for six.",
      },
    ],
  },

  "computer-vision": {
    problem:
      "A camera system that scores well in a demonstration can fail on your site. Your site has its own lighting, angles and obstructions. You only see that gap by testing on footage from your own cameras.",
    signals: [
      "Cameras already installed, recording footage nobody watches",
      "Inspection or counting that someone does by eye",
      "A rule that video must stay on site",
    ],
    stages: [
      {
        title: "Test on your footage",
        body: "Footage from your real cameras, labeled with the right answers, including night, glare and the awkward angle. That's the only accuracy figure worth quoting.",
      },
      {
        title: "Choose the model for the job",
        body: "Spotting, tracking, recognizing or reading text, compared on your footage. We pick the smallest model that meets the target, because it's cheaper to run.",
      },
      {
        title: "Plan for the bad day",
        body: "A knocked camera, a fogged lens or a lost feed. Noticing a faulty camera matters as much as noticing the defect.",
      },
    ],
    faqs: [
      {
        question: "Does the video have to leave the site?",
        answer:
          "No. The model can run on the camera or a small local computer and send only events, such as \"defect at 10:42\". For face recognition it's the only design we recommend.",
      },
      {
        question: "How much footage do we need?",
        answer:
          "It depends on how much your scenes vary. We start with a small labeled sample, measure, and tell you whether more labeling will improve the result before you pay for it.",
      },
    ],
  },

  "rag-enterprise-search": {
    problem:
      "Document search with AI can fail quietly. The answer reads well, but it came from the wrong document, and nobody notices until someone acts on it. The technical name for this kind of system is retrieval-augmented generation, or RAG: it first finds the relevant passages, then writes an answer from them. If the finding step is wrong, the answer is wrong however good it sounds.",
    signals: [
      "Knowledge spread across a shared drive, an intranet and years of PDFs",
      "A search tool your staff have stopped using",
      "Answers someone needs to check against the original page",
    ],
    stages: [
      {
        title: "Read the documents properly",
        body: "Split documents along their own headings and clauses, keep track of dates and versions, and handle scans and tables. Most of the quality is decided here.",
      },
      {
        title: "Search two ways, then rank",
        body: "Search by meaning and by exact words together, because each misses things the other finds. The best passages are ranked before an answer is written.",
      },
      {
        title: "Show the source, respect access, keep testing",
        body: "Every answer shows its passage. Staff only see what they're allowed to open. A set of real questions is re-run whenever anything changes.",
      },
    ],
    faqs: [
      {
        question: "How do you know it's finding the right passages?",
        answer:
          "We build a set of real questions with the correct passages marked. It runs on every change and reports whether the right passage was found separately from how good the answer was.",
      },
      {
        question: "What about who may see which file?",
        answer:
          "Results are filtered against your existing logins before the AI sees anything, so a passage someone can't open never reaches the answer. Hiding it afterwards isn't safe, because the AI has already read it.",
      },
    ],
  },

  "generative-ai": {
    problem:
      "An assistant built by wrapping ChatGPT looks fine until it meets real questions. The AI model is rarely the problem. Nobody defined what a correct answer looks like, so nobody can tell whether a change helped, and nobody will sign off a release.",
    signals: [
      "A trial assistant that works, and nobody can say how well",
      "Fixing one wrong answer seems to break two others",
      "The AI bill is a single line on a monthly invoice",
    ],
    stages: [
      {
        title: "Agree what a correct answer is",
        body: "We build a test set from your real questions and mark the mistakes that matter. Everything after is measured against it, and the test set is yours.",
      },
      {
        title: "Build the system around the model",
        body: "Answers drawn from your documents where facts matter, a fixed format where other systems need it, and a refusal where it should say \"I don't know\".",
      },
      {
        title: "Launch with checks attached",
        body: "Every answer logged, cost tracked per feature, and the test set re-run before any change goes live.",
      },
    ],
    faqs: [
      {
        question: "Which AI model do you use?",
        answer:
          "The cheapest one that passes your accuracy test. We try two or three on your questions and show you the scores side by side.",
      },
      {
        question: "What happens when it gets an answer wrong?",
        answer:
          "Some questions are designed to get a refusal or a handover to a person, and those are tested too. Other mistakes show up in the logs and are added to the test set, so the same mistake is caught next time.",
      },
    ],
  },

  "data-science-ml": {
    problem:
      "Not every prediction needs the newest AI, and many get worse with it. Forecasting demand, spotting customers about to leave and scoring leads have well-tested methods. A chatbot-style model makes them slower, more expensive and harder to explain.",
    signals: [
      "A forecast or score currently built in spreadsheets",
      "A need to explain why a forecast changed",
      "Sales, stock or order history in your ERP going back several years",
    ],
    stages: [
      {
        title: "Set the bar to beat",
        body: "Your current spreadsheet, a simple rule or last year's figure. If a model doesn't beat it on past months, we report that and stop.",
      },
      {
        title: "Use the simplest method that works",
        body: "Methods your planners can follow come first. Someone will have to defend a forecast in a meeting.",
      },
      {
        title: "Watch for change",
        body: "Markets move. The system tells you when new data stops looking like the history it learned from, so accuracy doesn't slide unnoticed.",
      },
    ],
    faqs: [
      {
        question: "Why not just use ChatGPT for this?",
        answer:
          "For numbers in rows and columns, established forecasting methods are usually more accurate, far cheaper and easier to explain. We'll tell you when the fashionable tool is the wrong one.",
      },
      {
        question: "Can planners see why a forecast changed?",
        answer:
          "Yes. Each forecast lists the main factors behind it. That matters when a decision affects stock levels, staffing or a customer.",
      },
    ],
  },

  "model-training": {
    problem:
      "Businesses often reach for a custom-trained model too early. The real problem is usually missing documents, unclear instructions or poor data, and training on top of those makes a weak system expensive as well. Training is the right answer when you need a skill or vocabulary that general models don't have.",
    signals: [
      "Trade terms or product codes that general AI keeps getting wrong",
      "A speed or cost target a large model can't meet",
      "Years of labeled examples you own and aren't using",
    ],
    stages: [
      {
        title: "Decide whether to train at all",
        body: "We first try document search and better instructions. If those pass the test, we say so and skip the training.",
      },
      {
        title: "Prepare the data carefully",
        body: "Examples checked for errors, and a test set kept aside that the model never sees in training. Most training failures are data failures.",
      },
      {
        title: "Train, test and hand over",
        body: "The trained model is measured against the simpler option. You get the model, the data and the training setup.",
      },
    ],
    faqs: [
      {
        question: "Should we train a model or use document search?",
        answer:
          "Document search for facts that change or need a source. Training for a format, tone or vocabulary the model keeps getting wrong. Some systems need both, and the first tests show which.",
      },
      {
        question: "How much data do we need?",
        answer:
          "Often less than people expect for a light tuning, and more for a full one. It depends on the task, so we size it after a first test.",
      },
    ],
  },

  "aeo-and-geo": {
    problem:
      "More buyers now get their answer from an AI assistant and never visit the website it came from. Being quoted by an assistant is a different problem from ranking on Google. Assistants quote content that is clearly structured, specific and attributed to a named source.",
    signals: [
      "Website visits falling while searches for your name hold steady",
      "Competitors named in assistant answers, and you aren't",
      "Pages written around keywords, with no clear answer to a buyer's question",
    ],
    stages: [
      {
        title: "Record what's said about you now",
        body: "What the main assistants say about your field and your company, saved as a starting point.",
      },
      {
        title: "Make your pages easy to quote",
        body: "Headings that match real questions, specific and checkable facts, and structured data that tells machines who you are. Vague copy can't be quoted.",
      },
      {
        title: "Track citations over time",
        body: "We check whether you appear in answers and how you're described. Assistant answers have no page-one ranking to watch.",
      },
    ],
    faqs: [
      {
        question: "Is this just SEO under a new name?",
        answer:
          "They overlap. Ranking rewards broad coverage, while being quoted rewards precise, well-structured facts. A page can rank well and still be impossible to quote.",
      },
      {
        question: "Can you guarantee we get cited?",
        answer:
          "No, and nobody honestly can. We can make your site a good source and measure whether assistants use it.",
      },
    ],
  },

  "blockchain-web3": {
    problem:
      "Most projects described as needing a blockchain need a database and an audit log. A blockchain is the right answer when several parties who don't trust each other must share one record. Then the bar is high, because mistakes are public, permanent and worth money to an attacker.",
    signals: [
      "Several companies who need one shared record and won't trust one operator",
      "A live smart contract that has never been audited",
      "A token or settlement process with real money moving through it",
    ],
    stages: [
      {
        title: "Question the premise first",
        body: "If a database and a signed audit log solve it, we say so before taking the work. That conversation is cheaper than the build.",
      },
      {
        title: "Write contracts to be reviewed",
        body: "Small, readable contracts, tested on the edge cases, with upgrade and failure plans designed up front.",
      },
      {
        title: "Test as if mistakes are permanent",
        body: "Thorough automated tests, a rehearsal against a copy of the live network, and an independent audit before anything holds value.",
      },
    ],
    faqs: [
      {
        question: "Do we actually need a blockchain?",
        answer:
          "Usually not, and we'll tell you on the first call. The cases where the answer is yes are real but narrower than the market suggests.",
      },
      {
        question: "Do you audit existing contracts?",
        answer:
          "We review them and are clear about a review's limits. Anything holding significant value should also go to a specialist audit firm, and we'll say when you've reached that point.",
      },
    ],
  },

  "responsible-ai": {
    problem:
      "Many firms treat AI checks as a one-off before launch, which is when they help least. A system that was fair and accurate at launch can drift as data and suppliers change. Without ongoing checks, the first evidence of a problem is a complaint or an audit finding.",
    signals: [
      "A customer's procurement team asking for evidence about your AI",
      "AI involved in decisions that affect people, such as hiring or credit",
      "Staff using AI tools and no written policy on how",
    ],
    stages: [
      {
        title: "Name the risks specifically",
        body: "Which mistake, affecting whom, at which step, and how often is acceptable. A general policy can't be measured.",
      },
      {
        title: "Check them continuously",
        body: "Fairness and safety tests sit beside the accuracy tests, and run before every change and on samples of live use.",
      },
      {
        title: "Keep the evidence",
        body: "Records of how each system works, what it was tested on and what it did. When a reviewer asks, you hand over a report.",
      },
    ],
    faqs: [
      {
        question: "Will this make us EU AI Act compliant?",
        answer:
          "We don't claim compliance on your behalf. We map each of your AI uses to the duties that apply, build the records and checks those duties call for, and your legal adviser signs off.",
      },
      {
        question: "Is this a separate project?",
        answer:
          "It can be, but it works better built in. Adding checks to a system that launched without them usually means rebuilding the parts that made it hard to check.",
      },
    ],
  },

  "cloud-devops-mlops": {
    problem:
      "An AI system on a developer's laptop and one your staff rely on fail in different ways. The gap is usually closed at the last minute by the one person who knows how to update it. That person is a single point of failure.",
    signals: [
      "An update only one person knows how to do",
      "No tested way to undo a bad update",
      "AI model versions tracked in a spreadsheet or someone's memory",
    ],
    stages: [
      {
        title: "Package everything",
        body: "The AI model, its settings and the software around it packaged as one versioned unit. That's what makes undoing an update possible.",
      },
      {
        title: "Automate updates and checks",
        body: "Every change runs the quality tests first, goes live automatically if it passes and can be reversed in one step.",
      },
      {
        title: "Make problems visible",
        body: "Logs, dashboards, alerts on the measures that matter, and instructions someone other than the author can follow at 2 a.m.",
      },
    ],
    faqs: [
      {
        question: "How is this different from managed AI support?",
        answer:
          "Here we set up the tools and your team runs them. With managed AI support, we run them for you. Many clients start here and add support only for after-hours coverage.",
      },
      {
        question: "What does an automatic quality check test?",
        answer:
          "A fixed set of real questions with the expected answers, required sources, refusals and formats. Each change is scored against it, and a drop below the agreed level stops the change going live.",
      },
    ],
  },

  "managed-ai-services": {
    problem:
      "AI systems get worse in ways ordinary software doesn't. The code hasn't changed and the traffic looks normal, but answers have slipped because your data moved or a supplier changed its model. Without scheduled checks, the first sign is a complaint.",
    signals: [
      "A system that has been live for months with nobody checking quality",
      "No in-house AI operations staff and no plan to hire them",
      "An AI supplier retiring a model version you depend on",
    ],
    stages: [
      {
        title: "Add checks to what's running",
        body: "Logs, cost tracking and quality measures on the live system, with alert levels set from its real use.",
      },
      {
        title: "Run the tests on a schedule",
        body: "The quality tests run on samples of live use as well as before changes, so a report catches a drop before a customer does.",
      },
      {
        title: "Own the response",
        body: "Written instructions, a tested way to undo changes and an agreed response time. A bad update should be reversible in minutes.",
      },
    ],
    faqs: [
      {
        question: "Do you have to have built it?",
        answer:
          "No. We take over systems we didn't build. The first two weeks are usually spent adding checks and writing an assessment of what's fragile.",
      },
      {
        question: "Can we take it back in-house later?",
        answer:
          "That's the intended end point. Everything runs in your accounts under your keys, the instructions are yours, and the handover is planned work.",
      },
    ],
  },

  "inference-engineering": {
    problem:
      "As use grows, the AI bill can grow faster than the business. It's usually reported as one total, which hides the one feature sending easy questions to the most expensive model. Past a certain volume, running the model yourself can also cost less than paying per request.",
    signals: [
      "An AI bill growing faster than usage",
      "Slow answers nobody can explain",
      "One large, expensive model answering every request, easy or hard",
    ],
    stages: [
      {
        title: "Measure before changing anything",
        body: "Cost per thousand requests and speed, broken down by feature. Without these, cost-cutting is guesswork.",
      },
      {
        title: "Match the model to the question",
        body: "A small, cheap model answers the easy requests and passes the hard ones up. This is often the biggest saving, and the easiest to get wrong.",
      },
      {
        title: "Run it efficiently",
        body: "Reuse answers to repeated questions and size the hosting to the traffic. Every change passes the quality tests before it goes live.",
      },
    ],
    faqs: [
      {
        question: "When does running our own model pay off?",
        answer:
          "It depends on your volume, your speed target and the hardware you can get. We work out the break-even point from your figures. Sometimes the answer is that you're not there yet.",
      },
      {
        question: "Will a cheaper setup give worse answers?",
        answer:
          "Sometimes, which is why every change is tested. The quality tests run before and after, and if answers drop below the agreed level, the change doesn't go live.",
      },
    ],
  },

  "edge-ai": {
    problem:
      "Cloud AI assumes a reliable connection, a round trip to a data center and a charge per request. On a factory line, a camera or a site vehicle, at least one of those is false. Edge AI means running the model on the device or a local server, which first means making it small enough to fit.",
    signals: [
      "Data that must not leave the device or the site",
      "Answers needed faster than a trip to the cloud allows",
      "Sites that lose their connection and still have to work",
    ],
    stages: [
      {
        title: "Fit the model to the hardware",
        body: "Shrink the model for the actual device, and measure what that costs in accuracy on your own data.",
      },
      {
        title: "Design for working offline",
        body: "Decisions made locally, events queued and synced when the link returns. A dropped connection shouldn't change anything the operator sees.",
      },
      {
        title: "Solve updates before launch",
        body: "Secure remote updates that can be undone. A fleet of devices you can't update stays on version one.",
      },
    ],
    faqs: [
      {
        question: "Which hardware do you work with?",
        answer:
          "Often NVIDIA Jetson boards for cameras, plus phones, tablets and ordinary local servers. We choose against your speed target, the number of cameras and your budget.",
      },
      {
        question: "How much accuracy do we lose by shrinking the model?",
        answer:
          "Usually a small amount, but we measure it on your data. You see the figure before you buy the hardware.",
      },
    ],
  },
};
