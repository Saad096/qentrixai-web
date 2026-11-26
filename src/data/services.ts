/**
 * Service catalogue. `title` is the page H1 and <title>, so it leads with the
 * term a buyer searches for. `short` is the one-line outcome used on the hub,
 * the homepage row and sibling links. `description` is the lede, and on the
 * overlapping pairs (03-strategy.md §2.2) it names the sibling page that
 * covers the other half.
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
  | "Build AI products"
  | "Launch fast"
  | "Run in production"
  | "Models, data and reach";

/** Column order in the header menu and on the hub (03-strategy.md §2.2). */
export const SERVICE_GROUPS: ServiceGroup[] = [
  "Build AI products",
  "Launch fast",
  "Run in production",
  "Models, data and reach",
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
   * Build AI products
   * ---------------------------------------------------------------- */
  {
    slug: "generative-ai",
    group: "Build AI products",
    featured: true,
    title: "LLM application development",
    short: "Custom LLM apps that ship with auth, usage limits, an admin view and an eval suite.",
    description:
      "We build LLM applications on your data and measure them against your definition of a correct answer. You get the app, the eval set and the tracing. If the work is mainly an agent that takes actions, see agentic AI development.",
    icon: BrainCircuit,
    outcomes: [
      "An eval set built from your real inputs, running in your CI",
      "Cost and latency traced per call and per route",
      "Model access behind one interface, so switching vendors is a config change",
    ],
    technologies: ["GPT-4o", "Claude", "Gemini", "Llama", "DeepSeek", "LangChain"],
    bullets: [
      "Custom LLM apps and copilots",
      "Prompt and system-prompt design",
      "Multimodal inputs: text, image and voice",
      "Structured output and refusal paths",
      "Evaluation suites with automated regression",
    ],
  },
  {
    slug: "agentic-ai",
    group: "Build AI products",
    featured: true,
    title: "Agentic AI development",
    short: "Agents with typed tools, retries and an approval step before anything irreversible.",
    description:
      "We build agents that run multi-step work inside your systems: tickets, records, follow-ups. Each run leaves a trace you can replay, and consequential actions wait for a person to approve them.",
    icon: Network,
    outcomes: [
      "A replayable trace for every run, down to each tool call",
      "Approval gates on actions that spend money or contact a customer",
      "Step budgets and a cost ceiling per run, enforced in code",
    ],
    technologies: ["LangGraph", "LangChain", "CrewAI", "AutoGen", "LlamaIndex"],
    bullets: [
      "LangGraph and stateful agent design",
      "Tool-using agents with retries and guardrails",
      "Human-in-the-loop approvals",
      "Multi-agent orchestration and role specialisation",
      "Observability with Langfuse or LangSmith",
    ],
  },
  {
    slug: "rag-enterprise-search",
    group: "Build AI products",
    featured: true,
    title: "RAG development and enterprise search",
    short: "Hybrid search with re-ranking, so every answer cites a passage you can open and check.",
    description:
      "We build retrieval-augmented generation over your wiki, drives and PDFs, scoped to what each user is allowed to see. Retrieval recall is measured on a labelled question set. To pull fields out of documents into a system of record, see document AI.",
    icon: Database,
    outcomes: [
      "Answers that cite the passage they came from",
      "Permission filtering at retrieval, against your identity provider",
      "Retrieval recall reported separately from answer quality",
    ],
    technologies: ["FAISS", "Pinecone", "Qdrant", "Azure AI Search", "Elasticsearch", "LlamaIndex"],
    bullets: [
      "Structure-aware ingestion and chunking",
      "Hybrid keyword and vector retrieval",
      "Vector databases: FAISS, Pinecone, Qdrant, Chroma",
      "Citation, grounding and hallucination checks",
      "Retrieval evaluation with recall and precision metrics",
    ],
  },
  {
    slug: "nlp-document-ai",
    group: "Build AI products",
    featured: true,
    title: "Document AI and data extraction",
    short: "Fields pulled from contracts, forms and scans, each scored for accuracy on its own.",
    description:
      "Intelligent document processing for invoices, contracts, claims and forms. Values land in the systems your team already uses, and uncertain ones go to a reviewer. To answer questions across a document library, see RAG and enterprise search.",
    icon: Languages,
    outcomes: [
      "Per-field accuracy and confidence, measured on your own documents",
      "Low-confidence values routed to a review queue",
      "A labelled eval corpus that fails the build when a field regresses",
    ],
    technologies: ["spaCy", "Hugging Face", "Llama", "Whisper", "LayoutLM", "Tesseract"],
    bullets: [
      "Extraction from PDFs, scans, photographs and forms",
      "Entity, intent and sentiment classification",
      "Multilingual translation and summarisation",
      "Topic modelling and feedback analytics",
      "PII detection and redaction",
    ],
  },
  {
    slug: "voice-ai",
    group: "Build AI products",
    featured: true,
    title: "AI voice agent development",
    short: "Streaming voice agents that take calls and hand off to a person when confidence drops.",
    description:
      "Speech recognition, an LLM and speech synthesis wired into one streaming loop. We build inbound and outbound call agents, IVR replacements and screening calls, with latency measured on your telephony.",
    icon: Phone,
    outcomes: [
      "Turn latency measured at p50 and p99 on your own phone line",
      "Containment and transfer rates reported per intent",
      "Searchable transcripts written to your CRM",
    ],
    technologies: ["Whisper", "WhisperX", "Parakeet", "Twilio", "ElevenLabs"],
    bullets: [
      "Streaming ASR and TTS voice agents",
      "Inbound, outbound and screening call agents",
      "IVR replacement and intent routing",
      "Real-time transcription and call analytics",
      "Call-centre automation with CRM sync",
    ],
  },
  {
    slug: "computer-vision",
    group: "Build AI products",
    title: "Computer vision development",
    short: "Detection, recognition and OCR measured on footage from your own cameras.",
    description:
      "Vision systems for identity, safety, inspection and counting. Accuracy is measured on your footage, in your lighting, before anyone signs off. For running models on cameras and devices with no cloud round trip, see edge AI.",
    icon: Eye,
    outcomes: [
      "Accuracy reported on your footage, including night and glare",
      "Liveness and anti-spoofing checks on biometric pipelines",
      "Degraded-camera states detected and alerted",
    ],
    technologies: ["PyTorch", "YOLO", "MMDetection", "OpenCV", "MediaPipe", "ONNX Runtime"],
    bullets: [
      "Object detection and tracking",
      "Face recognition and anti-spoofing",
      "OCR and document layout analysis",
      "Video understanding and event detection",
      "Labelled datasets from your real cameras",
    ],
  },
  {
    slug: "ai-saas-and-mobile",
    group: "Build AI products",
    title: "AI SaaS and mobile app development",
    short: "The full product around the model: tenancy, billing, web and mobile clients.",
    description:
      "Full web and mobile builds where the model is one component among auth, billing, offline state and an admin view. This is the build after an MVP. For the fixed six-week first version, see AI MVP development.",
    icon: Boxes,
    outcomes: [
      "Tenancy, roles and metered billing in the data model from day one",
      "Web, iOS and Android clients that behave on a bad network",
      "An operator dashboard for the team running it",
    ],
    technologies: ["Next.js", "React Native", "FastAPI", "Postgres", "Stripe", "Expo"],
    bullets: [
      "Cross-platform mobile with native modules where needed",
      "Auth, roles, billing and usage metering",
      "Offline cache and conflict-safe sync",
      "Admin and analytics views for the operating team",
      "App Store and Play Store submission",
    ],
  },

  /* ---------------------------------------------------------------- *
   * Launch fast
   * ---------------------------------------------------------------- */
  {
    slug: "ai-mvp-development",
    group: "Launch fast",
    title: "6-week AI MVP development",
    short: "One workflow, built and deployed in six weeks, with the repo and runbook handed over.",
    description:
      "A fixed-scope build from problem framing to a deployed MVP in six weeks. You keep the repo, the eval suite, CI/CD and a runbook. The full product build that follows is covered under AI SaaS and mobile.",
    icon: Rocket,
    outcomes: [
      "A deployed system your team can redeploy without us",
      "The success metric agreed in writing in week one",
      "An eval suite in your CI and a runbook at handover",
    ],
    technologies: ["Next.js", "FastAPI", "Postgres", "Docker", "Vercel", "AWS"],
    bullets: [
      "Problem framing and MVP scoping",
      "UI design and prototyping",
      "Frontend, backend and AI integration",
      "Dockerised deploy with CI/CD",
      "Weekly demos on your data",
    ],
  },
  {
    slug: "ai-strategy-consulting",
    group: "Launch fast",
    title: "AI strategy consulting",
    short: "A ranked shortlist of AI projects, each with a target number and a data check.",
    description:
      "For teams who need to decide before they spend. In two to three weeks we audit your data, rank the candidate use cases and record the architecture options. You own the document and can build with anyone.",
    icon: Bot,
    outcomes: [
      "Use cases ranked by value and by what the data supports",
      "Build-or-buy calls recorded with the options rejected",
      "A sequenced roadmap with the riskiest assumption tested first",
    ],
    technologies: ["Strategy", "Architecture", "Governance", "Compliance"],
    bullets: [
      "AI readiness and data audit",
      "Use-case discovery and value modelling",
      "Architecture and vendor selection",
      "Build-or-buy decisions",
      "AI governance and risk review",
    ],
  },
  {
    slug: "hire-ai-engineers",
    group: "Launch fast",
    title: "Hire senior AI engineers",
    short: "Senior engineers who work in your repo, your review process and your standup.",
    description:
      "Senior AI engineers placed in your team for a defined stretch. They use your tooling and your definition of done. They write their decisions down so the knowledge stays after they leave.",
    icon: Users,
    outcomes: [
      "Commits in your repo and your CI from week one",
      "A written handover at the end of every rotation",
      "Team size adjusted at a month's notice",
    ],
    technologies: ["Python", "TypeScript", "PyTorch", "Kubernetes", "Terraform"],
    bullets: [
      "AI, platform, data and MLOps engineers",
      "Your sprint cadence and review standards",
      "Pairing and written decision records",
      "Scale up or down at a month's notice",
    ],
  },

  /* ---------------------------------------------------------------- *
   * Run in production
   * ---------------------------------------------------------------- */
  {
    slug: "sovereign-ai",
    group: "Run in production",
    featured: true,
    title: "Private and sovereign AI deployment",
    short: "Data, models and inference kept inside a jurisdiction and an estate you control.",
    description:
      "Private LLM deployments where storage, the model and inference all stay inside boundaries you choose. Storage residency is the easy half. We also pin down where the tokens are processed and who handles them.",
    icon: ShieldCheck,
    outcomes: [
      "Inference that runs in the same jurisdiction as the data",
      "A named list of every sub-processor in the request path",
      "Prompts, eval sets, traces and audit logs exportable at any time",
    ],
    technologies: ["vLLM", "Llama", "Mistral", "Qwen", "Kubernetes", "Postgres", "Langfuse"],
    bullets: [
      "On-prem, private VPC or in-country cloud region",
      "Open-weight models served on your own hardware",
      "Jurisdiction mapping against the EU AI Act, GDPR, DPDP and local rules",
      "Key management and tenancy isolation",
      "Exit plan written before the build starts",
    ],
  },
  {
    slug: "inference-engineering",
    group: "Run in production",
    featured: true,
    title: "LLM inference cost optimisation",
    short: "Batching, quantisation and model routing, with cost per thousand requests tracked per route.",
    description:
      "Self-hosted and hybrid inference tuned for throughput, tail latency and cost. Past a certain volume, running the model yourself costs less than the API. We measure where that point is for your traffic.",
    icon: Cpu,
    outcomes: [
      "Throughput and p99 latency measured on your traffic",
      "Cost per thousand requests tracked for each route",
      "A small model serving the requests that don't need a large one",
    ],
    technologies: ["vLLM", "TensorRT-LLM", "Triton", "ONNX Runtime", "Ray", "Prometheus"],
    bullets: [
      "KV-cache reuse, continuous batching and speculative decoding",
      "Quantisation with a quality gate on the eval suite",
      "Model routing: small model first, escalate when it fails",
      "GPU sizing and autoscaling against real traffic",
      "Cost ceilings and per-route alerts",
    ],
  },
  {
    slug: "cloud-devops-mlops",
    group: "Run in production",
    featured: true,
    title: "MLOps and LLMOps for production AI",
    short: "Pipelines, tracing and a tested rollback, set up so your own team can run them.",
    description:
      "Containers, CI/CD, observability and LLM evals, built into your cloud and handed to your team. If you'd rather we operate the system after launch, see managed AI services.",
    icon: Cloud,
    outcomes: [
      "A deploy and a rollback any engineer on your team can run",
      "Eval suite gating every merge in CI",
      "Token, GPU and storage spend on one dashboard",
    ],
    technologies: ["Docker", "Kubernetes", "AWS", "GCP", "Azure", "Langfuse", "Grafana"],
    bullets: [
      "Dockerised services and Kubernetes-ready architecture",
      "CI/CD with GitHub Actions or GitLab",
      "LLM observability with Langfuse or LangSmith",
      "System observability with Grafana, Prometheus and Loki",
      "Cost dashboards and token budgets",
    ],
  },
  {
    slug: "managed-ai-services",
    group: "Run in production",
    title: "Managed AI services and AI operations",
    short: "We watch the traces, evals and bill of a live AI system, whoever built it.",
    description:
      "An operating retainer for AI in production. We run the on-call, the scheduled evals and the cost reviews, with an agreed response time. If you want your own team to run it, see MLOps and LLMOps.",
    icon: LifeBuoy,
    outcomes: [
      "An agreed response time written into the retainer",
      "A monthly eval and cost review with the numbers attached",
      "Drift caught by a scheduled report before users notice",
    ],
    technologies: ["Langfuse", "Grafana", "Prometheus", "PagerDuty", "GitHub Actions"],
    bullets: [
      "On-call rota and incident response",
      "Regression suite kept current as the product changes",
      "Token, inference and infrastructure spend reviewed monthly",
      "Model upgrades tested against your evals before they land",
      "Handover back to your team whenever you want it",
    ],
  },
  {
    slug: "edge-ai",
    group: "Run in production",
    title: "Edge AI and on-device model deployment",
    short: "Models on phones, kiosks, cameras and site hardware, with no cloud round trip.",
    description:
      "When latency, privacy or connectivity rule out the cloud, we move the model to the device. This page covers where the model runs and how it's updated. For what a vision model detects, see computer vision.",
    icon: Cpu,
    outcomes: [
      "Inference on the device, with no network round trip",
      "Sensitive data kept on the device",
      "Signed over-the-air model updates with a rollback",
    ],
    technologies: ["ONNX Runtime", "TensorRT", "OpenVINO", "Core ML", "TFLite", "NVIDIA Jetson"],
    bullets: [
      "Quantisation and pruning for edge hardware",
      "On-device LLMs and vision models",
      "Hybrid edge and cloud routing",
      "Jetson, Coral and mobile deployments",
      "Over-the-air model updates and remote evals",
    ],
  },

  /* ---------------------------------------------------------------- *
   * Models, data and reach
   * ---------------------------------------------------------------- */
  {
    slug: "model-training",
    group: "Models, data and reach",
    title: "LLM fine-tuning and custom model training",
    short: "Fine-tunes and custom vision models, scored against a held-out set agreed up front.",
    description:
      "Supervised fine-tuning, LoRA adapters and custom detection or classification models, trained on your labelled data. We agree the held-out test set before the first run. For forecasting and scoring on tabular data, see data science and ML.",
    icon: GraduationCap,
    outcomes: [
      "A held-out benchmark agreed before training starts",
      "A model card recording data, method and known failure modes",
      "Weights, dataset and training code handed over",
    ],
    technologies: ["PyTorch", "LoRA", "Ultralytics", "Hugging Face", "Weights & Biases"],
    bullets: [
      "Data audit, labelling plan and annotator agreement checks",
      "Fine-tuning and adapter training on open-weight models",
      "Custom detection, segmentation and classification",
      "Evaluation against the baseline you're replacing",
      "Retraining schedule and drift monitoring",
    ],
  },
  {
    slug: "data-science-ml",
    group: "Models, data and reach",
    title: "Data science and ML forecasting",
    short: "Forecasting, churn and scoring models that beat your current baseline, or we say they don't.",
    description:
      "Classic machine learning on tabular and time-series data, deployed with monitoring and a retraining path. Every model is compared with the spreadsheet or rule it replaces. For LLM and vision fine-tuning, see model training.",
    icon: BrainCircuit,
    outcomes: [
      "A measured comparison against your current baseline",
      "Feature attributions for each prediction",
      "Drift alerts when inputs stop matching the training data",
    ],
    technologies: ["PyTorch", "TensorFlow", "scikit-learn", "MLflow", "W&B", "BigQuery"],
    bullets: [
      "Forecasting, churn and propensity models",
      "Recommendation systems",
      "Data pipelines and feature stores",
      "Model deployment, monitoring and retraining",
      "Experimentation and A/B testing",
    ],
  },
  {
    slug: "responsible-ai",
    group: "Models, data and reach",
    title: "Responsible AI: evals and governance",
    short: "Bias, safety and privacy checks that run in CI, plus the evidence a reviewer asks for.",
    description:
      "Eval harnesses, red-team tests, PII controls and governance documents, built into the system and kept running. The output is evidence you can hand to a procurement or compliance reviewer.",
    icon: ShieldCheck,
    outcomes: [
      "Harms defined per use case, with an acceptable rate for each",
      "Bias and safety checks running in CI and on production samples",
      "Model cards, decision traces and audit logs on request",
    ],
    technologies: ["Langfuse", "Promptfoo", "Giskard", "Presidio", "Custom evals"],
    bullets: [
      "Eval suites with regression on every change",
      "Red-team and jailbreak testing",
      "Bias and fairness assessments",
      "PII detection, redaction and data minimisation",
      "Model cards, system cards and governance documents",
    ],
  },
  {
    slug: "aeo-and-geo",
    group: "Models, data and reach",
    title: "AEO and GEO: get cited by AI answer engines",
    short: "Structured data and question-led content, so assistants can quote you accurately.",
    description:
      "An engineering service for your own website. We apply the structured-data and content work we use on the AI systems we build, so ChatGPT, Perplexity and AI Overviews can cite you. It's delivered by our engineers as a project, alongside our other services.",
    icon: Search,
    outcomes: [
      "A baseline of what assistants currently say about you",
      "Schema.org markup that validates without warnings",
      "Citation tracking across assistants, reviewed over time",
    ],
    technologies: ["JSON-LD", "Schema.org", "Next.js Metadata", "Sitemaps"],
    bullets: [
      "Organization, Service, FAQPage, Article and Breadcrumb markup",
      "Entity and topic clustering across the site",
      "Content rewritten to answer first, then elaborate",
      "Citation tracking across assistants",
      "Crawlability and render checks",
    ],
  },
  {
    slug: "no-code-automation",
    group: "Models, data and reach",
    title: "AI workflow automation (n8n, Make, Zapier)",
    short: "Repetitive handoffs between your tools automated, with AI only where judgement is needed.",
    description:
      "We extend n8n, Make, Zapier and your CRM with AI steps for classification, extraction and routing. It's quicker than a custom build, and your ops team can edit the result.",
    icon: Zap,
    outcomes: [
      "Workflows your ops team can read and edit",
      "Alerts and a manual fallback when a step fails",
      "A note on which parts should become code later",
    ],
    technologies: ["n8n", "Make.com", "Zapier", "HubSpot", "Airtable", "Slack"],
    bullets: [
      "n8n, Make and Zapier workflow design",
      "CRM and lead-generation automation",
      "AI enrichment, scoring and routing",
      "Slack and email automations",
      "Documentation your ops team can own",
    ],
  },
  {
    slug: "blockchain-web3",
    group: "Models, data and reach",
    title: "Blockchain and smart contract development",
    short: "Smart contracts and dApps, built only after we've checked a database won't do.",
    description:
      "Smart contracts, dApps and token systems on EVM chains. We also connect AI agents to wallets, oracles and on-chain state. Anything holding value gets an external audit before launch.",
    icon: Boxes,
    outcomes: [
      "Contracts with unit, property-based and fork tests",
      "An upgrade path and failure path designed before deploy",
      "An external audit before anything holds value",
    ],
    technologies: ["Solidity", "Foundry", "Hardhat", "Viem", "Ethers.js", "The Graph"],
    bullets: [
      "Smart contract design, written for review",
      "EVM dApp engineering on Ethereum, Polygon, Base and Arbitrum",
      "Token design, vesting and governance modules",
      "On-chain indexers and analytics pipelines",
      "AI agents connected to wallets, oracles and contracts",
    ],
  },
];
