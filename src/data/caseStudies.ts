/**
 * Case studies. All six are NDA-anonymised.
 *
 * `metric` is the hard-number slot. The owner has no publishable figures
 * (LOG.md, 2026-11-27), so every slot is empty and outcomes are qualitative:
 * what now runs, and what was handed over. Never fill `metric` or add a
 * number to `outcome` without an owner-supplied figure.
 *
 * [NEEDS: owner-approved outcome figures for any study, e.g. the share of
 *  in-scope tasks automated on the multi-agent platform, which an earlier
 *  draft quoted as "0 to 70%" without a publishable source.]
 */
export type CaseStudy = {
  slug: string;
  metric?: { value: string; label: string };
  title: string;
  category: string;
  client: string;
  problem: string;
  solution: string;
  outcome: string;
  stack: string[];
  cover: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "multi-agent-ai-platform",
    title: "Multi-agent AI for back-office operations",
    category: "Agentic AI",
    client: "Enterprise (NDA)",
    // [NEEDS: owner to confirm a publishable figure for hours lost; an earlier draft said "200+ hours a month".]
    problem:
      "An operations team ran repetitive multi-step workflows across a CRM, a helpdesk and back-office tools. A person carried the state between systems by hand.",
    solution:
      "A LangGraph multi-agent system with typed tools, retries, and human approval before any irreversible action. Every run is traced in Langfuse.",
    outcome:
      "In-scope workflows now run through the agent graph, with a person approving consequential actions and a replayable trace for every run. Handed over: the graph, the tool contracts, an eval suite for the judgement steps and the tracing dashboards.",
    stack: ["LangGraph", "FastAPI", "Postgres", "Redis", "Langfuse", "Docker"],
    cover: "/products/neuromesh-1.png",
  },
  {
    slug: "enterprise-document-intelligence",
    title: "RAG document search for a regulated enterprise",
    category: "RAG",
    client: "Regulated Industry (NDA)",
    // [NEEDS: owner to confirm a publishable corpus size; an earlier draft said "100k+ documents".]
    problem:
      "Contracts, SOPs and manuals sat behind a keyword search that only found documents people already knew about. Legal and operations fielded a growing stream of questions the documents already answered.",
    solution:
      "Hybrid retrieval with BM25, dense vectors and a re-ranker, plus structured extraction and cited answers. A regression eval suite runs on every change.",
    outcome:
      "Staff get answers with a citation to the source passage, filtered by what they're allowed to open. Answer quality is checked against a 500-question eval set, an input we built with the client. Handed over: the ingestion pipeline, the eval suite and a quality dashboard.",
    stack: ["LlamaIndex", "Qdrant", "Elasticsearch", "FastAPI", "Langfuse"],
    cover: "",
  },
  {
    slug: "voice-recruitment-automation",
    title: "AI voice agent for recruitment screening calls",
    category: "Voice AI",
    client: "Recruitment Agency",
    problem:
      "Recruiters spent hours on first-round screening calls: the same questions, the same note-taking, and follow-ups that slipped.",
    solution:
      "An outbound voice agent for first-round screening, with streaming ASR and TTS, structured note extraction and direct CRM sync. Edge cases go to a recruiter.",
    outcome:
      "First-round screening calls run without a recruiter on the line. Structured candidate data lands in the ATS with a searchable transcript, and unusual calls transfer to a person. Handed over: the call flow, the ATS integration and latency dashboards.",
    stack: ["Twilio", "WhisperX", "Parakeet", "FastAPI", "PostgreSQL", "Docker"],
    cover: "",
  },
  {
    slug: "meeting-intelligence-platform",
    title: "Meeting minutes AI with reviewer approval",
    category: "Voice AI",
    client: "Consulting Firm",
    problem:
      "Client meetings left scattered notes. Minutes arrived days late, action items were missed and decisions were disputed.",
    solution:
      "A meeting platform with transcription, speaker separation, structured minutes, reviewer-approved publishing, and CRM and email sync.",
    // [NEEDS: owner to confirm "same day instead of next week" is still accurate.]
    outcome:
      "Approved minutes go out the same day, where they used to take up to a week. Each decision and action links to its meeting and to the person who approved it. Handed over: the platform, the approval workflow and an attribution test set.",
    stack: ["Next.js", "FastAPI", "WhisperX", "Postgres", "Redis", "Langfuse"],
    cover: "/products/minutely-2.png",
  },
  {
    slug: "ai-ivr-platform",
    title: "Voice AI IVR replacement for a call centre",
    category: "Voice AI",
    client: "Mid-market Call Center",
    problem:
      "A legacy IVR contained few calls and frustrated callers. Live agents repeated the same handful of resolutions all day.",
    solution:
      "A real-time voice layer with confidence gating. Answers come from a curated knowledge base, and calls transfer to a person when confidence drops below the threshold.",
    outcome:
      "The voice agent resolves the in-scope intents, and other calls reach an agent with the transcript and intent attached. Live agents spend their time on the complex cases. Ops leads get a dashboard of containment and zero-press rates by intent.",
    stack: ["Twilio", "WhisperX", "FastAPI", "Redis", "Postgres", "Grafana"],
    cover: "",
  },
  {
    slug: "computer-vision-systems",
    title: "On-device face recognition for attendance",
    category: "Computer Vision",
    client: "Enterprise IT",
    problem:
      "Attendance was verified by hand across several sites. It was slow, error-prone and hard to audit.",
    solution:
      "On-device face recognition with anti-spoofing checks, encrypted templates and a central audit log. Built edge-first so sites keep working offline.",
    // [NEEDS: owner-approved verification latency before quoting a figure; an earlier draft said "sub-second".]
    outcome:
      "Verification runs on the device and keeps working through network outages. Every attendance event is auditable, and no plain-text biometric data leaves the device. Handed over: the device build, the liveness tests and the audit log.",
    stack: ["PyTorch", "ONNX Runtime", "FastAPI", "Postgres", "Docker"],
    cover: "",
  },
];
