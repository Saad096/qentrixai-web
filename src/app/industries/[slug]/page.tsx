import { notFound } from "next/navigation";
import { Section } from "@/components/ui/Section";
import { IndustryScene, type IndustrySceneId } from "@/components/scenes/IndustryScene";
import { CtaBlock, CLOSING } from "@/components/sections/FaqCta";
import { industryPhoto } from "@/components/sections/IndustriesGrid";
import { DetailHero } from "@/components/sections/detail/DetailHero";
import { ProofSection, RelatedSection } from "@/components/sections/service/ServiceSections";
import { BLOG_SERVICE } from "@/components/sections/service/serviceCopy";
import { industries } from "@/data/industries";
import { industryDetail } from "@/data/industryDetail";
import { caseStudies } from "@/data/caseStudies";
import { products } from "@/data/products";
import { services } from "@/data/services";
import { allInsights } from "@/lib/insights";
import { buildMetadata, breadcrumbJsonLd, serviceJsonLd } from "@/lib/seo";

/**
 * The four target sectors carry an interactive illustration: a working
 * picture of the systems described above, which a reader can switch on and
 * off. It is labeled as an illustration on screen; nothing in it is a
 * client result.
 */
/**
 * `lede` speaks to the interactive scene; `still` describes the still
 * picture that phones and reduced-motion visitors get, so neither is told
 * to click something that can't be clicked (review round 2, defect 13).
 * The page shows one or the other with the same media query SceneGate uses.
 */
const SCENES: Record<string, { scene: IndustrySceneId; heading: string; lede: string; still: string }> = {
  manufacturing: {
    scene: "manufacturing",
    heading: "See it on a production line",
    lede: "Camera inspection and machine monitoring are on: faulty parts are held for review, and a worn drive is serviced at shift change instead of stopping the line. Switch either one off and watch what changes.",
    still: "Here is one shift on the line, with camera inspection and machine monitoring on. Faulty parts are held for review, and a worn drive is booked for service at shift change instead of stopping the line.",
  },
  "property-and-real-estate": {
    scene: "property",
    heading: "See it across a building",
    lede: "Tenant questions, repair requests, rent estimates and lease checks arrive for each unit. Select a unit to see what was handled for it, and what still needs your approval.",
    still: "Tenant questions, repair requests, rent estimates and lease checks arrive for each unit. Here is one unit, 3B: what was handled for it, and what still needs your approval.",
  },
  "professional-services": {
    scene: "professional-services",
    heading: "See a document go through the office",
    lede: "Pick a contract, an invoice or a letter. Watch it get sorted, read and checked, and see where a person steps in before anything is approved or filed.",
    still: "Here is a contract partway through the office. It has been sorted, read and checked, and it waits for a person before anything is approved or filed.",
  },
  construction: {
    scene: "construction",
    heading: "See a site's paperwork sorted",
    lede: "Drawings, design questions, daily reports and safety photos come in from site. Each one is sorted and flagged; select a card to see the summary and the suggested next step.",
    still: "Drawings, design questions, daily reports and safety photos come in from site. Here they have been sorted and flagged, with one item open to show its summary and the suggested next step.",
  },
};

type Params = { slug: string };

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

/**
 * "AI for healthcare". Ordinary capitalised words are lowercased; acronyms
 * and mixed-case words (AI, IT, SaaS) are left alone. The two industries
 * whose names already contain "AI" get a written title.
 */
const TITLE_OVERRIDES: Record<string, string> = {
  "consumer-ai": "AI for consumer products",
  "ai-automation": "AI automation across industries",
};

function industryTitle(slug: string, name: string): string {
  if (TITLE_OVERRIDES[slug]) return TITLE_OVERRIDES[slug];
  const words = name.split(" ").map((w) => (/^[A-Z][a-z]+$/.test(w) ? w.toLowerCase() : w));
  return `AI for ${words.join(" ")}`;
}

/** Title, meta and H1 per industry, from docs/seo-plan.md (2026-11-27). */
const SEO: Record<string, { title: string; meta: string; h1: string }> = {
  "manufacturing": {
    title: "AI Consulting for Manufacturers",
    meta: "AI for manufacturers: order and invoice processing into your ERP, visual quality checks and demand forecasts, built around the systems you already run.",
    h1: "AI consulting for manufacturers",
  },
  "property-and-real-estate": {
    title: "AI for Property Management and Real Estate",
    meta: "AI for property managers and real estate agents: tenant and maintenance calls answered, leases read, and inquiries followed up. Off-the-shelf or custom.",
    h1: "AI for property management and real estate",
  },
  "customer-operations": {
    title: "AI for Customer Service Operations",
    meta: "Voice agents, call screening and back-office follow-up for customer teams, with a confidence threshold that passes hard cases to a person.",
    h1: "AI for customer operations",
  },
  "healthcare": {
    title: "AI Consulting for Healthcare Providers",
    meta: "AI for clinics and healthcare businesses: scheduling, documentation and patient calls, built with patient-data rules from day one.",
    h1: "AI for healthcare providers",
  },
  "financial-services": {
    title: "AI for Financial Services Firms",
    meta: "AI for advisers, lenders and finance teams: document checks, client onboarding and research, with audit trails regulators can follow.",
    h1: "AI for financial services",
  },
  "regulated-industries": {
    title: "AI for Regulated Industries",
    meta: "AI built for firms that answer to a regulator: private hosting, access control, audit logs and human approval where decisions matter.",
    h1: "AI for regulated industries",
  },
  "professional-services": {
    title: "AI for Professional Services Firms",
    meta: "AI for accounting, consulting and engineering firms: document review, proposal drafting and knowledge search, without client data leaving your control.",
    h1: "AI for professional services firms",
  },
  "sales-and-revenue": {
    title: "AI for Sales Teams and Revenue Operations",
    meta: "AI that researches leads, drafts follow-ups and keeps the CRM current, so salespeople spend their time selling. Built around your pipeline.",
    h1: "AI for sales and revenue teams",
  },
  "enterprise-it-and-workforce": {
    title: "AI for IT, HR and Internal Teams",
    meta: "AI for internal teams: helpdesk answers, HR questions, onboarding and staff training on safe AI use, connected to the tools you already have.",
    h1: "AI for IT and workforce teams",
  },
  "consumer-ai": {
    title: "AI Features for Consumer Apps",
    meta: "AI features for apps your customers use: assistants, recommendations and voice, with costs per user kept visible and privacy built in.",
    h1: "AI for consumer products",
  },
  "public-sector": {
    title: "AI for the Public Sector",
    meta: "AI for public bodies: document handling, inquiries and case work, with transparency, accessibility and data-protection duties designed in.",
    h1: "AI for the public sector",
  },
  "agriculture-and-agritech": {
    title: "AI for Agriculture and Agritech",
    meta: "AI for farms and agritech firms: crop and field imagery, yield forecasts and offline tools that work where the signal doesn't.",
    h1: "AI for agriculture and agritech",
  },
  "education-and-learning": {
    title: "AI for Education and Training Providers",
    meta: "AI for schools, training firms and learning teams: tutors that cite sources, marking help and course search, with safeguards for learners.",
    h1: "AI for education and learning",
  },
  "saas-and-platform": {
    title: "Add AI to Your Software Product",
    meta: "For software companies: AI features added to your product, with cost per customer tracked, quality tests and no lock-in to one AI vendor.",
    h1: "AI for SaaS and software platforms",
  },
  "ai-automation": {
    title: "AI Business Process Automation",
    meta: "Find the processes that eat your team's week and automate them with AI: approvals, re-keying, chasing and reports, with people in control.",
    h1: "AI automation for business processes",
  },
  "legal-tech": {
    title: "AI for Law Firms and Compliance Teams",
    meta: "AI for law firms and compliance teams: contract review, matter search and intake, private by design and checked against professional rules.",
    h1: "AI for law firms and compliance teams",
  },
  "insurance-tech": {
    title: "AI for Insurers and Insurance Brokers",
    meta: "AI for brokers and insurers: claims intake, document extraction and policy questions answered, with every decision logged for review.",
    h1: "AI for insurance",
  },
  "logistics": {
    title: "AI for Logistics and Distribution",
    meta: "AI for logistics firms and distributors: emailed orders keyed into your ERP, delivery exceptions handled and demand forecast from your own data.",
    h1: "AI for logistics and distribution",
  },
  "construction": {
    title: "AI Consulting for Construction Companies",
    meta: "AI for contractors and builders: tender documents read, quotes and estimates drafted, and site calls answered. Built around your current tools.",
    h1: "AI for construction companies",
  },
};

/**
 * Sectors with no published case study. Their intro in industryDetail.ts names
 * the closest work; these are the same pointers, so the page can show that
 * work instead of only naming it.
 */
const CLOSEST: Record<string, { cases: string[]; products: string[] }> = {
  "public-sector": { cases: ["enterprise-document-intelligence"], products: [] },
  logistics: { cases: ["enterprise-document-intelligence"], products: ["documentai"] },
  "agriculture-and-agritech": { cases: ["computer-vision-systems"], products: [] },
  manufacturing: { cases: ["computer-vision-systems", "enterprise-document-intelligence"], products: ["documentai"] },
  "property-and-real-estate": { cases: ["ai-ivr-platform"], products: ["voxroute", "nurturhq", "documentai"] },
  construction: { cases: ["enterprise-document-intelligence"], products: ["documentai", "nurturhq"] },
};

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const ind = industries.find((i) => i.slug === slug);
  if (!ind) return buildMetadata({ title: "Industry not found", path: `/industries/${slug}` });
  return buildMetadata({
    title: SEO[ind.slug]?.title ?? industryTitle(ind.slug, ind.name),
    description: SEO[ind.slug]?.meta ?? industryDetail[ind.slug]?.intro ?? ind.line,
    path: `/industries/${ind.slug}`,
  });
}

const rule = "border-[color:var(--color-border)]";

/**
 * Evidence is generated from the data, never written into the page. Only
 * case studies count as client work: prototypes are our own builds, so a
 * sector with prototypes but no case study still says it has no client
 * work yet (audit §4.3), and shows the closest work instead.
 */
export default async function IndustryPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const ind = industries.find((i) => i.slug === slug);
  if (!ind) notFound();
  const detail = industryDetail[ind.slug];
  if (!detail) notFound();

  const shipped = ind.cases.length > 0;
  /* Client MVPs under NDA (decision 34): real client work, never named or
     described, so the page shows the published work beside the statement. */
  const ndaMvps = !shipped && Boolean(ind.ndaMvps);
  const closest = CLOSEST[ind.slug];
  const caseSlugs = shipped ? ind.cases : (closest?.cases ?? []);
  const productSlugs = (ind.products?.length ?? 0) > 0 ? ind.products! : (closest?.products ?? []);

  const cases = caseSlugs
    .map((s) => caseStudies.find((c) => c.slug === s))
    .filter((c): c is (typeof caseStudies)[number] => Boolean(c))
    .slice(0, 3)
    .map((c) => ({ study: c }));
  const owned = productSlugs
    .map((s) => products.find((p) => p.slug === s))
    .filter((p): p is (typeof products)[number] => Boolean(p))
    .slice(0, 3);
  const related = detail.services
    .map((s) => services.find((x) => x.slug === s))
    .filter((s): s is (typeof services)[number] => Boolean(s));

  /* One photo per page, the industry's own in the hero. The build section,
     case cards and neighbouring sectors are text-only, so service and
     case photos don't repeat here (review round 2, defect 3). */

  // Neighbouring sectors: those that draw on the same services.
  const neighbours = industries
    .filter((i) => i.slug !== ind.slug)
    .map((i) => ({ i, n: (industryDetail[i.slug]?.services ?? []).filter((s) => detail.services.includes(s)).length }))
    .filter((r) => r.n > 0)
    .sort((a, b) => b.n - a.n)
    .slice(0, 5)
    .map(({ i }) => ({ slug: i.slug, name: i.name }));

  const reading = allInsights()
    .filter((p) => detail.services.includes(p.external ? p.scene : (BLOG_SERVICE[p.scene] ?? "")))
    .slice(0, 4);

  const domainTitle = industryTitle(ind.slug, ind.name);
  const title = SEO[ind.slug]?.h1 ?? domainTitle;
  const inDomain = domainTitle.startsWith("AI for ") ? `in ${domainTitle.slice("AI for ".length)}` : "across industries";
  const forDomain = inDomain === "across industries" ? "across industries" : inDomain.replace(/^in /, "for ");

  return (
    <>
      <script
        id="ld-breadcrumb"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Industries", path: "/industries" },
              { name: ind.name, path: `/industries/${ind.slug}` },
            ])
          ),
        }}
      />
      <script
        id="ld-service"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            serviceJsonLd({
              title: SEO[ind.slug]?.title ?? domainTitle,
              description: SEO[ind.slug]?.meta ?? ind.line,
              slug: ind.slug,
              path: `/industries/${ind.slug}`,
              audience: ind.name,
              group: "AI consulting and implementation",
            })
          ),
        }}
      />

      <DetailHero
        trail={[
          { name: "Home", href: "/" },
          { name: "Industries", href: "/industries" },
          { name: ind.name },
        ]}
        title={title}
        sub={ind.line}
        photo={industryPhoto(ind.slug)}
        secondary={{
          label: shipped ? "See client case studies" : ndaMvps ? "See related work" : "Our closest work",
          href: cases.length > 0 ? "#work" : "/case-studies",
        }}
        facts={[
          {
            label: "Our work here",
            value: [
              shipped
                ? `${ind.cases.length} client case ${ind.cases.length === 1 ? "study" : "studies"}`
                : ndaMvps
                  ? "MVPs built for companies in this sector, under NDA"
                  : "Taking first clients in this sector",
              (ind.products?.length ?? 0) > 0
                ? `${ind.products!.length} ${ind.products!.length === 1 ? "prototype" : "prototypes"} of our own`
                : "",
            ]
              .filter(Boolean)
              .join("; "),
          },
          { label: "Services used", value: related.map((s) => s.title).join(", ") },
        ]}
      />

      {/* Sector rules */}
      <Section ground="base">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <h2 className="text-3xl text-text">{`What's different about AI ${inDomain}?`}</h2>
            <p className="mt-6 max-w-measure text-md text-text-2">{detail.intro}</p>
          </div>
          <ul className="lg:col-span-7 lg:pt-2">
            {detail.pressures.map((p) => (
              <li key={p.title} className={`border-t ${rule} py-8 first:border-t-0 first:pt-0`}>
                <h3 className="text-2xl text-text">{p.title}</h3>
                <p className="mt-3 max-w-measure text-md text-text-2">{p.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* What we build */}
      <Section ground="band">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <h2 className="text-3xl text-text">{`What we build ${forDomain}`}</h2>
            <p className="mt-5 max-w-measure text-md text-text-2">
              Each system is designed around the rules above before any AI model is chosen.
            </p>
          </div>
          <ul className="grid content-start gap-4 lg:col-span-7">
            {detail.build.map((b) => (
              <li key={b.title} className="rounded-lg bg-bg p-7 shadow-1">
                <h3 className="text-xl text-text">{b.title}</h3>
                <p className="mt-2 text-md text-text-2">{b.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {SCENES[ind.slug] && (
        <Section ground="base">
          {/* On the page's own grid (review round 1, defect 9). The stage
              keeps 16:10, so at full width it outgrew a laptop screen: from
              xl the heading sits in a 4-column side rail and the scene takes
              the other 8, which keeps it near 650px tall at 1440. Below xl
              both run full width from the same left edge. */}
          <div className="grid grid-cols-1 gap-10 xl:grid-cols-12 xl:gap-12">
            <div className="max-w-measure xl:col-span-4">
              <h2 className="text-3xl text-text">{SCENES[ind.slug].heading}</h2>
              <p className="mt-5 hidden text-md text-text-2 md:motion-safe:block">{SCENES[ind.slug].lede}</p>
              <p className="mt-5 text-md text-text-2 md:motion-safe:hidden">{SCENES[ind.slug].still}</p>
            </div>
            <IndustryScene scene={SCENES[ind.slug].scene} className="xl:col-span-8" />
          </div>
        </Section>
      )}

      {/* Prototypes as a linked list, not screenshot cards: at phone width
          a full window shot can't be read, and DocumentAI's only screen is
          a redacted identity document, which has no place on a sector page
          (review round 3, defect 7). The prototype's own page shows its
          screens full size. */}
      <ProofSection
        cases={cases}
        products={owned}
        compactProducts
        ground="base"
        heading={shipped ? `Client work ${inDomain}` : ndaMvps ? "Related work we can show" : "The closest work we've done"}
        lede={
          shipped
            ? "Taken from our case studies and our own prototypes, so this page shows only work that exists. Our contracts keep client names private, and the prototypes are not for sale."
            : ndaMvps
              ? "Our MVPs in this sector run under NDA, so they stay private. These published projects use the same methods. The prototypes are our own builds and not for sale."
              : "We haven't done client work in this sector yet. These projects use the methods we'd bring to it. The prototypes are our own builds and not for sale."
        }
      />

      <RelatedSection
        heading="Related services, industries and articles"
        services={related}
        industries={neighbours}
        insights={reading}
        ground="band"
      />

      <CtaBlock {...CLOSING.industry} />
    </>
  );
}
