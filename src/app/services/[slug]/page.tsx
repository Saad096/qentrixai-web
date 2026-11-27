import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { ModelRadar } from "@/components/sections/ModelRadar";
import { Button } from "@/components/ui/Button";
import { Illustration } from "@/components/ui/Illustration";
import { services } from "@/data/services";
import { serviceDetail } from "@/data/serviceDetail";
import { industries } from "@/data/industries";
import { industryDetail } from "@/data/industryDetail";
import { SERVICE_ART } from "@/data/illustrations";
import { Scene, SCENES, type SceneKey } from "@/components/art/scenes";
import { caseStudies } from "@/data/caseStudies";
import { products } from "@/data/products";
import { PRIMARY_CTA } from "@/data/navigation";
import { CtaBlock } from "@/components/sections/FaqCta";
import { buildMetadata, serviceJsonLd, breadcrumbJsonLd, faqJsonLd } from "@/lib/seo";
import { SectionCta } from "@/components/ui/SectionCta";

type Params = { slug: string };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) return buildMetadata({ title: "Capability not found", path: `/services/${slug}` });
  return buildMetadata({ title: s.title, description: s.description, path: `/services/${s.slug}` });
}

/* ------------------------------------------------------------------ *
 * Relations. Derived from the data, never written into the page, so a
 * page can't cite work that isn't in caseStudies.ts or products.ts.
 *
 * A match needs either the category to name this service or enough
 * distinctive shared tools (see `overlap`).
 * ------------------------------------------------------------------ */
const GENERIC = new Set(["ai", "and", "&", "platform", "framework", "development"]);

/* Shared tools, each weighted by how rare it is across the service
   catalogue: WhisperX says "voice" far more than FastAPI does. */
const toolFreq = new Map<string, number>();
for (const s of services) for (const t of s.technologies) toolFreq.set(t, (toolFreq.get(t) ?? 0) + 1);
const overlap = (a: string[], b: string[]) =>
  a.filter((t) => b.includes(t)).reduce((sum, t) => sum + 1 / (toolFreq.get(t) ?? 1), 0);

/** Every distinctive word of the category appears in the service title. */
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

function StatusChip({ status }: { status: string }) {
  return (
    <span className="inline-flex items-center rounded-full border border-[color:var(--color-border-strong)] px-2.5 py-0.5 text-xs text-text-2">
      {status}
    </span>
  );
}

export default async function ServiceDetail({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  const art = SERVICE_ART[service.slug];
  const scene = (service.slug in SCENES ? service.slug : undefined) as SceneKey | undefined;
  const detail = serviceDetail[service.slug];

  const cases = rank(
    caseStudies,
    (c) => ({ named: namedBy(c.category, service.title), n: overlap(service.technologies, c.stack) }),
    3
  );
  const built = rank(
    products,
    (p) => ({ named: namedBy(p.category, service.title), n: overlap(service.technologies, p.techStack) }),
    2
  );
  // Industries whose page names this capability.
  const domains = industries.filter((i) => industryDetail[i.slug]?.services.includes(service.slug));
  const hasProof = cases.length > 0 || built.length > 0 || domains.length > 0;

  // Siblings in the same group, for somewhere to go that isn't the index.
  const siblings = services
    .filter((s) => s.group === service.group && s.slug !== service.slug)
    .slice(0, 4);

  /* Grounds alternate in render order, because several sections are
     conditional. The hero is `base`, so the first Section takes `band`. */
  let groundIndex = 0;
  const nextGround = (): "band" | "base" => (groundIndex++ % 2 === 0 ? "band" : "base");

  const lower = service.title.charAt(0).toLowerCase() + service.title.slice(1);

  return (
    <>
      <script
        id="ld-service"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            serviceJsonLd({
              title: service.title,
              description: service.description,
              slug: service.slug,
              group: service.group,
            })
          ),
        }}
      />
      {detail && (
        <script
          id="ld-faq-service"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(detail.faqs)) }}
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

      {/* Hero: the search term as the H1, the answer in the lede. */}
      <section className="py-16 md:py-24">
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <Breadcrumb
                trail={[
                  { name: "Home", href: "/" },
                  { name: "Services", href: "/services" },
                  { name: service.title },
                ]}
              />
              <p className="mt-6 text-sm text-text-2">{service.group}</p>
              <h1 className="mt-2 max-w-[18ch] text-3xl text-text">{service.title}</h1>
              <p className="mt-6 max-w-measure text-md text-text-2">{service.description}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button href={PRIMARY_CTA.href} size="lg">
                  {PRIMARY_CTA.label}
                </Button>
                {cases.length > 0 && (
                  <Button href={`/case-studies/${cases[0].slug}`} size="lg" variant="secondary">
                    See the case study
                  </Button>
                )}
              </div>
            </div>

            {scene ? (
              <div className="lg:col-span-5">
                <Scene name={scene} />
              </div>
            ) : art ? (
              <div className="lg:col-span-5">
                <Illustration
                  src={art}
                  ratio="aspect-[4/3]"
                  className="rounded-lg shadow-1"
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  priority
                />
              </div>
            ) : null}
          </div>
        </Container>
      </section>

      {detail && (
        <Section heading={`When do teams need ${lower}?`} ground={nextGround()}>
          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-12">
            <p className="max-w-measure text-md text-text-2 lg:col-span-7">{detail.problem}</p>
            <div className="lg:col-span-5">
              <h3 className="text-lg text-text">Signs this is the right page</h3>
              <ul className="mt-4 border-t border-[color:var(--color-border)]">
                {detail.signals.map((sig) => (
                  <li
                    key={sig}
                    className="border-b border-[color:var(--color-border)] py-4 text-base text-text-2"
                  >
                    {sig}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>
      )}

      <Section heading="What does the engagement include?" ground={nextGround()}>
        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <h3 className="text-lg text-text">What you get</h3>
            <ul className="mt-4 border-t border-[color:var(--color-border)]">
              {service.outcomes.map((o) => (
                <li
                  key={o}
                  className="border-b border-[color:var(--color-border)] py-5 text-md text-text"
                >
                  {o}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <h3 className="text-lg text-text">Tools we reach for</h3>
            <ul className="mt-4 grid grid-cols-2 border-t border-[color:var(--color-border)]">
              {service.technologies.map((t) => (
                <li
                  key={t}
                  className="border-b border-[color:var(--color-border)] py-3 pr-3 text-base text-text-2"
                >
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-5 max-w-measure text-sm text-muted">
              Chosen per engagement and swapped when something measures better. Model access sits
              behind an interface, so changing a model is a configuration change.
            </p>
          </div>
        </div>
      </Section>

      {detail && (
        <Section heading={`How do we build it?`} ground={nextGround()}>
          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-12">
            {/* The stages are a real sequence, so they carry numbers. */}
            <ol className="lg:col-span-7">
              {detail.stages.map((st, i) => (
                <li
                  key={st.title}
                  className="grid grid-cols-[2.5rem_1fr] gap-x-4 border-t border-[color:var(--color-border)] py-6 first:border-t-0 first:pt-0"
                >
                  <span className="font-data text-sm text-muted">{i + 1}</span>
                  <div>
                    <h3 className="text-lg text-text">{st.title}</h3>
                    <p className="mt-2 max-w-measure text-base text-text-2">{st.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="lg:col-span-5">
              <h3 className="text-lg text-text">What the build covers</h3>
              <ul className="mt-4 border-t border-[color:var(--color-border)]">
                {service.bullets.map((b) => (
                  <li
                    key={b}
                    className="border-b border-[color:var(--color-border)] py-3 text-base text-text-2"
                  >
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>
      )}

      {!detail && (
        <Section heading="What does the build cover?" ground={nextGround()}>
          <ul className="mt-10 max-w-measure border-t border-[color:var(--color-border)]">
            {service.bullets.map((b) => (
              <li
                key={b}
                className="border-b border-[color:var(--color-border)] py-4 text-base text-text-2"
              >
                {b}
              </li>
            ))}
          </ul>
        </Section>
      )}

      {hasProof && (
        <Section
          id="work"
          heading="Where have we used it?"
          lede="Pulled from our case studies, our own products and the industry pages, so it only lists work that exists."
          ground={nextGround()}
        >
          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-12">
            {cases.length > 0 && (
              <div className="lg:col-span-7">
                <h3 className="text-lg text-text">Case studies</h3>
                <ul className="mt-4 border-t border-[color:var(--color-border)]">
                  {cases.map((c) => (
                    <li key={c.slug} className="border-b border-[color:var(--color-border)]">
                      <Link
                        href={`/case-studies/${c.slug}`}
                        className="group block py-5"
                      >
                        <span className="block text-md font-semibold text-text group-hover:text-link group-hover:underline group-hover:underline-offset-4">
                          {c.title}
                        </span>
                        <span className="mt-1 block max-w-measure text-base text-text-2">
                          {c.problem}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className={cases.length > 0 ? "space-y-10 lg:col-span-5" : "grid gap-10 lg:col-span-12 lg:grid-cols-2"}>
              {built.length > 0 && (
                <div>
                  <h3 className="text-lg text-text">Built by us</h3>
                  <ul className="mt-4 border-t border-[color:var(--color-border)]">
                    {built.map((p) => (
                      <li key={p.slug} className="border-b border-[color:var(--color-border)]">
                        <Link href={`/products/${p.slug}`} className="group block py-5">
                          <span className="flex flex-wrap items-center gap-3">
                            <span className="text-md font-semibold text-text group-hover:text-link group-hover:underline group-hover:underline-offset-4">
                              {p.name}
                            </span>
                            <StatusChip status={p.status} />
                          </span>
                          <span className="mt-1 block text-base text-text-2">{p.tagline}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {domains.length > 0 && (
                <div>
                  <h3 className="text-lg text-text">Industries that rely on it</h3>
                  <ul className="mt-4 border-t border-[color:var(--color-border)]">
                    {domains.map((d) => (
                      <li key={d.slug} className="border-b border-[color:var(--color-border)]">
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
          </div>
        </Section>
      )}

      {service.slug === "inference-engineering" && <ModelRadar />}

      {detail && (
        <Section ground={nextGround()}>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5" data-reveal>
              <h2 className="text-3xl text-text">{`Questions about ${lower}`}</h2>
              <p className="mt-5 max-w-measure text-md text-text-2">
                These two are specific to this service. Ownership, lock-in, run cost and data
                residency are answered in the{" "}
                <Link href="/#faq" className="font-semibold text-link underline-offset-4 hover:underline">
                  main FAQ
                </Link>
                .
              </p>
            </div>
            <ul className="lg:col-span-7">
              {detail.faqs.map((f) => (
                <li key={f.question} className="border-t border-[color:var(--color-border)] last:border-b">
                  <details className="group">
                    <summary className="flex min-h-[60px] cursor-pointer list-none items-center justify-between gap-6 py-4 text-md font-semibold text-text marker:content-none [&::-webkit-details-marker]:hidden">
                      {f.question}
                      <span aria-hidden className="shrink-0 text-lg text-muted group-open:hidden">
                        +
                      </span>
                      <span aria-hidden className="hidden shrink-0 text-lg text-muted group-open:block">
                        &minus;
                      </span>
                    </summary>
                    <p className="max-w-measure pb-6 pr-10 text-base text-text-2">{f.answer}</p>
                  </details>
                </li>
              ))}
            </ul>
          </div>
        </Section>
      )}

      {siblings.length > 0 && (
        <Section
          heading="Related services"
          lede={`Other services in ${service.group.charAt(0).toLowerCase() + service.group.slice(1)}.`}
          ground={nextGround()}
        >
          <ul className="mt-10 grid grid-cols-1 border-t border-[color:var(--color-border)] md:grid-cols-2 md:gap-x-12">
            {siblings.map((sib) => (
              <li key={sib.slug} className="border-b border-[color:var(--color-border)] py-6">
                <h3 className="text-xl text-text">
                  <Link
                    href={`/services/${sib.slug}`}
                    className="underline-offset-4 hover:text-link hover:underline"
                  >
                    {sib.title}
                  </Link>
                </h3>
                <p className="mt-2 max-w-measure text-base text-text-2">{sib.short}</p>
              </li>
            ))}
          </ul>
          <SectionCta href="/services">{`All ${services.length} services`}</SectionCta>
        </Section>
      )}

      <CtaBlock />
    </>
  );
}
