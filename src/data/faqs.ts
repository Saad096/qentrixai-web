/**
 * The buyer-risk FAQ, shown on the homepage and the CTA block and emitted as
 * FAQPage JSON-LD. This is the single source for these answers: service
 * pages don't restate them (serviceDetail.ts).
 *
 * Four question strings are looked up by exact text on
 * /services/sovereign-ai (PAGE_FAQ_SLUGS). Change those questions there too.
 *
 * "Which clouds do you support?" was merged into the on-prem question
 * (audit/copy.md §3.9).
 */
export type Faq = { question: string; answer: string };

export const faqs: Faq[] = [
  {
    question: "Who owns the code, the prompts and the fine-tuned weights?",
    answer:
      "You do, along with the eval sets and any embeddings built from your data. Ownership is written into the contract and survives termination. We keep no licence to reuse your data or anything derived from it.",
  },
  {
    question: "How do we avoid being locked to you, or to one model vendor?",
    answer:
      "Model access sits behind one interface, so changing provider is a configuration change. Prompts, eval sets, traces and audit logs export in open formats. We also document the system so your team can run it without us.",
  },
  {
    question: "How do you know the system still works after a change?",
    answer:
      "A regression suite for prompts and agents runs in your CI, and a change that drops a metric doesn't merge. The suite is handed over with the repo.",
  },
  {
    question: "What does it cost to run each month?",
    answer:
      "We estimate token, inference, storage and observability cost during design and set a ceiling and an alert on each. You see the number before the build starts.",
  },
  {
    question: "Where does our data live, and who can compel it?",
    answer:
      "Residency covers where data is stored. Sovereignty also covers where it's processed and whose law applies. We deploy to your cloud, your VPC or on-prem, and name every sub-processor so you can answer both.",
  },
  {
    question: "Can you run entirely on-prem or in our VPC?",
    answer:
      "Yes. We deploy to AWS, GCP, Azure, a private VPC or your own hardware. Everything ships in Docker with CI/CD wired, so the target is a deployment choice.",
  },
  {
    question: "What is actually in a 6-week MVP?",
    answer:
      "One workflow, deployed in your cloud. You get the repo, an eval suite in your CI, monitoring, a runbook and the architecture decision record. The week-by-week plan is on the AI MVP development page.",
  },
  {
    question: "What kind of AI work do you take on?",
    answer:
      "LLM applications, agents, RAG and enterprise search, voice agents, computer vision, document AI, edge deployment, and the MLOps around them. If a project is research with no path to production, we'll say so.",
  },
  {
    question: "Can you work alongside our engineering team?",
    answer:
      "Yes, and it usually works best. We work in your repo, review process and CI, and agree from day one which parts your team will own.",
  },
  {
    question: "Who do we sign the contract with?",
    answer:
      "QentrixAI is a US company incorporated in Delaware, with its engineering hub in Lahore. We work with clients in the US, the EU and the Gulf.",
  },
  {
    question: "What happens after handover?",
    answer:
      "Your team runs the system with the runbook, dashboards and eval suite we leave behind. If you'd rather we keep watching it, managed AI services covers on-call, scheduled evals and cost reviews.",
  },
  {
    question: "What does pricing look like?",
    answer:
      "There are three shapes: a fixed-scope MVP, a retained engineering team, or a two-to-three-week strategy sprint when the problem isn't clear yet. We quote after a framing call, once we know the scope and the data.",
  },
  {
    question: "Do you sign NDAs?",
    answer:
      "Yes, routinely. The case studies on this site are anonymised for that reason.",
  },
];
