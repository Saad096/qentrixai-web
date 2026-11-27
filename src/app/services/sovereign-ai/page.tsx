import Link from "next/link";
import { Check, X } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { CtaBlock } from "@/components/sections/FaqCta";
import { DetailHero } from "@/components/sections/detail/DetailHero";
import { photoPicker } from "@/components/sections/detail/photoPicker";
import {
  FitSection,
  ProblemsSection,
  ProofSection,
  EngagementSection,
  CostSection,
  StackSection,
  FaqSection,
  RelatedSection,
  LastUpdated,
} from "@/components/sections/service/ServiceSections";
import { services } from "@/data/services";
import { caseStudies } from "@/data/caseStudies";
import { products } from "@/data/products";
import { industries } from "@/data/industries";
import { industryDetail } from "@/data/industryDetail";
import { faqs } from "@/data/faqs";
import { SERVICE_PHOTOS, SUPPORT_PHOTOS, CASE_PHOTOS } from "@/data/servicePhotos";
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

const H1 = "On-premise LLM deployment and sovereign AI";

export const metadata = buildMetadata({
  title: "On-premise LLM deployment and sovereign AI",
  path: "/services/sovereign-ai",
  description:
    "Open-weight models served inside your own estate: air-gapped, in your VPC or in an in-country region. Inference stays in your jurisdiction as well as storage.",
});

/** Attributed on the page, because they are other people's research. */
const EVIDENCE = [
  { stat: "83%", line: "treat sovereign AI as at least moderately important to strategy", source: "Deloitte, 2026" },
  { stat: "77%", line: "factor a vendor's country of origin into the purchasing decision", source: "Deloitte, 2026" },
  { stat: "65%", line: "have already restructured cloud strategy under geopolitical pressure", source: "Kyndryl, 2026" },
];

const COMPARE = [
  {
    row: "Where the tokens are processed",
    api: "On the provider's hardware, in whichever region they route to.",
    sov: "On hardware inside the estate and jurisdiction you chose.",
  },
  {
    row: "Network dependency",
    api: "No connection, no answers.",
    sov: "Runs air-gapped and keeps working through an outage.",
  },
  {
    row: "Model ownership",
    api: "Rented access to a model you can't inspect or keep.",
    sov: "Open weights, your fine-tunes and your artifacts, kept after the engagement.",
  },
  {
    row: "Cost shape",
    api: "Per-token and per-seat, growing with use.",
    sov: "Your own hardware or cloud account, sized against real traffic.",
  },
  {
    row: "Audit trail",
    api: "Whatever the provider chooses to expose.",
    sov: "Every prompt, retrieved source and answer logged in your systems.",
  },
  {
    row: "Exit",
    api: "A rewrite, because the model and the orchestration came together.",
    sov: "An exit plan written before the build starts.",
  },
];

const STAGES = [
  {
    title: "Map the jurisdiction before the architecture",
    body: "Which rules apply, which data classes are in scope, and which sub-processors would touch the path. Your security team reviews this document before any model is chosen.",
    tools: ["EU AI Act", "GDPR", "DPDP", "sub-processor map"],
  },
  {
    title: "Choose open weights that fit the hardware",
    body: "Models are tested against your accuracy bar, the licence terms and the GPUs you have or will buy. Quantisation has to pass a quality gate before it ships.",
    tools: ["Llama", "Mistral", "Qwen", "quality-gated quantisation"],
  },
  {
    title: "Serve inference on your own hardware",
    body: "Open-weight models served with vLLM on your GPUs, in your VPC or in an in-country region. Batching and cache reuse are tuned against your own traffic.",
    tools: ["vLLM", "Kubernetes", "continuous batching"],
  },
  {
    title: "Keep retrieval inside the boundary",
    body: "Documents are chunked and embedded on your machines and indexed in your database. Answers cite the passage they came from, so a reviewer can check them.",
    tools: ["local embeddings", "Postgres", "citations"],
  },
  {
    title: "Add guardrails, access control and audit logs",
    body: "Input and output filters, retrieval scoped to the person asking, and a trace for every prompt, source and answer. When a regulator asks for evidence, it's one query away.",
    tools: ["Langfuse", "tenancy isolation", "key management"],
  },
  {
    title: "Operate it, then hand it over",
    body: "Dashboards, drift checks, a rollback path and a runbook, then a supervised handover. The exit plan from stage one is one your team can carry out.",
    tools: ["runbook", "rollback path", "exit plan"],
  },
];

const DEPLOYMENTS = [
  {
    title: "Air-gapped on-premises",
    body: "Models run on servers inside your facility with no route to the public internet. Nothing goes to a third party, and the system keeps answering when the outside network is down.",
    fit: "Regulated data, secure facilities, hospitals",
  },
  {
    title: "Private VPC",
    body: "Deployed into your own AWS, GCP or Azure account. Your cloud team keeps networking, identity and keys, and the model endpoints are never public.",
    fit: "Teams already standardised on one cloud",
  },
  {
    title: "In-country region",
    body: "A managed deployment in a region inside the jurisdiction that governs the data, with every sub-processor in the path named in the contract.",
    fit: "Residency obligations without on-prem hardware",
  },
  {
    title: "Edge devices",
    body: "Models quantised and compiled to run on the device, built offline-first with signed model updates. A dropped connection doesn't stop them.",
    fit: "Cameras, factory lines, field and remote sites",
    href: "/services/edge-ai",
  },
];

/**
 * Running it yourself is where the cost argument is won or lost, so the page
 * says how. Every figure here belongs to somebody else and is attributed.
 * None of them are our results.
 */
const ECONOMICS = [
  {
    title: "KV cache, the biggest single lever",
    body: "Past about 32K tokens the KV cache outgrows the model weights in memory, and past 128K it dominates. Paged attention, prefix caching and INT8 or FP8 cache quantisation make a long-context workload fit on hardware you can buy.",
    note: "Google's TurboQuant reports 3-bit KV at no measured accuracy cost.",
    source: "TurboQuant, March 2026",
  },
  {
    title: "Route by token budget",
    body: "Requests differ in size. Route each one to a right-sized pool by its estimated token budget, and keep the large model for the requests that need it. We size the pools against your traffic.",
    note: "Published pool-routing work reports 17 to 39% GPU reduction at fleet scale.",
    source: "arXiv 2604.09613",
  },
  {
    title: "P99, because that's what users feel",
    body: "Median latency looks fine on every dashboard while the slowest request in twenty loses the user. We budget time-to-first-token and inter-token latency separately, and size the prefill budget against your P99 prompt length.",
    note: "Continuous batching typically buys 3 to 5x throughput on the same hardware.",
    source: "vLLM continuous batching",
  },
  {
    title: "Small typed models where they fit",
    body: "Classification, routing, scoring and extraction are decisions with short answers. A small model returning a typed answer with a calibrated confidence handles them faster and far cheaper than a large one.",
    note: "TypeSafe's Jev quotes 70 to 500ms and $42 per billion input tokens. It's API-only with no open weights, so it can't sit inside an air-gapped boundary. We'll tell you which way that trade falls for you.",
    source: "TypeSafe AI, September 2026",
  },
];

/** Terms a security reviewer asks about first, said once, beside the FAQ. */
const TERMS = [
  {
    title: "An NDA before the first data share",
    body: "We sign NDAs routinely, and we'll sign one before you show us a single document.",
  },
  {
    title: "No training on your data",
    body: "Your documents, images and logs are used for your project. We keep no licence to reuse them or anything derived from them.",
  },
];

/** Questions a security reviewer opens with, four reused verbatim. */
const PAGE_FAQ_SLUGS = [
  "Where does our data live, and who can compel it?",
  "Can you run entirely on-prem or in our VPC?",
  "Who owns the code, the prompts and the fine-tuned weights?",
  "How do we avoid being locked to you, or to one model vendor?",
];

const EXTRA_FAQ = [
  {
    question: "Which open-weight models do you run?",
    answer:
      "We choose per use case, against your accuracy bar, the licence terms and the hardware available. In practice that's usually a Llama, Mistral or Qwen variant served with vLLM. If a hosted model would be better and the data allows it, we'll say so.",
  },
  {
    question: "What hardware do we need?",
    answer:
      "It depends on the model size, the number of concurrent users or video streams, and your latency target. We size it during design and give you the number before you buy anything. Quantisation often moves a workload onto hardware you already have.",
  },
  {
    question: "Who runs it after launch?",
    answer:
      "Your team, ours, or both. The handover includes the runbook, the dashboards and the rollback path either way, so you can change the arrangement later.",
  },
];

/** Template sections (research/keywords-2026.md §4.2). */
const FITS = [
  "Health, financial or personal records with rules on where they may be processed",
  "Documents, research or pricing you won't send to an external API",
  "Sites that must keep answering when the outside network is down",
];
const NOT_FIT = [
  { text: "Your data may legally go to a hosted API and volumes are low. The API will cost less, and we'll say so." },
  { text: "Nobody will operate the hardware after launch.", href: "/services/managed-ai-services", link: "Managed AI services" },
];
const PROBLEMS = [
  {
    q: "We don't want internal documents going to an external API. What are the options?",
    a: "Open-weight models served inside your estate: air-gapped, in your VPC or in an in-country region. Nothing leaves the boundary you choose.",
  },
  {
    q: "Is self-hosting an LLM cheaper than the API?",
    a: "Only when the hardware stays busy. We measure your traffic and show where the break-even sits before you buy anything.",
  },
  {
    q: "Our clients need guarantees that their data stays in the country. Can we give one?",
    a: "Yes, for storage and for processing. Every sub-processor in the request path is named, so the guarantee holds up in a contract.",
  },
  {
    q: "What if a hosted provider changes its terms, its region or its owner?",
    a: "Your workflow runs on your weights and your hardware, with an exit plan written before the build starts.",
  },
];
const COST_DRIVERS = [
  "Model size, and the GPUs it needs at your latency target",
  "Concurrent users or video streams at peak",
  "Air-gapped, private VPC or in-country region",
  "Who operates it after launch",
];
const TOOLS = ["vLLM", "Kubernetes", "Llama", "Mistral", "Qwen", "Postgres", "Langfuse", "Docker"];

const rule = "border-[color:var(--color-border)]";

export default function SovereignAiPage() {
  const pageFaqs = [
    ...PAGE_FAQ_SLUGS.map((q) => faqs.find((f) => f.question === q)).filter(
      (f): f is (typeof faqs)[number] => Boolean(f)
    ),
    ...EXTRA_FAQ,
  ];

  const photos = photoPicker();
  const heroPhoto = photos.pick(SERVICE_PHOTOS["sovereign-ai"]);
  const shipped = caseStudies.find((c) => c.slug === "computer-vision-systems");
  const shippedPhoto = shipped ? photos.pick(CASE_PHOTOS[shipped.slug] ?? []) : undefined;
  const supportPhoto = photos.pick(SUPPORT_PHOTOS);

  const related = ["inference-engineering", "edge-ai", "responsible-ai", "model-training"]
    .map((slug) => services.find((s) => s.slug === slug))
    .filter((s): s is (typeof services)[number] => Boolean(s));
  // Industries whose page names this service, and the products we built there.
  const domains = industries.filter((i) => industryDetail[i.slug]?.services.includes("sovereign-ai"));
  const built = Array.from(new Set(domains.flatMap((d) => d.products ?? [])))
    .map((slug) => products.find((p) => p.slug === slug))
    .filter((p): p is (typeof products)[number] => Boolean(p))
    .slice(0, 3);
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
              { name: "Sovereign AI", path: "/services/sovereign-ai" },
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
          { name: "Sovereign AI" },
        ]}
        title={H1}
        sub="Open-weight models on hardware you control: air-gapped, in your VPC or in an in-country region, so inference stays in your jurisdiction as well as storage."
        photo={heroPhoto}
        secondary={{ label: "See case studies", href: "#work" }}
      />

      <FitSection fits={FITS} notFit={NOT_FIT} ground="base" />

      <ProblemsSection
        intro="Patient records, unreleased research, contracts and engineering drawings come with legal or competitive limits on where they can be processed. A hosted chatbot is the wrong tool for that data, whatever its settings."
        problems={PROBLEMS}
        photo={supportPhoto}
        ground="band"
      >
        {/* Other people's research, attributed on the page. */}
        <dl className={`mt-16 grid grid-cols-1 border-y ${rule} md:grid-cols-3`}>
          {EVIDENCE.map((e, i) => (
            <div
              key={e.stat}
              className={`py-7 md:pr-8 ${i > 0 ? `border-t ${rule} md:border-l md:border-t-0 md:pl-8` : ""}`}
            >
              <dt className="sr-only">{e.line}</dt>
              <dd>
                <span className="font-data block font-display text-3xl font-semibold text-text">{e.stat}</span>
                <span className="mt-2 block text-base text-text-2">{e.line}</span>
                <span className="mt-3 block text-sm text-muted">{e.source}</span>
              </dd>
            </div>
          ))}
        </dl>
      </ProblemsSection>

      <Section
        ground="base"
        heading="What we build"
        lede="Most sovereign projects are retrieval systems: an open model that reads your documents at question time and cites where each answer came from. Every stage runs on hardware you control."
      >
        {/* Six stages in order, so they carry numbers. */}
        <ol className="mt-12 grid gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {STAGES.map((st, i) => (
            <li key={st.title} className="border-t-2 border-[color:var(--color-border-strong)] pt-6">
              <span className="font-data text-sm font-semibold text-link">Step {i + 1}</span>
              <h3 className="mt-2 text-xl text-text">{st.title}</h3>
              <p className="mt-3 text-base text-text-2">{st.body}</p>
              <p className="mt-4 text-sm text-muted">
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
            Read how we build retrieval
          </Link>
        </p>
      </Section>

      <Section
        ground="band"
        heading="Where it can run, and how that differs from an API"
        lede="The right option depends on your rules, your latency target and who will operate it. Teams often mix them: train in a private cloud, serve on-premises or at the edge."
      >
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {DEPLOYMENTS.map(({ title, body, fit, href }) => (
            <li key={title} className="flex flex-col rounded-lg bg-bg p-7 shadow-1">
              <h3 className="text-xl text-text">{title}</h3>
              <p className="mt-3 text-base text-text-2">{body}</p>
              <p className="mt-4 text-sm text-muted">
                <span className="text-text-2">Good fit: </span>
                {fit}
              </p>
              {href && (
                <Link
                  href={href}
                  className="mt-auto inline-flex min-h-[44px] items-center pt-3 text-base font-semibold text-link underline underline-offset-4 hover:no-underline"
                >
                  Read about edge AI
                </Link>
              )}
            </li>
          ))}
        </ul>

        {/* The table scrolls sideways below ~720px; tabIndex makes the
            scroll container reachable from the keyboard. */}
        <div
          className="mt-14 overflow-x-auto rounded-lg bg-bg p-2 shadow-1 md:p-6"
          tabIndex={0}
          role="region"
          aria-label="Public AI API compared with a sovereign deployment"
        >
          <table className="w-full min-w-[720px] border-collapse text-left">
            <caption className="sr-only">
              Public AI API compared with a sovereign deployment across six dimensions
            </caption>
            <thead>
              <tr>
                <th scope="col" className="w-[22%] px-4 py-4">
                  <span className="sr-only">Dimension</span>
                </th>
                <th scope="col" className="w-[39%] px-4 py-4 text-base font-semibold text-muted">
                  Public AI API
                </th>
                <th scope="col" className="w-[39%] px-4 py-4 text-base font-semibold text-text">
                  Sovereign deployment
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
      </Section>

      <ProofSection
        cases={shipped ? [{ study: shipped, photo: shippedPhoto }] : []}
        products={built}
        ground="base"
        lede="One shipped system is sovereign-shaped: biometrics that never leave the device. The products are internal showcases from the industries where private deployment matters, not for sale."
      />

      <EngagementSection ground="band" />

      <CostSection drivers={COST_DRIVERS} ground="base">
        <h3 className="mt-16 text-xl text-text">What decides whether owning the hardware pays</h3>
        <p className="mt-2 max-w-measure text-base text-text-2">
          Four serving levers, each with the published work behind it. None of these figures are our
          results.
        </p>
        <ul className={`mt-6 grid grid-cols-1 border-t ${rule} md:grid-cols-2 md:gap-x-12`}>
          {ECONOMICS.map(({ title, body, note, source }) => (
            <li key={title} className={`border-b ${rule} py-7`}>
              <h4 className="text-lg text-text">{title}</h4>
              <p className="mt-2 max-w-measure text-base text-text-2">{body}</p>
              <p className="mt-4 max-w-measure text-base text-text">{note}</p>
              <p className="mt-1 text-sm text-muted">Source: {source}</p>
            </li>
          ))}
        </ul>
        <p className="mt-8">
          <Link
            href="/services/inference-engineering"
            className="inline-flex min-h-[44px] items-center text-base font-semibold text-link underline underline-offset-4 hover:no-underline"
          >
            Read how we cut inference cost
          </Link>
        </p>
      </CostSection>

      <StackSection tools={TOOLS} ground="band" />

      <FaqSection
        heading="What do security teams ask?"
        faqs={pageFaqs}
        ground="base"
        aside={
          <>
            <p className="mt-5 max-w-measure text-md text-text-2">
              We answer architecture and data-handling questions before anyone signs anything.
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
        industries={domains.slice(0, 5).map((d) => ({ slug: d.slug, name: d.name, photo: photos.pick([`ind-${d.slug}`]) }))}
        insights={reading}
        ground="band"
      />

      <CtaBlock />
      <LastUpdated />
    </>
  );
}
