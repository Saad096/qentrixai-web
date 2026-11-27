import { notFound } from "next/navigation";
import { Section } from "@/components/ui/Section";
import { Photo } from "@/components/ui/Photo";
import { CtaBlock } from "@/components/sections/FaqCta";
import { DetailHero } from "@/components/sections/detail/DetailHero";
import { photoPicker } from "@/components/sections/detail/photoPicker";
import { ProofSection, RelatedSection } from "@/components/sections/service/ServiceSections";
import { BLOG_SERVICE } from "@/components/sections/service/serviceCopy";
import { industries } from "@/data/industries";
import { industryDetail } from "@/data/industryDetail";
import { caseStudies } from "@/data/caseStudies";
import { products } from "@/data/products";
import { services } from "@/data/services";
import { CASE_PHOTOS, SERVICE_PHOTOS, SUPPORT_PHOTOS } from "@/data/servicePhotos";
import { allInsights } from "@/lib/insights";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";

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

/**
 * Sectors with no engagement yet. Their intro in industryDetail.ts names
 * the closest shipped work; these are the same pointers, so the page can
 * show that work instead of only naming it.
 */
const CLOSEST: Record<string, { cases: string[]; products: string[] }> = {
  "public-sector": { cases: ["enterprise-document-intelligence"], products: [] },
  logistics: { cases: ["enterprise-document-intelligence"], products: ["documentai"] },
  "agriculture-and-agritech": { cases: ["computer-vision-systems"], products: [] },
};

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const ind = industries.find((i) => i.slug === slug);
  if (!ind) return buildMetadata({ title: "Industry not found", path: `/industries/${slug}` });
  return buildMetadata({
    title: industryTitle(ind.slug, ind.name),
    description: industryDetail[ind.slug]?.intro ?? ind.line,
    path: `/industries/${ind.slug}`,
  });
}

const rule = "border-[color:var(--color-border)]";

/**
 * Evidence is generated from the data, never written into the page. A
 * sector with no case study and no product says so and shows the closest
 * work instead.
 */
export default async function IndustryPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const ind = industries.find((i) => i.slug === slug);
  if (!ind) notFound();
  const detail = industryDetail[ind.slug];
  if (!detail) notFound();

  const shipped = ind.cases.length + (ind.products?.length ?? 0) > 0;
  const closest = CLOSEST[ind.slug];
  const caseSlugs = shipped ? ind.cases : (closest?.cases ?? []);
  const productSlugs = shipped ? (ind.products ?? []) : (closest?.products ?? []);

  const photos = photoPicker([`ind-${ind.slug}`]);
  const cases = caseSlugs
    .map((s) => caseStudies.find((c) => c.slug === s))
    .filter((c): c is (typeof caseStudies)[number] => Boolean(c))
    .slice(0, 3)
    .map((c) => ({ study: c, photo: photos.pick(CASE_PHOTOS[c.slug] ?? []) }));
  const owned = productSlugs
    .map((s) => products.find((p) => p.slug === s))
    .filter((p): p is (typeof products)[number] => Boolean(p))
    .slice(0, 3);
  const related = detail.services
    .map((s) => services.find((x) => x.slug === s))
    .filter((s): s is (typeof services)[number] => Boolean(s));

  // A second photograph for the build section: the lead service's own.
  const buildPhoto = photos.pick([...(SERVICE_PHOTOS[detail.services[0]] ?? []), ...SUPPORT_PHOTOS]);

  // Neighbouring sectors: those that draw on the same services.
  const neighbours = industries
    .filter((i) => i.slug !== ind.slug)
    .map((i) => ({ i, n: (industryDetail[i.slug]?.services ?? []).filter((s) => detail.services.includes(s)).length }))
    .filter((r) => r.n > 0)
    .sort((a, b) => b.n - a.n)
    .slice(0, 5)
    .map(({ i }) => ({ slug: i.slug, name: i.name, photo: photos.pick([`ind-${i.slug}`]) }));

  const reading = allInsights()
    .filter((p) => detail.services.includes(p.external ? p.scene : (BLOG_SERVICE[p.scene] ?? "")))
    .slice(0, 4);

  const title = industryTitle(ind.slug, ind.name);
  const inDomain = title.startsWith("AI for ") ? `in ${title.slice("AI for ".length)}` : "across industries";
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

      <DetailHero
        trail={[
          { name: "Home", href: "/" },
          { name: "Industries", href: "/industries" },
          { name: ind.name },
        ]}
        title={title}
        sub={ind.line}
        photo={`ind-${ind.slug}`}
        secondary={{ label: "See case studies", href: cases.length > 0 ? "#work" : "/case-studies" }}
        facts={[
          {
            label: "Evidence",
            value: shipped
              ? [
                  ind.cases.length > 0 ? `${ind.cases.length} case ${ind.cases.length === 1 ? "study" : "studies"}` : "",
                  (ind.products?.length ?? 0) > 0
                    ? `${ind.products!.length} ${ind.products!.length === 1 ? "product" : "products"} built by us`
                    : "",
                ]
                  .filter(Boolean)
                  .join(", ")
              : "Taking first engagements in this sector",
          },
          { label: "Draws on", value: related.map((s) => s.title).join(", ") },
        ]}
      />

      {/* Sector rules */}
      <Section ground="base">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <h2 className="text-3xl text-text">{`What makes AI hard ${inDomain}?`}</h2>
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
              Each system answers to the constraints above before any model is chosen.
            </p>
            {buildPhoto && (
              <Photo
                slug={buildPhoto}
                small
                aspect="aspect-[4/3]"
                sizes="(min-width: 1024px) 38vw, 100vw"
                className="mt-9 rounded-lg"
              />
            )}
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

      <ProofSection
        cases={cases}
        products={owned}
        ground="base"
        heading={shipped ? `What we've shipped ${inDomain}` : "The closest work we've shipped"}
        lede={
          shipped
            ? "Listed from our case studies and our own products, so this page only shows work that exists. Client names are withheld under NDA, and our products are internal showcases, not for sale."
            : "We're taking first engagements in this sector. These systems use the techniques we'd bring to it."
        }
      />

      <RelatedSection
        heading="Related services, industries and reading"
        services={related}
        industries={neighbours}
        insights={reading}
        ground="band"
      />

      <CtaBlock />
    </>
  );
}
