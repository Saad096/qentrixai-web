import Link from "next/link";
import { notFound } from "next/navigation";
import { InferenceEconomics } from "@/components/sections/InferenceEconomics";
import { ModelRadar } from "@/components/sections/ModelRadar";
import { CtaBlock, CLOSING } from "@/components/sections/FaqCta";
import { DetailHero } from "@/components/sections/detail/DetailHero";
import { photoPicker } from "@/components/sections/detail/photoPicker";
import {
  FitSection,
  ProblemsSection,
  BuildSection,
  ProofSection,
  EngagementSection,
  CostSection,
  FaqSection,
  RelatedSection,
  LastUpdated,
} from "@/components/sections/service/ServiceSections";
import { serviceCopy, BLOG_SERVICE } from "@/components/sections/service/serviceCopy";
import { services } from "@/data/services";
import { serviceDetail } from "@/data/serviceDetail";
import { industries } from "@/data/industries";
import { industryDetail } from "@/data/industryDetail";
import { caseStudies } from "@/data/caseStudies";
import { products } from "@/data/products";
import { SERVICE_PHOTOS, SUPPORT_PHOTOS } from "@/data/servicePhotos";
import { allInsights } from "@/lib/insights";
import { buildMetadata, serviceJsonLd, breadcrumbJsonLd, faqJsonLd } from "@/lib/seo";

type Params = { slug: string };

/**
 * Services with a hand-built page of their own. A static folder wins the
 * route, but if the template also prerendered the slug its HTML overwrote
 * the hand-built page in the production build: /services/sovereign-ai
 * shipped as the bare template (review round 3, defect 5).
 */
const OWN_PAGE = new Set(["sovereign-ai"]);

export function generateStaticParams() {
  return services.filter((s) => !OWN_PAGE.has(s.slug)).map((s) => ({ slug: s.slug }));
}

/**
 * Services with no case study or prototype of their own. Where related
 * work exists it is shown under its own heading and labelled as related;
 * where none does, the page says so in one line instead of showing an
 * empty band (review round 3, defect 4). Slugs only: the cards come from
 * caseStudies.ts and products.ts, so nothing here can invent work.
 */
const CLOSEST: Record<string, { cases: string[]; products: string[]; why: string }> = {
  "edge-ai": {
    cases: ["computer-vision-systems"],
    products: [],
    why: "The case study is face recognition that runs on the device at each site and keeps working when the network drops.",
  },
  "inference-engineering": {
    cases: ["computer-vision-systems"],
    products: ["voicebot"],
    why: "Both had to answer fast on limited hardware: one on a device at each site, one in a live conversation.",
  },
  "model-training": {
    cases: ["computer-vision-systems"],
    products: [],
    why: "The case study is a vision system that runs on site hardware and is tested against photos held up to the camera.",
  },
  "managed-ai-services": {
    cases: ["ai-ivr-platform", "multi-agent-ai-platform"],
    products: [],
    why: "Both run every working day, with dashboards that show what they did: the kind of system we'd look after.",
  },
  "cloud-devops-mlops": {
    cases: ["enterprise-document-intelligence", "ai-ivr-platform"],
    products: [],
    why: "Both were handed over with quality checks and dashboards that show how the system is doing.",
  },
  "responsible-ai": {
    cases: ["enterprise-document-intelligence", "multi-agent-ai-platform"],
    products: [],
    why: "Between them they show access limited by role, a person approving important actions, and a record of every answer and every run.",
  },
  "nlp-document-ai": {
    cases: ["enterprise-document-intelligence"],
    products: ["documentai"],
    why: "Both read contracts, procedures and manuals and pull out the details that matter.",
  },
  "no-code-automation": {
    cases: ["multi-agent-ai-platform"],
    products: [],
    why: "The case study automates multi-step procedures across a CRM, a helpdesk and back-office tools.",
  },
  "generative-ai": {
    cases: ["enterprise-document-intelligence"],
    products: ["ala", "fintelia"],
    why: "Each one answers from approved sources and shows where its answer came from.",
  },
};

/**
 * Search titles from docs/seo-plan.md: the phrase a buyer types, which is
 * not always the page's H1 (the H1 speaks to someone already on the page).
 */
const SEO_TITLE: Record<string, string> = {
  "generative-ai": "Custom AI Assistants for Business",
  "agentic-ai": "AI Agents for Business Processes",
  "rag-enterprise-search": "AI Search Across Your Company Documents",
  "nlp-document-ai": "Automate Document Processing with AI",
  "voice-ai": "AI Phone Answering and Voice Agents",
  "computer-vision": "AI Visual Inspection and Computer Vision",
  "ai-saas-and-mobile": "AI App and Software Development",
  "ai-mvp-development": "Six-Week AI Pilot on Your Own Data",
  "ai-strategy-consulting": "AI Strategy and Readiness Assessment",
  "hire-ai-engineers": "Hire Senior AI Engineers",
  "inference-engineering": "Cut Your AI Running Costs",
  "cloud-devops-mlops": "Monitoring and Operations for AI Systems",
  "managed-ai-services": "Managed AI Support and Maintenance",
  "edge-ai": "Edge AI That Runs On-Site and Offline",
  "model-training": "Custom AI Models Trained on Your Data",
  "data-science-ml": "AI Demand and Sales Forecasting",
  "responsible-ai": "AI Governance and EU AI Act Readiness",
  "aeo-and-geo": "Get Your Business Cited by AI Search",
  "no-code-automation": "AI Workflow Automation (n8n, Make, Zapier)",
  "blockchain-web3": "Blockchain and Smart Contract Development",
};

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) return buildMetadata({ title: "Service not found", path: `/services/${slug}` });
  return buildMetadata({
    title: SEO_TITLE[s.slug] ?? serviceCopy[s.slug]?.h1 ?? s.title,
    description: s.description,
    path: `/services/${s.slug}`,
  });
}

/* ------------------------------------------------------------------ *
 * Relations. Derived from the data, never written into the page, so a
 * page can't cite work that isn't in caseStudies.ts or products.ts.
 * A match needs the category to name this service, or enough
 * distinctive shared tools (each weighted by how rare it is).
 * ------------------------------------------------------------------ */
const GENERIC = new Set(["ai", "and", "&", "platform", "framework", "development"]);
const toolFreq = new Map<string, number>();
for (const s of services) for (const t of s.technologies) toolFreq.set(t, (toolFreq.get(t) ?? 0) + 1);
const overlap = (a: string[], b: string[]) =>
  a.filter((t) => b.includes(t)).reduce((sum, t) => sum + 1 / (toolFreq.get(t) ?? 1), 0);

function namedBy(category: string, title: string) {
  const words = category
    .toLowerCase()
    .split(/\s+/)
    .filter((w) => !GENERIC.has(w));
  const t = title.toLowerCase();
  return words.length > 0 && words.every((w) => t.includes(w));
}

function rank<T>(items: T[], score: (x: T) => { named: boolean; n: number }, max: number) {
  return items
    .map((x) => ({ x, ...score(x) }))
    .filter((r) => r.named || r.n >= 1)
    .sort((a, b) => Number(b.named) - Number(a.named) || b.n - a.n)
    .slice(0, max)
    .map((r) => r.x);
}

export default async function ServiceDetail({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  const detail = serviceDetail[service.slug];
  const copy = serviceCopy[service.slug];
  const h1 = copy?.h1 ?? service.title;

  const photos = photoPicker();
  const heroPhoto = photos.pick(SERVICE_PHOTOS[service.slug] ?? SUPPORT_PHOTOS);

  const ownCases = rank(
    caseStudies,
    (c) => ({ named: namedBy(c.category, service.title), n: overlap(service.technologies, c.stack) }),
    3
  );
  const ownBuilt = rank(
    products,
    (p) => ({ named: namedBy(p.category, service.title), n: overlap(service.technologies, p.techStack) }),
    3
  );
  const closest = ownCases.length === 0 && ownBuilt.length === 0 ? CLOSEST[service.slug] : undefined;
  const cases = closest
    ? closest.cases.map((s) => caseStudies.find((c) => c.slug === s)).filter((c): c is (typeof caseStudies)[number] => Boolean(c))
    : ownCases;
  const built = closest
    ? closest.products.map((s) => products.find((p) => p.slug === s)).filter((p): p is (typeof products)[number] => Boolean(p))
    : ownBuilt;
  const nothing = cases.length === 0 && built.length === 0;
  /* One photo per page, in the hero. Case cards, the problems section and
     the related rows are text-only, so the same pictures don't repeat
     across the site (review round 2, defect 3). */
  const casePhotos = cases.map((c) => ({ study: c }));

  const domains = industries
    .filter((i) => industryDetail[i.slug]?.services.includes(service.slug))
    .slice(0, 3)
    .map((d) => ({ slug: d.slug, name: d.name }));

  const siblings = services
    .filter((s) => s.group === service.group && s.slug !== service.slug)
    .slice(0, 3);

  const reading = allInsights()
    .filter((p) => (p.external ? p.scene : BLOG_SERVICE[p.scene]) === service.slug)
    .slice(0, 3);

  const faqs = [...(detail?.faqs ?? []), ...(copy?.faqs ?? [])];
  // "Agentic AI development" -> "agentic AI development"; "LLM ..." stays.
  const t = service.title;
  const lower = /^[A-Z][a-z]/.test(t) ? t.charAt(0).toLowerCase() + t.slice(1) : t;

  return (
    <>
      <script
        id="ld-service"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            serviceJsonLd({
              title: h1,
              description: service.description,
              slug: service.slug,
              group: service.group,
            })
          ),
        }}
      />
      {faqs.length > 0 && (
        <script
          id="ld-faq-service"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(faqs)) }}
        />
      )}
      <script
        id="ld-breadcrumb"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Services", path: "/services" },
              { name: service.title, path: `/services/${service.slug}` },
            ])
          ),
        }}
      />

      <DetailHero
        trail={[
          { name: "Home", href: "/" },
          { name: "Services", href: "/services" },
          { name: service.title },
        ]}
        title={h1}
        sub={service.short}
        photo={heroPhoto}
        secondary={
          /* The label names what the link opens (review round 3, defect 4):
             client work, related work, prototypes, or how a project runs. */
          service.slug === "ai-mvp-development"
            ? { label: "The six weeks, step by step", href: "#build" }
            : copy?.mvp
              ? { label: "How the six-week pilot works", href: "/services/ai-mvp-development" }
              : nothing
                ? { label: "How a project runs", href: "/about#how-we-work" }
                : closest
                  ? { label: "See related work", href: "#work" }
                  : cases.length > 0
                    ? { label: "See client case studies", href: "#work" }
                    : { label: "See our prototypes", href: "#work" }
        }
      />

      {detail && copy && <FitSection fits={detail.signals} notFit={copy.notFit} ground="base" />}

      {copy && (
        <ProblemsSection
          intro={detail?.problem}
          problems={copy.problems}
          ground="band"
        />
      )}

      <BuildSection
        id="build"
        note={
          nothing ? (
            <>
              We haven&rsquo;t published a case study for this service yet.{" "}
              <Link href="/case-studies" className="font-semibold text-link underline underline-offset-4 hover:no-underline">
                Read the case studies we have
              </Link>
            </>
          ) : undefined
        }
        lede={service.description}
        stages={detail?.stages}
        scope={service.bullets}
        outcomes={service.outcomes}
        tools={service.technologies}
        ground="base"
      />

      <ProofSection
        cases={casePhotos}
        products={built}
        ground="band"
        compactProducts
        {...(closest && {
          heading: "The closest work we've done",
          lede: `No published work covers this exact service yet, so these are related projects rather than examples of it. ${closest.why} ${
            built.length > 0
              ? "Client names stay private, and the prototypes are our own builds, not for sale."
              : "Client names stay private under our contracts."
          }`,
        })}
      />

      {service.slug === "inference-engineering" && (
        <>
          <InferenceEconomics />
          <ModelRadar />
        </>
      )}

      {/* Pages with their own steps (strategy, staffing, managed support)
          show those. The five project stages are spelled out once, on
          /about; every other page links there from "What it costs". The
          pilot page keeps only its week-by-week steps under "What we
          build" (review round 3, defect 6). */}
      <EngagementSection steps={copy?.steps} ground="base" />

      {copy && <CostSection drivers={copy.cost} process={!copy.steps} ground="band" />}

      {faqs.length > 0 && <FaqSection heading={`Questions about ${lower}`} faqs={faqs} ground="base" />}

      <RelatedSection services={siblings} industries={domains} insights={reading} ground="band" />

      <CtaBlock {...CLOSING.service} />
      <LastUpdated />
    </>
  );
}
