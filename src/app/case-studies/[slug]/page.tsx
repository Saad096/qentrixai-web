import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { CtaBlock, CLOSING } from "@/components/sections/FaqCta";
import { DetailHero } from "@/components/sections/detail/DetailHero";
import { CaseCard, ProductCard } from "@/components/sections/detail/Cards";
import { photoPicker } from "@/components/sections/detail/photoPicker";
import { caseStudyDetail } from "@/data/caseStudyDetail";
import { caseStudies } from "@/data/caseStudies";
import { services } from "@/data/services";
import { products } from "@/data/products";
import { industries } from "@/data/industries";
import { CASE_PHOTOS } from "@/data/servicePhotos";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";

type Params = { slug: string };

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

/** Title and meta per case study, from docs/seo-plan.md (2026-11-27). */
const SEO: Record<string, { title: string; meta: string }> = {
  "multi-agent-ai-platform": {
    title: "Case Study: AI Agents for Back-Office Work",
    meta: "How a set of AI agents took over repeat back-office tasks, with approvals and an audit trail. Problem, build, checks and outcome.",
  },
  "enterprise-document-intelligence": {
    title: "Case Study: AI Document Search, Regulated Firm",
    meta: "A regulated firm needed answers from its own documents, with the source shown and access rules kept. What we built and how it was tested.",
  },
  "voice-recruitment-automation": {
    title: "Case Study: AI Voice Agent for Screening Calls",
    meta: "A voice agent that runs first-round recruitment screening calls and passes candidates to recruiters, with recordings and scores to review.",
  },
  "meeting-intelligence-platform": {
    title: "Case Study: AI Meeting Minutes with Approval",
    meta: "AI that drafts minutes, decisions and actions from meetings, with a reviewer approving before anything is sent. How it was built and checked.",
  },
  "ai-ivr-platform": {
    title: "Case Study: Replacing a Call Center IVR with AI",
    meta: "A voice agent replaced press-1 phone menus, answered known requests and handed unsure calls to staff. Design, testing and rollout.",
  },
  "computer-vision-systems": {
    title: "Case Study: On-Device Face Recognition",
    meta: "Attendance tracking with face recognition that runs on the device, without sending images to the cloud. Accuracy checks and privacy design.",
  },
};

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const c = caseStudies.find((x) => x.slug === slug);
  if (!c) return buildMetadata({ title: "Case study not found", path: `/case-studies/${slug}` });
  return buildMetadata({
    title: SEO[c.slug]?.title ?? c.title,
    description: SEO[c.slug]?.meta ?? c.problem,
    path: `/case-studies/${c.slug}`,
  });
}

/* Relations, derived from the data (same rule as the service template):
   the category names the service, or enough distinctive tools are shared,
   each weighted by how rare it is across the catalogue. */
const GENERIC = new Set(["ai", "and", "&", "platform", "framework", "development"]);
const toolFreq = new Map<string, number>();
for (const s of services) for (const t of s.technologies) toolFreq.set(t, (toolFreq.get(t) ?? 0) + 1);
const overlap = (a: string[], b: string[]) =>
  a.filter((t) => b.includes(t)).reduce((sum, t) => sum + 1 / (toolFreq.get(t) ?? 1), 0);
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

/**
 * The outcome text ends "Handed over: a, b and c." Split it so the result
 * and the handover read as two things. A study without that sentence keeps
 * its outcome whole.
 */
function splitOutcome(outcome: string) {
  const [result, handed] = outcome.split(/Handed over:\s*/);
  if (!handed) return { result: outcome.trim(), owned: [] as string[] };
  const owned = handed
    .replace(/\.\s*$/, "")
    .split(/,\s*|\s+and\s+(?=(?:the|an?|a)\s)/)
    .map((x) => x.trim())
    .filter(Boolean)
    .map((x) => x.charAt(0).toUpperCase() + x.slice(1));
  return { result: result.trim(), owned };
}

const rule = "border-[color:var(--color-border)]";

export default async function CaseStudyDetail({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const study = caseStudies.find((c) => c.slug === slug);
  if (!study) notFound();

  const detail = caseStudyDetail[study.slug];
  const { result, owned } = splitOutcome(study.outcome);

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

  const photos = photoPicker();
  const heroPhoto = photos.pick(CASE_PHOTOS[study.slug] ?? []);
  // Text-only: each study's photo belongs to its own hero (round 2, defect 3).
  const others = caseStudies
    .filter((c) => c.slug !== study.slug)
    .slice(0, 3)
    .map((c) => ({ study: c }));

  // The hero leads with what changed for the client, not with what we built.
  const headline = result.split(/(?<=\.)\s/)[0];
  const measuredInBuild = owned.length > 0;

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

      <DetailHero
        trail={[
          { name: "Home", href: "/" },
          { name: "Case studies", href: "/case-studies" },
          { name: study.title },
        ]}
        title={study.title}
        sub={headline}
        photo={heroPhoto}
        secondary={{ label: "All client case studies", href: "/case-studies" }}
        facts={[
          { label: "Client", value: `${study.profile}. Name withheld under NDA.` },
          {
            label: "Service",
            value: primary ? (
              <Link href={`/services/${primary.slug}`} className="font-semibold text-link underline underline-offset-4 hover:no-underline">
                {primary.title}
              </Link>
            ) : (
              study.category
            ),
          },
        ]}
      />

      {/* The problem */}
      <Section ground="base">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <h2 className="text-3xl text-text">The problem</h2>
            {/* The detail context restates the problem at more length, so
                one or the other, never both. */}
            <p className="mt-6 max-w-measure text-md text-text">{detail?.context ?? study.problem}</p>
          </div>
          {detail && (
            <div className="rounded-lg bg-surface p-7 md:p-9 lg:col-span-5">
              <h3 className="text-xl text-text">What made it hard</h3>
              <ul className={`mt-4 border-t ${rule}`}>
                {detail.constraints.map((c) => (
                  <li key={c} className={`border-b ${rule} py-4 text-base text-text-2 last:border-b-0`}>
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </Section>

      {/* What we built */}
      <Section ground="band" heading="What we built" lede={study.solution}>
        {detail && (
          /* The flow is the order a request moves through the system. One
             inline sequence under the lede: four short labels don't fill
             four cards (review round 2, defect 15). */
          <ol className="mt-8 flex flex-col gap-3 rounded-lg bg-bg p-6 shadow-1 md:flex-row md:flex-wrap md:items-center md:gap-x-2 md:gap-y-4 md:p-7">
            {detail.flow.map((f, i) => (
              <li key={f.label} className="flex items-center gap-3">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-brand text-sm font-semibold text-on-brand">
                  {i + 1}
                </span>
                <span className="text-md">
                  <span className="font-semibold text-text">{f.label}</span>
                  <span className="text-text-2">: {f.sub}</span>
                </span>
                {i < detail.flow.length - 1 && (
                  <span aria-hidden="true" className="hidden px-2 text-muted md:inline">
                    &rarr;
                  </span>
                )}
              </li>
            ))}
          </ol>
        )}
        {detail && measuredInBuild && (
          <div className="mt-6 rounded-lg bg-bg p-7 shadow-1 md:p-9">
            <h3 className="text-xl text-text">What we set up to measure</h3>
            <ul className="mt-5 grid gap-x-10 gap-y-4 md:grid-cols-2">
              {detail.measured.map((m) => (
                <li key={m} className="flex gap-3 text-md text-text-2">
                  <Check aria-hidden className="mt-1 size-5 shrink-0 text-link" />
                  {m}
                </li>
              ))}
            </ul>
          </div>
        )}
      </Section>

      {/* Decisions */}
      {detail && (
        <Section
          ground="base"
          heading="The choices we made, and what we turned down"
          lede="Each choice with the option we rejected, because the rejected option explains the choice."
        >
          <ul className={`mt-10 border-t ${rule}`}>
            {detail.decisions.map((d) => (
              <li key={d.choice} className={`grid gap-x-12 gap-y-3 border-b ${rule} py-8 lg:grid-cols-12`}>
                <h3 className="text-xl text-text lg:col-span-5">{d.choice}</h3>
                <div className="max-w-measure lg:col-span-7">
                  <p className="text-md text-text-2">{d.why}</p>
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

      {/* Result and handover. The result and the before/now lists share the
          row; what the client keeps runs the full width under them. */}
      <Section ground="band">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <div className={detail?.change ? "lg:col-span-5" : "lg:col-span-12"}>
            <h2 className="text-3xl text-text">The result</h2>
            <p className="mt-6 max-w-measure text-md text-text">{result}</p>
            {study.metric ? (
              <p className="mt-8">
                <span className="font-data block font-display text-3xl font-semibold text-text">{study.metric.value}</span>
                <span className="mt-2 block max-w-[34ch] text-base text-text-2">{study.metric.label}</span>
              </p>
            ) : (
              <p className="mt-6 max-w-measure text-base text-muted">
                The figures are the client&rsquo;s to publish, and they haven&rsquo;t. This page says
                what changed and what we measured, and stops there.
              </p>
            )}
          </div>
          {detail?.change && (
            <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
              <div className="rounded-lg bg-bg p-7 shadow-1">
                <h3 className="text-xl text-text">Before</h3>
                <ul className="mt-5 space-y-4">
                  {detail.change.before.map((b) => (
                    <li key={b} className="text-md text-text-2">
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-lg bg-bg p-7 shadow-1">
                <h3 className="text-xl text-text">Now</h3>
                <ul className="mt-5 space-y-4">
                  {detail.change.now.map((n) => (
                    <li key={n} className="flex gap-3 text-md text-text">
                      <Check aria-hidden className="mt-1 size-5 shrink-0 text-link" />
                      {n}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>

        {owned.length > 0 ? (
          <div className="mt-6 rounded-lg bg-bg p-7 shadow-1 md:p-9">
            <h3 className="text-xl text-text">What the client keeps</h3>
            <p className="mt-2 max-w-measure text-base text-text-2">
              Handed over at the end of the work. The code and the documentation are the client&rsquo;s.
            </p>
            <ul className="mt-6 grid gap-x-10 gap-y-4 md:grid-cols-2">
              {owned.map((o) => (
                <li key={o} className="flex gap-3 text-md text-text">
                  <Check aria-hidden className="mt-1 size-5 shrink-0 text-link" />
                  {o}
                </li>
              ))}
            </ul>
          </div>
        ) : (
          detail && (
            <div className="mt-6 rounded-lg bg-bg p-7 shadow-1 md:p-9">
              <h3 className="text-xl text-text">What the client&rsquo;s staff can see</h3>
              <ul className="mt-6 grid gap-x-10 gap-y-4 md:grid-cols-2">
                {detail.measured.map((m) => (
                  <li key={m} className="flex gap-3 text-md text-text">
                    <Check aria-hidden className="mt-1 size-5 shrink-0 text-link" />
                    {m}
                  </li>
                ))}
              </ul>
            </div>
          )
        )}
      </Section>

      {/* Related services, products and industries */}
      <Section ground="base" heading="Services and prototypes behind this work">
          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className={built.length > 0 ? "space-y-10 lg:col-span-4" : "grid gap-10 md:grid-cols-2 lg:col-span-12"}>
              {used.length > 0 && (
                <div>
                  <h3 className="text-lg text-text">Services used</h3>
                  <ul className={`mt-4 border-t ${rule}`}>
                    {used.map((s) => (
                      <li key={s.slug} className={`border-b ${rule}`}>
                        <Link href={`/services/${s.slug}`} className="group block py-4">
                          <span className="block text-base font-semibold text-text group-hover:text-link group-hover:underline group-hover:underline-offset-4">
                            {s.title}
                          </span>
                          <span className="mt-1 block text-sm text-text-2">{s.short}</span>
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
            {built.length > 0 && (
              <div className="lg:col-span-8">
                <h3 className="text-lg text-text">Our prototypes using the same methods</h3>
                <p className="mt-1 text-sm text-muted">Our own concept builds and working demos. None is for sale.</p>
                <ul className={`mt-5 grid gap-6 ${built.length > 1 ? "md:grid-cols-2" : ""}`}>
                  {built.map((p) => (
                    <li key={p.slug}>
                      <ProductCard product={p} wide={built.length === 1} />
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* The tool names matter to an IT team, not to the owner reading
              the result, so they sit last and say who they're for. */}
          <div className={`mt-12 border-t ${rule} pt-8`}>
            <h3 className="text-lg text-text">For your IT team</h3>
            <p className="mt-1 text-sm text-muted">The main tools this system was built with.</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {study.stack.map((t) => (
                <li key={t} className="rounded-sm bg-surface px-3 py-1.5 text-sm text-text-2">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </Section>

      <Section ground="band" heading="More case studies">
        <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {others.map(({ study: c }, i) => (
            <li key={c.slug} className={i === 2 ? "md:col-span-2 lg:col-span-1" : undefined}>
              <CaseCard study={c} />
            </li>
          ))}
        </ul>
      </Section>

      <CtaBlock {...CLOSING.caseStudy} />
    </>
  );
}
