/**
 * Depth for /case-studies/[slug], written for owners and senior managers.
 *
 * What is here is how the work was done: the situation, what made it hard,
 * the choices we made and the option we turned down, and what we put
 * checks on. All of that is ours to describe. Technical names appear only
 * where they help, and are explained in plain words.
 *
 * What is NOT here is numbers. None of the six engagements has a
 * publishable figure, and an invented one is the easiest lie on this site
 * to check. `measured` says what we track, never what it read. When the
 * owner supplies figures they go in `caseStudies.metric`, which already has
 * a slot and already renders.
 *
 * `flow` feeds the drawn diagram. Four stages, because that is the shape it
 * is drawn for. Labels stay short.
 */
export type CaseStudyDetail = {
  /** Two or three sentences. The situation, not the sales pitch. */
  context: string;
  /** What made it hard before any model was chosen. */
  constraints: string[];
  /** Feeds the drawn pipeline. */
  flow: { label: string; sub: string }[];
  /** Choices worth defending, and the option we turned down. */
  decisions: { choice: string; why: string; rejected: string }[];
  /** What carries instrumentation. Never what it reported. */
  measured: string[];
  /**
   * The change in plain words, for the result section. Every line restates
   * something already in caseStudies.ts (problem, outcome) or the context
   * above: nothing here is new information, and nothing is a number.
   */
  change: { before: string[]; now: string[] };
};

export const caseStudyDetail: Record<string, CaseStudyDetail> = {
  "multi-agent-ai-platform": {
    context:
      "An operations team ran the same procedure many times a day across a CRM, a helpdesk and two back-office tools. A person carried the details between them. The procedure was already written down, which is a good sign it can be automated. Four of its steps needed judgment, which made it a project and not a simple script.",
    constraints: [
      "Several steps update records that matter, so a retry must never charge or notify a customer twice.",
      "Months later, the team needed to see exactly why a run did what it did, action by action.",
      "A run that stops halfway can't leave a record half-updated or undo the steps that already worked.",
    ],
    flow: [
      { label: "Start", sub: "new task arrives" },
      { label: "Plan", sub: "mapped steps" },
      { label: "Act", sub: "limited actions" },
      { label: "Finish", sub: "or ask a person" },
    ],
    decisions: [
      {
        choice: "A mapped sequence of steps, not an AI left to decide everything",
        why: "Most of a reliable agent is ordinary software. Steps that follow rules stay as rules, and the AI is asked only where judgment is needed.",
        rejected: "One set of AI instructions with access to every system. It looks good in a demo and is impossible to reason about when it goes wrong at 3 a.m.",
      },
      {
        choice: "Fixed rules for every action, and protection against doing anything twice",
        why: "Retries are normal. Without that protection, the recovery from a small fault is what causes the real incident.",
        rejected: "Trusting the AI not to repeat itself. That isn't a control.",
      },
      {
        choice: "A person approves the actions with consequences",
        why: "Routine, reversible steps run on their own. Anything that spends money or contacts a customer waits, and the approval is recorded.",
        rejected: "Full automation with an after-the-fact review list nobody reads.",
      },
    ],
    measured: [
      "A full record of every run, with each decision, action and result, which can be replayed",
      "Success and retry rates for each step, so an unreliable connection shows up before anyone reports it",
      "Cost per run, broken down by step",
      "Quality tests on the judgment steps, run before every change",
    ],
    change: {
      before: [
        "A person carried the details from one system to the next by hand.",
        "The same multi-step procedures ran many times a day across a CRM, a helpdesk and back-office tools.",
      ],
      now: [
        "The procedures in scope run through the agents, step by step.",
        "A person approves anything that spends money, contacts a customer or can't be undone.",
        "Every run is recorded, action by action, and can be replayed.",
      ],
    },
  },

  "enterprise-document-intelligence": {
    context:
      "A large library of contracts, procedures and manuals sat behind a keyword search that only found documents people already knew existed. The visible symptom was a stream of questions to the legal and operations teams. Most of them were already answered somewhere in the documents.",
    constraints: [
      "Answers had to be checkable. In a regulated business, a summary with no source attached can't be used, however correct it is.",
      "The documents change. A library that's refreshed once a quarter is out of date for most of the quarter.",
      "Search had to respect access rules, so a passage someone can't open never reaches their answer.",
    ],
    flow: [
      { label: "Read", sub: "by section" },
      { label: "Index", sub: "meaning + words" },
      { label: "Answer", sub: "with source" },
      { label: "Test", sub: "every change" },
    ],
    decisions: [
      {
        choice: "Split documents along their own sections and clauses",
        why: "Most of the quality is decided when documents are read in. A clause cut in two is a clause the system can't cite correctly.",
        rejected: "Cutting documents into equal-sized pieces. It's quicker to build, and it breaks exactly the documents that matter.",
      },
      {
        choice: "Search by meaning and by exact words, then rank the results",
        why: "The two methods miss different things. Reference numbers, clause numbers and rare terms are where meaning-only search quietly fails.",
        rejected: "Meaning-only search. It scores well on tests and misses the lookup questions staff actually ask.",
      },
      {
        choice: "Apply access rules before the AI sees anything",
        why: "Hiding a passage after the answer is written means the AI has already read it. Nobody responsible for compliance would sign that off.",
        rejected: "Removing restricted text from the answer afterwards.",
      },
    ],
    measured: [
      "Whether the right passage was found, measured on a set of test questions and reported separately from answer quality",
      "How many answers carry a source, with any unsourced answer counted as a failure",
      "How up to date the library is, source by source",
      "Questions still passed to the legal and operations teams, which is the number the system exists to reduce",
    ],
    change: {
      before: [
        "Keyword search only found documents people already knew existed.",
        "The legal and operations teams fielded a growing stream of questions the documents already answered.",
      ],
      now: [
        "Staff get answers with a link to the source passage.",
        "Each person only sees passages from documents they're allowed to open.",
        "Answer quality is checked against test questions built with the client, on every change.",
      ],
    },
  },

  "voice-recruitment-automation": {
    context:
      "First-round screening asks the same short list of questions again and again. The notes reach the applicant tracking system hours later, if at all. The recruiters had the judgment, and the repetitive half of the job was using up their time.",
    constraints: [
      "Speed is everything on a phone call. A pause nobody would notice in a chat sounds like a dropped line.",
      "Candidates interrupt, repeat themselves and talk over the agent, so turn-taking had to be designed.",
      "A screening call is a candidate's first impression of the employer, so the handover to a person had to be smooth.",
    ],
    flow: [
      { label: "Call", sub: "phone line" },
      { label: "Listen", sub: "can interrupt" },
      { label: "Screen", sub: "scripted questions" },
      { label: "Record", sub: "into the ATS" },
    ],
    decisions: [
      {
        choice: "Listen and speak continuously, and let the candidate interrupt",
        why: "Waiting for the candidate to finish before doing anything wastes the time a natural reply needs. Handling interruptions is most of what makes a call feel like a conversation.",
        rejected: "Strict turn-taking. Much simpler, and it sounds like a phone menu.",
      },
      {
        choice: "Two separate speech-recognition services",
        why: "Accents and line quality vary more than any single service handles well, and a misheard name matters in recruitment.",
        rejected: "One hosted transcription service chosen on its published accuracy.",
      },
      {
        choice: "Structured fields written into the applicant tracking system",
        why: "A transcript only moves the reading somewhere else. Fields let a recruiter sort a morning's calls quickly.",
        rejected: "Free-text summaries or an attached transcript, which nobody can sort or filter.",
      },
    ],
    measured: [
      "How quickly the agent replies, both on a typical turn and on the slowest ones",
      "How often it recovers well after being interrupted",
      "How often calls transfer to a person, and what triggered each transfer",
      "Accuracy of what reaches the tracking system, spot-checked against the recording",
    ],
    change: {
      before: [
        "Recruiters spent hours on first-round screening calls, asking the same questions.",
        "Notes reached the applicant tracking system hours later, if at all, and follow-ups slipped.",
      ],
      now: [
        "First-round screening calls run without a recruiter on the line.",
        "Candidate details land in the tracking system as fields a recruiter can sort, with a searchable transcript.",
        "Unusual calls transfer to a recruiter.",
      ],
    },
  },

  "meeting-intelligence-platform": {
    context:
      "A consulting firm was losing decisions between the meeting and the file. Notes were scattered and minutes arrived days late. When a commitment was disputed, nobody trusted the record. Transcription was the easy part, and getting the right name against each commitment and approving the minutes were the hard parts.",
    constraints: [
      "Getting the speaker right matters most. Minutes that give a commitment to the wrong person are worse than no minutes.",
      "Nothing client-facing could go out automatically, because anything leaving the firm carries its name.",
      "Client names, acronyms and industry terms are exactly the words general speech tools get wrong.",
    ],
    flow: [
      { label: "Record", sub: "with consent" },
      { label: "Label", sub: "who spoke" },
      { label: "Draft", sub: "decisions, actions" },
      { label: "Approve", sub: "a person releases" },
    ],
    decisions: [
      {
        choice: "Speaker labeling tuned on the firm's own recordings",
        why: "Standard speaker labeling struggles with meeting-room audio where people talk over each other, which is every meeting that matters.",
        rejected: "A standard tool accepted at its published accuracy.",
      },
      {
        choice: "Decisions and actions as separate records",
        why: "A CRM or task list accepts an action with an owner and a date. Given a paragraph, a person ends up retyping it, which is the work we were asked to remove.",
        rejected: "A well-written prose summary, which is what most tools in this area produce.",
      },
      {
        choice: "A required approval before anything is published",
        why: "The reviewer is the point. The system drafts and waits, and the record shows who released it.",
        rejected: "Publishing automatically with an undo button.",
      },
    ],
    measured: [
      "Speaker-label accuracy on a labeled set of the firm's own recordings",
      "Time from the end of a meeting to approved minutes",
      "How much reviewers change each draft before releasing it, as the honest measure of draft quality",
      "How many actions reach the CRM or task list without retyping",
    ],
    change: {
      before: [
        "Minutes arrived days late, sometimes a week after the meeting.",
        "Actions were missed and decisions were disputed.",
      ],
      now: [
        "Approved minutes go out the same day.",
        "Each decision and action links to its meeting and to the person who approved it.",
        "Nothing reaches a client until a reviewer approves it.",
      ],
    },
  },

  "ai-ivr-platform": {
    context:
      "An old press-1 phone menu resolved few calls on its own, and the staff behind it repeated the same handful of answers all day. Most calls fell into a short list of known reasons. The menu wasn't built around those reasons.",
    constraints: [
      "Callers press zero. Any system that makes it harder to reach a person than the old menu did fails, whatever else it achieves.",
      "The busiest hour is often the one nobody is scheduled for, so the system had to absorb peaks without making callers wait.",
      "Results had to be reported by call type. A single total hides every improvement.",
    ],
    flow: [
      { label: "Answer", sub: "reason for call" },
      { label: "Resolve", sub: "known requests" },
      { label: "Confirm", sub: "read it back" },
      { label: "Hand over", sub: "with details" },
    ],
    decisions: [
      {
        choice: "Work out the reason for the call first",
        why: "Most calls are one of a few known requests. Routing them in the first exchange is faster and cheaper than a long open conversation.",
        rejected: "One general-purpose conversational agent for everything, which costs more per call and is harder to measure.",
      },
      {
        choice: "Read back anything that changes an account",
        why: "The costly mistake on the phone is a confident mishearing acted on silently. Reading it back is the cheapest safeguard there is.",
        rejected: "Relying on the speech system's own confidence score alone.",
      },
      {
        choice: "Transfers carry the transcript and the reason for the call",
        why: "Being asked to repeat yourself is what callers hate most about automated lines, and it's entirely avoidable.",
        rejected: "A cold transfer to the next available member of staff.",
      },
    ],
    measured: [
      "Calls resolved without a person, by call type",
      "How often callers press zero, as the honest check on that figure",
      "Time to resolve a call, compared with the old menu",
      "Cost per call, by call type",
    ],
    change: {
      before: [
        "A press-1 phone menu resolved few calls and frustrated callers.",
        "Staff repeated the same handful of answers all day.",
      ],
      now: [
        "The voice agent resolves the call types in scope.",
        "Other calls reach a person with the transcript and the reason attached, so callers don't repeat themselves.",
        "Staff spend their time on the harder calls.",
      ],
    },
  },

  "computer-vision-systems": {
    context:
      "Attendance across several sites was checked by people looking at people. That was slow, inconsistent and almost impossible to audit. The hard part was the data: face data is biometric, and most obvious designs send it somewhere it shouldn't go.",
    constraints: [
      "Face data must not travel over the network, which ruled out the usual central-server design before anything else was decided.",
      "Sites lose their connection, and attendance can't stop because the network did.",
      "A photo held up to a camera fools a basic system, and nothing flags it.",
    ],
    flow: [
      { label: "Capture", sub: "on the device" },
      { label: "Match", sub: "on the device" },
      { label: "Check", sub: "real person" },
      { label: "Log", sub: "event only" },
    ],
    decisions: [
      {
        choice: "Matching on the device, with face data encrypted there",
        why: "If face data never leaves the device, most of the regulatory exposure goes with it. That has to be decided at the design stage.",
        rejected: "Matching on a central server with encrypted transfer, which is easier to build and leaves face data in a database.",
      },
      {
        choice: "Photo-spoofing checks tuned on the cameras actually installed",
        why: "These checks behave differently on different cameras and lighting. Tuning on one test device and rolling out to every site is how they fail quietly.",
        rejected: "A published spoofing check accepted at its advertised accuracy.",
      },
      {
        choice: "Work offline first, and catch up after an outage",
        why: "Each device decides locally and syncs later, so a dropped connection changes nothing an operator can see.",
        rejected: "Requiring a connection, with a queue and an apology.",
      },
    ],
    measured: [
      "How often the system wrongly accepts or wrongly rejects someone, on footage from the sites",
      "How often it catches a printed photo or a screen held up to the camera",
      "How long devices take to catch up after an outage",
      "An audit trail of attendance events that contains no face data",
    ],
    change: {
      before: [
        "Attendance was checked by hand across several sites.",
        "The checks were slow, inconsistent and hard to audit.",
      ],
      now: [
        "Checks run on the device at each site and keep working through network outages.",
        "Every attendance event can be audited.",
        "No readable face data leaves the device.",
      ],
    },
  },
};
