/**
 * Page-length copy for /industries/[slug].
 *
 * Kept separate from industries.ts because that file feeds the homepage tab
 * strip and the footer, which only read `name`, `line` and the photograph.
 *
 * Honesty rule: every page's evidence section is generated from the `cases`
 * and `products` arrays in industries.ts, so a page can't claim work that
 * isn't in the data. Public sector, agriculture and logistics have no
 * engagement yet. Their intro leads with the domain problem and the system
 * we'd build, says we're taking first engagements, and names the closest
 * work we've shipped. That pointer sits in the intro because IndustryDetail
 * has no field for it.
 *
 * Overlap rules (03-strategy.md §2.3):
 * - `regulated-industries` is the hub. It states the compliance points once:
 *   cited answers, per-field accuracy, audit trails, residency and a reviewer
 *   in the loop. Legal, insurance and financial services refer to it.
 * - `ai-automation` and `consumer-ai` open as cross-industry pages.
 *
 * `pressures` is about the domain, not about us: what goes wrong before any
 * model is involved.
 */
export type IndustryDetail = {
  /** Two or three sentences. Sets the constraint that shapes the work. */
  intro: string;
  /** What actually goes wrong in this domain. */
  pressures: { title: string; body: string }[];
  /** What we build against those pressures. */
  build: { title: string; body: string }[];
  /** Capability slugs from services.ts that this domain draws on most. */
  services: string[];
};

export const industryDetail: Record<string, IndustryDetail> = {
  "customer-operations": {
    intro:
      "Support teams are measured on two numbers that pull against each other: how fast a contact is resolved, and how often it's resolved correctly. Automation usually improves the first and quietly hurts the second. A model that can't say \"I don't know\" will always say something. We design these systems around the handoff to a person.",
    pressures: [
      {
        title: "Volume arrives in spikes",
        body: "Headcount is sized for the average and the queue is set by the peak. The hour that hurts is the one nobody is rostered for.",
      },
      {
        title: "Confidence is rarely measured",
        body: "Most assistants have no calibrated sense of when they're wrong. Escalation happens when the customer gives up, and the system never notices.",
      },
      {
        title: "Context lives in four systems",
        body: "The CRM, the ticketing tool, the knowledge base and billing each hold a piece. An answer built from one of them is often wrong in a way that costs money.",
      },
    ],
    build: [
      {
        title: "Voice agents that hand off cleanly",
        body: "Streaming speech with barge-in and a confidence threshold. The transfer carries the transcript and the caller's intent, so the agent doesn't start from zero.",
      },
      {
        title: "Retrieval over the knowledge base",
        body: "Answers cite the article they came from. A supervisor can audit a week of conversations instead of spot-checking three.",
      },
      {
        title: "Agents for the back-office half",
        body: "The work after the call: updating records, raising the follow-up, routing the exception. Code handles the fixed steps, and a model handles only the judgement calls.",
      },
    ],
    services: ["voice-ai", "agentic-ai", "rag-enterprise-search"],
  },

  healthcare: {
    intro:
      "Clinical software gets one chance in a two-minute window on a ward round. It has to answer from a source the clinician trusts, show where the answer came from, and keep working when the network drops. Regulation shapes the architecture before anyone picks a model.",
    pressures: [
      {
        title: "The data can't leave",
        body: "Protected health information comes with rules on where it's stored and who may process it. A hosted assistant is the wrong shape for it, whatever the contract says.",
      },
      {
        title: "Wrong is worse than slow",
        body: "A confident answer with no source is a liability. Every response needs a citation a clinician can open in one tap.",
      },
      {
        title: "Connectivity isn't a given",
        body: "Wards, theatres and field sites lose the network. A tool that stops answering then stops being used at all.",
      },
    ],
    build: [
      {
        title: "Private clinical retrieval",
        body: "Guidelines, formularies and internal protocols indexed on your own hardware. Answers quote the passage and the page.",
      },
      {
        title: "Offline-first delivery",
        body: "The model and index on the device, with signed updates, so a dropped connection doesn't interrupt the round.",
      },
      {
        title: "An audit trail by default",
        body: "Every prompt, retrieved source and answer logged in your systems. Someone will ask how it reached an answer.",
      },
    ],
    services: ["sovereign-ai", "rag-enterprise-search", "edge-ai"],
  },

  "financial-services": {
    intro:
      "Finance teams don't want a chatbot with opinions about money. They want a workspace where every figure traces back to its inputs and formula. The model fetches, structures and explains, and the calculations stay deterministic. Audit and residency requirements are covered on the regulated industries page.",
    pressures: [
      {
        title: "An unsourced number is unusable",
        body: "A projection nobody can reconstruct won't clear review, however good it is.",
      },
      {
        title: "Market context goes stale fast",
        body: "Research that was current last quarter can mislead this one, and a static index can't tell the difference.",
      },
      {
        title: "Advice rules differ by market",
        body: "What may be shown or advised changes by jurisdiction, so the system has to know which rules it's under.",
      },
    ],
    build: [
      {
        title: "Calculators that show their working",
        body: "Every output carries its inputs and steps, so the number and the working arrive together.",
      },
      {
        title: "Retrieval over filings and research",
        body: "Hybrid search across your documents and the public record, with citations and dates on every answer.",
      },
      {
        title: "Freshness as an engineering concern",
        body: "Re-indexing on a schedule that matches how fast the material moves. Stale sources are flagged in the answer.",
      },
    ],
    services: ["rag-enterprise-search", "nlp-document-ai", "data-science-ml"],
  },

  "regulated-industries": {
    intro:
      "This page holds the requirements every regulated domain shares, so the legal, insurance and financial pages don't repeat them. Answers must cite their source. Accuracy is measured per field. Every run leaves an audit trail, data is processed where the rules allow, and a reviewer signs off on consequential output.",
    pressures: [
      {
        title: "Aggregate accuracy hides the failure",
        body: "A 96% average across twenty fields can mean one field is close to useless. Nobody finds out until a filing is wrong.",
      },
      {
        title: "Evidence is requested months later",
        body: "\"Why did the system do this?\" arrives long after the run. A reconstruction isn't an answer, so every run is logged when it happens.",
      },
      {
        title: "Where data is processed is a legal question",
        body: "Residency covers storage. Regulators also ask where inference runs and which sub-processors touch the data.",
      },
    ],
    build: [
      {
        title: "Cited answers and per-field scores",
        body: "Answers point at the paragraph and page. Extracted fields are scored one by one, and low-confidence values go to a reviewer.",
      },
      {
        title: "An audit trail on every run",
        body: "Prompt, retrieved sources, output, confidence and the reviewer's decision, stored in your systems and queryable later.",
      },
      {
        title: "Deployment inside your boundary",
        body: "On-prem, your VPC or an in-country region, with every sub-processor named. The eval set ships with the system and runs in your CI.",
      },
    ],
    services: ["nlp-document-ai", "rag-enterprise-search", "responsible-ai"],
  },

  "professional-services": {
    intro:
      "Firms that bill for judgement lose hours recording it. Minutes, decisions and follow-ups are real work nobody is paid for. Tools that automate them tend to send confident, wrong summaries to the client. Here a reviewer approves everything before it goes out.",
    pressures: [
      {
        title: "Decisions get lost between the call and the file",
        body: "What was agreed sits in someone's notes and someone else's memory, and never reaches the system of record.",
      },
      {
        title: "Attribution is harder than transcription",
        body: "A summary that gives a commitment to the wrong person is worse than no summary.",
      },
      {
        title: "Client-facing output can't be a first draft",
        body: "Anything that leaves the firm carries its name, so nothing goes out until a person releases it.",
      },
    ],
    build: [
      {
        title: "Transcription with reliable speaker labels",
        body: "Speaker separation and vocabulary tuned to your domain and your meeting rooms.",
      },
      {
        title: "Minutes, actions and decisions as records",
        body: "Typed records your system of record can accept, so nobody retypes a paragraph of prose.",
      },
      {
        title: "An approval step before anything is published",
        body: "The draft waits. The reviewer edits and releases it, and the trail records who did.",
      },
    ],
    services: ["generative-ai", "agentic-ai", "ai-saas-and-mobile"],
  },

  "sales-and-revenue": {
    intro:
      "Revenue teams already have a CRM they don't fully keep up to date. A second system that also needs feeding makes that worse. We wire enrichment, signals and sequencing into the tool the team already uses. The model does the reading, and the rep makes the call.",
    pressures: [
      {
        title: "The CRM is only as good as the data entry",
        body: "Every automation built on top of it inherits whatever the rep didn't type in.",
      },
      {
        title: "Signals arrive scattered",
        body: "Product usage, support tickets, news and inbound each say something about an account, in four places, on four schedules.",
      },
      {
        title: "Generic outreach gets filtered",
        body: "Volume without specifics doesn't land. Writing specific messages at volume is something a model does well.",
      },
    ],
    build: [
      {
        title: "Enrichment that writes back",
        body: "Research and firmographics resolved and pushed into the record, so the CRM gets better with use.",
      },
      {
        title: "Account signals with the evidence attached",
        body: "Each score lists the events that produced it. A score without evidence gets ignored.",
      },
      {
        title: "Drafts grounded in the account",
        body: "Outreach written from what's true about that account, for a person to review and send.",
      },
    ],
    services: ["agentic-ai", "no-code-automation", "rag-enterprise-search"],
  },

  "enterprise-it-and-workforce": {
    intro:
      "Identity, access and attendance systems handle biometric data. The key engineering question is what must never leave the device. We build these edge-first: templates encrypted locally, matching on the device, and a central log that records the event without the biometric.",
    pressures: [
      {
        title: "Biometric data is a liability in transit",
        body: "Any system that sends a face to a server has to justify that to a regulator and to the people being scanned.",
      },
      {
        title: "Sites lose connectivity",
        body: "Attendance can't stop because the link did. The device decides locally and reconciles later.",
      },
      {
        title: "Spoofing is the real threat",
        body: "A photo held up to a camera fools a naive matcher, and nothing flags it.",
      },
    ],
    build: [
      {
        title: "On-device matching",
        body: "Templates created and compared locally and encrypted at rest. No plain-text biometric crosses the network.",
      },
      {
        title: "Liveness and anti-spoofing checks",
        body: "Presentation-attack detection inside the pipeline, tuned on the hardware actually deployed.",
      },
      {
        title: "A central record that holds up",
        body: "Auditable attendance events, reconciled after an outage. The biometric itself is never centralised.",
      },
    ],
    services: ["computer-vision", "edge-ai", "responsible-ai"],
  },

  "consumer-ai": {
    intro:
      "This applies across industries: education, wellbeing, personal finance, anywhere an assistant talks to the public. Conversation quality is the entry fee. Whether the product survives depends on cost per message and tail latency, broken down by conversation type. We instrument both in the first week.",
    pressures: [
      {
        title: "Cost is invisible until it's large",
        body: "A monthly per-token bill says nothing about which conversation type is expensive.",
      },
      {
        title: "P99 is what users feel",
        body: "Median latency looks fine on the dashboard. The slowest one in twenty is what gets the app deleted.",
      },
      {
        title: "Safety has to be in the pipeline",
        body: "Consumers will ask anything, so guardrails run inside the request path. A filter added at the end misses too much.",
      },
    ],
    build: [
      {
        title: "Cost per conversation type",
        body: "Spend tracked by route and intent, so the expensive path can be found and made cheaper.",
      },
      {
        title: "Model routing",
        body: "A small model takes the traffic that doesn't need a large one, and escalates on a measured trigger.",
      },
      {
        title: "Guardrails in the path",
        body: "Input and output policy checks inside the request, with refusals logged for review.",
      },
    ],
    services: ["generative-ai", "inference-engineering", "responsible-ai"],
  },

  "public-sector": {
    intro:
      "Public bodies need AI that stays inside the jurisdiction, including where the model runs and who could be compelled to hand over data. We'd build open-weight models on department-controlled infrastructure, with keys, logs and an exit plan held by the department. We're taking first engagements in this sector. The closest work we've shipped is the permission-aware, cited document search in our enterprise document intelligence case study.",
    pressures: [
      {
        title: "Storage residency isn't enough",
        body: "Storing data in-country while inference runs elsewhere meets the contract and misses the requirement.",
      },
      {
        title: "Procurement outlives the vendor",
        body: "If the department can't operate the system after handover, it's a dependency.",
      },
      {
        title: "Every decision has to be explainable",
        body: "\"The model said so\" isn't a defensible basis for an action that affects a citizen.",
      },
    ],
    build: [
      {
        title: "Open weights inside the jurisdiction",
        body: "Models served on infrastructure the department controls, with every sub-processor named before anything ships.",
      },
      {
        title: "Keys and logs held by the department",
        body: "We never hold them. The exit plan is written before the build starts.",
      },
      {
        title: "A decision trail per output",
        body: "The retrieved sources, the prompt and the answer, logged and queryable months later.",
      },
    ],
    services: ["sovereign-ai", "responsible-ai", "rag-enterprise-search"],
  },

  logistics: {
    intro:
      "Logistics runs on paperwork from other people: manifests, bills of lading and customs forms in every format. One misread field can hold a container at a border. We'd build field-level extraction that scores each value and routes doubtful ones to a person. We're taking first engagements in this sector. The closest work we've shipped is per-field extraction in our enterprise document intelligence case study and our DocumentAI product.",
    pressures: [
      {
        title: "The documents come from everyone else",
        body: "Manifests, customs forms and bills of lading arrive in the counterparty's format, including photos of printouts.",
      },
      {
        title: "One wrong field stops the shipment",
        body: "Average accuracy is the wrong measure when a single wrong code holds the load.",
      },
      {
        title: "Exceptions are the job",
        body: "The easy documents were automated years ago. What's left is the long tail.",
      },
    ],
    build: [
      {
        title: "Per-field extraction with routing",
        body: "Each field scored separately, with low-confidence values sent to a person before anything moves downstream.",
      },
      {
        title: "One pipeline for every format",
        body: "Scans, photos and structured files through the same pipeline, with layout treated as a variable.",
      },
      {
        title: "Measured on your own paperwork",
        body: "Your documents become the eval set, so accuracy figures describe your paperwork. A public benchmark tells you little.",
      },
    ],
    services: ["nlp-document-ai", "computer-vision", "managed-ai-services"],
  },

  "agriculture-and-agritech": {
    intro:
      "In farming, the decision is needed in the field, where the connection is worst and the hardware gets carried through mud. We'd build crop disease and stress detection that runs on the drone, the handset or a local box. We're taking first engagements in this sector. The closest work we've shipped is on-device vision that works offline, in our identity and attendance case study.",
    pressures: [
      {
        title: "The field has no network",
        body: "A model that needs a data centre is useless in a crop row when someone has to decide whether to spray.",
      },
      {
        title: "Training data doesn't generalise",
        body: "A disease model trained on one region, variety and season fails quietly on the next. Labelling cost decides whether it works.",
      },
      {
        title: "A wrong call costs a season",
        body: "Missed disease loses the crop, and false alarms waste chemical and trust. Both error rates need to be known before anyone acts.",
      },
    ],
    build: [
      {
        title: "Detection on the device",
        body: "Models quantised and compiled for the drone, handset or local box, so the answer arrives without a signal.",
      },
      {
        title: "An eval set that covers the variance",
        body: "Region, variety, growth stage and light, labelled and held out. Accuracy measured on anything narrower won't hold on your farm.",
      },
      {
        title: "Uncertain detections go to an agronomist",
        body: "Low-confidence results go to a person before they reach a spray plan. The system shortens the walk, and the agronomist still decides.",
      },
    ],
    services: ["computer-vision", "edge-ai", "data-science-ml"],
  },

  "education-and-learning": {
    intro:
      "Learning assistants fail in a way specific to education: a confident wrong answer teaches the wrong thing, and the learner can't tell. So the corpus is vetted before indexing, every answer carries its passage, and the system declines questions it can't source.",
    pressures: [
      {
        title: "A fluent wrong answer is worse than none",
        body: "A learner can't audit what they're learning. Confidence without a source is the failure that matters, and demos never show it.",
      },
      {
        title: "The corpus is the product",
        body: "What the assistant may answer from decides whether it's trustworthy. That's an editorial decision before it's an engineering one.",
      },
      {
        title: "Sensitive subjects need a refusal path",
        body: "Some questions should get a pointer to a source or a person. That boundary has to be designed before launch.",
      },
    ],
    build: [
      {
        title: "Retrieval over a vetted corpus only",
        body: "Indexed from approved sources, with provenance kept through the pipeline. Any answer traces back to a document and edition.",
      },
      {
        title: "Citations the learner can open",
        body: "The passage comes with the answer, which makes the assistant a reading aid.",
      },
      {
        title: "A designed refusal",
        body: "Out-of-corpus questions get a route to a person or a source. We write that boundary with you before the build.",
      },
    ],
    services: ["rag-enterprise-search", "responsible-ai", "generative-ai"],
  },

  "saas-and-platform": {
    intro:
      "For SaaS companies, the model is usually the part that works. What decides whether an AI feature reaches users is everything around it. That means auth, tenancy, billing, integrations, mobile clients and a deploy pipeline someone besides its author can run.",
    pressures: [
      {
        title: "Tenancy can't be retrofitted",
        body: "Multi-tenancy shapes the data model. Adding it to a shipped product means a rewrite and a migration.",
      },
      {
        title: "Usage-based pricing needs honest metering",
        body: "If the meter and the invoice disagree, the finance conversation ends the contract faster than any outage.",
      },
      {
        title: "The deploy is a single point of failure",
        body: "In most teams we meet, one person knows how the deploy works. That's a risk.",
      },
    ],
    build: [
      {
        title: "Web and mobile around the model",
        body: "Next.js on the web, and Flutter or React Native on mobile, whichever your team can maintain. Streaming, cancellation and offline states are designed up front.",
      },
      {
        title: "The commercial layer",
        body: "Auth, roles, tenancy, quotas and metered billing, wired so the customer's number matches the system's count.",
      },
      {
        title: "A pipeline anyone can run",
        body: "Dockerised, with CI running the eval suite, CD that can deploy and revert, and infrastructure in code.",
      },
    ],
    services: ["ai-saas-and-mobile", "cloud-devops-mlops", "ai-mvp-development"],
  },

  "ai-automation": {
    intro:
      "This applies across industries: operations, finance, support, sales and HR all have it. It's the work too small for a project and too repetitive to keep doing by hand. Most of it needs no model. The skill is spotting the few steps that do.",
    pressures: [
      {
        title: "It never reaches the backlog",
        body: "Each instance takes fifteen minutes, so it never earns a ticket. The cost shows up when someone adds up the year.",
      },
      {
        title: "The documented process isn't the real one",
        body: "The exceptions people handle quietly are where the value is, and no runbook records them.",
      },
      {
        title: "A silent failure is worse than the manual version",
        body: "An automation that stops without telling anyone loses trust faster than the old process ever cost.",
      },
    ],
    build: [
      {
        title: "Rules where it's rules",
        body: "Most of this work is deterministic and belongs in code. A model on a branch an if-statement could handle is slower, dearer and harder to debug.",
      },
      {
        title: "A model only at the judgement",
        body: "Classification, extraction and routing, with a confidence threshold and a person on the other side. That's usually one or two steps in a dozen.",
      },
      {
        title: "Loud failure and a manual path",
        body: "Alerts with meaningful thresholds, and the old process still available. An automation you can't fall back from is a dependency.",
      },
    ],
    services: ["agentic-ai", "no-code-automation", "managed-ai-services"],
  },

  "legal-tech": {
    intro:
      "Legal work is reading under time pressure, and a miss costs far more than a slow read. A confident summary that cites nothing is worse than no system, because it looks checked. We build so a reviewer can verify in one click. Audit trail and residency requirements are covered on the regulated industries page.",
    pressures: [
      {
        title: "A summary without a clause is unusable",
        body: "Nobody signs off on a paraphrase. The answer has to arrive with its paragraph, from the version of the document that governs.",
      },
      {
        title: "Obligations hide in the exhibits",
        body: "The terms that matter are often outside the main agreement. Extraction that skips the exhibits misses the ones that create liability.",
      },
      {
        title: "Privilege sets the architecture",
        body: "Where privileged documents may be processed is decided before any model is chosen.",
      },
    ],
    build: [
      {
        title: "Clause-level retrieval with citations",
        body: "Chunked on document structure so a clause is never split, with the pin cite attached to the answer.",
      },
      {
        title: "Obligations and dates as typed values",
        body: "Renewal windows, notice periods, caps and indemnities pulled as fields, each with its own confidence.",
      },
      {
        title: "Version-aware answers",
        body: "Amendments and side letters linked to the agreement they change, so answers come from the governing text.",
      },
    ],
    services: ["nlp-document-ai", "rag-enterprise-search", "sovereign-ai"],
  },

  "insurance-tech": {
    intro:
      "Insurance runs on documents nobody controls: broker submissions in any format, claims with photos attached, policies with endorsements stacked on top. The work is getting each document read and routed correctly on the first pass. Audit and explainability requirements are covered on the regulated industries page.",
    pressures: [
      {
        title: "Submissions arrive in every format",
        body: "Spreadsheets, PDFs, scans and email bodies from hundreds of counterparties, none of whom will change how they send them.",
      },
      {
        title: "Triage is where the loss ratio moves",
        body: "Getting a claim to the right handler first time is worth more than any later efficiency. That call is made on incomplete information.",
      },
      {
        title: "Endorsements change the policy",
        body: "The coverage that applies is the base wording plus every endorsement since. Reading only the base policy gives the wrong answer.",
      },
    ],
    build: [
      {
        title: "Intake that handles the long tail",
        body: "One pipeline for scans, photos and structured files, with layout treated as a variable.",
      },
      {
        title: "Claims triage with routing",
        body: "Claims classified and sent to the right handler, with low-confidence cases flagged for a person before pricing.",
      },
      {
        title: "Policy answers from the current wording",
        body: "Retrieval across the base policy and its endorsements, citing the clause that applies today.",
      },
    ],
    services: ["nlp-document-ai", "responsible-ai", "agentic-ai"],
  },
};
