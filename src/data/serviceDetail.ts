/**
 * Page-length copy for /services/[slug].
 *
 * Four fields, in the order a buyer reads them:
 *
 *   problem  -- what goes wrong without this, in the reader's terms
 *   signals  -- how they know this is the page they wanted
 *   stages   -- what the work is, in sequence
 *   faqs     -- the two questions specific to this service
 *
 * Only page-specific content lives here. Shared facts have one source each
 * and are not re-worded per page: the five phases (company.ts), the stack
 * (services.ts `technologies`), and the buyer-risk FAQ (faqs.ts: ownership,
 * lock-in, regression, run cost, residency, clouds, pricing). A page FAQ that
 * repeats one of those is replaced by a question only this page can answer.
 *
 * Sovereign AI is absent on purpose: it has its own page at
 * /services/sovereign-ai, which supersedes this template.
 *
 * Nothing here states a client result. Figures belong on case studies,
 * where they can be attributed.
 */
export type ServiceDetail = {
  problem: string;
  signals: string[];
  stages: { title: string; body: string }[];
  faqs: { question: string; answer: string }[];
};

export const serviceDetail: Record<string, ServiceDetail> = {
  "generative-ai": {
    problem:
      "A wrapper around a chat API looks fine until it meets real inputs. The model is rarely the problem. Nobody defined what a correct answer looks like, so nobody can tell whether a prompt change helped. Six weeks later the team is tuning by feel and nobody will sign off a release.",
    signals: [
      "The prototype works and nobody can say how well",
      "Prompt changes fix one case and quietly break two others",
      "Token spend is a single line on a monthly invoice",
    ],
    stages: [
      {
        title: "Define correct before building",
        body: "We build an eval set from your real inputs and label the failures that matter. Everything after is measured against it, and it's yours.",
      },
      {
        title: "Build the system around the model",
        body: "Structured output, retrieval where the model needs grounding, and a fallback for cases it should refuse. The model is one component of the architecture.",
      },
      {
        title: "Ship it with the instruments attached",
        body: "Tracing on every call, cost per route, and the eval suite in your CI. A regression fails the build before it reaches a user.",
      },
    ],
    faqs: [
      {
        question: "Which model do you use?",
        answer:
          "The cheapest one that clears your accuracy bar on the eval set. We test two or three candidates on your data and show you the scores side by side.",
      },
      {
        question: "What happens when the model gets an answer wrong?",
        answer:
          "Some cases are designed to refuse or hand off, and those paths are tested like any other. The rest show up in tracing and become new eval cases, so the same mistake fails CI next time.",
      },
    ],
  },

  "agentic-ai": {
    problem:
      "An agent that can call tools can also call them wrongly, in a loop, at three in the morning. Most agent projects stall at the same point. The happy path works. Then a step fails or the model picks the wrong tool, and nobody knows what should happen next or how they'd find out.",
    signals: [
      "A multi-step process where each step is simple and the sequence isn't",
      "Work that already has a runbook a person follows",
      "A prototype agent nobody will let near production data",
    ],
    stages: [
      {
        title: "Draw the graph before the prompt",
        body: "Explicit state, explicit transitions, and a clear line between what the model decides and what code decides. Most of a reliable agent is ordinary code.",
      },
      {
        title: "Give every tool a contract",
        body: "Typed inputs and outputs, idempotency keys where a retry could double-charge, and a permission scope for each tool.",
      },
      {
        title: "Make every run inspectable",
        body: "A trace per run with every decision, tool call and result, plus a replay path. When it surprises you, you read the trace.",
      },
    ],
    faqs: [
      {
        question: "How do you stop it looping or running up a bill?",
        answer:
          "Step budgets, a cost ceiling per run, and a supervisor that ends a run once its retries are spent. All three are enforced in code. None of them depends on the prompt.",
      },
      {
        question: "Where does a human sit in this?",
        answer:
          "At the actions with consequences. Reversible steps run unattended. Anything that spends money, contacts a customer or changes a record of account waits for approval, and the approval is logged.",
      },
    ],
  },

  "rag-enterprise-search": {
    problem:
      "Retrieval systems fail quietly. The answer reads well, the cited source is the wrong document, and nobody notices until someone acts on it. Usually the system was judged on fluent text. Nobody checked whether it found the right passage.",
    signals: [
      "Knowledge spread across a wiki, a shared drive and years of PDFs",
      "An existing search tool people have stopped using",
      "Answers that need a citation someone can open and check",
    ],
    stages: [
      {
        title: "Fix the ingestion first",
        body: "Chunking that follows document structure, metadata that survives the pipeline, and handling for scans and tables. Most retrieval quality is decided here.",
      },
      {
        title: "Hybrid retrieval, then re-rank",
        body: "Dense and keyword search together, because each misses cases the other catches, with a re-ranker on top. Scored on a labelled question set.",
      },
      {
        title: "Cite, scope and measure",
        body: "Every answer carries its passage. Retrieval is scoped to the person asking. Recall and answer accuracy run as a suite on every change.",
      },
    ],
    faqs: [
      {
        question: "How do you know retrieval is working?",
        answer:
          "We build a question set from your documents and label the correct passages. It runs on every change and reports retrieval recall separately from answer quality. A fluent answer over the wrong passage is the failure we're looking for.",
      },
      {
        question: "What about permissions?",
        answer:
          "We filter at retrieval, against your identity provider, so a passage the user can't open never reaches the model. Redacting the answer afterwards doesn't hold up, because the model has already read the passage.",
      },
    ],
  },

  "voice-ai": {
    problem:
      "On a phone call, latency is the product. A pause nobody would notice in chat sounds like a dropped line. An agent that can't be interrupted feels like an IVR with a bigger vocabulary. Most voice projects fail on turn-taking. Transcription is the easier part.",
    signals: [
      "A phone queue where most calls are a handful of intents",
      "An IVR menu customers press zero to escape",
      "Screening or intake calls that follow a script",
    ],
    stages: [
      {
        title: "Budget the latency end to end",
        body: "Speech in, model, speech out, each with a target. Everything streams, because waiting for a full utterance spends the budget.",
      },
      {
        title: "Treat interruption as a core case",
        body: "Barge-in, partial transcripts and recovery when the caller talks over the agent. This is most of what makes a call feel like a conversation.",
      },
      {
        title: "Design the handoff",
        body: "A confidence threshold that transfers to a person with the transcript and intent attached, so the caller doesn't repeat themselves.",
      },
    ],
    faqs: [
      {
        question: "What latency is achievable?",
        answer:
          "It depends on the model, the hosting and the telephony path. We measure it on your setup during design and give you that number. Someone else's benchmark won't predict your line.",
      },
      {
        question: "Does it work with our telephony?",
        answer:
          "Usually through Twilio or SIP into what you run today. The agent joins the call as a participant, and the stack around it stays as it is.",
      },
    ],
  },

  "computer-vision": {
    problem:
      "A model that scores well on a public benchmark can fail on your cameras. Your cameras have your lighting, your angles and your occlusion. Most vision projects are lost in the gap between benchmark and site accuracy. You only see that gap by measuring on footage from the real deployment.",
    signals: [
      "Cameras already installed, recording footage nobody watches",
      "Inspection or counting a person does by eye",
      "A requirement that video stays on site",
    ],
    stages: [
      {
        title: "Measure on your footage",
        body: "A labelled set from the real cameras in real conditions, including night, glare and the awkward angle. That's the only accuracy figure worth quoting.",
      },
      {
        title: "Choose the model for the task",
        body: "Detection, tracking, recognition or OCR, compared on your labelled set. We pick the smallest model that meets the accuracy target.",
      },
      {
        title: "Build for the failure case",
        body: "A knocked camera, a fogged lens, a dropped stream. Detecting the degraded state matters as much as detecting the object.",
      },
    ],
    faqs: [
      {
        question: "Does the video have to leave the site?",
        answer:
          "No. The model can run on the camera or a local box and send events instead of footage. For biometric work it's the only design we recommend. Edge AI covers the hardware side.",
      },
      {
        question: "How much labelled footage do we need?",
        answer:
          "It depends on how varied your scenes are. We start with a small labelled sample, measure, and tell you whether more labelling will move the number before you pay for it.",
      },
    ],
  },

  "nlp-document-ai": {
    problem:
      "Extraction is usually reported as one accuracy number, and that number hides the problem. A 96% average across twenty fields can mean nineteen are perfect and one is a coin flip. It's always the one that matters. Meanwhile most of the volume is scans, photos and handwritten forms.",
    signals: [
      "A team typing values from PDFs into another system",
      "Invoices, contracts or forms in formats you don't control",
      "An OCR tool that only handles the clean documents",
    ],
    stages: [
      {
        title: "Score every field separately",
        body: "Accuracy and confidence per field, so the weak one is visible on day one. Nobody should find it in an audit.",
      },
      {
        title: "Route the uncertain to a person",
        body: "Low-confidence values go to review before anything moves downstream. The goal is a faster reviewer, so the review queue is part of the design.",
      },
      {
        title: "Ship the eval corpus with it",
        body: "Your own labelled documents run in your CI. A model or prompt change that drops a field fails the build.",
      },
    ],
    faqs: [
      {
        question: "Can it handle scans and photographs?",
        answer:
          "Yes, and they're usually most of the volume. The pipeline treats layout as a variable, and the eval corpus includes bad inputs on purpose.",
      },
      {
        question: "What accuracy can we expect?",
        answer:
          "We can't quote it honestly before seeing your documents. During design we measure on a labelled sample of your paperwork and give you the per-field numbers before you commit to the build.",
      },
    ],
  },

  "ai-mvp-development": {
    problem:
      "Most AI MVPs are prototypes with a URL. They have no tests, tracing, rollback or cost ceiling, so the first real user is also the first load test. A six-week MVP should still be small. It should also be able to survive production.",
    signals: [
      "A funding milestone or board demo with a date on it",
      "An idea that needs real users to prove it",
      "A team who will own the code afterwards",
    ],
    stages: [
      {
        title: "Weeks 1 and 2: framing and architecture",
        body: "The success metric agreed in writing, the data audited, the architecture chosen and the rejected options recorded. Scope gets cut here, where cutting is cheap.",
      },
      {
        title: "Weeks 3 and 4: build against the metric",
        body: "Weekly demos on real data, typed code in your repo, and an eval harness for prompts and agents from the first week.",
      },
      {
        title: "Weeks 5 and 6: production",
        body: "Docker, CI/CD, monitoring, secrets, cost ceilings and the runbook. You finish with a deployed system and a team who can deploy it again.",
      },
    ],
    faqs: [
      {
        question: "What isn't in a six-week MVP?",
        answer:
          "Breadth. We build one workflow properly. Admin tooling, second integrations and edge-case coverage are cut first, and we say which ones in week one.",
      },
      {
        question: "What do you need from us?",
        answer:
          "Access to real data in week one, one person who can make scope calls, and that person at the weekly demo. Most MVPs that slip are waiting on one of those three.",
      },
    ],
  },

  "ai-saas-and-mobile": {
    problem:
      "The model is usually the part that works. AI products fail on everything around it: auth, billing, quotas, a streaming UI that stays responsive, and a mobile client on a bad network. That's ordinary product engineering, and it's most of the build.",
    signals: [
      "A working model or MVP and no product around it",
      "A SaaS or mobile app that needs AI as one feature",
      "Usage-based pricing that has to be metered accurately",
    ],
    stages: [
      {
        title: "Product foundations first",
        body: "Auth, tenancy, roles, billing and quotas. They shape the data model, and adding tenancy to a shipped product means a rewrite.",
      },
      {
        title: "Streaming as a UI problem",
        body: "Token streaming, optimistic states, cancellation and a clear failure message. An eight-second response is fine if the interface shows what's happening.",
      },
      {
        title: "Mobile that survives a bad network",
        body: "Offline states, retries and background work that doesn't assume a connection. Flutter or React Native, whichever your team can maintain.",
      },
    ],
    faqs: [
      {
        question: "Flutter or React Native?",
        answer:
          "Whichever your team can maintain after we leave. If nobody in-house has mobile experience, we'll recommend one and explain why.",
      },
      {
        question: "We already have an MVP. Can you build on it?",
        answer:
          "Usually, yes. We start with a short code review and say which parts we'd keep and which need rebuilding before they carry paying users.",
      },
    ],
  },

  "inference-engineering": {
    problem:
      "Past a certain volume, the API bill overtakes the cost of running the model yourself. Most teams learn this from an invoice. The bill is also reported in total, which hides the one route sending easy requests to an expensive model.",
    signals: [
      "A token bill growing faster than usage",
      "P99 latency nobody can explain",
      "One large model serving every request, easy or hard",
    ],
    stages: [
      {
        title: "Measure before optimising",
        body: "Throughput, p50, p99 and cost per thousand requests, broken down by route. Without these, optimisation is guesswork.",
      },
      {
        title: "Serve it properly",
        body: "Continuous batching, KV-cache reuse and speculative decoding where the traffic suits them. Quantised models pass a quality gate on the eval suite before they ship.",
      },
      {
        title: "Route by difficulty",
        body: "A small model takes the requests that don't need a large one and escalates on a measured trigger. This is often the biggest saving, and the easiest to get wrong.",
      },
    ],
    faqs: [
      {
        question: "At what volume does self-hosting pay?",
        answer:
          "It depends on your traffic shape, latency target and the hardware you can get. We model the crossover with your numbers during design. Sometimes the answer is that you're not there yet.",
      },
      {
        question: "Does quantisation hurt quality?",
        answer:
          "Sometimes, so it goes through a quality gate. The eval suite runs before and after. If the drop is outside the agreed tolerance, the quantised model doesn't ship.",
      },
    ],
  },

  "managed-ai-services": {
    problem:
      "AI systems degrade in ways ordinary software doesn't. The code hasn't changed and traffic looks normal, but answers have got worse because the data moved. Without drift detection and scheduled evals, the first signal is a complaint.",
    signals: [
      "A system that's been live for months with nobody watching quality",
      "No in-house MLOps capacity and no plan to hire it",
      "A model provider retiring a version you depend on",
    ],
    stages: [
      {
        title: "Instrument what's already running",
        body: "Tracing, cost attribution and quality metrics on the live system, with alert thresholds set from its real traffic.",
      },
      {
        title: "Run the evals on a schedule",
        body: "The suite runs on samples of production traffic as well as in CI, so a report catches drift before a user does.",
      },
      {
        title: "Own the on-call path",
        body: "A runbook, a tested rollback and an agreed response window. A bad deploy should be reversible in minutes.",
      },
    ],
    faqs: [
      {
        question: "Do you have to have built it?",
        answer:
          "No. We take over systems we didn't write. The first two weeks are usually instrumentation and a written assessment of what's fragile.",
      },
      {
        question: "Can we take it back in-house later?",
        answer:
          "That's the intended end state. Everything runs in your accounts under your keys, the runbook is yours, and the handover is scheduled work.",
      },
    ],
  },

  "edge-ai": {
    problem:
      "Cloud inference assumes a connection, a round trip and a per-request cost. On a factory line, a camera or a phone, at least one of those is false. Edge work means making a model small and sturdy enough to run where the data is. The accuracy cost of shrinking it has to be measured.",
    signals: [
      "Data that must not leave the device or the site",
      "A latency target a network round trip can't meet",
      "Sites that lose connectivity and still have to work",
    ],
    stages: [
      {
        title: "Size the model to the hardware",
        body: "Quantisation, pruning and compilation for the actual device, with the accuracy cost measured on your own data.",
      },
      {
        title: "Design offline-first",
        body: "Local decisions, queued events and reconciliation when the link returns. A dropped connection shouldn't change anything the operator sees.",
      },
      {
        title: "Solve updates before launch",
        body: "Signed over-the-air model updates with a rollback. A fleet you can't update stays on version one.",
      },
    ],
    faqs: [
      {
        question: "Which hardware do you target?",
        answer:
          "Often NVIDIA Jetson for vision, plus phones and ordinary on-prem boxes. We choose against your latency, stream count and budget.",
      },
      {
        question: "How much accuracy does quantisation cost?",
        answer:
          "Usually a small amount, but we measure it on your data. You see the number before you commit to the hardware.",
      },
    ],
  },

  "cloud-devops-mlops": {
    problem:
      "A model in a notebook and a model in production fail in different ways. The gap is usually closed at the last minute by the one person who knows how the deploy works. That person is a single point of failure.",
    signals: [
      "A deploy only one person can do",
      "A rollback path nobody has tested",
      "Model versions tracked in a spreadsheet or someone's memory",
    ],
    stages: [
      {
        title: "Containerise and version everything",
        body: "Model, dependencies and config as one reproducible artifact. Reproducibility is what makes rollback possible.",
      },
      {
        title: "Wire the pipeline",
        body: "CI that runs the eval suite, CD that can deploy and revert, managed secrets, and infrastructure described in code.",
      },
      {
        title: "Make failure visible",
        body: "Tracing, dashboards, alerts on the metrics that matter, and a runbook someone other than the author can follow at 2am.",
      },
    ],
    faqs: [
      {
        question: "How is this different from managed AI services?",
        answer:
          "Here we build the pipeline and your team runs it. With managed AI services, we run it for you. Many clients start with this and add a retainer only for on-call.",
      },
      {
        question: "What does an LLM eval in CI check?",
        answer:
          "A fixed set of real inputs with expected behaviour: correct answers, required citations, refusals and output format. Each merge is scored against it, and a drop below the agreed threshold blocks the merge.",
      },
    ],
  },

  "model-training": {
    problem:
      "Teams reach for fine-tuning too early. The real problem is often retrieval, prompting or data quality. Fine-tuning on top of those makes a bad system expensive as well. Training is the right answer when you need a behaviour or domain a general model doesn't have.",
    signals: [
      "Domain vocabulary that general models keep getting wrong",
      "A latency or cost target a large model can't meet",
      "Labelled data you already own and aren't using",
    ],
    stages: [
      {
        title: "Decide whether to train at all",
        body: "We baseline with retrieval and prompting first. If those clear the bar, we say so and skip the training.",
      },
      {
        title: "Build the dataset carefully",
        body: "Splits that don't leak, labels that are checked, and a held-out set that stays held out. Most training failures are dataset failures.",
      },
      {
        title: "Train, evaluate and hand over",
        body: "Fine-tuning or adapters measured against the baseline. The weights, dataset and training config are handed over.",
      },
    ],
    faqs: [
      {
        question: "Should we fine-tune or use retrieval?",
        answer:
          "Retrieval for facts that change or need a citation. Fine-tuning for behaviour, format, tone or vocabulary the model keeps missing. Many systems need both, and the baseline shows which.",
      },
      {
        question: "How much data do we need?",
        answer:
          "Less than most people expect for adapters, more for full fine-tuning. It depends on the task, so we size it against a baseline.",
      },
    ],
  },

  "data-science-ml": {
    problem:
      "Not every prediction problem needs a language model, and many get worse with one. Forecasting, churn, anomaly detection and scoring have well-understood methods. An LLM makes them slower, dearer and harder to explain.",
    signals: [
      "A forecast or score currently built in spreadsheets",
      "A requirement to explain why a prediction was made",
      "Tabular or time-series data, with little free text",
    ],
    stages: [
      {
        title: "Set a baseline worth beating",
        body: "The naive forecast, the current spreadsheet or the existing rule. If a model doesn't beat it, that's a finding and we report it.",
      },
      {
        title: "Use the simplest model that works",
        body: "Gradient boosting before deep learning, and interpretable models first. Someone will have to defend the prediction in a meeting.",
      },
      {
        title: "Monitor for drift",
        body: "Data distributions move. The system reports when inputs stop looking like the training data, so accuracy doesn't slide unnoticed.",
      },
    ],
    faqs: [
      {
        question: "Why not just use an LLM?",
        answer:
          "On tabular and time-series problems, a gradient-boosted model is usually more accurate, far cheaper and explainable. We'll tell you when the fashionable tool is the wrong one.",
      },
      {
        question: "Can you explain the predictions?",
        answer:
          "Yes, with feature attributions for each prediction. That matters when a decision affects a customer and has to be justified.",
      },
    ],
  },

  "responsible-ai": {
    problem:
      "Safety and evaluation often get treated as a pre-launch checklist, which is when they help least. A system that was fair and accurate at launch drifts. Without ongoing measurement, the first evidence is an incident. The work is building the measurement into the system.",
    signals: [
      "A procurement or compliance review asking for evidence",
      "A model making decisions that affect people",
      "No way today to answer \"why did it do that?\"",
    ],
    stages: [
      {
        title: "Define the harms specifically",
        body: "Which failure, for which group, at which point in the system, and what rate is acceptable. A generic policy can't be measured.",
      },
      {
        title: "Measure them continuously",
        body: "Bias and safety checks sit in the eval suite next to accuracy. They run in CI and on production samples.",
      },
      {
        title: "Produce the evidence",
        body: "Model cards, decision traces and audit logs, so a reviewer's question is answered with a query.",
      },
    ],
    faqs: [
      {
        question: "Does this map to the EU AI Act?",
        answer:
          "The documentation and logging we produce are built for that kind of question. We map obligations to your specific use case during design. We don't claim blanket compliance.",
      },
      {
        question: "Is this a separate engagement?",
        answer:
          "It can be, but it works better built in. Adding evaluation to a system that shipped without it usually means rebuilding the parts that made it hard to measure.",
      },
    ],
  },

  "hire-ai-engineers": {
    problem:
      "Hiring senior AI engineers takes months, and the market is thin. Teams either wait or hire someone strong on theory who has never run a system in production. Augmentation fixes the timing. It only works if the engineers pass on what they know.",
    signals: [
      "A roadmap blocked on capacity, with the plan already clear",
      "A senior role that's been open for a quarter",
      "A team who can build the product but not the AI layer",
    ],
    stages: [
      {
        title: "Scope the gap",
        body: "What the work needs, which may be less than you planned. Sometimes that's one senior engineer for eight weeks, and we'll say so.",
      },
      {
        title: "Work in your process",
        body: "Your repo, your reviews, your CI, your standups. Engineers who work as a separate team leave code your team inherits but doesn't own.",
      },
      {
        title: "Transfer as you go",
        body: "Pairing, written decisions and a list of what your team owns from week one.",
      },
    ],
    faqs: [
      {
        question: "How senior is senior?",
        answer:
          "Engineers who have operated AI systems in production. The people who scope the work are the people who do it.",
      },
      {
        question: "What happens when the engagement ends?",
        answer:
          "Your team keeps the code, the decision records and the runbook. If the knowledge didn't transfer, we count the engagement as failed.",
      },
    ],
  },

  "aeo-and-geo": {
    problem:
      "More buyers now get their answer from an assistant and never visit the site it came from. Getting cited is a different problem from ranking. An assistant quotes content that's structured, attributable and specific enough to repeat with confidence.",
    signals: [
      "Organic traffic falling while brand searches hold steady",
      "Competitors named in assistant answers, and you aren't",
      "Pages written around keywords, with no clear answer to a question",
    ],
    stages: [
      {
        title: "Record what's said about you now",
        body: "What the main assistants answer for your category and your name, saved as a baseline.",
      },
      {
        title: "Make the content quotable",
        body: "Question-led headings, specific and checkable claims, structured data, and one clear entity for the organisation. Vague copy can't be cited.",
      },
      {
        title: "Measure citation over time",
        body: "We track whether you appear in answers. Assistant answers have no rank position to watch.",
      },
    ],
    faqs: [
      {
        question: "Is this just SEO with a new name?",
        answer:
          "They overlap. Ranking rewards coverage, while citation rewards specificity and structure. A page can rank well and still be impossible to quote.",
      },
      {
        question: "Can you guarantee we get cited?",
        answer:
          "No, and nobody honestly can. We can make your content a good source and measure whether assistants use it.",
      },
    ],
  },

  "blockchain-web3": {
    problem:
      "Most projects described as needing a blockchain need a database and an audit log. A chain is the right answer when parties who don't trust each other share state. Then the engineering bar is high, because the bugs are public, permanent and worth money to an attacker.",
    signals: [
      "Several parties who need one record and won't trust one operator",
      "A live contract that has never been audited",
      "A token or settlement flow with real value moving through it",
    ],
    stages: [
      {
        title: "Challenge the premise first",
        body: "If a database and a signed audit log solve it, we say so before taking the work. That conversation is cheaper than the build.",
      },
      {
        title: "Write contracts to be reviewed",
        body: "Small, readable contracts, tested to the edge cases, with the upgrade and failure paths designed up front.",
      },
      {
        title: "Test as if bugs are permanent",
        body: "Property-based tests, fork tests against mainnet state, and an external audit before anything holds value.",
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
          "We review them and are clear about a review's limits. Anything holding significant value should also go to a dedicated audit firm, and we'll say when you've reached that point.",
      },
    ],
  },

  "no-code-automation": {
    problem:
      "Some work is too small for a project and too repetitive to keep doing by hand. Think of the handoff between two systems, the weekly report, the ticket that's always routed the same way. Custom software is overkill for it. Leaving it manual costs hours nobody counts.",
    signals: [
      "A process in a shared doc that someone follows every week",
      "Two systems someone copies data between",
      "Requests too small to reach the engineering backlog",
    ],
    stages: [
      {
        title: "Map what actually happens",
        body: "The real process, including the exceptions people handle without writing down. That's usually where the value is.",
      },
      {
        title: "Automate the deterministic parts",
        body: "Workflow tools for the steps that are rules, and a model only where judgement is needed. Most of this work needs no model.",
      },
      {
        title: "Make it loud when it breaks",
        body: "Alerts and a manual fallback. An automation that fails silently is worse than the manual process it replaced.",
      },
    ],
    faqs: [
      {
        question: "Will this need rebuilding later?",
        answer:
          "Some of it, and that's fine. It shows what the process should be before engineering time goes in. We mark which parts are disposable as we build them.",
      },
      {
        question: "Which tools?",
        answer:
          "Whatever your team already runs, where possible. Adding a new platform for one workflow is how companies end up with six.",
      },
    ],
  },

  "ai-strategy-consulting": {
    problem:
      "The expensive mistake is spending two quarters building the wrong thing. Model choice matters far less. It happens when nobody framed the problem as a measurable outcome. With no target, nobody can say the project isn't working.",
    signals: [
      "A mandate to \"do something with AI\" and no specific problem",
      "Several candidate projects and no way to compare them",
      "A previous AI project that quietly stopped",
    ],
    stages: [
      {
        title: "Frame the problem in numbers",
        body: "What has to change, and by how much, for this to be worth doing. If nobody can write that down, that's the finding.",
      },
      {
        title: "Audit the data and constraints",
        body: "What exists, what's usable, where it may be processed and what that rules out. This is where most roadmaps get shorter.",
      },
      {
        title: "Sequence by evidence",
        body: "A roadmap that tests the cheapest thing that could sink the plan first. Rejected options are recorded with the reason.",
      },
    ],
    faqs: [
      {
        question: "Do we have to build with you afterwards?",
        answer:
          "No. You own the document and can hand it to your own team or another firm. A strategy sprint that only works if we do the build is a sales pitch.",
      },
      {
        question: "How long does it take?",
        answer:
          "Usually two to three weeks. If it needs longer, the decision is waiting on something other than framing.",
      },
    ],
  },
};
