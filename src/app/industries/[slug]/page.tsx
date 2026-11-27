import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Scene, SCENES, type SceneKey } from "@/components/art/scenes";
import { DomainFlow } from "@/components/art/DomainFlow";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { DeviceFrame, DevicePlaceholder } from "@/components/ui/DeviceFrame";
import { CtaBlock } from "@/components/sections/FaqCta";
import { industries } from "@/data/industries";
import { industryDetail } from "@/data/industryDetail";
import { caseStudies } from "@/data/caseStudies";
import { products } from "@/data/products";
import { services } from "@/data/services";
import { PRIMARY_CTA } from "@/data/navigation";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";

type Params = { slug: string };

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

/**
 * Audit M-05: titles were `AI for ${name.toLowerCase()}`, which produced
 * "AI for consumer ai" and "AI for saas and platform engineering".
 *
 * Ordinary capitalised words are lowercased; acronyms and mixed-case words
 * (AI, IT, SaaS) are left alone. The two industries whose names already
 * contain "AI" get a written title, because "AI for AI automation" says
 * nothing.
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

function StatusChip({ status }: { status: string }) {
  return (
    <span className="inline-flex items-center rounded-full border border-[color:var(--color-border-strong)] px-2.5 py-0.5 text-xs text-text-2">
      {status}
    </span>
  );
}

const rule = "border-[color:var(--color-border)]";

/**
 * Evidence is generated from the data, never written into the page. If an
 * industry has no case studies and no products, the page says so plainly and
 * points at the nearest shipped work, which the intro already names.
 */
export default async function IndustryPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const ind = industries.find((i) => i.slug === slug);
  if (!ind) notFound();

  const detail = industryDetail[ind.slug];
  if (!detail) notFound();

  const cases = ind.cases
    .map((s) => caseStudies.find((c) => c.slug === s))
    .filter((c): c is (typeof caseStudies)[number] => Boolean(c));
  const owned = (ind.products ?? [])
    .map((s) => products.find((p) => p.slug === s))
    .filter((p): p is (typeof products)[number] => Boolean(p));
  const related = detail.services
    .map((s) => services.find((x) => x.slug === s))
    .filter((s): s is (typeof services)[number] => Boolean(s));
  const hasEvidence = cases.length > 0 || owned.length > 0;

  const title = industryTitle(ind.slug, ind.name);
  // "AI for healthcare" -> "in healthcare", for question headings. The two
  // cross-industry pages have written titles, so they get a written phrase.
  const inDomain = title.startsWith("AI for ")
    ? `in ${title.slice("AI for ".length)}`
    : "across industries";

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

      <section className="py-16 md:py-24">
        <Container>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <Breadcrumb
                trail={[
                  { name: "Home", href: "/" },
                  { name: "Industries", href: "/industries" },
                  { name: ind.name },
                ]}
              />
              <h1 className="mt-6 max-w-[18ch] text-3xl text-text">{title}</h1>
              <p className="mt-6 max-w-measure text-md text-text-2">{detail.intro}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button href={PRIMARY_CTA.href} size="lg">
                  {PRIMARY_CTA.label}
                </Button>
                {hasEvidence && (
                  <Button href="#evidence" size="lg" variant="secondary">
                    {cases.length > 0 ? "See the work" : "See what we built"}
                  </Button>
                )}
              </div>
            </div>

            <div className="lg:col-span-6">
              {/* A photograph where we have an honest one, a drawn pipeline
                  where we don't. */}
              {ind.image ? (
                <div
                  className={`relative overflow-hidden rounded-lg shadow-1 ${ind.imageRatio ?? "aspect-[4/3]"}`}
                >
                  <Image
                    src={ind.image}
                    alt={ind.imageAlt ?? ""}
                    fill
                    priority
                    sizes="(min-width: 1024px) 48vw, 100vw"
                    className="object-cover"
                  />
                </div>
              ) : ind.slug in SCENES ? (
                <Scene name={ind.slug as SceneKey} />
              ) : (
                <DomainFlow stages={ind.flow ?? []} className="shadow-1" />
              )}
            </div>
          </div>
        </Container>
      </section>

      <Section
        heading={`What makes AI hard ${inDomain}?`}
        lede="These constraints exist before any model is chosen, and the architecture has to answer to them."
        ground="band"
      >
        <ul className={`mt-10 grid grid-cols-1 border-t ${rule} md:grid-cols-3 md:gap-x-10`}>
          {detail.pressures.map((p) => (
            <li key={p.title} className={`border-b ${rule} py-6 md:border-b-0`}>
              <h3 className="text-lg text-text">{p.title}</h3>
              <p className="mt-2 max-w-measure text-base text-text-2">{p.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section heading={`What do we build ${inDomain === "across industries" ? "across industries" : inDomain.replace(/^in /, "for ")}?`} ground="base">
        <ul className={`mt-10 grid grid-cols-1 border-t ${rule} md:grid-cols-3 md:gap-x-10`}>
          {detail.build.map((b) => (
            <li key={b.title} className={`border-b ${rule} py-6 md:border-b-0`}>
              <h3 className="text-lg text-text">{b.title}</h3>
              <p className="mt-2 max-w-measure text-base text-text-2">{b.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      {hasEvidence ? (
        <Section
          id="evidence"
          heading={`What have we shipped ${inDomain}?`}
          lede="Listed from our case studies and our own products, so this page can only show work that exists."
          ground="band"
        >
          {cases.length > 0 && (
            <>
              <h3 className="mt-10 text-lg text-text">Case studies</h3>
              <ul className={`mt-4 grid gap-6 ${cases.length > 1 ? "md:grid-cols-2 xl:grid-cols-3" : "max-w-3xl"}`}>
                {cases.map((c) => (
                  <li key={c.slug}>
                    <Link
                      href={`/case-studies/${c.slug}`}
                      className="group flex h-full flex-col gap-3 rounded-md bg-surface p-6 shadow-1 transition-shadow duration-[var(--motion-fast)] hover:shadow-3"
                    >
                      <span className="text-sm text-muted">{c.category}</span>
                      <span className="text-lg font-semibold text-text group-hover:underline group-hover:underline-offset-4">
                        {c.title}
                      </span>
                      <span className="text-base text-text-2">{c.problem}</span>
                      {c.metric && (
                        <span className={`mt-auto border-t ${rule} pt-4`}>
                          <span className="font-data block text-2xl text-text">{c.metric.value}</span>
                          <span className="mt-1 block text-sm text-muted">{c.metric.label}</span>
                        </span>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}

          {owned.length > 0 && (
            <>
              <h3 className={`${cases.length > 0 ? "mt-14" : "mt-10"} text-lg text-text`}>
                Built by us
              </h3>
              <p className="mt-2 max-w-measure text-base text-muted">
                Internal products we built to test the architecture. They aren&rsquo;t for sale.
              </p>
              <ul className={`mt-6 grid gap-10 ${owned.length > 1 ? "md:grid-cols-2 xl:grid-cols-3" : ""}`}>
                {owned.map((p) => {
                  const shot = p.coverMode === "dark" ? "" : p.cover || p.gallery[0] || "";
                  const solo = owned.length === 1;
                  return (
                    <li key={p.slug}>
                      <Link
                        href={`/products/${p.slug}`}
                        className={
                          solo ? "group grid items-center gap-8 md:grid-cols-12 md:gap-12" : "group block"
                        }
                      >
                        <div className={solo ? "md:col-span-7" : undefined}>
                          {shot ? (
                            <DeviceFrame
                              src={shot}
                              alt={`${p.name} interface`}
                              orientation={p.orientation}
                              sizes={solo ? "(min-width: 768px) 58vw, 100vw" : "(min-width: 768px) 33vw, 100vw"}
                            />
                          ) : (
                            <DevicePlaceholder name={p.name} />
                          )}
                        </div>
                        <div className={solo ? "md:col-span-5" : "mt-4"}>
                          <span className="flex flex-wrap items-center gap-3">
                            <span className="text-xl font-semibold text-text group-hover:text-link">
                              {p.name}
                            </span>
                            <StatusChip status={p.status} />
                          </span>
                          <span className="mt-2 block max-w-measure text-base text-text-2">{p.tagline}</span>
                        </div>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </>
          )}
        </Section>
      ) : (
        <Section heading={`Have we shipped work ${inDomain}?`} ground="band">
          <p className="mt-8 max-w-measure text-md text-text-2">
            Not yet. Everything above is what we would build and why. The nearest shipped work is
            named in the introduction, and the case studies show the same techniques in domains
            we can talk about.
          </p>
          <div className="mt-8">
            <Button href="/case-studies" variant="secondary">
              {`Read the ${caseStudies.length} case studies`}
            </Button>
          </div>
        </Section>
      )}

      <Section heading="Which services does this work draw on?" ground="base">
        <ul className={`mt-10 grid grid-cols-1 border-t ${rule} md:grid-cols-2 md:gap-x-12`}>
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
      </Section>

      <Section heading="Other industries" ground="band">
        <ul className={`mt-8 grid grid-cols-1 border-t ${rule} sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-4`}>
          {industries
            .filter((i) => i.slug !== ind.slug)
            .map((i) => (
              <li key={i.slug} className={`border-b ${rule}`}>
                <Link
                  href={`/industries/${i.slug}`}
                  className="flex min-h-[48px] items-center py-2 text-base text-text underline-offset-4 hover:text-link hover:underline"
                >
                  {i.name}
                </Link>
              </li>
            ))}
        </ul>
      </Section>

      <CtaBlock />
    </>
  );
}
