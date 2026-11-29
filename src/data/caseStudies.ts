/**
 * Case studies. All six are NDA-anonymised client engagements
 * (docs/decisions.md #15: flagged for the owner to confirm each is client
 * work; any that was a pitch must be relabelled).
 *
 * Written for owners and senior managers, not engineers: the problem in
 * business terms, what we built in plain words, and what changed. Facts are
 * unchanged from the earlier version; only the wording moved.
 *
 * `metric` is the hard-number slot. The owner has no publishable figures,
 * so every slot is empty and outcomes are qualitative: what now runs, and
 * what was handed over. Never fill `metric` or add a number to `outcome`
 * without an owner-supplied figure.
 *
 * `category` is the short label on cards. It is also matched against
 * service titles in services.ts to pick related services, so keep its words
 * inside the matching service title ("Document search", "Voice agents",
 * "Computer vision").
 *
 * [NEEDS: owner-approved outcome figures for any study, e.g. the share of
 *  in-scope tasks automated on the back-office project, which an earlier
 *  draft quoted as "0 to 70%" without a publishable source.]
 */
export type CaseStudy = {
  slug: string;
  metric?: { value: string; label: string };
  title: string;
  category: string;
  client: string;
  /**
   * The anonymized client profile shown on cards and the study's page
   * (owner, 2026-11-29, decision 35). Built only from what this file and
   * caseStudyDetail.ts already say: the kind of company, its team and the
   * setting. No region is given where the data doesn't state one, and no
   * size, year, duration or result is added.
   */
  profile: string;
  problem: string;
  solution: string;
  outcome: string;
  stack: string[];
  cover: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "multi-agent-ai-platform",
    title: "AI agents for back-office operations",
    category: "Business process agents",
    client: "Large company, operations team (NDA)",
    // [NEEDS: owner to confirm a publishable figure for hours lost; an earlier draft said "200+ hours a month".]
    profile: "A large company's operations team, working across a CRM, a helpdesk and back-office tools",
    problem:
      "An operations team ran the same multi-step procedures many times a day across a CRM, a helpdesk and back-office tools. A person carried the details from one system to the next by hand.",
    solution:
      "A set of AI agents that work through the procedure step by step. Each action has fixed limits and retries, and a person approves anything that can't be undone. Every run is recorded.",
    outcome:
      "The procedures in scope now run through the agents, with a person approving the important actions and a full record of every run. Handed over: the working system and its code, the rules that limit what each action may do, the quality tests for the steps that need judgment and the dashboards that show every run.",
    stack: ["LangGraph", "FastAPI", "Postgres", "Redis", "Langfuse", "Docker"],
    cover: "/products/neuromesh-1.png",
  },
  {
    slug: "enterprise-document-intelligence",
    title: "AI document search for a regulated enterprise",
    category: "Document search",
    client: "Regulated company (NDA)",
    // [NEEDS: owner to confirm a publishable corpus size; an earlier draft said "100k+ documents".]
    // [NEEDS: owner to confirm the size of the test question set before it is quoted; an earlier draft said "500 questions".]
    profile: "A regulated company whose legal and operations teams work from a large library of contracts, procedures and manuals",
    problem:
      "Contracts, procedures and manuals sat behind a keyword search that only found documents people already knew about. The legal and operations teams fielded a growing stream of questions the documents already answered.",
    solution:
      "Search that finds passages by meaning and by exact terms, pulls out key details, and answers with the source passage shown. A set of test questions is re-run on every change.",
    outcome:
      "Staff get answers with a link to the source passage, limited to the documents they're allowed to open. Answer quality is checked against a set of test questions we built with the client. Handed over: the pipeline that reads new and changed documents into the search, the set of test questions with their expected sources and a dashboard of answer quality.",
    stack: ["LlamaIndex", "Qdrant", "Elasticsearch", "FastAPI", "Langfuse"],
    cover: "",
  },
  {
    slug: "voice-recruitment-automation",
    title: "AI voice agent for recruitment screening calls",
    category: "Voice agents",
    client: "Recruitment agency (NDA)",
    profile: "A recruitment agency whose recruiters run first-round screening calls",
    problem:
      "Recruiters spent hours on first-round screening calls: the same questions, the same note-taking, and follow-ups that slipped.",
    solution:
      "A voice agent that makes first-round screening calls, writes structured notes and sends them straight to the recruitment system. Unusual calls go to a recruiter.",
    outcome:
      "First-round screening calls run without a recruiter on the line. Candidate details land in the applicant tracking system with a searchable transcript, and unusual calls transfer to a person. Handed over: the call flow and its rules for passing a call to a recruiter, the connection to the applicant tracking system and a dashboard of reply speed and transfers.",
    stack: ["Twilio", "WhisperX", "Parakeet", "FastAPI", "PostgreSQL", "Docker"],
    cover: "",
  },
  {
    slug: "meeting-intelligence-platform",
    title: "Meeting minutes AI with reviewer approval",
    category: "Meeting minutes",
    client: "Consulting firm (NDA)",
    profile: "A consulting firm that records client-meeting decisions in its CRM",
    problem:
      "Client meetings left scattered notes. Minutes arrived days late, actions were missed and decisions were disputed.",
    solution:
      "A system that transcribes meetings, labels who spoke, drafts minutes as decisions and actions, and publishes only after a reviewer approves. Approved minutes go to the CRM and email.",
    // [NEEDS: owner to confirm "same day instead of up to a week" is still accurate.]
    outcome:
      "Approved minutes go out the same day, where they used to take up to a week. Each decision and action links to its meeting and to the person who approved it. Handed over: the system and its code, the approval workflow and a test set of the firm's own recordings for checking speaker labels.",
    stack: ["Next.js", "FastAPI", "WhisperX", "Postgres", "Redis", "Langfuse"],
    cover: "/products/minutely-2.png",
  },
  {
    slug: "ai-ivr-platform",
    title: "Replacing a call center's phone menu with a voice agent",
    category: "Voice agents",
    client: "Mid-sized call center (NDA)",
    profile: "A mid-sized call center whose calls mostly fall into a short list of known reasons",
    problem:
      "An old press-1 phone menu (IVR) resolved few calls and frustrated callers. Staff repeated the same handful of answers all day.",
    solution:
      "A voice agent that answers from an approved knowledge base and checks how sure it is. When it isn't sure enough, the call goes to a person.",
    outcome:
      "The voice agent resolves the call types in scope, and other calls reach a person with the transcript and reason attached. Staff spend their time on the harder calls. Managers get a dashboard showing, by call type, how many calls it resolved and how many callers pressed zero.",
    stack: ["Twilio", "WhisperX", "FastAPI", "Redis", "Postgres", "Grafana"],
    cover: "",
  },
  {
    slug: "computer-vision-systems",
    title: "On-device face recognition for attendance",
    category: "Computer vision",
    client: "Large company, IT department (NDA)",
    profile: "A large company's IT department, responsible for attendance across several sites",
    problem:
      "Attendance was checked by hand across several sites. It was slow, inconsistent and hard to audit.",
    solution:
      "Face recognition that runs on the device at each site, with checks against photos held up to the camera, encrypted face data and a central audit log. Sites keep working when the network drops.",
    // [NEEDS: owner-approved verification speed before quoting a figure; an earlier draft said "sub-second".]
    outcome:
      "Checks run on the device and keep working through network outages. Every attendance event can be audited, and no readable face data leaves the device. Handed over: the software on each device, the tests that check it catches a photo held up to the camera and the audit log of attendance events.",
    stack: ["PyTorch", "ONNX Runtime", "FastAPI", "Postgres", "Docker"],
    cover: "",
  },
];
