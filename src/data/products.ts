/**
 * Prototypes: concept builds and demos QentrixAI made to test its own
 * methods. None is for sale, none has paying customers, and no usage or
 * result figures are published (owner, 2026-11-27). Hidden products (e.g.
 * RoseNode) stay out of this list.
 *
 * `status` has three honest values (docs/decisions.md #12):
 *   "Working demo"  runs end to end on demo data (was Live, Beta, Client Delivery)
 *   "Prototype"     a partial build or an internal tool (was MVP, Internal Framework)
 *   "Concept"       a design, not a running system
 *
 * Copy rules: say what the build shows and what problem it explores; say
 * what a client version would involve (`roadmap`); never imply customers,
 * live use or results. Screenshots use demo data; any figures in them are
 * not real usage.
 */
export type ProductStatus = "Working demo" | "Prototype" | "Concept";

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
  /** The business problem the build explores. */
  problem: string;
  /** What the build does. */
  solution: string;
  /** Why we built it and what it shows about how we work. */
  novelty: string;
  features: string[];
  /** Who a client version would suit. */
  targetUsers: string[];
  techStack: string[];
  /** What a client version would involve. */
  roadmap: string[];
};

export const products: Product[] = [
  {
    slug: "minutely",
    name: "Minutely",
    tagline: "A working demo that drafts meeting minutes with decisions, actions and owners, for a reviewer to approve before they go out.",
    category: "Meeting minutes",
    status: "Working demo",
    cover: "/images/products/minutely-1.webp",
    coverMode: "image",
    gallery: [
      "/images/products/minutely-1.webp",
      "/images/products/minutely-2.webp",
      "/images/products/minutely-4.webp",
    ],
    problem:
      "Meetings produce decisions and actions that get lost between notes, recordings and side conversations. Minutes arrive late, and nobody is sure who agreed to what.",
    solution:
      "Minutely transcribes a meeting, labels who said what, and drafts minutes listing decisions, actions, owners and deadlines. A reviewer edits and approves the draft before anything is sent.",
    novelty:
      "We built it to test the hard parts of meeting minutes: getting the speaker right, turning talk into a list of actions, and making approval part of the flow. It runs on demo recordings.",
    features: [
      "Transcription in several languages",
      "Speaker labels you can correct",
      "Minutes as decisions, actions, owners and deadlines",
      "An approval step with reviewer roles",
      "A dashboard comparing transcription accuracy",
      "Sending to email, Slack and task lists",
    ],
    targetUsers: [
      "Accounting and consulting firms",
      "Operations and project offices",
      "Boards and management teams",
      "Recruitment and sales teams",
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
      "Your own minutes templates for each department or client",
      "Actions written into your task or practice-management system",
      "Hosting on your own servers where meetings are confidential",
      "Vocabulary tuned to your client names and terms",
    ],
  },
  {
    slug: "neuromesh",
    name: "NeuroMesh",
    tagline: "Our internal framework for building AI agents, with approval steps and a full record of every action.",
    category: "AI agent framework",
    status: "Prototype",
    cover: "/images/products/neuromesh-1.webp",
    coverMode: "image",
    gallery: [
      "/images/products/neuromesh-1.webp",
      "/images/products/neuromesh-2.webp",
    ],
    problem:
      "AI agents, software that works through multi-step tasks, are often stitched together from loose instructions and improvised error handling. They're hard to check and harder to maintain.",
    solution:
      "NeuroMesh is the set of building blocks we start agent projects from. It standardizes how an agent's actions are defined, retried, approved and recorded.",
    novelty:
      "We built it so every agent project starts from the same tested parts. Each run is stored with its instructions, actions and results, and can be replayed step by step. It's an internal tool and isn't sold.",
    features: [
      "Agents that remember where they are in a task",
      "Clearly defined actions with fixed inputs and outputs",
      "Approval steps before important actions",
      "Retries, time limits and safe stops",
      "Built-in quality tests",
      "A full record of every run",
    ],
    targetUsers: [
      "Firms with a multi-step back-office process that needs sign-offs",
      "Operations teams who copy details between their CRM, helpdesk and back-office tools",
    ],
    techStack: ["LangGraph", "LangChain", "Python", "FastAPI", "Postgres", "Redis", "Langfuse"],
    roadmap: [
      "In a client project, these parts are built into your system and handed over with it",
      "Actions connected to your own CRM, ERP or ticket system",
      "Approval steps placed where your own sign-off rules require",
    ],
  },
  {
    slug: "salespire",
    name: "SalesPire",
    tagline: "A sales assistant prototype that researches leads, drafts follow-ups and flags stalled deals.",
    category: "Sales assistant",
    status: "Prototype",
    cover: "/images/products/salespire-1.webp",
    coverMode: "image",
    gallery: [
      "/images/products/salespire-1.webp",
      "/images/products/salespire-2.webp",
      "/images/products/salespire-3.webp",
    ],
    problem:
      "Salespeople lose hours researching leads, writing follow-ups and updating the CRM. Generic AI tools write bland emails that miss what matters about the account.",
    solution:
      "SalesPire researches each lead from public sources, drafts a follow-up based on what it found, and shows which deals are stuck and what to do next.",
    novelty:
      "We built it to test two things: drafts based on facts about the account, and writing results back into the CRM. A person approves every draft before it's sent.",
    features: [
      "Lead research from public sources",
      "Follow-up drafts based on the lead's details",
      "A view of which deals have stalled",
      "A suggested next step for each deal",
      "Connection to HubSpot, Salesforce or Pipedrive",
      "Drafts written in the salesperson's own style",
    ],
    targetUsers: ["Business-to-business sales teams", "Account managers", "Firms running outbound sales"],
    techStack: ["Next.js", "FastAPI", "LangChain", "Postgres", "Pinecone", "Redis", "Docker"],
    roadmap: [
      "Connection to your own CRM and email",
      "Research rules agreed with your sales leadership",
      "Approval and sending rules that match your compliance policy",
    ],
  },
  {
    slug: "ala",
    name: "ALA",
    tagline: "A working demo of a learning assistant that gives sourced facts first, and reflections only when asked.",
    category: "Learning assistant with sources",
    status: "Working demo",
    cover: "/images/products/ala-1.webp",
    coverMode: "image",
    gallery: [
      "/images/products/ala-1.webp",
      "/images/products/ala-2.webp",
      "/images/products/ala-3.webp",
      "/images/products/ala-4.webp",
    ],
    problem:
      "General chatbots handle religious, cultural and ethical questions badly. They invent details, flatten nuance and default to one tradition's view.",
    solution:
      "ALA answers interfaith questions with sourced facts first, and adds faith-based or secular reflection only on request. It answers only from approved sources and says when a question is outside them.",
    novelty:
      "We built it to test how an assistant should handle sensitive subjects: keeping sources from different traditions apart, showing every source, and refusing when it can't answer properly. The same approach applies to any assistant that must stay within approved material.",
    features: [
      "Facts first, reflection only on request",
      "Sources kept separate by tradition and region",
      "Answers in several languages",
      "The source shown with every answer",
      "Safeguards on sensitive topics, with a route to a person",
      "Longer answers with full references on request",
    ],
    targetUsers: [
      "Schools, colleges and training providers",
      "Faith and community organizations",
      "Cultural and heritage organizations",
      "Any organization whose assistant must stay within approved material",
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
      "Your own approved material as the only source",
      "Refusal and escalation rules agreed with your editors",
      "A dashboard for the people who approve the material",
    ],
  },
  {
    slug: "multiagent-chatbot",
    name: "MultiAgent Chatbot",
    tagline: "A concept for one personal assistant whose study, health, finance and growth helpers share what they know.",
    category: "Personal assistant concept",
    status: "Concept",
    cover: "/images/products/multiagent-1.webp",
    coverMode: "image",
    gallery: [
      "/images/products/multiagent-1.webp",
    ],
    problem:
      "Most personal AI tools do one thing. People juggle separate apps for study, fitness, money and personal goals, and none of them know about the others.",
    solution:
      "The concept is one app with separate AI helpers for study, health, finance and personal growth. They would share one picture of the user, so their advice stays consistent.",
    novelty:
      "This is a design, not a running system. It explores how several specialized assistants could share memory safely, for example letting a heavy study week shape the fitness plan, with user data kept on the platform.",
    features: [
      "A separate helper for each area of life",
      "Shared memory across the helpers",
      "Voice, photo and text input",
      "Goals and weekly reviews",
      "An option to keep data on the device",
    ],
    targetUsers: ["Students", "Office workers", "Early-career professionals"],
    techStack: ["Next.js", "FastAPI", "LangGraph", "Qdrant", "Postgres", "WhisperX"],
    roadmap: [
      "A working prototype before any client build",
      "Privacy design reviewed before any personal data is stored",
      "The same shared-memory design applied to staff or customer assistants",
    ],
  },
  {
    slug: "documentai",
    name: "DocumentAI",
    tagline: "A working demo of document search and data extraction, with sources shown and access controlled by role.",
    category: "Document search",
    status: "Working demo",
    cover: "/images/products/documentai-1.webp",
    coverMode: "image",
    gallery: [
      "/images/products/documentai-1.webp",
    ],
    problem:
      "Contracts, procedures, manuals and tickets pile up where keyword search can't find them by meaning. General chat tools answer without reliable sources.",
    solution:
      "DocumentAI searches documents by meaning and by exact terms, pulls out key fields, and answers questions with the source passage shown. Each user sees only the documents their role allows.",
    novelty:
      "It's our own build of the methods described in our document search case study. Accuracy tests run on every change and check whether the right passage was found.",
    features: [
      "Search by meaning and by exact terms",
      "Data pulled from PDFs, scans and contracts",
      "The source passage shown with every answer",
      "Access controlled by role and by document",
      "Accuracy tests and a quality dashboard",
      "Runs in any major cloud or on your own servers",
    ],
    targetUsers: [
      "Legal and compliance teams",
      "Accounting and professional-services firms",
      "Customer service teams",
      "Regulated firms in finance and healthcare",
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
      "Your own documents and access rules from your existing logins",
      "Accuracy tested on a set of real questions from your staff",
      "Hosting in your own cloud account or on your servers",
      "Answers available inside Microsoft Teams or Slack",
    ],
  },
  {
    slug: "voxroute",
    name: "VoxRoute",
    tagline: "A working demo of a voice agent that replaces press-1 phone menus, answers common requests and hands over when unsure.",
    category: "Phone answering",
    status: "Working demo",
    /* Cropped from voxroute-1 so the hero shows readable controls; the full
       screen stays in the gallery (review round 1, defect 22). */
    cover: "/images/products/voxroute-hero.webp",
    coverMode: "image",
    gallery: [
      "/images/products/voxroute-1.webp",
    ],
    problem:
      "Press-1 phone menus frustrate callers and push everyone into the same queue. Staff spend the day repeating the same handful of answers.",
    solution:
      "VoxRoute works out why someone is calling, answers from an approved knowledge base, and transfers the call to a person when it can't resolve it.",
    novelty:
      "It's our own build of the approach described in our call center case study. It's tuned for noisy phone lines, and when it's unsure the call goes to a person with the transcript attached.",
    features: [
      "Natural conversation in place of a menu",
      "Answers from an approved knowledge base",
      "Transfer to staff with the call details attached",
      "Reports by type of call",
      "Works with Twilio and standard phone systems",
      "Several languages",
    ],
    targetUsers: [
      "Call centers and customer service teams",
      "Property managers and real estate agents",
      "Clinic and practice appointment lines",
      "Recruitment firms running screening calls",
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
      "Your own call types, scripts and knowledge base",
      "Connection to your phone system, CRM and booking calendar",
      "Call announcements and recording rules set by your adviser",
    ],
  },
  {
    slug: "voicebot",
    name: "Realtime Voice Bot",
    tagline: "A voice assistant prototype that stops talking when you interrupt it, as a person would.",
    category: "Voice assistant",
    status: "Prototype",
    cover: "/images/products/voicebot-1.webp",
    coverMode: "image",
    gallery: [
      "/images/products/voicebot-1.webp",
      "/images/products/voicebot-2.webp",
    ],
    problem:
      "Many voice assistants feel slow and robotic, or answer confidently and wrongly. A voice feature has to reply fast enough to feel natural and still stay accurate.",
    solution:
      "The bot listens, works out a reply and speaks it while the user is still in the conversation. It keeps track of what was said and saves the audio and transcript for review.",
    novelty:
      "We built it to test turn-taking on real-world audio: the bot stops speaking as soon as the user starts. The same core could sit behind a phone line, a website, a kiosk or an app.",
    features: [
      "Live speech recognition that notices when the speaker changes",
      "Natural-sounding voice replies",
      "Stops talking when the user speaks",
      "Audio and transcript saved for every conversation",
      "A choice of AI model: GPT-4o, Claude, Gemini or Llama",
      "Website, phone and kiosk versions",
    ],
    targetUsers: [
      "Businesses adding voice to a website or app",
      "Reception and concierge lines",
      "Training and language-learning providers",
      "Services designed for people who prefer to speak",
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
      "Lookups in your own systems during the conversation",
      "Several languages, including switching mid-conversation",
      "A version that runs on the device where privacy requires it",
    ],
  },
  {
    slug: "medaculous",
    name: "Medaculous",
    tagline: "A working demo of a clinical reference app for learning and study. It isn't a medical device and isn't for patient care.",
    category: "Clinical learning companion",
    status: "Working demo",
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
      "Medical students and trainees look up a condition, a drug and a guideline in three different places. Reference material that disagrees with itself makes learning harder.",
    solution:
      "One mobile app with disease topics by body system, symptom workups, a drug reference with interactions, calculators, notes and a study planner. An AI assistant explains topics using the app's own content.",
    novelty:
      "We built it to test whether an assistant can stay consistent with a structured reference: its explanations come from the same content as the rest of the app. Core content is stored on the phone so it works with a weak signal.",
    features: [
      "Disease topics across all body systems",
      "Symptom workups with possible causes and warning signs",
      "Drug reference with doses, cautions and interactions",
      "An AI assistant that explains from the app's own content",
      "Clinical calculators",
      "Notes with text, images and drawings",
      "An exam and study planner",
    ],
    targetUsers: ["Medical students", "Clinical educators", "Training programs"],
    techStack: ["React Native", "FastAPI", "Postgres", "Retrieval + re-ranking", "On-device cache"],
    roadmap: [
      "Your own approved content and local guidance as the source",
      "Clinical and regulatory review before any use in patient care",
      "Offline use that syncs when the connection returns",
    ],
  },
  {
    slug: "nurturhq",
    name: "NurtureHQ",
    tagline: "A working demo of a phone receptionist that answers calls, books the job and follows up.",
    category: "Phone answering",
    status: "Working demo",
    cover: "/images/products/nurturhq-1.webp",
    coverMode: "image",
    gallery: ["/images/products/nurturhq-1.webp", "/images/products/nurturhq-2.webp"],
    problem:
      "Small and mid-sized businesses miss calls outside working hours, and a missed call is often a job for the next firm on the list. During the day, the same questions about prices and availability interrupt the work.",
    solution:
      "A voice receptionist that answers at any hour, handles routine questions, and books jobs into the calendar and CRM with a call summary. Urgent calls are transferred or flagged. Callers who don't book get a text and a follow-up.",
    novelty:
      "We built it to test a voice agent that carries on after the call: booking, reminder, follow-up and review request in one flow. The screenshots show demo data, not real calls or reviews.",
    features: [
      "Calls answered at any hour, including weekends",
      "Common questions about services and prices handled",
      "Transfer or an urgent alert when a call needs a person",
      "Bookings and call summaries written into your calendar and CRM",
      "A follow-up text for callers who didn't book",
      "A review request once a job is marked complete",
    ],
    targetUsers: [
      "Trades and home-service firms",
      "Property managers and real estate agents",
      "Clinics and practices with a front desk",
      "Any business losing after-hours inquiries",
    ],
    techStack: [
      "Streaming speech recognition and voice",
      "AI intent and FAQ handling",
      "Twilio",
      "Google Calendar and Outlook sync",
      "CRM webhooks",
      "Next.js",
    ],
    roadmap: [
      "Your own call scripts, prices and opening hours",
      "Connection to your phone number, calendar and CRM",
      "Text-message and recording rules checked for your country",
      "Repeat callers recognized from your customer records",
    ],
  },
  {
    slug: "fintelia",
    name: "Fintelia",
    tagline: "A working demo of a financial planning workspace where every figure shows how it was worked out.",
    category: "Financial planning",
    status: "Working demo",
    cover: "/images/products/fintelia-1.webp",
    coverMode: "image",
    gallery: [
      "/images/products/fintelia-1.webp",
      "/images/products/fintelia-2.webp",
      "/images/products/fintelia-3.webp",
    ],
    problem:
      "Choosing an insurance excess, an investment plan or a retirement path means pulling figures from portals, PDFs and news. Most tools cover one piece, and general chatbots get the arithmetic wrong.",
    solution:
      "Fintelia puts calculators, goal-based planning and a personal-finance news digest in one workspace. The three parts share one profile, so the calculators reflect the goals set in the planner.",
    novelty:
      "We built it to test numbers you can trace in an AI product. The arithmetic is done by fixed formulas, not by the AI, and every figure shows its calculation and assumptions.",
    features: [
      "Insurance excess comparison with scenarios",
      "Return, tax and claim calculators",
      "Goal-based investment planning with a risk profile",
      "A personal-finance news digest",
      "A daily summary by topic",
      "Every figure shows its calculation",
    ],
    targetUsers: [
      "Independent financial advisers",
      "Insurance brokers",
      "Finance and insurance product teams",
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
      "Your own products, rates and calculation rules",
      "Tax and advice rules for the markets you serve",
      "Client-facing reports reviewed by your compliance team",
    ],
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}
