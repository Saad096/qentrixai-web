/**
 * The buyer FAQ, shown on the homepage and the CTA block and emitted as
 * FAQPage JSON-LD. This is the single source for these answers: service
 * pages don't restate them (serviceDetail.ts).
 *
 * Written for owners and senior managers in the US, UK and Germany. Three
 * sentences or fewer per answer. The price range is the owner's
 * (decision 33, 2026-11-29); no per-service prices are given, and no
 * compliance is claimed (docs/decisions.md #14).
 *
 * Four question strings are looked up by exact text on
 * /services/sovereign-ai (PAGE_FAQ_SLUGS): the data, own-servers, ownership
 * and lock-in questions. Change those questions there too.
 */
export type Faq = { question: string; answer: string };

export const faqs: Faq[] = [
  {
    question: "How much does it cost, and how is it priced?",
    answer:
      "Projects range from about 5,000 (in dollars, pounds or euros) for a focused assessment or a small build to 300,000 or more for a large program. Every project is quoted at a fixed price in writing after a scoping call, before any work starts. We also estimate the monthly running cost, so you know both numbers before you commit.",
  },
  {
    question: "How long does a first project take?",
    answer:
      "An assessment usually takes two to three weeks. A first working release takes six weeks from kickoff. Larger projects are split into phases, and each phase goes live on its own.",
  },
  {
    question: "What is in the pilot?",
    answer:
      "One process, built on your real data and set up in your own accounts. You get the working system, the code, quality tests, monitoring and written instructions for running it. The week-by-week plan is on the pilot page.",
  },
  {
    question: "Who owns what you build?",
    answer:
      "You do: the code, the AI instructions, the test sets and anything built from your data. Ownership is written into the contract and continues if the contract ends. We keep no right to reuse your data or anything made from it.",
  },
  {
    question: "Where is our data processed, and who can see it?",
    answer:
      "We set systems up in your own cloud account or on your servers, in the region you choose, such as the EU, the UK or the US. Our engineering team is in Lahore, Pakistan, so if they would need access to personal data, we agree how that's handled under UK or EU data-protection rules in writing before work starts, or design the work so they don't need it. Every outside company that touches your data is named in writing.",
  },
  {
    question: "Can it run on our own servers?",
    answer:
      "Yes. We can set it up on your own hardware, a private cloud, or AWS, Google Cloud or Azure. Openly licensed AI models can run entirely inside your network.",
  },
  {
    question: "How do we avoid being locked in to you, or to one AI supplier?",
    answer:
      "The AI model is connected through one point in the software, so changing supplier means changing a setting. Your instructions, test sets and records export in standard formats. We document the system so your team, or another firm, can run it without us.",
  },
  {
    question: "Do we need technical staff to work with you?",
    answer:
      "No. You need one person who knows the process and can make decisions, and access to the systems involved. We write the instructions for the people who will use it, and can look after it for you after launch if you have no IT team.",
  },
  {
    question: "What happens if it doesn't work?",
    answer:
      "We agree the measure of success in writing in week one, so you see progress against it at every weekly walk-through. If the evidence says it won't work, we tell you early, before more money is spent. You keep the code and the findings either way.",
  },
  {
    question: "Should we just buy an off-the-shelf tool?",
    answer:
      "Often, yes, and we'll say so. We build when the work has to connect to your own systems and documents, or when your rules on data rule out a standard product.",
  },
  {
    question: "We're in the US, the UK or Germany. How do time zones work?",
    answer:
      "Calls can be booked any day of the week, weekends included, at a time that suits you. Our engineering team in Lahore overlaps most of the UK and German working day, and overlap hours for the project are agreed in writing before work starts. A person replies to every message within one business day.",
  },
  {
    question: "Will our AI be ready for the EU AI Act?",
    answer:
      "We don't claim compliance on anyone's behalf. We map each of your AI uses to the duties that apply, such as the staff AI-literacy duty in force since February 2025, and build in the records, checks and human approval those duties call for. Your legal adviser makes the final call.",
  },
  {
    question: "Who do we sign the contract with?",
    answer:
      "Qentrix, Inc., a US company registered in Wilmington, Delaware. Its engineering team works from Lahore, Pakistan.",
  },
  {
    question: "What happens after handover?",
    answer:
      "Your team runs the system with the instructions, dashboards and quality tests we leave behind. If you'd rather we kept watching it, managed AI support covers monitoring, fixes and monthly reports.",
  },
  {
    question: "Do you sign NDAs?",
    answer:
      "Yes, routinely. That's why the case studies on this site don't name the clients.",
  },
];
