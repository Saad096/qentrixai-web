import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Button } from "@/components/ui/Button";
import { DomainFlow } from "@/components/art/DomainFlow";
import { CtaBlock } from "@/components/sections/FaqCta";
import { Section } from "@/components/ui/Section";
import { caseStudyDetail } from "@/data/caseStudyDetail";
import { caseStudies } from "@/data/caseStudies";
import { services } from "@/data/services";
import { products } from "@/data/products";
import { industries } from "@/data/industries";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";

type Params = { slug: string };

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const c = caseStudies.find((x) => x.slug === slug);
  if (!c) return buildMetadata({ title: "Case study not found", path: `/case-studies/${slug}` });
  return buildMetadata({
    title: c.title,
    description: c.problem,
    path: `/case-studies/${c.slug}`,
  });
}

/* Relations, derived from the data (same rule as the service template):
   the category names the service, or enough distinctive tools are shared. */
const GENERIC = new Set(["ai", "and", "&", "platform", "framework", "development"]);
/* Shared tools, each weighted by how rare it is across the service
   catalogue: WhisperX says "voice" far more than FastAPI does. */
const toolFreq = new Map<string, number>();
for (const s of services) for (const t of s.technologies) toolFreq.set(t, (toolFreq.get(t) ?? 0) + 1);
const overlap = (a: string[], b: string[]) =>
  a.filter((t) => b.includes(t)).reduce((sum, t) => sum + 1 / (toolFreq.get(t) ?? 1), 0);
/* The same weighting across our own products' stacks. */
const productToolFreq = new Map<string, number>();
for (const p of products) for (const t of p.techStack) productToolFreq.set(t, (productToolFreq.get(t) ?? 0) + 1);
const productOverlap = (a: string[], b: string[]) =>
  a.filter((t) => b.includes(t)).reduce((sum, t) => sum + 1 / (productToolFreq.get(t) ?? 1), 0);
function namedBy(category: string, title: string) {
  const words = category
    .toLowerCase()
    .split(/\s+/)
    .filter((w) => !GENERIC.has(w));
  const t = title.toLowerCase();
  return words.length > 0 && words.every((w) => t.includes(w));
}

function StatusChip({ status }: { status: string }) {
  return (
    <span className="inline-flex items-center rounded-full border border-[color:var(--color-border-strong)] px-2.5 py-0.5 text-xs text-text-2">
      {status}
    </span>
  );
}

const rule = "border-[color:var(--color-border)]";

export default async function CaseStudyDetail({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const study = caseStudies.find((c) => c.slug === slug);
  if (!study) notFound();

  const detail = caseStudyDetail[study.slug];

  const used = services
    .map((s) => ({ s, named: namedBy(study.category, s.title), n: overlap(s.technologies, study.stack) }))
    .filter((r) => r.named || r.n >= 1)
    .sort((a, b) => Number(b.named) - Number(a.named) || b.n - a.n)
    .slice(0, 3)
    .map((r) => r.s);
  const primary = used[0];

  const built = products
    .map((p) => ({ p, n: productOverlap(p.techStack, study.stack) }))
    .filter((r) => r.n >= 0.8)
    .sort((a, b) => b.n - a.n)
    .slice(0, 2)
    .map((r) => r.p);

  const domains = industries.filter((i) => i.cases.includes(study.slug));
  const others = caseStudies.filter((c) => c.slug !== study.slug).slice(0, 3);

  return (
    <>
      <script
        id="ld-breadcrumb"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Case studies", path: "/case-studies" },
              { name: study.title, path: `/case-studies/${study.slug}` },
            ])
          ),
        }}
      />

      {/* Hero: what we built, answered in the lede, then the facts. */}
      <section className="py-16 md:py-24">
        <Container>
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <Breadcrumb
                trail={[
                  { name: "Home", href: "/" },
                  { name: "Case studies", href: "/case-studies" },
                  { name: study.title },
                ]}
              />
              <h1 className="mt-6 max-w-[20ch] text-3xl text-text">{study.title}</h1>
              <p className="mt-6 max-w-measure text-md text-text-2">{study.solution}</p>

              <dl className={`mt-8 grid max-w-measure grid-cols-[7rem_1fr] border-t ${rule} text-base`}>
                <dt className={`border-b ${rule} py-3 text-muted`}>Client</dt>
                <dd className={`border-b ${rule} py-3 text-text`}>{study.client}</dd>
                <dt className={`border-b ${rule} py-3 text-muted`}>Capability</dt>
                <dd className={`border-b ${rule} py-3 text-text`}>
                  {primary ? (
                    <Link
                      href={`/services/${primary.slug}`}
                      className="font-semibold text-link underline-offset-4 hover:underline"
                    >
                      {study.category}
                    </Link>
                  ) : (
                    study.category
                  )}
                </dd>
                <dt className={`border-b ${rule} py-3 text-muted`}>Stack</dt>
                <dd className={`border-b ${rule} py-3 text-text`}>{study.stack.join(", ")}</dd>
              </dl>

              {study.metric && (
                <p className="mt-8">
                  <span className="font-data block text-3xl text-text">{study.metric.value}</span>
                  <span className="mt-2 block max-w-[34ch] text-base text-text-2">
                    {study.metric.label}
                  </span>
                </p>
              )}
            </div>

            {/* A drawing of the architecture. These engagements are under NDA,
                so there is no screenshot, and this doesn't pretend to be one. */}
            {detail && (
              <figure className="lg:col-span-6">
                <DomainFlow stages={detail.flow} className="shadow-1" />
                <figcaption className="mt-3 text-sm text-muted">
                  The shape of the system. A diagram, since the client&rsquo;s screens are under
                  NDA.
                </figcaption>
              </figure>
            )}
          </div>
        </Container>
      </section>

      <Section heading="What was the team dealing with?" ground="band">
        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="max-w-measure space-y-5 text-md text-text-2 lg:col-span-7">
            {detail ? <p>{detail.context}</p> : <p>{study.problem}</p>}
          </div>
          {detail && (
            <div className="lg:col-span-5">
              <h3 className="text-lg text-text">What made it hard</h3>
              <ul className={`mt-4 border-t ${rule}`}>
                {detail.constraints.map((c) => (
                  <li key={c} className={`border-b ${rule} py-4 text-base text-text-2`}>
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </Section>

      {detail && (
        <Section
          heading="Which decisions shaped the system?"
          lede="Each choice with the option we turned down, because that's the half that explains it."
          ground="base"
        >
          <ul className={`mt-10 border-t ${rule}`}>
            {detail.decisions.map((d) => (
              <li
                key={d.choice}
                className={`grid gap-x-12 gap-y-3 border-b ${rule} py-8 lg:grid-cols-12`}
              >
                <h3 className="text-lg text-text lg:col-span-5">{d.choice}</h3>
                <div className="max-w-measure lg:col-span-7">
                  <p className="text-base text-text-2">{d.why}</p>
                  <p className="mt-3 text-base text-muted">
                    <span className="font-semibold text-text-2">Turned down: </span>
                    {d.rejected}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Section heading="What changed?" ground="band">
        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <p className="max-w-measure text-md text-text">{study.outcome}</p>
            {!study.metric && (
              <p className="mt-6 max-w-measure text-base text-muted">
                The figures are the client&rsquo;s to publish, and they haven&rsquo;t. This page
                says what we measured and stops there.
              </p>
            )}
          </div>
          {detail && (
            <div className="lg:col-span-5">
              <h3 className="text-lg text-text">What we instrumented</h3>
              <ul className={`mt-4 border-t ${rule}`}>
                {detail.measured.map((m) => (
                  <li key={m} className={`border-b ${rule} py-4 text-base text-text-2`}>
                    {m}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </Section>

      {(used.length > 0 || built.length > 0 || domains.length > 0) && (
        <Section heading="Services and products behind this work" ground="base">
          <div className="mt-10 grid gap-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-12">
            {used.length > 0 && (
              <div>
                <h3 className="text-lg text-text">Services used</h3>
                <ul className={`mt-4 border-t ${rule}`}>
                  {used.map((s) => (
                    <li key={s.slug} className={`border-b ${rule}`}>
                      <Link href={`/services/${s.slug}`} className="group block py-4">
                        <span className="block text-base font-semibold text-link group-hover:underline group-hover:underline-offset-4">
                          {s.title}
                        </span>
                        <span className="mt-1 block text-sm text-text-2">{s.short}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {built.length > 0 && (
              <div>
                <h3 className="text-lg text-text">Built by us on the same stack</h3>
                <ul className={`mt-4 border-t ${rule}`}>
                  {built.map((p) => (
                    <li key={p.slug} className={`border-b ${rule}`}>
                      <Link href={`/products/${p.slug}`} className="group block py-4">
                        <span className="flex flex-wrap items-center gap-3">
                          <span className="text-base font-semibold text-link group-hover:underline group-hover:underline-offset-4">
                            {p.name}
                          </span>
                          <StatusChip status={p.status} />
                        </span>
                        <span className="mt-1 block text-sm text-text-2">{p.tagline}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {domains.length > 0 && (
              <div>
                <h3 className="text-lg text-text">Industries</h3>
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
          </div>
        </Section>
      )}

      <Section heading="More case studies" ground="band">
        <ul className={`mt-10 grid grid-cols-1 border-t ${rule} md:grid-cols-3 md:gap-x-12`}>
          {others.map((c) => (
            <li key={c.slug} className={`border-b ${rule}`}>
              <Link href={`/case-studies/${c.slug}`} className="group block py-6">
                <span className="block text-sm text-muted">{c.category}</span>
                <span className="mt-1 block text-lg font-semibold text-text group-hover:text-link group-hover:underline group-hover:underline-offset-4">
                  {c.title}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-10">
          <Button href="/case-studies" variant="secondary">
            {`All ${caseStudies.length} case studies`}
          </Button>
        </div>
      </Section>
      <CtaBlock />
    </>
  );
}
