/**
 * Page-length copy for /industries/[slug].
 *
 * Kept separate from industries.ts because that file feeds the homepage tab
 * strip and the footer, which only read `name`, `line` and the photograph.
 *
 * Written for owners and senior managers who are not technical
 * (docs/decisions.md #5): the problems they face in their own words, what
 * we'd build, and honest proof.
 *
 * Honesty rules:
 * - Evidence on the page is generated from the `cases` and `products`
 *   arrays in industries.ts, so a page can't claim work that isn't in the
 *   data. Products are our own prototypes, never client work.
 * - Sectors with no client engagement say "We're taking first engagements"
 *   in the intro and name the closest work we've done. Manufacturing and
 *   property say instead that we've built MVPs there under NDA (decision 34).
 * - Market figures come only from docs/research-2026-11.md §B, each with its
 *   source and year (docs/decisions.md #16).
 *
 * Overlap rules:
 * - `regulated-industries` is the hub. It states the compliance points once.
 *   Legal, insurance and financial services refer to it.
 * - `professional-services` covers accountancy, consulting and engineering
 *   firms. Contract review for law firms lives on `legal-tech`.
 * - `logistics` covers distribution and wholesale too (no second page).
 * - `ai-automation` and `consumer-ai` open as cross-industry pages.
 *
 * `pressures` is about the business, not about us: what goes wrong before
 * any AI is involved.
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
  manufacturing: {
    intro:
      "Manufacturers rarely need a chatbot. They need customer orders and supplier invoices entered without retyping, defects caught before they ship, and forecasts that don't live in one planner's spreadsheet. We have built MVPs for manufacturing companies. They are under NDA, so we don't name the companies or describe the work. The published work closest to it is document reading in our document search case study and DocumentAI prototype, and on-device camera work in our attendance case study.",
    pressures: [
      {
        title: "Orders arrive in every format",
        body: "Purchase orders come by email, PDF, fax scan and portal, each laid out differently. Someone types them into the ERP, and a wrong quantity or part number surfaces weeks later as a short shipment or a credit note.",
      },
      {
        title: "Your competitors are already trying it",
        body: "In Germany, 58.7% of industrial firms said they use AI in their business processes (ifo Institute, June 2026). Most still buy off-the-shelf tools, so the gap is in fitting AI to your own systems and products.",
      },
      {
        title: "The data sits in the ERP and in spreadsheets",
        body: "Production, stock and sales history is spread across an ERP that's hard to get data out of and spreadsheets only one person understands. Any AI plan that assumes clean data fails here first.",
      },
    ],
    build: [
      {
        title: "Order and invoice entry into your ERP",
        body: "Orders, invoices and delivery notes read field by field, checked against your price lists and customer records, and entered into the ERP. Doubtful values wait for a person.",
      },
      {
        title: "Camera checks on the line",
        body: "Defects, labels and counts checked by cameras, tested on footage from your own line, including bad light. It can run on a local computer, so video stays on site.",
      },
      {
        title: "Forecasts compared with your spreadsheet",
        body: "Demand and stock forecasts from your own order history, tested on past months beside the method you use today. If it doesn't do better, we say so.",
      },
    ],
    services: ["nlp-document-ai", "computer-vision", "data-science-ml", "edge-ai"],
  },

  "property-and-real-estate": {
    intro:
      "Property businesses run on phone calls, documents and follow-ups: tenants reporting repairs, buyers asking about showings, leases with dates buried in the small print. That holds for property managers and real estate agents in the US, and for estate agents and property managers in the UK. Many firms have tried AI tools, but few have seen the results they wanted. We have built MVPs for property companies. They are under NDA, so we don't name the companies or describe the work. The published work closest to it is the phone-menu replacement in our call center case study, plus our VoxRoute, NurtureHQ and DocumentAI prototypes.",
    pressures: [
      {
        title: "Pilots everywhere, results rarely",
        body: "About 90% of real estate occupiers were piloting AI, but only about 5% had achieved all their AI program goals (JLL Global Real Estate Technology Survey, 2025). Use is high too: 45% of UK real estate businesses use at least one AI technology (UK Department for Science, Innovation and Technology, 2026).",
      },
      {
        title: "The phones never stop",
        body: "Repair reports, rent questions, showing requests and contractor calls arrive all day and after hours. A missed call is a frustrated tenant or a lost listing.",
      },
      {
        title: "Key dates hide in the leases",
        body: "Early-termination options, rent reviews and notice periods sit in hundreds of documents. Missing one can cost a year's rent or a negotiating position.",
      },
    ],
    build: [
      {
        title: "Tenant and maintenance calls answered",
        body: "A voice agent that takes repair reports, answers common questions and books contractors or showings into your system. Urgent calls, such as a leak, go straight to a person.",
      },
      {
        title: "Leases read and dates tracked",
        body: "Rent reviews, termination options, notice periods and service-charge terms pulled from each lease, with a link to the clause. Uncertain readings go to a person to check.",
      },
      {
        title: "Off-the-shelf or custom, decided honestly",
        body: "Many property tools already do a good job. We tell you when one will do, and build only what has to connect to your own systems and documents.",
      },
    ],
    services: ["voice-ai", "nlp-document-ai", "rag-enterprise-search", "agentic-ai"],
  },

  "professional-services": {
    intro:
      "Accounting, consulting and engineering firms take in documents and send out decisions. Much of the time between the two goes on reading, re-keying, minuting and drafting, and none of it is billable. Our client work here is the approved meeting minutes in our consulting-firm case study, where nothing reaches a client until a person releases it.",
    pressures: [
      {
        title: "Pilots that didn't pay",
        body: "In RSM's 2026 survey of mid-sized firms, 59% of professional-services respondents reported only moderate or limited success with their AI pilots; those firms named data quality (45%) and integration (41%) as the main causes. Only 22% of professionals say their organization has a visible, defined AI strategy (Thomson Reuters, 2025).",
      },
      {
        title: "Client documents arrive in every shape",
        body: "Statements, engagement letters, specifications and reports come as PDFs, scans and spreadsheets. Staff spend hours finding the few numbers or clauses that matter.",
      },
      {
        title: "Anything that leaves the firm carries its name",
        body: "A proposal, a set of minutes or a client letter can't be a rough draft. Nothing should go out until a partner or manager has approved it.",
      },
    ],
    build: [
      {
        title: "Client documents read and summarized",
        body: "Figures, dates and obligations pulled from client documents into your practice system or working papers, each linked to its page.",
      },
      {
        title: "Proposals and reports drafted from your own work",
        body: "Drafts built from your past proposals, rates and templates, for a person to edit and approve. Client data stays in your systems.",
      },
      {
        title: "Meetings turned into approved records",
        body: "Decisions, actions and owners captured from meetings and released only after a reviewer approves them.",
      },
    ],
    services: ["nlp-document-ai", "rag-enterprise-search", "generative-ai", "agentic-ai"],
  },

  logistics: {
    intro:
      "Logistics firms and distributors run on other people's paperwork: emailed orders, manifests, bills of lading and customs forms in every format. One misread field can hold a container at a border or send the wrong pallet. We're taking first engagements in this sector. The closest work we've done is field-by-field document reading in our document search case study and our DocumentAI prototype.",
    pressures: [
      {
        title: "Most distributors are still at the start",
        body: "63% of distributors are in the early stages of AI or moving pilots into daily use, and only 4% describe their use as strategically integrated (Distribution Strategy Group, State of AI in Distribution 2026).",
      },
      {
        title: "Orders arrive by email, not by system",
        body: "Customers send orders as emails, PDFs and spreadsheets. Someone retypes each one into the ERP, and errors become wrong deliveries and credit notes.",
      },
      {
        title: "One wrong field stops the shipment",
        body: "An average accuracy figure means little when a single wrong code holds the load. The easy documents were automated years ago, and what's left is the long tail.",
      },
    ],
    build: [
      {
        title: "Emailed orders keyed into your ERP",
        body: "Orders read from the inbox, matched to customer and product records, and entered into your ERP. Anything doubtful is held for a person.",
      },
      {
        title: "Shipping paperwork read field by field",
        body: "Manifests, customs forms and bills of lading, including photos of printouts, with each field scored and doubtful ones checked before anything moves.",
      },
      {
        title: "Exceptions handled and forecasts built",
        body: "Late deliveries, shortages and damage reports routed to the right person with the details attached, and demand forecast from your own order history.",
      },
    ],
    services: ["nlp-document-ai", "agentic-ai", "data-science-ml", "managed-ai-services"],
  },

  construction: {
    intro:
      "Construction firms spend unpaid hours reading tenders, measuring quantities and pricing work they may not win. Meanwhile the office phone keeps ringing with site and customer calls. We're taking first engagements in this sector. The closest work we've done is document reading in our document search case study and our DocumentAI and NurtureHQ prototypes.",
    pressures: [
      {
        title: "Low use so far, and moving fast",
        body: "Under 10% of US construction businesses used AI in early 2026 (US Census Bureau survey, reported by the Federal Reserve Bank of Minneapolis, May 2026). In Germany, AI use in construction rose to 39.8% in May 2026, from 7.1% three years earlier (ifo Institute, 2026).",
      },
      {
        title: "Tenders are long and the deadlines short",
        body: "A tender pack can run to hundreds of pages of drawings, specifications and conditions. Estimators read them under time pressure, and a missed requirement becomes a loss on the job.",
      },
      {
        title: "Quotes depend on one person's spreadsheet",
        body: "Rates, past jobs and supplier prices often live in one estimator's files. When that person is busy or leaves, quoting slows down.",
      },
    ],
    build: [
      {
        title: "Tender documents read and summarized",
        body: "Scope, key dates, penalties and unusual conditions pulled from the tender pack, each linked to its page, so the estimator reads the parts that matter first.",
      },
      {
        title: "Estimates and quotes drafted from your rates",
        body: "Draft quotes built from your own rates, past jobs and supplier prices, for an estimator to check and sign off.",
      },
      {
        title: "Site and customer calls answered",
        body: "A voice agent that takes messages, answers common questions and books visits, and passes urgent calls straight to a person.",
      },
    ],
    services: ["nlp-document-ai", "rag-enterprise-search", "voice-ai", "generative-ai"],
  },

  "customer-operations": {
    intro:
      "Customer teams are judged on two things that pull against each other: how fast a call or email is dealt with, and how often it's dealt with correctly. Automation usually helps the first and quietly hurts the second, because an AI that can't say \"I don't know\" will always say something. We design these systems around the handover to a person.",
    pressures: [
      {
        title: "Calls arrive in waves",
        body: "Staffing is planned for the average day, but the queue is set by the busiest hour, which is often the one nobody is scheduled for.",
      },
      {
        title: "Nobody checks how sure the system is",
        body: "Most chat and phone bots can't tell when they're wrong. The customer gives up, and the system never notices.",
      },
      {
        title: "The answer is spread across four systems",
        body: "The CRM, the ticket system, the knowledge base and billing each hold part of the picture. An answer built from one of them is often wrong in a way that costs money.",
      },
    ],
    build: [
      {
        title: "Phone agents that hand over cleanly",
        body: "A voice agent that can be interrupted and knows when it's unsure. The transfer carries the transcript and the reason for the call, so your staff don't start from zero.",
      },
      {
        title: "Answers from your knowledge base",
        body: "Answers cite the article they came from, so a supervisor can review a week of conversations instead of spot-checking three.",
      },
      {
        title: "The paperwork after the call",
        body: "Updating records, raising the follow-up and routing the exception. Fixed steps follow rules, and the AI handles only the judgment calls.",
      },
    ],
    services: ["voice-ai", "agentic-ai", "rag-enterprise-search"],
  },

  healthcare: {
    intro:
      "Clinics and healthcare businesses lose staff time to scheduling, documentation and patient calls. Any AI here has to answer from a trusted source, show where the answer came from and respect patient-data rules before anything else. Our work in this sector so far is a prototype, Medaculous, a clinical reference built for learning and not for clinical use. We're taking first client engagements.",
    pressures: [
      {
        title: "Patient data can't go just anywhere",
        body: "Health information comes with rules on where it's stored and who may process it. That decides the design before anyone chooses an AI model.",
      },
      {
        title: "A wrong answer is worse than a slow one",
        body: "A confident answer with no source is a liability. Every response needs a source a clinician can open in one tap.",
      },
      {
        title: "Front desks are overloaded",
        body: "Appointment calls, reminders and paperwork take staff away from patients, and missed calls become missed appointments.",
      },
    ],
    build: [
      {
        title: "Private search over your own guidance",
        body: "Protocols, formularies and internal guidance searchable on your own servers, with answers that quote the passage and page.",
      },
      {
        title: "Appointment calls and reminders",
        body: "A voice agent that books, moves and confirms appointments in your system, and passes anything clinical to a person.",
      },
      {
        title: "A record of every answer",
        body: "Every question, source and answer logged in your systems, because someone will ask how it reached an answer.",
      },
    ],
    services: ["sovereign-ai", "rag-enterprise-search", "voice-ai", "edge-ai"],
  },

  "financial-services": {
    intro:
      "Advisers, lenders and finance teams don't want a chatbot with opinions about money. They want document checks, onboarding and research where every figure traces back to its inputs. The AI fetches, sorts and explains, and the calculations stay fixed and checkable. Our work in this sector so far is a prototype, Fintelia. Audit and data-location points are covered on the regulated industries page.",
    pressures: [
      {
        title: "A number nobody can trace is unusable",
        body: "A projection nobody can reconstruct won't get through review, however good it is.",
      },
      {
        title: "Onboarding is a pile of documents",
        body: "Statements, IDs and proof-of-address documents arrive in every format, and each one must be checked and recorded.",
      },
      {
        title: "Rules differ by market",
        body: "What may be shown or advised changes between the US, the UK and the EU, so the system has to know which rules it's under.",
      },
    ],
    build: [
      {
        title: "Calculations that show their working",
        body: "Every figure comes with its inputs and steps, so the number and the working arrive together.",
      },
      {
        title: "Document checks for onboarding",
        body: "Statements and forms read field by field, checked against each other, and anything that doesn't reconcile sent to a person.",
      },
      {
        title: "Research with dates and sources",
        body: "Answers drawn from your documents and public filings, each with its source and date, and stale material flagged.",
      },
    ],
    services: ["nlp-document-ai", "rag-enterprise-search", "data-science-ml"],
  },

  "regulated-industries": {
    intro:
      "This page holds the requirements every regulated firm shares, so the legal, insurance and financial pages don't repeat them. Answers must show their source, accuracy is measured field by field, every action is recorded, data is processed where the rules allow, and a person signs off important output. We describe how a system can be designed for these rules. Whether it meets them for your firm is a question for your legal adviser.",
    pressures: [
      {
        title: "An average hides the failure",
        body: "A high average across twenty fields can mean one field is close to useless. Nobody finds out until a filing is wrong.",
      },
      {
        title: "Evidence is requested months later",
        body: "\"Why did the system do this?\" arrives long after the event. A reconstruction isn't an answer, so every action is recorded when it happens.",
      },
      {
        title: "Where data is processed is a legal question",
        body: "Regulators ask where data is stored, where the AI runs and which outside companies touch it. All three need an answer.",
      },
    ],
    build: [
      {
        title: "Sourced answers and field-by-field scores",
        body: "Answers point to the paragraph and page. Extracted fields are scored one by one, and doubtful values go to a reviewer.",
      },
      {
        title: "A record of every action",
        body: "The question, the sources, the answer, the confidence and the reviewer's decision, stored in your systems and searchable later.",
      },
      {
        title: "AI run inside your boundary",
        body: "On your own servers, a private cloud or a chosen region, with every outside company in the chain named in writing.",
      },
    ],
    services: ["nlp-document-ai", "rag-enterprise-search", "responsible-ai", "sovereign-ai"],
  },

  "legal-tech": {
    intro:
      "Legal work is careful reading under time pressure, and a miss costs far more than a slow read. A confident summary that cites nothing is worse than no system, because it looks checked. For law firms, including solicitors' practices in the UK, and for in-house legal teams, we build so a lawyer can verify any answer in one click. Audit and data-location points are covered on the regulated industries page.",
    pressures: [
      {
        title: "A summary without its clause is unusable",
        body: "Nobody signs off a paraphrase. The answer has to come with its paragraph, from the version of the document that governs.",
      },
      {
        title: "Obligations hide in the schedules",
        body: "The terms that matter often sit outside the main agreement. Review that skips the schedules and side letters misses the ones that create liability.",
      },
      {
        title: "Client confidentiality decides the design",
        body: "Where privileged documents may be processed is settled before any AI model is chosen.",
      },
    ],
    build: [
      {
        title: "Clause search with citations",
        body: "Documents split along their own clauses, so a clause is never cut in half, with the exact reference attached to each answer.",
      },
      {
        title: "Deadlines and obligations as a list",
        body: "Renewal dates, notice periods, liability caps and indemnities pulled out one by one, each with its own confidence.",
      },
      {
        title: "Answers from the current version",
        body: "Amendments and side letters linked to the agreement they change, so answers come from the text that applies today.",
      },
    ],
    services: ["nlp-document-ai", "rag-enterprise-search", "sovereign-ai"],
  },

  "insurance-tech": {
    intro:
      "Insurance runs on documents nobody controls: broker submissions in any format, claims with photos attached, and policies with endorsements stacked on top. The work is getting each document read and sent to the right handler the first time. Audit and explanation points are covered on the regulated industries page.",
    pressures: [
      {
        title: "Submissions arrive in every format",
        body: "Spreadsheets, PDFs, scans and email text from hundreds of brokers and customers, none of whom will change how they send them.",
      },
      {
        title: "Getting triage right is worth the most",
        body: "Sending a claim to the right handler first time saves more than any later efficiency, and the decision is made on incomplete information.",
      },
      {
        title: "Endorsements change the policy",
        body: "The cover that applies is the base wording plus every endorsement since. Reading only the base policy gives the wrong answer.",
      },
    ],
    build: [
      {
        title: "Intake that copes with anything",
        body: "Scans, photos and spreadsheets read the same way, whatever the layout.",
      },
      {
        title: "Claims sorted and routed",
        body: "Claims classified and sent to the right handler, with doubtful cases flagged for a person before anything is decided.",
      },
      {
        title: "Policy answers from the current wording",
        body: "Answers drawn from the base policy and every endorsement, citing the clause that applies today.",
      },
    ],
    services: ["nlp-document-ai", "responsible-ai", "agentic-ai"],
  },

  "sales-and-revenue": {
    intro:
      "Sales teams already have a CRM they don't keep fully up to date. A second system that also needs feeding makes that worse. We connect research, account signals and follow-ups to the tool your team already uses, where the AI does the reading and the salesperson makes the call. Our work in this sector so far is a prototype, SalesPire.",
    pressures: [
      {
        title: "The CRM is only as good as what's typed in",
        body: "Every report and automation built on it inherits whatever the salesperson didn't record.",
      },
      {
        title: "Signals arrive scattered",
        body: "Orders, support tickets, news and inquiries each say something about an account, in four places and on four schedules.",
      },
      {
        title: "Generic emails get ignored",
        body: "Volume without specifics doesn't land. Writing specific messages at volume is something AI does well, if a person checks them.",
      },
    ],
    build: [
      {
        title: "Research written back to the CRM",
        body: "Company details and recent news found and added to the record, so the CRM gets better with use.",
      },
      {
        title: "Account signals with the evidence shown",
        body: "Each score lists the events behind it. A score without evidence gets ignored.",
      },
      {
        title: "Follow-ups drafted from the facts",
        body: "Emails written from what's true about that account, for a salesperson to review and send.",
      },
    ],
    services: ["agentic-ai", "no-code-automation", "rag-enterprise-search"],
  },

  "enterprise-it-and-workforce": {
    intro:
      "IT and HR teams answer the same questions every week and run identity and attendance systems that handle sensitive personal data. Our client work here is on-device face recognition for attendance, built so the biometric data never leaves the device. The same care applies to helpdesk and HR assistants that answer from your own policies.",
    pressures: [
      {
        title: "Biometric data is a liability in transit",
        body: "Any system that sends a face to a server has to justify that to a regulator and to the people being scanned.",
      },
      {
        title: "Sites lose their connection",
        body: "Attendance can't stop because the network did. The device has to decide locally and catch up later.",
      },
      {
        title: "The same questions, every week",
        body: "Password resets, leave rules and expense policies take up helpdesk and HR time that should go on harder cases.",
      },
    ],
    build: [
      {
        title: "Matching on the device",
        body: "Face templates created and compared locally and encrypted on the device. No readable biometric data crosses the network.",
      },
      {
        title: "Checks against photos and screens",
        body: "Liveness checks that stop someone holding up a photo, tuned on the cameras actually installed.",
      },
      {
        title: "Helpdesk and HR answers from your policies",
        body: "Staff questions answered from your own handbook and IT guides, with the source shown and harder cases passed to a person.",
      },
    ],
    services: ["computer-vision", "edge-ai", "rag-enterprise-search", "responsible-ai"],
  },

  "public-sector": {
    intro:
      "Public bodies need AI that stays inside the jurisdiction, including where it runs and who could be compelled to hand over data. We'd run openly licensed models on infrastructure the organization controls, with keys, logs and an exit plan held by the organization. We're taking first engagements in this sector. The closest work we've done is the access-controlled document search with sources in our document search case study.",
    pressures: [
      {
        title: "Storing data locally isn't enough",
        body: "Keeping data in-country while the AI runs elsewhere meets the contract and misses the point.",
      },
      {
        title: "Contracts outlive suppliers",
        body: "If the organization can't run the system after handover, it has bought a dependency.",
      },
      {
        title: "Every decision has to be explainable",
        body: "\"The computer said so\" isn't a defensible basis for a decision that affects a citizen.",
      },
    ],
    build: [
      {
        title: "AI run inside the jurisdiction",
        body: "Models on infrastructure the organization controls, with every outside company named before anything goes live.",
      },
      {
        title: "Keys and logs held by the organization",
        body: "We never hold them. The exit plan is written before the build starts.",
      },
      {
        title: "A record behind every answer",
        body: "The sources, the question and the answer, logged and searchable months later.",
      },
    ],
    services: ["sovereign-ai", "responsible-ai", "rag-enterprise-search"],
  },

  "agriculture-and-agritech": {
    intro:
      "On a farm, the decision is needed in the field, where the signal is worst and the hardware gets carried through mud. We'd build crop disease and stress detection that runs on the drone, the handset or a small local computer. We're taking first engagements in this sector. The closest work we've done is on-device camera work that keeps running offline, in our attendance case study.",
    pressures: [
      {
        title: "The field has no signal",
        body: "A model that needs a data center is useless in a crop row when someone has to decide whether to spray.",
      },
      {
        title: "What works in one region fails in the next",
        body: "A disease model trained on one region, variety and season can fail quietly on another. The cost of labeling images decides whether it works.",
      },
      {
        title: "A wrong call costs a season",
        body: "A missed disease loses the crop, and false alarms waste chemicals and trust. Both error rates need to be known before anyone acts.",
      },
    ],
    build: [
      {
        title: "Detection on the device",
        body: "Models shrunk to run on the drone, the handset or a local computer, so the answer arrives without a signal.",
      },
      {
        title: "Tests that cover your conditions",
        body: "Images across regions, varieties, growth stages and light, labeled and kept aside for testing. Accuracy measured on anything narrower won't hold on your farm.",
      },
      {
        title: "Doubtful results go to an agronomist",
        body: "Uncertain detections go to a person before they reach a spray plan. The system shortens the walk, and the agronomist still decides.",
      },
    ],
    services: ["computer-vision", "edge-ai", "data-science-ml"],
  },

  "education-and-learning": {
    intro:
      "Learning assistants can fail in a way that's particular to education: a confident wrong answer teaches the wrong thing, and the learner can't tell. So the material is approved before it's searchable, every answer shows its passage, and the assistant declines questions it can't source. Our work here so far is a prototype, ALA.",
    pressures: [
      {
        title: "A fluent wrong answer is worse than none",
        body: "A learner can't check what they're learning. Confidence without a source is the failure that matters, and demonstrations never show it.",
      },
      {
        title: "The approved material is the product",
        body: "What the assistant may answer from decides whether it can be trusted. That's an editorial decision before it's a technical one.",
      },
      {
        title: "Sensitive subjects need a way out",
        body: "Some questions should get a pointer to a source or a person. That boundary has to be set before launch.",
      },
    ],
    build: [
      {
        title: "Answers from approved material only",
        body: "Only approved sources are searchable, and every answer traces back to a document and edition.",
      },
      {
        title: "Sources the learner can open",
        body: "The passage comes with the answer, which turns the assistant into a reading aid.",
      },
      {
        title: "A planned refusal",
        body: "Questions outside the material get a route to a person or a source. We agree that boundary with you before the build.",
      },
    ],
    services: ["rag-enterprise-search", "responsible-ai", "generative-ai"],
  },

  "saas-and-platform": {
    intro:
      "For software companies, the AI is usually the part that works. Whether an AI feature reaches customers depends on everything around it: sign-in, separate customer accounts, billing, connections to other tools and an update process more than one person can run.",
    pressures: [
      {
        title: "Customer separation can't be added later",
        body: "Keeping each customer's data apart shapes the whole design. Adding it to software that's already live means a rewrite.",
      },
      {
        title: "Usage billing has to match the invoice",
        body: "If what you count and what you charge disagree, the finance conversation ends the contract faster than any outage.",
      },
      {
        title: "AI costs grow with every customer",
        body: "Each customer adds AI fees. Without cost per customer on a dashboard, a growing account can quietly become a loss-making one.",
      },
    ],
    build: [
      {
        title: "Web and mobile around the AI",
        body: "Screens that show progress, a cancel button and offline states, in technology your team can maintain.",
      },
      {
        title: "The commercial layer",
        body: "Sign-in, roles, customer accounts, usage limits and billing, set up so the customer's invoice matches the system's count.",
      },
      {
        title: "Updates anyone on the team can run",
        body: "Automated releases with quality tests first and a one-step undo.",
      },
    ],
    services: ["ai-saas-and-mobile", "cloud-devops-mlops", "inference-engineering", "ai-mvp-development"],
  },

  "consumer-ai": {
    intro:
      "This applies across industries: education, wellbeing, personal finance, anywhere an assistant talks to the public. A good conversation is only the start. Whether the product lasts depends on what each conversation costs and how fast the slowest answers are. Our work here so far is prototypes, ALA and MultiAgent Chatbot.",
    pressures: [
      {
        title: "Cost is invisible until it's large",
        body: "A monthly AI bill says nothing about which kind of conversation is expensive.",
      },
      {
        title: "Users feel the slowest answers",
        body: "The average speed looks fine on a dashboard. The slowest one in twenty is what gets an app deleted.",
      },
      {
        title: "The public will ask anything",
        body: "Safety checks have to run inside every request. A filter added at the end misses too much.",
      },
    ],
    build: [
      {
        title: "Cost per conversation type",
        body: "Spend tracked by type of conversation, so the expensive one can be found and made cheaper.",
      },
      {
        title: "The right model for each question",
        body: "A small, cheap model answers the easy questions and passes hard ones to a larger one.",
      },
      {
        title: "Safety checks in every request",
        body: "Checks on what goes in and what comes out, with refusals logged for review.",
      },
    ],
    services: ["generative-ai", "inference-engineering", "responsible-ai"],
  },

  "ai-automation": {
    intro:
      "This applies across industries: operations, finance, customer service, sales and HR all have it. It's the work too small for a project and too repetitive to keep doing by hand, such as re-keying, chasing and weekly reports. Most of it needs no AI at all, and the skill is spotting the few steps that do.",
    pressures: [
      {
        title: "It never gets onto the list",
        body: "Each instance takes fifteen minutes, so it never earns a project. The cost shows up when someone adds up the year.",
      },
      {
        title: "The written procedure isn't the real one",
        body: "The exceptions people handle quietly are where the time goes, and no procedure records them.",
      },
      {
        title: "A silent failure is worse than doing it by hand",
        body: "An automation that stops without telling anyone loses trust faster than the old process ever cost.",
      },
    ],
    build: [
      {
        title: "Rules where it's rules",
        body: "Most of this work follows fixed rules and belongs in ordinary software. Using AI for a step a simple rule could handle makes it slower, dearer and harder to fix.",
      },
      {
        title: "AI only at the judgment calls",
        body: "Sorting, reading and routing, with a confidence level and a person on the other side. That's usually one or two steps in a dozen.",
      },
      {
        title: "Loud failure and a manual fallback",
        body: "Alerts when something breaks, and the old process still available. An automation you can't fall back from is a dependency.",
      },
    ],
    services: ["agentic-ai", "no-code-automation", "managed-ai-services"],
  },
};
