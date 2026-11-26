/**
 * "Built by us": internal products QentrixAI built to prove and test its own
 * engineering. They aren't for sale. `status` must stay truthful, and the
 * copy must match it: a Concept is described as a design, an MVP or Beta as
 * work in progress. No per-product operating metrics are published yet
 * (owner, 2026-11-27). Hidden products (e.g. RoseNode) stay out of this list.
 */
export type ProductStatus =
  | "Live"
  | "Beta"
  | "MVP"
  | "Coming Soon"
  | "Internal Framework"
  | "Client Delivery"
  | "Concept";

export type Product = {
  slug: string;
  name: string;
  tagline: string;
  category: string;
  status: ProductStatus;
  /**
   * Cover image path (used only when coverMode === "image" or omitted).
   */
  cover: string;
  /**
   * "image" — cover is a product screenshot (rendered with object-contain so
   *           the entire screen is visible inside the card).
   * "dark"  — no screenshot yet. Renders a premium black/gradient panel with
   *           the product name in big display type. Avoids placeholders that
   *           look like other products' screens.
   */
  coverMode?: "image" | "dark";
  /**
   * Gallery for the modal slider. With coverMode="image" these are screenshots;
   * with coverMode="dark" they're ignored and the dark cover is shown.
   */
  gallery: string[];
  /**
   * "mobile" renders the gallery in phone frames at 9:16 instead of a
   * browser-chrome plate. Defaults to desktop.
   */
  orientation?: "desktop" | "mobile";
  problem: string;
  solution: string;
  novelty: string;
  features: string[];
  targetUsers: string[];
  techStack: string[];
  roadmap: string[];
};

export const products: Product[] = [
  {
    slug: "minutely",
    name: "Minutely",
    tagline: "Meeting minutes with decisions, actions and owners, approved by a reviewer before they go out.",
    category: "Meeting Intelligence Platform",
    status: "Beta",
    cover: "/images/products/minutely-1.webp",
    coverMode: "image",
    gallery: [
      "/images/products/minutely-1.webp",
      "/images/products/minutely-2.webp",
      "/images/products/minutely-3.webp",
      "/images/products/minutely-4.webp",
    ],
    problem:
      "Meetings produce decisions, actions and follow-ups that get lost across notes, recordings and side chats. Teams either redo the work or skip the follow-through.",
    solution:
      "Minutely joins a meeting, transcribes it with speaker labels, and drafts structured minutes: decisions, actions, owners and deadlines. A reviewer approves the draft before it's published.",
    novelty:
      "We built it to test speaker attribution, structured extraction and approval flows on real meeting audio. It adds a reviewer step and an ASR accuracy dashboard, and sends actions to a task tracker. It's in beta.",
    features: [
      "Multilingual transcription with Whisper and WhisperX",
      "Speaker diarization and segment-level edits",
      "Structured minutes: decisions, actions, owners and deadlines",
      "Approval workflow with reviewer roles",
      "ASR and TTS benchmarking dashboard",
      "Integrations: Slack, email, task trackers",
    ],
    targetUsers: [
      "Operations and PMO teams",
      "Consulting firms with client meeting cadence",
      "Recruitment and sales teams",
      "Engineering leadership running weekly reviews",
    ],
    techStack: [
      "Next.js",
      "FastAPI",
      "WhisperX",
      "Parakeet",
      "PostgreSQL",
      "Redis",
      "Docker",
      "Langfuse",
    ],
    roadmap: [
      "Live transcription mode for in-room meetings",
      "Custom minutes templates per department",
      "Voice agent for pre-meeting prep and post-meeting recap calls",
      "On-prem deployment for regulated industries",
    ],
  },
  {
    slug: "neuromesh",
    name: "NeuroMesh",
    tagline: "Our internal LangGraph framework for agents with typed tools, approvals and full tracing.",
    category: "Agentic AI Framework",
    status: "Internal Framework",
    cover: "/images/products/neuromesh-1.webp",
    coverMode: "image",
    gallery: [
      "/images/products/neuromesh-1.webp",
      "/images/products/neuromesh-2.webp",
    ],
    problem:
      "Multi-agent systems are often stitched together from brittle prompts, manual state and hand-rolled retries. They're hard to debug and harder to maintain.",
    solution:
      "NeuroMesh is our internal framework on top of LangGraph for stateful, traceable agent teams. It standardises tool contracts, retries, approval checkpoints and tracing across our agent work.",
    novelty:
      "We built it so every agent project starts from the same tested parts. Each run is stored with its versioned prompts, tool calls and results, and can be replayed end to end. It isn't sold separately.",
    features: [
      "Stateful agent graphs with checkpointing",
      "Tool registry with typed input/output schemas",
      "Human-in-the-loop approval nodes",
      "Built-in retries, timeouts and circuit breakers",
      "First-class evaluation harness",
      "Langfuse and LangSmith tracing built in",
    ],
    targetUsers: [
      "QentrixAI engineers on agent projects",
      "Client agent systems we build and hand over",
    ],
    techStack: ["LangGraph", "LangChain", "Python", "FastAPI", "Postgres", "Redis", "Langfuse"],
    roadmap: [
      "Visual graph editor for non-engineers",
      "Marketplace of typed tool integrations",
      "Multi-tenant agent runtime for SaaS use cases",
    ],
  },
  {
    slug: "salespire",
    name: "SalesPire",
    tagline: "A sales assistant MVP: lead enrichment, drafted outreach and pipeline health in one view.",
    category: "Sales Automation",
    status: "MVP",
    cover: "/images/products/salespire-1.webp",
    coverMode: "image",
    gallery: [
      "/images/products/salespire-1.webp",
      "/images/products/salespire-2.webp",
      "/images/products/salespire-3.webp",
    ],
    problem:
      "Sales teams lose hours to manual enrichment, follow-up writing and pipeline upkeep. Generic AI tools send bland messages that miss the account's context.",
    solution:
      "SalesPire combines lead enrichment, drafted outreach grounded in each lead, and a pipeline view that flags stuck deals, missing actions and a suggested next step.",
    novelty:
      "We built it as an MVP to test grounded drafting and CRM write-back. Each draft draws on the lead's public footprint and the rep's voice, and a person approves it before it's sent.",
    features: [
      "Lead enrichment from public sources",
      "Drafted outreach grounded in lead context",
      "Pipeline health scoring",
      "Next-best-action recommendations",
      "CRM sync (HubSpot, Salesforce, Pipedrive)",
      "Tone-matching to the rep's voice",
    ],
    targetUsers: ["B2B SaaS sales teams", "Agencies running outbound", "SDR and BDR teams"],
    techStack: ["Next.js", "FastAPI", "LangChain", "Postgres", "Pinecone", "Redis", "Docker"],
    roadmap: [
      "Voice AI follow-up calls",
      "Auto-A/B testing on outreach variants",
      "Multi-channel sequences across email, LinkedIn and WhatsApp",
    ],
  },
  {
    slug: "ala",
    name: "ALA",
    tagline: "An interfaith learning assistant: sourced facts first, reflections only when you ask.",
    category: "Responsible Conversational AI",
    status: "Beta",
    cover: "/images/products/ala-1.webp",
    coverMode: "image",
    gallery: [
      "/images/products/ala-1.webp",
      "/images/products/ala-2.webp",
      "/images/products/ala-3.webp",
      "/images/products/ala-4.webp",
    ],
    problem:
      "Off-the-shelf chatbots handle religious, cultural and ethical questions badly. They invent details, flatten nuance and default to one tradition's voice. The answers are often wrong, disrespectful or oversimplified.",
    solution:
      "ALA gives a sourced, factual answer first, and adds faith-based or secular reflection only on request. Every response comes from a curated corpus and says when a question is outside its scope.",
    novelty:
      "We built it to test retrieval and refusal design on sensitive subjects. Retrieval is scoped per tradition and region so sources don't blend. Answers come in two stages, facts then optional reflection, with sources shown in the interface. It's in beta.",
    features: [
      "Neutral facts first, optional reflective layer on request",
      "Multi-tradition retrieval with per-source provenance",
      "Multi-region and multilingual support",
      "Inline citations and transparent source attribution",
      "Sensitive-topic guardrails with human-review hooks",
      "Scholar-mode for longer, fully-cited responses",
    ],
    targetUsers: [
      "Researchers and students of comparative religion",
      "Multi-faith community platforms",
      "Cultural and heritage organisations",
      "Educators preparing nuanced curricula",
    ],
    techStack: [
      "Next.js",
      "FastAPI",
      "LangGraph",
      "LlamaIndex",
      "Qdrant",
      "Postgres",
      "Langfuse",
    ],
    roadmap: [
      "Regional dialect coverage (Urdu, Arabic, Bahasa, Swahili, Hindi, Turkish)",
      "Voice-mode reflective answers",
      "Editorial dashboard for tradition curators",
      "Public source-attribution graph",
    ],
  },
  {
    slug: "multiagent-chatbot",
    name: "MultiAgent Chatbot",
    tagline: "A concept for one personal assistant whose study, health, finance and growth agents share context.",
    category: "Consumer Multi-Agent Platform",
    status: "Concept",
    cover: "/images/products/multiagent-1.webp",
    coverMode: "image",
    gallery: [
      "/images/products/multiagent-1.webp",
    ],
    problem:
      "Most personal AI tools are single-purpose chatbots. Users end up juggling tabs for study help, fitness, finance, and personal growth, and none of the contexts talk to each other.",
    solution:
      "The concept is one multimodal app with specialised agents for study, health, finance and personal growth. They'd share one user context so advice stays consistent across them.",
    novelty:
      "This is a concept, used to explore shared long-term memory across specialised agents. In the design, study load would shape the health coach's pacing, and no user data would leave the platform.",
    features: [
      "Specialised agents per life domain",
      "Shared long-term user memory",
      "Multimodal inputs (voice, image, text)",
      "Goal tracking and weekly reviews",
      "Local-first storage options for privacy",
    ],
    targetUsers: ["Students", "Knowledge workers", "Early-career professionals"],
    techStack: ["Next.js", "FastAPI", "LangGraph", "Qdrant", "Postgres", "WhisperX"],
    roadmap: [
      "Shared family or group spaces",
      "Wearable integrations with Apple Health and Fitbit",
      "Custom agent marketplace",
    ],
  },
  {
    slug: "documentai",
    name: "DocumentAI",
    tagline: "Document search and extraction with cited answers and role-based access.",
    category: "RAG & Knowledge Platform",
    status: "Client Delivery",
    cover: "/images/products/documentai-1.webp",
    coverMode: "image",
    gallery: [
      "/images/products/documentai-1.webp",
    ],
    problem:
      "Large organisations hold contracts, SOPs, manuals and tickets that keyword search can't find by meaning. Off-the-shelf chat tools answer without reliable sources.",
    solution:
      "A retrieval platform with hybrid search (BM25 and dense vectors), structured extraction, cited answers, and access controls per document and per role.",
    novelty:
      "We built it from client delivery work on document retrieval. A retrieval eval suite runs on every change and reports precision, recall and grounding rate.",
    features: [
      "Hybrid retrieval: BM25, vectors and re-ranking",
      "Structured extraction from PDFs, scans, contracts",
      "Citation-grounded answers",
      "Role-based document access",
      "Retrieval eval suite and quality dashboard",
      "Cloud-agnostic deployment",
    ],
    targetUsers: [
      "Legal and compliance teams",
      "Engineering knowledge bases",
      "Customer support deflection",
      "Regulated teams in finance and healthcare",
    ],
    techStack: [
      "FastAPI",
      "LlamaIndex",
      "Qdrant",
      "Elasticsearch",
      "Postgres",
      "Docker",
      "Langfuse",
    ],
    roadmap: [
      "Multi-tenant SaaS edition",
      "Native Microsoft Teams and Slack assistants",
      "Fine-tuned re-rankers per domain",
    ],
  },
  {
    slug: "voxroute",
    name: "VoxRoute",
    tagline: "A voice agent that replaces IVR menus, answers known intents and hands off when unsure.",
    category: "Voice AI Platform",
    status: "Client Delivery",
    cover: "/images/products/voxroute-1.webp",
    coverMode: "image",
    gallery: [
      "/images/products/voxroute-1.webp",
    ],
    problem:
      "Legacy IVRs frustrate callers and dump everyone into long queues. Live agents repeat the same handful of resolutions all day.",
    solution:
      "A voice layer that detects the caller's intent, answers from a knowledge base, and escalates when it can't resolve the call. Call analytics and CRM sync are included.",
    novelty:
      "We built it from client delivery work on IVR replacement. Turn-taking is tuned for noisy phone lines. When confidence drops below the threshold, the call goes to a person with the transcript attached.",
    features: [
      "Streaming ASR and TTS conversation layer",
      "Intent detection and knowledge-grounded answers",
      "Escalation to human agents with context",
      "Call analytics dashboard",
      "Twilio and SIP integrations",
      "Multilingual support",
    ],
    targetUsers: [
      "Mid-market call centers",
      "Recruitment agencies (voice screening)",
      "Healthcare and clinic appointment lines",
      "Telco support",
    ],
    techStack: [
      "Twilio",
      "WhisperX",
      "Parakeet",
      "FastAPI",
      "Redis",
      "PostgreSQL",
      "Docker",
    ],
    roadmap: [
      "Outbound campaign agents",
      "Whisper-based fraud-pattern detection",
      "Native CRM connectors for HubSpot and Salesforce",
    ],
  },
  {
    slug: "voicebot",
    name: "Realtime Voice Bot",
    tagline: "A streaming voice-to-voice assistant that stops talking when you interrupt it.",
    category: "Conversational Voice AI",
    status: "MVP",
    cover: "/images/products/voicebot-1.webp",
    coverMode: "image",
    gallery: [
      "/images/products/voicebot-1.webp",
      "/images/products/voicebot-2.webp",
    ],
    problem:
      "Many voice assistants feel slow and robotic, or answer confidently and wrongly. Voice features need a layer that responds fast enough to feel natural and still stays grounded.",
    solution:
      "A streaming voice-to-voice bot that transcribes live audio, reasons with an LLM and replies with streaming TTS. It keeps context across turns and logs audio and transcript for review.",
    novelty:
      "We built it as an MVP to test turn-taking and interruption on real-world audio. The bot stops talking when the user starts. The same core can run behind a phone line, a web widget, a kiosk or a mobile app.",
    features: [
      "Streaming ASR with speaker turn detection",
      "Streaming TTS with natural voice options",
      "Interruption handling (the bot yields when you speak)",
      "Audio and transcript replay for every conversation",
      "Swappable LLM backend: GPT-4o, Claude, Gemini or Llama",
      "Web widget, phone, and kiosk deployment targets",
    ],
    targetUsers: [
      "Product teams adding voice to web apps",
      "Customer support and concierge lines",
      "Education and language-learning platforms",
      "Accessibility-first product builders",
    ],
    techStack: [
      "Python",
      "FastAPI",
      "WhisperX",
      "Parakeet",
      "Streamlit",
      "Redis",
      "Docker",
    ],
    roadmap: [
      "Persistent multi-session memory",
      "Tool calls from voice: search, lookup and transactions",
      "Multilingual code-switching mid-conversation",
      "On-device variant for privacy-sensitive deployments",
    ],
  },
  {
    slug: "medaculous",
    name: "Medaculous",
    tagline: "Clinical companion for learning, practice and patient care.",
    category: "Health AI",
    status: "Live",
    cover: "/images/products/medaculous/1.webp",
    coverMode: "image",
    orientation: "mobile",
    gallery: [
      "/images/products/medaculous/1.webp",
      "/images/products/medaculous/2.webp",
      "/images/products/medaculous/3.webp",
      "/images/products/medaculous/4.webp",
      "/images/products/medaculous/5.webp",
      "/images/products/medaculous/6.webp",
      "/images/products/medaculous/7.webp",
      "/images/products/medaculous/8.webp",
      "/images/products/medaculous/9.webp",
      "/images/products/medaculous/10.webp",
      "/images/products/medaculous/11.webp",
    ],
    problem:
      "A clinician on a ward round needs a differential, a drug dose and a guideline within the same two minutes. Usually those live in three different places.",
    solution:
      "One mobile companion with disease topics by body system, symptom workups with differentials, and symptom-based drug suggestions. It also has a formulary with interactions, notes, clinical calculators, a knowledge hub and a ward dashboard.",
    novelty:
      "We built it to test grounded answers in a clinical setting. The assistant answers from the same structured content as the rest of the app, so an explanation and its formulary entry agree. Core content is cached on the device for low-signal wards.",
    features: [
      "Systems and disease topics across all body systems",
      "Symptom workup with differentials, red flags and investigations",
      "Symptom-based drug recommendations with safety checks",
      "Formulary: indications, doses, contraindications, interactions",
      "Medaculous AI for explanations and decision support",
      "Clinical calculators at the point of care",
      "Notes with rich text, images and drawings",
      "Ward Companion for patients, tasks and handovers",
      "Exam Planner for study tracking",
    ],
    targetUsers: ["Junior doctors", "Medical students", "Ward teams", "Clinical educators"],
    techStack: ["React Native", "FastAPI", "Postgres", "Retrieval + re-ranking", "On-device cache"],
    roadmap: [
      "Institution-wide deployments with local formularies",
      "Handover export into hospital systems",
      "Offline-first sync for low-signal wards",
    ],
  },
  {
    slug: "nurturhq",
    name: "NurtureHQ",
    tagline: "A 24/7 AI receptionist that answers, books and follows up.",
    category: "AI Receptionist",
    status: "Live",
    cover: "/images/products/nurturhq-1.webp",
    coverMode: "image",
    gallery: ["/images/products/nurturhq-1.webp", "/images/products/nurturhq-2.webp"],
    problem:
      "Small businesses miss calls outside working hours, and a missed call is often a booking for the next firm on the list. Calls during the day interrupt the work with the same questions about hours and prices. Answering services catch the call, but someone still retypes the details into the CRM.",
    solution:
      "A voice receptionist that answers calls at any hour and handles routine questions itself. Urgent calls get a warm transfer or a priority alert. Bookings go into the existing calendar and CRM with a call summary and lead tags. Callers who don't book get an SMS and a follow-up sequence, and finished jobs get a review request.",
    novelty:
      "We built it to test a voice agent that runs a whole sequence after the call. Booking, reminder, follow-up and review request are one flow. That's where enquiries that didn't book on the first call get recovered.",
    features: [
      "24/7/365 voice reception, including nights, weekends and holidays",
      "Resolves service and pricing questions without interrupting the owner",
      "Warm transfer and priority alerts when a call needs a person",
      "Bookings, call summaries and lead tags written into the existing CRM",
      "Follow-up SMS within a minute, then a nurture sequence",
      "Automated review requests once a job is marked complete",
    ],
    targetUsers: [
      "Home services and trades taking booked work",
      "Clinics and practices with a front desk",
      "Any small business losing after-hours enquiries",
    ],
    techStack: [
      "Streaming ASR/TTS",
      "LLM intent and FAQ resolution",
      "Twilio",
      "Google Calendar and Outlook sync",
      "CRM webhooks",
      "Next.js",
    ],
    roadmap: [
      "Multilingual reception on the same number",
      "Per-caller history so a repeat caller is recognised",
    ],
  },
  {
    slug: "fintelia",
    name: "Fintelia",
    tagline: "Calculators, investment planning and a market feed in one workspace, with every figure showing its working.",
    category: "Financial services AI",
    status: "Beta",
    cover: "/images/products/fintelia-1.webp",
    coverMode: "image",
    gallery: [
      "/images/products/fintelia-1.webp",
      "/images/products/fintelia-2.webp",
      "/images/products/fintelia-3.webp",
    ],
    problem:
      "Choosing a deductible, an investment plan or a retirement path means pulling data from portals, PDFs and news. Most tools cover one slice and leave the user to join the rest. General chatbots get the maths wrong.",
    solution:
      "Fintelia is one workspace with three connected modules. Calculators cover deductibles, ROI, tax and claim decisions. The Planner builds goal-based plans from a risk profile. Market Intelligence is a personal-finance feed with sentiment and a daily digest.",
    novelty:
      "We built it to test traceable numbers in an AI product. The modules share one user context, so calculator results reflect the goals set in the Planner. Every figure shows its calculation path and assumptions. It's in beta.",
    features: [
      "Deductible optimiser with scenario analysis",
      "ROI, tax, and claim-decision calculators",
      "Goal-based investment planning with risk profiling",
      "Personal-finance market intelligence feed",
      "Daily digest with sentiment and topic-level signals",
      "Answers that show their calculation path",
    ],
    targetUsers: [
      "Insurance buyers comparing plans",
      "Retail investors and personal-finance enthusiasts",
      "Independent financial advisors",
      "Insurance and fintech product teams",
    ],
    techStack: [
      "Next.js",
      "Streamlit",
      "FastAPI",
      "LangGraph",
      "Postgres",
      "Redis",
      "Pinecone",
    ],
    roadmap: [
      "Bank and broker account connectors via Plaid and Tink",
      "Portfolio-aware market alerts",
      "Tax rules for the US, UK, EU, Pakistan and the GCC",
      "Advisor-mode with client-facing reports",
    ],
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}
