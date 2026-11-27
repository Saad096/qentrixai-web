import Link from "next/link";
import { Check, X } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { SovereignBoundary } from "@/components/art/SovereignBoundary";
import { services } from "@/data/services";
import { caseStudies } from "@/data/caseStudies";
import { products } from "@/data/products";
import { industries } from "@/data/industries";
import { industryDetail } from "@/data/industryDetail";
import { faqs } from "@/data/faqs";
import { PRIMARY_CTA } from "@/data/navigation";
import { buildMetadata, serviceJsonLd, breadcrumbJsonLd, faqJsonLd } from "@/lib/seo";
import { SectionCta } from "@/components/ui/SectionCta";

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

export const metadata = buildMetadata({
  title: "Sovereign AI: private models on infrastructure you own",
  path: "/services/sovereign-ai",
  description:
    "Open-weight models served inside your own estate: air-gapped, in your VPC or in an in-country region. Inference stays in your jurisdiction as well as storage.",
});

const WHY = [
  {
    title: "Regulated data",
    body: "Health, financial and personal records carry rules about where they're stored and who may process them.",
  },
  {
    title: "Proprietary knowledge",
    body: "Pricing models, research and internal reports are the material a competitor would most like to read.",
  },
  {
    title: "Disconnected sites",
    body: "Factories, hospitals and field sites can't make a system's availability depend on a link to a model provider.",
  },
  {
    title: "Jurisdiction risk",
    body: "A hosted platform can change its terms, its region or its owner. Your workflow then sits on someone else's roadmap.",
  },
];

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

const rule = "border-[color:var(--color-border)]";

export default function SovereignAiPage() {
  /* Grounds alternate in render order, so inserting a section can't put two
     of the same next to each other. */
  let groundIndex = 0;
  const nextGround = (): "band" | "base" => (groundIndex++ % 2 === 0 ? "band" : "base");

  const pageFaqs = [
    ...PAGE_FAQ_SLUGS.map((q) => faqs.find((f) => f.question === q)!),
    ...EXTRA_FAQ,
  ];
  const shipped = caseStudies.find((c) => c.slug === "computer-vision-systems")!;

  const related = ["inference-engineering", "edge-ai", "responsible-ai"]
    .map((slug) => services.find((s) => s.slug === slug))
    .filter((s): s is (typeof services)[number] => Boolean(s));
  // Industries whose page names this service, and the products we built there.
  const domains = industries.filter((i) => industryDetail[i.slug]?.services.includes("sovereign-ai"));
  const built = Array.from(new Set(domains.flatMap((d) => d.products ?? [])))
    .map((slug) => products.find((p) => p.slug === slug))
    .filter((p): p is (typeof products)[number] => Boolean(p));

  return (
    <>
      <script
        id="ld-service"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            serviceJsonLd({
              title: "Sovereign AI",
              description: service.description,
              slug: "sovereign-ai",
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

      {/* Hero: the answer on the left, the boundary drawn on the right. */}
      <section className="py-16 md:py-24">
        <Container>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <Breadcrumb
                trail={[
                  { name: "Home", href: "/" },
                  { name: "Services", href: "/services" },
                  { name: "Sovereign AI" },
                ]}
              />
              <p className="mt-6 text-sm text-text-2">For regulated and IP-sensitive teams</p>
              <h1 className="mt-2 max-w-[18ch] text-hero text-text">
                Sovereign AI: private models on infrastructure you own
              </h1>
              <p className="mt-7 max-w-measure text-md text-text-2">{service.description}</p>
              <p className="mt-4 max-w-measure text-md text-text-2">
                We build on open-weight models and deploy them air-gapped, inside your VPC or in an
                in-country region.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button href={PRIMARY_CTA.href} size="lg">
                  Book a private AI assessment
                </Button>
                <Button href={`/case-studies/${shipped.slug}`} size="lg" variant="secondary">
                  See the case study
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <SovereignBoundary />
            </div>
          </div>
        </Container>
      </section>

      <Section ground={nextGround()}>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5" data-reveal>
            <h2 className="text-3xl text-text">Why run AI privately?</h2>
            <p className="mt-6 max-w-measure text-md text-text-2">
              Patient records, unreleased research, contracts and engineering drawings come with
              legal or competitive limits on where they can be processed. A hosted chatbot is the
              wrong tool for that data, whatever its settings.
            </p>
          </div>

          <ul className={`grid border-t ${rule} sm:grid-cols-2 sm:gap-x-10 lg:col-span-7`}>
            {WHY.map(({ title, body }) => (
              <li key={title} className={`border-b ${rule} py-6`}>
                <h3 className="text-lg text-text">{title}</h3>
                <p className="mt-2 text-base text-text-2">{body}</p>
              </li>
            ))}
          </ul>
        </div>

        <dl className={`mt-14 grid grid-cols-1 border-y ${rule} md:grid-cols-3`}>
          {EVIDENCE.map((e, i) => (
            <div
              key={e.stat}
              className={`py-7 md:pr-8 ${i > 0 ? `border-t ${rule} md:border-l md:border-t-0 md:pl-8` : ""}`}
            >
              <dt className="sr-only">{e.line}</dt>
              <dd>
                <span className="font-data block text-3xl text-text">{e.stat}</span>
                <span className="mt-2 block text-base text-text-2">{e.line}</span>
                <span className="mt-3 block text-sm text-muted">{e.source}</span>
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section heading="How is it different from a public AI API?" ground={nextGround()}>
        {/* The table scrolls sideways below ~720px, and a scroll container
            with no focusable child is unreachable from the keyboard. tabIndex
            makes it a stop; the role and label say what the stop is. */}
        <div
          className="mt-10 overflow-x-auto"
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
                <th scope="col" className="w-[22%] py-4 pr-6">
                  <span className="sr-only">Dimension</span>
                </th>
                <th scope="col" className="w-[39%] py-4 pr-6 text-base font-semibold text-muted">
                  Public AI API
                </th>
                <th scope="col" className="w-[39%] py-4 text-base font-semibold text-text">
                  Sovereign deployment
                </th>
              </tr>
            </thead>
            <tbody>
              {COMPARE.map((r) => (
                <tr key={r.row} className={`border-t ${rule} align-top`}>
                  <th scope="row" className="py-5 pr-6 text-base font-semibold text-text">
                    {r.row}
                  </th>
                  <td className="py-5 pr-6 text-base text-muted">
                    <span className="flex gap-2.5">
                      <X aria-hidden className="mt-1 size-4 shrink-0 text-muted" />
                      {r.api}
                    </span>
                  </td>
                  <td className="py-5 text-base text-text">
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

      <Section ground={nextGround()}>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28" data-reveal>
              <h2 className="text-3xl text-text">How does a private deployment run?</h2>
              <p className="mt-6 max-w-measure text-md text-text-2">
                Most sovereign projects are retrieval systems: an open model that reads your
                documents at question time and cites where each answer came from. Every stage runs
                on hardware you control.
              </p>
              <p className="mt-6">
                <Link
                  href="/services/rag-enterprise-search"
                  className="inline-flex min-h-[44px] items-center text-base font-semibold text-link underline-offset-4 hover:underline"
                >
                  Read how we build retrieval
                </Link>
              </p>
            </div>
          </div>

          {/* Six stages in order, so they carry numbers. */}
          <ol className="lg:col-span-7">
            {STAGES.map((s, i) => (
              <li
                key={s.title}
                className={`grid grid-cols-[2.5rem_1fr] gap-x-4 border-t ${rule} py-6 first:border-t-0 first:pt-0`}
              >
                <span className="font-data text-sm text-muted">{i + 1}</span>
                <div>
                  <h3 className="text-lg text-text">{s.title}</h3>
                  <p className="mt-2 max-w-measure text-base text-text-2">{s.body}</p>
                  <p className="mt-3 text-sm text-muted">
                    <span className="text-text-2">Uses </span>
                    {s.tools.join(", ")}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section
        heading="Where can it run?"
        lede="The right option depends on your rules, your latency target and who will operate it. Teams often mix them: train in a private cloud, serve on-premises or at the edge."
        ground={nextGround()}
      >
        <ul className={`mt-10 grid grid-cols-1 border-t ${rule} sm:grid-cols-2 sm:gap-x-10 xl:grid-cols-4`}>
          {DEPLOYMENTS.map(({ title, body, fit, href }) => (
            <li key={title} className={`flex flex-col border-b ${rule} py-6 xl:border-b-0`}>
              <h3 className="text-lg text-text">{title}</h3>
              <p className="mt-2 text-base text-text-2">{body}</p>
              <p className="mt-4 text-sm text-muted">
                <span className="text-text-2">Good fit: </span>
                {fit}
              </p>
              {href && (
                <Link
                  href={href}
                  className="mt-2 inline-flex min-h-[44px] items-center text-base font-semibold text-link underline-offset-4 hover:underline"
                >
                  Read about edge deployment
                </Link>
              )}
            </li>
          ))}
        </ul>
      </Section>

      <Section
        heading="What does it cost to run?"
        lede="Owning the hardware only pays if the serving layer is engineered. These four levers decide whether it does, each with the published work behind it."
        ground={nextGround()}
      >
        <ul className={`mt-10 grid grid-cols-1 border-t ${rule} md:grid-cols-2 md:gap-x-12`}>
          {ECONOMICS.map(({ title, body, note, source }) => (
            <li key={title} className={`border-b ${rule} py-7`}>
              <h3 className="text-lg text-text">{title}</h3>
              <p className="mt-2 max-w-measure text-base text-text-2">{body}</p>
              <p className="mt-4 max-w-measure text-base text-text">{note}</p>
              <p className="mt-1 text-sm text-muted">Source: {source}</p>
            </li>
          ))}
        </ul>

        <SectionCta href="/services/inference-engineering">
          Read how we cut inference cost
        </SectionCta>
      </Section>

      {/* One case study, because one is how many shipped systems are
          sovereign-shaped. The wording is the case study's own. */}
      <Section heading="What private AI have we shipped?" ground={nextGround()}>
        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <p className="text-sm text-muted">{shipped.category}</p>
            <h3 className="mt-2 text-xl text-text">
              <Link
                href={`/case-studies/${shipped.slug}`}
                className="underline-offset-4 hover:text-link hover:underline"
              >
                {shipped.title}
              </Link>
            </h3>
            <dl className={`mt-6 max-w-measure border-t ${rule}`}>
              {[
                ["The constraint", shipped.problem],
                ["What we built", shipped.solution],
                ["The result", shipped.outcome],
              ].map(([k, v]) => (
                <div key={k} className={`border-b ${rule} py-4`}>
                  <dt className="text-sm font-semibold text-text-2">{k}</dt>
                  <dd className="mt-1 text-base text-text">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8">
              <Button href={`/case-studies/${shipped.slug}`} variant="secondary">
                See the case study
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <h3 className="text-lg text-text">What it runs on</h3>
            <p className="mt-3 max-w-measure text-base text-text-2">{shipped.stack.join(", ")}</p>
            <p className="mt-4 max-w-measure text-sm text-muted">
              No hosted model API appears in that stack.
            </p>
          </div>
        </div>
      </Section>

      <Section ground={nextGround()}>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5" data-reveal>
            <h2 className="text-3xl text-text">What do security teams ask?</h2>
            <p className="mt-5 max-w-measure text-md text-text-2">
              We answer architecture and data-handling questions before anyone signs anything. If a
              reviewer needs something that isn&rsquo;t here, bring it to the call.
            </p>
            <dl className={`mt-8 max-w-measure border-t ${rule}`}>
              {TERMS.map((t) => (
                <div key={t.title} className={`border-b ${rule} py-4`}>
                  <dt className="text-base font-semibold text-text">{t.title}</dt>
                  <dd className="mt-1 text-base text-text-2">{t.body}</dd>
                </div>
              ))}
            </dl>
          </div>

          <ul className="lg:col-span-7">
            {pageFaqs.map((faq) => (
              <li key={faq.question} className={`border-t ${rule} last:border-b`}>
                <details className="group">
                  <summary className="flex min-h-[60px] cursor-pointer list-none items-center justify-between gap-6 py-4 text-md font-semibold text-text marker:content-none [&::-webkit-details-marker]:hidden">
                    {faq.question}
                    <span aria-hidden className="shrink-0 text-lg text-muted group-open:hidden">
                      +
                    </span>
                    <span aria-hidden className="hidden shrink-0 text-lg text-muted group-open:block">
                      &minus;
                    </span>
                  </summary>
                  <p className="max-w-measure pb-6 pr-10 text-base text-text-2">{faq.answer}</p>
                </details>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section heading="Related services, industries and products" ground={nextGround()}>
        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <ul className={`border-t ${rule} lg:col-span-7`}>
            {related.map((s) => (
              <li key={s.slug} className={`border-b ${rule} py-6`}>
                <h3 className="text-xl text-text">
                  <Link
                    href={`/services/${s.slug}`}
                    className="underline-offset-4 hover:text-link hover:underline"
                  >
                    {s.title}
                  </Link>
                </h3>
                <p className="mt-2 max-w-measure text-base text-text-2">{s.short}</p>
              </li>
            ))}
          </ul>
          <div className="space-y-10 lg:col-span-5">
            {domains.length > 0 && (
              <div>
                <h3 className="text-lg text-text">Industries that rely on it</h3>
                <ul className={`mt-4 border-t ${rule}`}>
                  {domains.map((d) => (
                    <li key={d.slug} className={`border-b ${rule}`}>
                      <Link
                        href={`/industries/${d.slug}`}
                        className="flex min-h-[48px] items-center py-2 text-base font-semibold text-link underline-offset-4 hover:underline"
                      >
                        {d.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {built.length > 0 && (
              <div>
                <h3 className="text-lg text-text">Built by us in those industries</h3>
                <ul className={`mt-4 border-t ${rule}`}>
                  {built.map((p) => (
                    <li key={p.slug} className={`border-b ${rule}`}>
                      <Link href={`/products/${p.slug}`} className="group block py-4">
                        <span className="flex flex-wrap items-center gap-3">
                          <span className="text-base font-semibold text-link group-hover:underline group-hover:underline-offset-4">
                            {p.name}
                          </span>
                          <span className="inline-flex items-center rounded-full border border-[color:var(--color-border-strong)] px-2.5 py-0.5 text-xs text-text-2">
                            {p.status}
                          </span>
                        </span>
                        <span className="mt-1 block text-sm text-text-2">{p.tagline}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </Section>

      <Section ground={nextGround()}>
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7" data-reveal>
            <h2 className="text-3xl text-text">Need a model inside your own boundary?</h2>
            <p className="mt-5 max-w-measure text-md text-text-2">
              Tell us what you need to run privately, where the data lives and which rules apply.
              An engineer answers, under NDA if you need one first.
            </p>
          </div>
          <div className="lg:col-span-5">
            <Button href={PRIMARY_CTA.href} size="lg">
              Book a private AI assessment
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
