import Link from "next/link";
import { Check, Plus, X } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { CtaBlock, CLOSING } from "@/components/sections/FaqCta";
import { DetailHero } from "@/components/sections/detail/DetailHero";
import { photoPicker } from "@/components/sections/detail/photoPicker";
import {
  FitSection,
  ProblemsSection,
  ProofSection,
  CostSection,
  FaqSection,
  RelatedSection,
  LastUpdated,
} from "@/components/sections/service/ServiceSections";
import { services } from "@/data/services";
import { caseStudies } from "@/data/caseStudies";
import { industries } from "@/data/industries";
import { industryDetail } from "@/data/industryDetail";
import { faqs } from "@/data/faqs";
import { SERVICE_PHOTOS } from "@/data/servicePhotos";
import { allInsights } from "@/lib/insights";
import { buildMetadata, serviceJsonLd, breadcrumbJsonLd, faqJsonLd } from "@/lib/seo";

/**
 * Sovereign AI gets a hand-built page instead of the /services/[slug]
 * template. A static route wins over the dynamic one in the App Router, so
 * this file takes over /services/sovereign-ai; the record in services.ts
 * still feeds the menu, the /services index and the JSON-LD below.
 *
 * Each point is made once. The hero lede is the service description from
 * services.ts (storage versus inference residency), ownership and exit live
 * in the comparison table and the FAQ, and the NDA and no-training terms sit
 * beside the FAQ. The one shipped system quoted here is quoted in the case
 * study's own words, with no figures it doesn't already carry.
 */
const service = services.find((s) => s.slug === "sovereign-ai")!;

const H1 = "Private AI that keeps your data in your hands";

export const metadata = buildMetadata({
  title: "Private AI on Your Own Servers or EU Cloud",
  path: "/services/sovereign-ai",
  description:
    "AI that runs on your servers or in an EU or UK cloud region, so your data never trains anyone's model. For firms with GDPR or client-secrecy duties.",
});

/**
 * Attributed on the page, because they are other people's research. Only
 * figures from docs/research-2026-11.md §B (decision 16); the earlier
 * Deloitte and Kyndryl figures weren't in that set and were removed.
 */
const EVIDENCE = [
  {
    stat: "61%",
    line: "of German firms that considered AI but don't use it name data-protection concerns",
    source: "Destatis, 2026",
  },
  {
    stat: "60%",
    line: "of the same firms name unclear legal consequences",
    source: "Destatis, 2026",
  },
  {
    stat: "53%",
    line: "of German companies rank legal uncertainty among the biggest barriers to AI",
    source: "Bitkom, 2025",
  },
];

const COMPARE = [
  {
    row: "Where your questions are processed",
    api: "On the supplier's servers, in whichever region they choose.",
    sov: "On servers in the place and the country you chose.",
  },
  {
    row: "If the internet goes down",
    api: "It stops answering until the connection is back.",
    sov: "It keeps working, because it runs on your own network.",
  },
  {
    row: "Who owns the model",
    api: "You rent access to a model you can't inspect or keep.",
    sov: "An openly licensed model, plus any tuning on your data, yours to keep.",
  },
  {
    row: "How the cost grows",
    api: "Per question or per user, rising as use grows.",
    sov: "Your own servers or cloud account, sized to your real workload.",
  },
  {
    row: "Record of use",
    api: "Whatever the supplier chooses to show you.",
    sov: "Every question, source and answer logged in your own systems.",
  },
  {
    row: "Leaving",
    api: "Usually a rebuild, because the model and the software came as one.",
    sov: "A written exit plan, agreed before the build starts.",
  },
];

const STAGES = [
  {
    title: "Agree the rules before the design",
    body: "Which laws apply, which kinds of data are involved, and which outside companies would handle any of it. Your data-protection or IT lead reviews this before any AI model is chosen.",
    tools: ["EU AI Act", "GDPR", "UK GDPR", "list of outside processors"],
  },
  {
    title: "Choose a model that fits your hardware",
    body: "We test openly licensed models against the accuracy you need, their license terms and the servers you have or plan to buy. A compressed version goes live only if it passes the same quality checks.",
    tools: ["Llama", "Mistral", "Qwen"],
  },
  {
    title: "Run it on servers you control",
    body: "The model runs on your own servers, in your own cloud account or in a cloud region inside your country, tuned to your real workload.",
    tools: ["vLLM", "Kubernetes"],
  },
  {
    title: "Keep your documents inside",
    body: "Your documents are prepared and indexed on your own machines. Every answer shows the passage it came from, so a reviewer can check it.",
    tools: ["Postgres", "source citations"],
  },
  {
    title: "Add access rules and an audit log",
    body: "Staff only get answers from documents they're allowed to see, and every question, source and answer is logged. When an auditor asks for evidence, you can produce it.",
    tools: ["Langfuse", "access control", "key management"],
  },
  {
    title: "Run it, then hand it over",
    body: "Monitoring, a way to undo any update and written operating instructions, then a supervised handover. The exit plan from step one is one your own team can carry out.",
    tools: ["operating instructions", "monitoring", "exit plan"],
  },
];

const DEPLOYMENTS = [
  {
    title: "On your premises, cut off from the internet",
    body: "The AI runs on servers inside your building with no route to the public internet. Nothing goes to an outside company, and it keeps answering when the outside network is down.",
    fit: "Regulated data, secure sites, hospitals",
  },
  {
    title: "In your own cloud account",
    body: "Set up in your own AWS, Google Cloud or Azure account. Your IT team keeps control of access and keys, and the AI is never reachable from the public internet.",
    fit: "Firms already using one cloud provider",
  },
  {
    title: "In a cloud region in your country",
    body: "Hosted in a data center inside the country whose rules govern the data, with every outside company in the chain named in the contract.",
    fit: "Rules on where data is kept, without buying servers",
  },
  {
    title: "On devices at your sites",
    body: "The AI runs on the device itself, works without an internet connection and receives signed updates. A dropped connection doesn't stop it.",
    fit: "Cameras, factory lines and remote sites",
    href: "/services/edge-ai",
  },
];

/* The "serving levers" block (KV cache, P99, token-budget routing) was
 * removed in the copy rewrite of 2026-11-28: engineering detail with
 * third-party figures outside docs/research-2026-11.md §B, aimed at the
 * wrong reader. The inference-engineering page covers the subject. */

/** Terms a security reviewer asks about first, said once, beside the FAQ. */
const TERMS = [
  {
    title: "An NDA before you share any data",
    body: "We'll sign an NDA before you show us a single document.",
  },
  {
    title: "No training on your data",
    body: "Your documents, images and records are used for your project only. We keep no right to reuse them or anything made from them.",
  },
];

/** Questions a data-protection or IT lead opens with, four reused verbatim
    from src/data/faqs.ts (matched on the question text). */
const PAGE_FAQ_SLUGS = [
  "Where is our data processed, and who can see it?",
  "Can it run on our own servers?",
  "Who owns what you build?",
  "How do we avoid being locked in to you, or to one AI supplier?",
];

const EXTRA_FAQ = [
  {
    question: "Which AI models do you run?",
    answer:
      "We choose for each use, against the accuracy you need, the license terms and the hardware available. In practice that's usually a model from the Llama, Mistral or Qwen families. If a hosted model would serve you better and your data rules allow it, we'll say so.",
  },
  {
    question: "What hardware do we need?",
    answer:
      "It depends on the size of the model, how many people or cameras use it at once, and how fast answers must come back. We size it during design and give you the figure before you buy anything. A compressed model often runs on hardware you already have.",
  },
  {
    question: "Who runs it after launch?",
    answer:
      "Your team, ours, or both. Either way the handover includes the written operating instructions, the monitoring and a way to undo any update, so you can change the arrangement later.",
  },
];

/** Template sections (research/keywords-2026.md §4.2). */
const FITS = [
  "Health, financial or personal records with rules on where they may be processed",
  "Documents, research or pricing you won't send to an outside AI service",
  "Sites that must keep answering when the outside network is down",
];
const NOT_FIT = [
  { text: "Your data may legally go to a public AI service and your volumes are low. That will cost less, and we'll say so." },
  { text: "Nobody will look after the servers after launch.", href: "/services/managed-ai-services", link: "See our managed support" },
];
const PROBLEMS = [
  {
    q: "We don't want internal documents going to an outside AI service. What are the options?",
    a: "An openly licensed AI model running where you choose: on your premises, in your own cloud account or in a cloud region in your country. Nothing leaves that boundary.",
  },
  {
    q: "Is running our own AI cheaper than paying per use?",
    a: "Only when the servers stay busy. We measure your real workload and show where the break-even point sits before you buy anything.",
  },
  {
    q: "Our clients need guarantees that their data stays in the country. Can we give one?",
    a: "Yes, for where it's stored and where it's processed. Every outside company in the chain is named, so the promise holds up in a contract.",
  },
  {
    q: "What if a hosted provider changes its terms, its region or its owner?",
    a: "Your system runs on your own model and your own servers, with an exit plan written before the build starts.",
  },
];
const COST_DRIVERS = [
  "The size of the model, and the servers it needs to answer fast enough",
  "How many people or cameras use it at the busiest time",
  "Your premises, your own cloud account or a cloud region in your country",
  "Who looks after it after launch",
];

const rule = "border-[color:var(--color-border)]";

export default function SovereignAiPage() {
  const pageFaqs = [
    ...PAGE_FAQ_SLUGS.map((q) => faqs.find((f) => f.question === q)).filter(
      (f): f is (typeof faqs)[number] => Boolean(f)
    ),
    ...EXTRA_FAQ,
  ];

  /* One photo, in the hero (review round 2, defect 3). */
  const photos = photoPicker();
  const heroPhoto = photos.pick(SERVICE_PHOTOS["sovereign-ai"]);
  const shipped = caseStudies.find((c) => c.slug === "computer-vision-systems");

  const related = ["inference-engineering", "edge-ai", "responsible-ai", "model-training"]
    .map((slug) => services.find((s) => s.slug === slug))
    .filter((s): s is (typeof services)[number] => Boolean(s));
  // Industries whose page names this service.
  const domains = industries.filter((i) => industryDetail[i.slug]?.services.includes("sovereign-ai"));
  const reading = allInsights()
    .filter((p) => p.external && p.scene === "sovereign-ai")
    .slice(0, 4);

  return (
    <>
      <script
        id="ld-service"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            serviceJsonLd({
              title: H1,
              description: service.description,
              slug: "sovereign-ai",
              group: service.group,
            })
          ),
        }}
      />
      <script
        id="ld-breadcrumb"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Services", path: "/services" },
              { name: "Private AI", path: "/services/sovereign-ai" },
            ])
          ),
        }}
      />
      <script
        id="ld-faq-sovereign"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(pageFaqs)) }}
      />

      <DetailHero
        trail={[
          { name: "Home", href: "/" },
          { name: "Services", href: "/services" },
          { name: "Private AI" },
        ]}
        title={H1}
        sub="AI that runs on servers you control: on your premises, in your own cloud account or in a cloud region in your country. Your documents, and the questions staff ask about them, stay where your rules say they must."
        photo={heroPhoto}
        secondary={{ label: "See the client work", href: "#work" }}
      />

      <FitSection fits={FITS} notFit={NOT_FIT} ground="base" />

      <ProblemsSection
        intro="Patient records, unreleased research, contracts and engineering drawings come with legal or competitive limits on where they can be processed. A hosted chatbot is the wrong tool for that data, whatever its settings."
        problems={PROBLEMS}
        ground="band"
      >
        {/* Other people's research, attributed on the page. */}
        <dl className={`mt-10 grid grid-cols-1 border-y ${rule} md:mt-16 md:grid-cols-3`}>
          {EVIDENCE.map((e, i) => (
            <div
              key={e.stat}
              className={`py-5 md:py-7 md:pr-8 ${i > 0 ? `border-t ${rule} md:border-l md:border-t-0 md:pl-8` : ""}`}
            >
              <dt className="sr-only">{e.line}</dt>
              {/* Figure beside its line on a phone, above it from md. */}
              <dd className="flex items-baseline gap-4 md:block">
                <span className="font-data block w-[4.5rem] shrink-0 font-display text-2xl font-semibold text-text md:w-auto md:text-3xl">{e.stat}</span>
                <span className="block">
                  {/* The term above already says this to a screen reader, so
                      the visible copy is hidden from it (round 2, defect 21). */}
                  <span aria-hidden="true" className="block text-base text-text-2 md:mt-2">{e.line}</span>
                  <span className="mt-1 block text-sm text-muted md:mt-3">{e.source}</span>
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </ProblemsSection>

      <Section
        ground="base"
        heading="What we build"
        lede="Most private AI projects are document search: an openly licensed model reads your documents when a question is asked and shows where each answer came from. Every step runs on hardware you control."
      >
        {/* Six stages in order, so they carry numbers. */}
        <ol className="mt-10 grid gap-x-8 gap-y-7 md:mt-12 md:grid-cols-2 md:gap-y-10 lg:grid-cols-3">
          {STAGES.map((st, i) => (
            <li key={st.title} className="border-t-2 border-[color:var(--color-border-strong)] pt-4 md:pt-6">
              <span className="font-data text-sm font-semibold text-link">Step {i + 1}</span>
              <h3 className="mt-2 text-xl text-text">{st.title}</h3>
              <p className="mt-3 text-base text-text-2">{st.body}</p>
              <p className="mt-4 hidden text-sm text-muted md:block">
                <span className="text-text-2">Uses </span>
                {st.tools.join(", ")}
              </p>
            </li>
          ))}
        </ol>
        <p className="mt-10">
          <Link
            href="/services/rag-enterprise-search"
            className="inline-flex min-h-[44px] items-center text-base font-semibold text-link underline underline-offset-4 hover:no-underline"
          >
            How AI search over your documents works
          </Link>
        </p>
      </Section>

      {/* One block (review round 2, defect 9): the four places it can run as
          a compact list, then the comparison with a public AI service. The
          table needs about 720px, so below md the same six rows are a
          stacked list behind a disclosure. */}
      <Section
        ground="band"
        heading="Where it can run, and how that differs from a public AI service"
        lede="The right option depends on your rules, how fast answers must come back and who will look after it. Firms often mix them, for example tuning in a private cloud and running on their own premises."
      >
        <ul className={`mt-10 grid border-t ${rule} md:grid-cols-2 md:gap-x-10`}>
          {DEPLOYMENTS.map(({ title, body, fit, href }) => (
            <li key={title} className={`border-b ${rule} py-5 md:py-6`}>
              <h3 className="text-xl text-text">{title}</h3>
              <p className="mt-2 text-base text-text-2">{body}</p>
              <p className="mt-2 text-sm text-muted">
                <span className="text-text-2">Good fit: </span>
                {fit}
                {href && (
                  <>
                    {". "}
                    <Link
                      href={href}
                      className="font-semibold text-link underline underline-offset-4 hover:no-underline"
                    >
                      Read about edge AI
                    </Link>
                  </>
                )}
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-12 hidden rounded-lg bg-bg p-6 shadow-1 md:block">
          <table className="w-full border-collapse text-left">
            <caption className="sr-only">
              Public AI service compared with private AI on your servers, on six points
            </caption>
            <thead>
              <tr>
                <th scope="col" className="w-[22%] px-4 py-4">
                  <span className="sr-only">Dimension</span>
                </th>
                <th scope="col" className="w-[39%] px-4 py-4 text-base font-semibold text-muted">
                  Public AI service
                </th>
                <th scope="col" className="w-[39%] px-4 py-4 text-base font-semibold text-text">
                  Private AI on your servers
                </th>
              </tr>
            </thead>
            <tbody>
              {COMPARE.map((r) => (
                <tr key={r.row} className={`border-t ${rule} align-top`}>
                  <th scope="row" className="px-4 py-5 text-base font-semibold text-text">
                    {r.row}
                  </th>
                  <td className="px-4 py-5 text-base text-muted">
                    <span className="flex gap-2.5">
                      <X aria-hidden className="mt-1 size-4 shrink-0 text-muted" />
                      {r.api}
                    </span>
                  </td>
                  <td className="px-4 py-5 text-base text-text">
                    <span className="flex gap-2.5">
                      <Check aria-hidden className="mt-1 size-4 shrink-0 text-link" />
                      {r.sov}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <details className="group mt-8 rounded-lg bg-bg shadow-1 md:hidden">
          <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 px-5 py-3 text-base font-semibold text-text marker:content-none [&::-webkit-details-marker]:hidden">
            Compare with a public AI service, point by point
            <Plus
              aria-hidden="true"
              className="size-5 shrink-0 text-muted transition-transform duration-[var(--motion-fast)] group-open:rotate-45 motion-reduce:transition-none"
            />
          </summary>
          <dl className="px-5 pb-2">
            {COMPARE.map((r) => (
              <div key={r.row} className={`border-t ${rule} py-4`}>
                <dt className="text-base font-semibold text-text">{r.row}</dt>
                <dd className="mt-2 text-sm text-muted">
                  <span className="font-semibold text-text-2">Public AI service: </span>
                  {r.api}
                </dd>
                <dd className="mt-1 text-sm text-text">
                  <span className="font-semibold">Private AI: </span>
                  {r.sov}
                </dd>
              </div>
            ))}
          </dl>
        </details>
      </Section>

      {/* The one client system that works this way. The prototypes that
          used to sit beside it came from the same sectors but don't run
          privately, so they weren't evidence for this page. */}
      <ProofSection
        cases={shipped ? [{ study: shipped }] : []}
        products={[]}
        ground="base"
        heading="Where we've done this for a client"
        lede="Face recognition that runs on the device at each site, so no readable face data leaves it. The client's name stays private under our contract."
      />

      {/* "Owning the servers pays only when they stay busy" is answered
          once, under the buyer questions above. */}
      <CostSection drivers={COST_DRIVERS} ground="band">
        <p className="mt-8">
          <Link
            href="/services/inference-engineering"
            className="inline-flex min-h-[44px] items-center text-base font-semibold text-link underline underline-offset-4 hover:no-underline"
          >
            How we lower the running cost of AI
          </Link>
        </p>
      </CostSection>

      <FaqSection
        heading="What do data-protection and IT leads ask?"
        faqs={pageFaqs}
        ground="base"
        aside={
          <>
            <p className="mt-5 max-w-measure text-md text-text-2">
              We answer questions about where your data goes, and how it&rsquo;s handled, before
              anyone signs anything.
            </p>
            <dl className={`mt-8 max-w-measure border-t ${rule}`}>
              {TERMS.map((t) => (
                <div key={t.title} className={`border-b ${rule} py-4`}>
                  <dt className="text-base font-semibold text-text">{t.title}</dt>
                  <dd className="mt-1 text-base text-text-2">{t.body}</dd>
                </div>
              ))}
            </dl>
          </>
        }
      />

      <RelatedSection
        services={related}
        industries={domains.slice(0, 5).map((d) => ({ slug: d.slug, name: d.name }))}
        insights={reading}
        ground="band"
      />

      <CtaBlock {...CLOSING.service} />
      <LastUpdated />
    </>
  );
}
