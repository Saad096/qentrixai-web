/**
 * Service catalogue, written for owners and senior managers of established
 * businesses in the US, UK and Germany (docs/decisions.md #5). Plain
 * operational words come first. An engineering term appears only where a
 * buyer might search for it, and is explained once on the page.
 *
 * `title`        short name for the menu, footer, hub cards, breadcrumbs and
 *                the "Questions about ..." heading. The page H1 is
 *                `serviceCopy[slug].h1` (docs/seo-plan.md).
 * `short`        one-line outcome for the hub, the homepage row and siblings.
 * `description`  the page lede and the meta description (155 chars or fewer).
 * `technologies` factual stack data. It also drives related-work matching on
 *                service pages, so it is not reworded.
 */
import {
  Bot,
  Network,
  Database,
  Phone,
  Rocket,
  Cloud,
  BrainCircuit,
  Zap,
  Cpu,
  Eye,
  Languages,
  Boxes,
  ShieldCheck,
  Search,
  Users,
  LifeBuoy,
  GraduationCap,
  type LucideIcon,
} from "lucide-react";

export type ServiceGroup =
  | "Plan, pilot and staff"
  | "Automate the routine work"
  | "Put your documents and data to work"
  | "Run it safely";

/** Column order in the header menu and on the hub. Advice comes first. */
export const SERVICE_GROUPS: ServiceGroup[] = [
  "Plan, pilot and staff",
  "Automate the routine work",
  "Put your documents and data to work",
  "Run it safely",
];

export type Service = {
  slug: string;
  title: string;
  short: string;
  description: string;
  icon: LucideIcon;
  /** Column this sits under in the header menu and on the services hub. */
  group: ServiceGroup;
  /** Shown on the homepage "What we build" row. Six are featured. */
  featured?: boolean;
  outcomes: string[];
  technologies: string[];
  bullets: string[];
};

export const services: Service[] = [
  /* ---------------------------------------------------------------- *
   * Plan, pilot and staff
   * ---------------------------------------------------------------- */
  {
    slug: "ai-strategy-consulting",
    group: "Plan, pilot and staff",
    title: "AI strategy and readiness assessment",
    short: "A ranked list of where AI would pay in your business, and a written list of what to leave alone.",
    description:
      "Find where AI would pay in your business, and where it won't. A ranked, costed list of uses and a written list of what not to automate.",
    icon: Bot,
    outcomes: [
      "Possible uses ranked by what they would save and whether your data can support them",
      "A written list of what not to automate, with the reason for each",
      "A buy-or-build call for each use, with the options we ruled out",
      "A plan you own and can hand to any supplier, including us",
    ],
    technologies: ["Strategy", "Architecture", "Governance", "Compliance"],
    bullets: [
      "Interviews with the people who do the work today",
      "A check of your data: spreadsheets, ERP, email and shared drives",
      "An estimate of build cost and monthly running cost for each use",
      "Off-the-shelf tool or custom build, decided case by case",
      "Data-protection and EU AI Act questions flagged for each use",
    ],
  },
  {
    slug: "ai-mvp-development",
    group: "Plan, pilot and staff",
    title: "Six-week AI pilot",
    short: "One process, built on your real data in six weeks and measured against the work it replaces.",
    description:
      "A fixed-scope first release in six weeks, built on your real data and measured against the work it replaces. You keep the code either way.",
    icon: Rocket,
    outcomes: [
      "The target agreed in writing in week one, with today's figure beside it",
      "A working system your staff use on real work by week six",
      "The code, the documentation and the accounts in your company's name",
    ],
    technologies: ["Next.js", "FastAPI", "Postgres", "Docker", "Vercel", "AWS"],
    bullets: [
      "Choosing the one process to start with",
      "A weekly walk-through on your own data",
      "Connections to the one or two systems the process needs",
      "Setup in your own cloud account",
      "Written instructions for running and updating it",
    ],
  },
  {
    slug: "hire-ai-engineers",
    group: "Plan, pilot and staff",
    title: "Senior AI engineers for your team",
    short: "Experienced engineers who join your team for a project or by the month, during your working hours.",
    description:
      "Senior AI engineers who join your team for a project or by the month, with overlap across US, UK and European working hours.",
    icon: Users,
    outcomes: [
      "Engineers you meet before they start",
      "Working hours agreed to overlap with your team's day",
      "A written handover at the end of every assignment",
      "Team size changed at one month's notice",
    ],
    technologies: ["Python", "TypeScript", "PyTorch", "Kubernetes", "Terraform"],
    bullets: [
      "AI, data and infrastructure engineers",
      "Work inside your team's existing tools and review process",
      "Decisions written down as they're made, so the knowledge stays with you",
      "Start with one engineer and add more once the work is clear",
    ],
  },
  {
    slug: "ai-saas-and-mobile",
    group: "Plan, pilot and staff",
    title: "AI apps and software",
    short: "Web and mobile software with AI built in, for your staff or your customers.",
    description:
      "Web and mobile software with AI features built in, for internal teams or your customers. You own the code, the accounts and the data.",
    icon: Boxes,
    outcomes: [
      "Sign-in, user roles and billing designed in from the start",
      "Apps that keep working on a weak mobile signal",
      "An admin view for the people who run it day to day",
    ],
    technologies: ["Next.js", "React Native", "FastAPI", "Postgres", "Stripe", "Expo"],
    bullets: [
      "Web apps, and iPhone and Android apps",
      "User accounts, permissions and usage-based billing",
      "Offline use that syncs when the connection returns",
      "Reports and admin screens for your operations team",
      "App Store and Google Play submission",
    ],
  },

  /* ---------------------------------------------------------------- *
   * Automate the routine work
   * ---------------------------------------------------------------- */
  {
    slug: "agentic-ai",
    group: "Automate the routine work",
    featured: true,
    title: "AI agents for business processes",
    short: "Software that works through repeat tasks across your email, CRM and ERP, and asks before anything important.",
    description:
      "AI agents that handle repeat work across your email, CRM and ERP, with approval steps and a log of every action. Built, tested and handed over.",
    icon: Network,
    outcomes: [
      "A log of every action the agent takes, which anyone can review later",
      "Your approval before it spends money, contacts a customer or changes an account",
      "A spending cap per task, enforced in the software",
    ],
    technologies: ["LangGraph", "LangChain", "CrewAI", "AutoGen", "LlamaIndex"],
    bullets: [
      "Order, invoice and ticket handling across several systems",
      "Approval steps at the points you choose",
      "Retries, and a clear stop when something fails",
      "Several agents splitting a larger process between them",
      "A dashboard of what ran, what failed and what it cost",
    ],
  },
  {
    slug: "voice-ai",
    group: "Automate the routine work",
    featured: true,
    title: "AI phone answering and voice agents",
    short: "Calls answered, appointments booked and difficult callers passed to your staff with the details attached.",
    description:
      "Voice agents that answer calls, book appointments and pass difficult calls to your staff. Built to your call scripts, with recordings you can review.",
    icon: Phone,
    outcomes: [
      "Response speed measured on your own phone line before launch",
      "A report of which call types it handles and which go to staff",
      "Call transcripts saved to your CRM and searchable",
    ],
    technologies: ["Whisper", "WhisperX", "Parakeet", "Twilio", "ElevenLabs"],
    bullets: [
      "Inbound calls, outbound calls and screening calls",
      "Replacing press-1 phone menus",
      "Booking into your calendar or job system",
      "Transfer to a person with the caller's details attached",
      "Call recordings and transcripts for review",
    ],
  },
  {
    slug: "nlp-document-ai",
    group: "Automate the routine work",
    featured: true,
    title: "Document processing automation",
    short: "Data from invoices, orders and forms keyed into your ERP or spreadsheet, with doubtful values checked by a person.",
    description:
      "Pull data from invoices, orders, forms and PDFs into your ERP or spreadsheet, with low-confidence fields sent to a person to check.",
    icon: Languages,
    outcomes: [
      "Accuracy measured field by field on your own documents",
      "Doubtful values sent to a person before they reach your systems",
      "A test set of your documents that catches any drop in accuracy",
    ],
    technologies: ["spaCy", "Hugging Face", "Llama", "Whisper", "LayoutLM", "Tesseract"],
    bullets: [
      "Invoices, purchase orders, delivery notes, contracts and claim forms",
      "Scans, phone photos and emailed PDFs",
      "Documents in several languages, with translation and summaries",
      "Personal data found and blacked out where needed",
      "Values written into your ERP, accounting system or spreadsheet",
    ],
  },
  {
    slug: "no-code-automation",
    group: "Automate the routine work",
    title: "Workflow automation (n8n, Make, Zapier)",
    short: "Copying between email, CRM, spreadsheets and accounting automated, with AI only where judgment is needed.",
    description:
      "Connect your email, CRM, spreadsheets and accounting with automations that use AI where it helps. Built, documented and handed to your team.",
    icon: Zap,
    outcomes: [
      "Automations your office team can read and change",
      "An alert and a manual fallback when a step fails",
      "A note on which parts should become custom software later",
    ],
    technologies: ["n8n", "Make.com", "Zapier", "HubSpot", "Airtable", "Slack"],
    bullets: [
      "Workflows in n8n, Make or Zapier",
      "Enquiries and leads routed into your CRM",
      "AI steps that sort, summarize and route messages",
      "Email, Slack or Teams notifications",
      "Written documentation your team can own",
    ],
  },
  {
    slug: "computer-vision",
    group: "Automate the routine work",
    title: "Computer vision and camera inspection",
    short: "Cameras that spot defects, count stock and check safety, tested on footage from your own site.",
    description:
      "Camera-based AI that spots defects, counts stock and checks safety, using cameras you may already have. Runs on site or in the cloud.",
    icon: Eye,
    outcomes: [
      "Accuracy measured on your own footage, including night and glare",
      "Checks that stop someone fooling face recognition with a photo",
      "An alert when a camera is knocked, fogged or offline",
    ],
    technologies: ["PyTorch", "YOLO", "MMDetection", "OpenCV", "MediaPipe", "ONNX Runtime"],
    bullets: [
      "Defect spotting on a production line",
      "Counting stock, vehicles or people",
      "Face recognition with photo-spoofing checks",
      "Reading labels, serial numbers and forms from images",
      "Training data labeled from your own cameras",
    ],
  },

  /* ---------------------------------------------------------------- *
   * Put your documents and data to work
   * ---------------------------------------------------------------- */
  {
    slug: "rag-enterprise-search",
    group: "Put your documents and data to work",
    featured: true,
    title: "Company document search",
    short: "Ask questions of your policies, contracts and manuals, and get answers that show the source page.",
    description:
      "Ask questions of your policies, contracts and manuals and get answers with the source shown. Respects who may see which file. Built for your systems.",
    icon: Database,
    outcomes: [
      "Every answer links to the passage it came from",
      "Staff only get answers from files they're allowed to open",
      "Accuracy tested on a set of real questions from your staff",
    ],
    technologies: ["FAISS", "Pinecone", "Qdrant", "Azure AI Search", "Elasticsearch", "LlamaIndex"],
    bullets: [
      "Shared drives, intranet pages, PDFs and email archives",
      "Search by meaning, and by exact terms such as part or clause numbers",
      "Answers with the source page shown",
      "Access rules taken from your existing logins",
      "Regular accuracy checks as documents change",
    ],
  },
  {
    slug: "generative-ai",
    group: "Put your documents and data to work",
    featured: true,
    title: "Custom AI assistants",
    short: "An assistant that answers from your own documents and systems, with each answer checked against its source.",
    description:
      "AI assistants built on your own documents and systems, with answers checked against sources. For teams that have outgrown off-the-shelf ChatGPT.",
    icon: BrainCircuit,
    outcomes: [
      "A test set built from your real questions, run before every change",
      "Running cost shown per feature, so you know what each use costs",
      "Freedom to switch AI provider without a rebuild",
    ],
    technologies: ["GPT-4o", "Claude", "Gemini", "Llama", "DeepSeek", "LangChain"],
    bullets: [
      "Internal assistants for staff, and assistants for customers",
      "Drafting quotes, replies and reports in your house style",
      "Reading text, images and voice notes",
      "Answers in a fixed format your other systems can use",
      "A clear refusal when the assistant doesn't know",
    ],
  },
  {
    slug: "data-science-ml",
    group: "Put your documents and data to work",
    title: "Demand and sales forecasting",
    short: "Forecasts for demand, stock and sales from your own history, compared with your current spreadsheet.",
    description:
      "Forecasts for demand, stock and sales built from your own history, tested against past months and compared with your current spreadsheet.",
    icon: BrainCircuit,
    outcomes: [
      "A side-by-side test against your current forecast on past months",
      "The main reasons behind each forecast, shown to planners",
      "An alert when your data stops looking like the history it learned from",
    ],
    technologies: ["PyTorch", "TensorFlow", "scikit-learn", "MLflow", "W&B", "BigQuery"],
    bullets: [
      "Demand, stock and sales forecasts",
      "Customer churn and lead scoring",
      "Product recommendations",
      "Data pulled from your ERP, CRM and spreadsheets",
      "Regular retraining and accuracy reports",
    ],
  },
  {
    slug: "model-training",
    group: "Put your documents and data to work",
    title: "Custom AI models trained on your data",
    short: "Models tuned on your own documents and examples, used only when simpler options fall short.",
    description:
      "When a general model isn't enough: models tuned on your own documents and examples. We tell you first if document search would do the job.",
    icon: GraduationCap,
    outcomes: [
      "A test agreed before training starts, so the result can be judged fairly",
      "A written record of the data used, the method and the known weak spots",
      "The trained model, the data and the training code handed to you",
    ],
    technologies: ["PyTorch", "LoRA", "Ultralytics", "Hugging Face", "Weights & Biases"],
    bullets: [
      "Checking and labeling your data",
      "Tuning open models on your own examples",
      "Custom image models for inspection and sorting",
      "Comparison against the tool or process you use today",
      "A retraining schedule as your data changes",
    ],
  },
  {
    slug: "aeo-and-geo",
    group: "Put your documents and data to work",
    title: "Visibility in AI search answers",
    short: "Your website set up so ChatGPT, Google AI Overviews and Perplexity can quote you accurately.",
    description:
      "Make your firm show up in answers from ChatGPT, Google AI Overviews and Perplexity: content, structured data and an AI visibility check.",
    icon: Search,
    outcomes: [
      "A record of what AI assistants say about you today",
      "Website code that tells search engines who you are and what you offer",
      "Regular checks of whether assistants cite you",
    ],
    technologies: ["JSON-LD", "Schema.org", "Next.js Metadata", "Sitemaps"],
    bullets: [
      "Pages rewritten to answer buyers' questions directly",
      "Structured data for your organization, services and FAQs",
      "Checks that search and AI crawlers can read every page",
      "The same facts about you across your site and your listings",
      "Tracking of citations across the main assistants",
    ],
  },
  {
    slug: "blockchain-web3",
    group: "Put your documents and data to work",
    title: "Blockchain and smart contracts",
    short: "Shared records and smart contracts, built only after we've checked an ordinary database won't do.",
    description:
      "Smart contracts, tokenization and blockchain records where they solve a real problem, with security review and a plain explanation of the trade-offs.",
    icon: Boxes,
    outcomes: [
      "Contracts tested against the edge cases before anything goes live",
      "An upgrade plan and a failure plan written before launch",
      "An independent security audit before anything holds value",
    ],
    technologies: ["Solidity", "Foundry", "Hardhat", "Viem", "Ethers.js", "The Graph"],
    bullets: [
      "Smart contracts written to be reviewed",
      "Apps on Ethereum, Polygon, Base and Arbitrum",
      "Tokens, vesting and voting rules",
      "Reports and records drawn from on-chain data",
      "AI agents connected to wallets and contracts",
    ],
  },

  /* ---------------------------------------------------------------- *
   * Run it safely
   * ---------------------------------------------------------------- */
  {
    slug: "sovereign-ai",
    group: "Run it safely",
    featured: true,
    title: "Private AI on your own servers",
    short: "AI that runs on your servers or in a cloud region you choose, so your data stays under your control.",
    description:
      "AI that runs on your servers or in an EU or UK cloud region, so your data isn't used to train anyone's model. For firms with GDPR or client-secrecy duties.",
    icon: ShieldCheck,
    outcomes: [
      "The AI runs in the same country or region as the data",
      "A named list of every outside company that handles your data",
      "Your instructions, test sets and logs exportable at any time",
    ],
    technologies: ["vLLM", "Llama", "Mistral", "Qwen", "Kubernetes", "Postgres", "Langfuse"],
    bullets: [
      "Your own servers, a private cloud or a chosen cloud region",
      "Open models that run on hardware you control",
      "Each use mapped against GDPR, UK GDPR and the EU AI Act",
      "Encryption keys and access held by your company",
      "An exit plan written before the build starts",
    ],
  },
  {
    slug: "responsible-ai",
    group: "Run it safely",
    title: "AI governance and EU AI Act readiness",
    short: "An AI policy, risk checks, staff training and testing, mapped to EU AI Act and UK GDPR duties.",
    description:
      "AI policy, risk checks, staff AI-literacy training and testing for the AI you use or build, mapped to the EU AI Act and UK GDPR duties.",
    icon: ShieldCheck,
    outcomes: [
      "The risks of each use written down, with an acceptable level for each",
      "Fairness and safety checks that keep running after launch",
      "Records an auditor or a customer's procurement team can read",
    ],
    technologies: ["Langfuse", "Promptfoo", "Giskard", "Presidio", "Custom evals"],
    bullets: [
      "An AI use policy for staff",
      "AI-literacy training, which the EU AI Act has required since February 2025",
      "Testing for bias, unsafe answers and data leaks",
      "Personal data found and removed where it isn't needed",
      "Documentation for each AI system you run",
    ],
  },
  {
    slug: "cloud-devops-mlops",
    group: "Run it safely",
    featured: true,
    title: "Monitoring and operations for AI",
    short: "Checks, alerts and a tested way to undo a bad update, set up so your own team can run them.",
    description:
      "Logs, quality checks, cost alerts and a tested undo for AI in daily use, so a supplier's model change shows up in a report before it reaches customers.",
    icon: Cloud,
    outcomes: [
      "An update and an undo that any engineer on your team can run",
      "Quality checks that must pass before any change goes live",
      "AI, server and storage spend on one dashboard",
    ],
    technologies: ["Docker", "Kubernetes", "AWS", "GCP", "Azure", "Langfuse", "Grafana"],
    bullets: [
      "Packaging and automated deployment",
      "A log of every AI request and answer",
      "System health dashboards and alerts",
      "Cost dashboards with monthly limits",
      "Setup in AWS, Google Cloud or Azure",
    ],
  },
  {
    slug: "managed-ai-services",
    group: "Run it safely",
    title: "Managed AI support",
    short: "We watch, fix and report on a live AI system, whoever built it, within agreed response times.",
    description:
      "We run and maintain AI after launch, ours or someone else's: monitoring, fixes when suppliers change their models, monthly reports, agreed response times.",
    icon: LifeBuoy,
    outcomes: [
      "A response time written into the agreement",
      "A monthly report on quality and cost, with the figures attached",
      "Quality problems caught by scheduled checks before users notice",
    ],
    technologies: ["Langfuse", "Grafana", "Prometheus", "PagerDuty", "GitHub Actions"],
    bullets: [
      "Someone on call when it breaks",
      "Fixes when an AI supplier changes or retires a model",
      "A monthly review of AI and hosting spend",
      "New model versions tested before they're switched on",
      "Handover to your own team whenever you want it",
    ],
  },
  {
    slug: "inference-engineering",
    group: "Run it safely",
    featured: true,
    title: "Lower AI running costs",
    short: "A smaller monthly AI bill, with answer quality measured before and after every change.",
    description:
      "Lower the monthly bill for AI you already run: cheaper models for easy requests, reused answers and right-sized hosting, with quality checked throughout.",
    icon: Cpu,
    outcomes: [
      "Cost per thousand requests shown for each feature",
      "A small, cheap model handling the requests that don't need a large one",
      "Speed measured on your real traffic, including the slowest requests",
    ],
    technologies: ["vLLM", "TensorRT-LLM", "Triton", "ONNX Runtime", "Ray", "Prometheus"],
    bullets: [
      "A breakdown of where the AI bill goes",
      "Easy requests routed to cheaper models",
      "Saved answers reused for repeated questions",
      "Running your own models when the volume justifies it",
      "Spending limits and alerts per feature",
    ],
  },
  {
    slug: "edge-ai",
    group: "Run it safely",
    title: "Edge AI on site and offline",
    short: "AI that runs on machines, cameras and local servers, without sending data to the cloud.",
    description:
      "AI that runs on devices, machines and local servers, fast and without an internet connection. For sites where the cloud is too slow or not allowed.",
    icon: Cpu,
    outcomes: [
      "Results on the device straight away, with no trip to the internet",
      "Sensitive data kept on the device",
      "Secure remote updates that can be undone",
    ],
    technologies: ["ONNX Runtime", "TensorRT", "OpenVINO", "Core ML", "TFLite", "NVIDIA Jetson"],
    bullets: [
      "Models shrunk to fit the hardware, with the accuracy cost measured",
      "Language and vision models on devices",
      "Offline working that syncs when the link returns",
      "NVIDIA Jetson, industrial PCs and phones",
      "Remote updates and accuracy checks across a fleet of devices",
    ],
  },
];
