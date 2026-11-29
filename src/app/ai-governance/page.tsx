import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { publicEnv } from "@/lib/env";
import { company } from "@/data/company";

/**
 * How we govern the AI we build (owner, 2026-11-29; docs/decisions.md #36).
 *
 * Practice, not certification (decision 14): the page says what we do on
 * every engagement and never claims "AI Act compliant", ISO 42001 or any
 * certificate. NIST AI RMF is described as a framework we align with.
 *
 * EU AI Act dates were checked on 2026-11-29 against the Commission's AI Act
 * Service Desk timeline and Article 113 as amended by the Digital Omnibus on
 * AI (Regulation (EU) 2026/1744). February 2, 2025 and December 2, 2027
 * match the responsible-ai service copy (serviceCopy.ts). If either changes,
 * change both.
 */

const EFFECTIVE = "November 29, 2026";

export const metadata = buildMetadata({
  title: "AI Governance: How We Govern the AI We Build",
  path: "/ai-governance",
  description:
    "How QentrixAI governs the AI systems it builds: EU AI Act risk checks, human approval, testing on real cases, audit logs, data handling and monitoring.",
});

const toc = [
  { id: "scope", label: "What this page covers" },
  { id: "risk", label: "We classify the risk first" },
  { id: "human-approval", label: "People approve consequential decisions" },
  { id: "testing", label: "We test on your real work" },
  { id: "records", label: "Every decision is recorded" },
  { id: "data", label: "How we handle your data" },
  { id: "suppliers", label: "Choosing models and suppliers" },
  { id: "monitoring", label: "Monitoring after launch" },
  { id: "incidents", label: "When something goes wrong" },
  { id: "handover", label: "What we hand over" },
  { id: "eu-ai-act", label: "EU AI Act timeline" },
  { id: "uk-us", label: "The UK and the US" },
  { id: "limits", label: "What this page is not" },
];

const timeline = [
  {
    date: "February 2, 2025",
    what: "Bans on prohibited AI practices apply, and businesses that use AI must take steps to make sure their staff understand it (AI literacy).",
  },
  {
    date: "August 2, 2025",
    what: "Obligations for providers of general-purpose AI models apply, such as the large language models many business systems are built on.",
  },
  {
    date: "August 2, 2026",
    what: "Most remaining rules apply, including the transparency rules: people must be told when they are dealing with an AI system such as a chatbot, and some AI-generated content must be marked.",
  },
  {
    date: "December 2, 2027",
    what: "Rules for high-risk uses listed in Annex III of the Act apply, such as AI used in hiring, credit decisions and access to essential services.",
  },
  {
    date: "August 2, 2028",
    what: "Rules apply to AI that is a safety component of products already regulated in the EU, such as machinery and medical devices.",
  },
];

const prose =
  "max-w-measure text-md text-text-2 [&_a]:text-link [&_a]:underline [&_a]:underline-offset-4 [&_h2]:mt-14 [&_h2]:scroll-mt-28 [&_h2]:text-2xl [&_h2]:text-text [&_li]:mt-2 [&_p]:mt-4 [&_p]:leading-relaxed [&_strong]:font-semibold [&_strong]:text-text [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:pl-6";

export default function AiGovernancePage() {
  const email = publicEnv.profile.email;

  return (
    <>
      <script
        id="ld-breadcrumb"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "AI governance", path: "/ai-governance" },
            ])
          ),
        }}
      />

      <section className="bg-surface pb-10 pt-8 md:pb-14 md:pt-12">
        <Container>
          <Breadcrumb trail={[{ name: "Home", href: "/" }, { name: "AI governance" }]} />
          <h1 className="mt-6 max-w-[20ch] text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.03] text-text">
            How we govern the AI we build
          </h1>
          <p className="mt-4 max-w-measure text-lg text-text-2">
            The checks we run on every AI system we build for a client, from the first meeting to
            long after launch. Written for owners and managers, not engineers.
          </p>
          <p className="mt-4 text-sm text-muted">Effective {EFFECTIVE}</p>
        </Container>
      </section>

      <section className="pb-24 pt-12 md:pt-16">
        <Container>
          <div className="lg:grid lg:grid-cols-12 lg:gap-12">
            <nav aria-labelledby="toc-heading" className="mb-12 lg:col-span-4 lg:mb-0 xl:col-span-3">
              <div className="rounded-[14px] border border-[color:var(--color-border)] bg-surface p-6 lg:sticky lg:top-28">
                <h2 id="toc-heading" className="text-sm font-semibold uppercase tracking-[0.08em] text-muted">
                  Contents
                </h2>
                <ol className="mt-4 space-y-1 text-base">
                  {toc.map((t, i) => (
                    <li key={t.id}>
                      <a
                        href={`#${t.id}`}
                        className="flex min-h-[44px] items-center gap-3 text-text-2 underline-offset-4 hover:text-text hover:underline lg:min-h-[36px]"
                      >
                        <span className="font-data w-6 shrink-0 text-sm text-muted">{i + 1}.</span>
                        {t.label}
                      </a>
                    </li>
                  ))}
                </ol>
              </div>
            </nav>

            <article className={`${prose} lg:col-span-8 xl:col-span-9`}>
              <h2 id="scope" className="!mt-0">
                1. What this page covers
              </h2>
              <p>
                {company.name} advises businesses on AI and builds the systems. This page sets out
                how we keep those systems safe, accountable and under your control. It applies to
                every client system we build. The contract for each project adds the specifics,
                such as which tests a release must pass and how quickly we respond to a problem.
              </p>
              <p>
                It describes our practice. It isn’t a certificate, and it doesn’t make your system
                compliant with any law on its own. Whether a system meets the law where you operate
                is a question your legal adviser signs off, and we give them the records to do it.
              </p>

              <h2 id="risk">2. We classify the risk first</h2>
              <p>
                At the start of every engagement, before we choose a tool, we write down what the
                system will do, who it affects and which decisions it touches. We then place each
                use against the categories of the EU AI Act:
              </p>
              <ul>
                <li>
                  <strong>Prohibited:</strong> uses the Act bans, such as social scoring or
                  using manipulative techniques that cause people significant harm. We don’t build these.
                </li>
                <li>
                  <strong>High-risk:</strong> uses such as screening job applicants, assessing
                  credit or deciding access to essential services. These carry the Act’s strictest
                  duties: risk management, data quality, logging, documentation and human
                  oversight.
                </li>
                <li>
                  <strong>Transparency risk:</strong> systems people talk to, such as chatbots and
                  phone assistants, or systems that generate content. People must be told they are
                  dealing with AI.
                </li>
                <li>
                  <strong>Minimal risk:</strong> most business uses, such as sorting documents or
                  drafting replies for staff to check.
                </li>
              </ul>
              <p>
                We also record who has which role under the Act. In most projects you are the{" "}
                <strong>deployer</strong>, the business that uses the system. Sometimes you are also
                the <strong>provider</strong>, for example when you sell the system to others under
                your name, which brings more duties. The written classification shapes the design,
                the tests and the records, and you keep it. We do this for clients outside the EU
                too, because the Act can apply wherever a system’s output is used in the EU.
              </p>

              <h2 id="human-approval">3. People approve consequential decisions</h2>
              <p>
                Where a decision has real consequences for a person or for your business, the
                system recommends and a person decides. That covers hiring, credit, pricing, refunds
                above a set amount, legal or medical matters and anything you can’t easily undo.
                The person sees the system’s reasons and sources, and can override it in one step.
              </p>
              <p>
                We agree in writing which actions a system may take on its own and which need
                approval. AI agents that act in other systems, such as sending emails or updating
                records, get the narrowest permissions that let them do their job.
              </p>
              <p>
                Systems that talk to the public say that they are AI, and offer a way to reach a
                person.
              </p>

              <h2 id="testing">4. We test on your real work</h2>
              <p>
                Before we build, we collect real examples from your business, such as past
                documents, calls or questions, with the answers your best people would give. These
                become the test set, and we agree a pass mark with you in writing.
              </p>
              <ul>
                <li>
                  <strong>Before every release:</strong> the full test set runs automatically. A
                  change that makes results worse is caught before it reaches your staff or
                  customers, and it doesn’t go live until it passes.
                </li>
                <li>
                  <strong>Deliberate misuse:</strong> we try to make the system misbehave, for
                  example by asking it to ignore its instructions or reveal data, and fix what we
                  find.
                </li>
                <li>
                  <strong>Fairness:</strong> where a system affects people, we check whether results
                  differ between groups in ways they shouldn’t.
                </li>
                <li>
                  <strong>Against the alternatives:</strong> we compare the system with other
                  models and with a non-AI approach, such as a simple rule, a spreadsheet or your
                  current process. If the simpler option does as well, we tell you, and we recommend
                  it.
                </li>
              </ul>

              <h2 id="records">5. Every decision is recorded</h2>
              <p>
                Each system logs what went in, what came out, which sources it used, which model
                and version answered, and who approved the result where approval is needed. When a
                customer, an auditor or a regulator asks why the system did something, you can show
                them.
              </p>
              <p>
                Logs are kept in your accounts for the period your own rules set. They hold only
                the personal data the record needs, and other personal details are masked.
              </p>

              <h2 id="data">6. How we handle your data</h2>
              <ul>
                <li>
                  <strong>NDA first.</strong> We sign a non-disclosure agreement before you share any
                  data with us, and a data processing agreement wherever personal data is involved.
                </li>
                <li>
                  <strong>Your accounts, your region.</strong> Where you choose, the system runs in
                  your own cloud accounts and in the region you pick, such as the EU or the UK, so
                  your data stays under your control.
                </li>
                <li>
                  <strong>No training on your data.</strong> We don’t use your data to train
                  third-party AI models, and we set up AI providers under business terms that
                  exclude it. We don’t reuse your data for any other client.
                </li>
                <li>
                  <strong>Only what’s needed.</strong> We use the least data that does the job, and
                  remove or mask personal details the system doesn’t need.
                </li>
                <li>
                  <strong>Access on a need-to-know basis.</strong> Only the people working on your
                  project can reach your data, and their access ends when the project does.
                </li>
                <li>
                  <strong>Returned or deleted at the end.</strong> When the engagement ends, we
                  return or delete your data, as the contract sets out.
                </li>
              </ul>
              <p>
                For a project, we act as your processor and follow your instructions. Our{" "}
                <Link href="/privacy">Privacy Policy</Link> covers this website only.
              </p>

              <h2 id="suppliers">7. Choosing models and suppliers</h2>
              <p>
                We choose AI models and suppliers for each project on four tests: how well they do
                on your test set, what they cost to run at your volume, where they process data, and
                how hard they would be to replace. The design document records the options we
                turned down and why.
              </p>
              <p>
                We build systems so the model can be swapped without rebuilding the rest. Suppliers
                change their prices and retire models, and your business shouldn’t be locked to one
                of them. Where data can’t leave your premises, we consider models that run on your
                own servers.
              </p>

              <h2 id="monitoring">8. Monitoring after launch</h2>
              <p>
                AI can get worse while nobody touches it. Your data changes, and suppliers update
                their models. So every system we hand over comes with scheduled checks on:
              </p>
              <ul>
                <li>
                  <strong>Quality:</strong> the test set runs on a schedule, and samples of live
                  results are reviewed.
                </li>
                <li>
                  <strong>Cost:</strong> spend per task and per month, with an alert before a budget
                  is exceeded.
                </li>
                <li>
                  <strong>Drift:</strong> changes in the questions, documents or data coming in that
                  the system wasn’t tested on.
                </li>
              </ul>
              <p>
                Every release can be rolled back to the previous version. Before handover, your team
                makes an update and rolls it back while we watch, so the first time isn’t during a
                problem.
              </p>

              <h2 id="incidents">9. When something goes wrong</h2>
              <p>
                If a system we support produces harmful or wrong results, leaks data or fails, we
                follow the same steps every time:
              </p>
              <ul>
                <li>
                  Contain it: pause the feature or roll back to the last good version.
                </li>
                <li>Tell you within the time agreed in the contract, with what we know so far.</li>
                <li>
                  Find the cause, fix it, and add the failing case to the test set so it can’t pass
                  unnoticed again.
                </li>
                <li>
                  Give you a written report, with the facts you need for any duty to notify a
                  regulator or the people affected.
                </li>
              </ul>

              <h2 id="handover">10. What we hand over</h2>
              <p>
                At the end of a project you own the code and the records, and you can run, change
                or audit the system without us. The handover includes:
              </p>
              <ul>
                <li>the risk classification and the role record from the start of the project;</li>
                <li>the design document, including the options we rejected;</li>
                <li>the test set, the pass mark and the results of every release;</li>
                <li>a description of each model and data source, and what it may not be used for;</li>
                <li>instructions for the staff who use the system and the people who oversee it;</li>
                <li>the monitoring dashboards, alerts and a tested way to roll back updates.</li>
              </ul>

              <h2 id="eu-ai-act">11. EU AI Act timeline</h2>
              <p>
                The EU AI Act entered into force on August 1, 2024 and applies in stages. These dates
                reflect the Digital Omnibus on AI, which moved the high-risk dates later:
              </p>
              <ol className="mt-6 space-y-0 border-l-2 border-[color:var(--color-border-strong)]">
                {timeline.map((t) => (
                  <li key={t.date} className="!mt-0 py-3 pl-5">
                    <p className="!mt-0 font-semibold text-text">{t.date}</p>
                    <p className="!mt-1">{t.what}</p>
                  </li>
                ))}
              </ol>
              <p>
                Source: the European Commission’s{" "}
                <a
                  href="https://ai-act-service-desk.ec.europa.eu/en/ai-act/eu-ai-act-implementation-timeline"
                  rel="noopener noreferrer"
                >
                  AI Act Service Desk
                </a>
                , checked November 29, 2026.
              </p>

              <h2 id="uk-us">12. The UK and the US</h2>
              <p>
                <strong>United Kingdom.</strong> The UK has no single AI law. Existing regulators,
                such as the Information Commission (ICO) for personal data and the Financial Conduct
                Authority for financial services, apply five government principles within their own
                areas: safety, security and robustness; transparency and explainability; fairness;
                accountability and governance; and contestability and redress. UK data protection
                law also limits decisions made about people by automated means alone. The practice
                on this page maps to each of the five principles.
              </p>
              <p>
                <strong>United States.</strong> There is no single federal AI law. Rules come from
                existing consumer, employment and anti-discrimination law, from sector regulators,
                and from a growing number of state laws. As our reference framework, we align our
                practice with the NIST AI Risk Management Framework, a voluntary framework from the
                US National Institute of Standards and Technology. Its four functions match the
                steps above: <strong>Govern</strong> (roles, policies and records),{" "}
                <strong>Map</strong> (the risk classification), <strong>Measure</strong> (testing
                and monitoring) and <strong>Manage</strong> (human approval, rollback and incident
                handling).
              </p>

              <h2 id="limits">13. What this page is not</h2>
              <p>
                {company.name} doesn’t hold an AI certification such as ISO/IEC 42001, and we don’t
                certify systems as compliant with the EU AI Act or any other law. Certificates come
                from accredited auditors, and legal sign-off comes from your legal adviser. What we
                do is build systems that make those reviews straightforward, with the records
                already in place.
              </p>
              <p>
                To have your AI uses mapped against the Act, see{" "}
                <Link href="/services/responsible-ai">AI governance and EU AI Act readiness</Link>.
                To talk about a specific system, <Link href="/contact">send us a short brief</Link>{" "}
                or email <a href={`mailto:${email}`}>{email}</a>.
              </p>
              <p className="!mt-10 text-sm text-muted">Effective {EFFECTIVE}</p>
            </article>
          </div>
        </Container>
      </section>
    </>
  );
}
