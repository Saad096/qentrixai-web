/**
 * The sections of a service page, in the template order from
 * research/keywords-2026.md §4.2. Each one fills both halves of its row:
 * a list beside a panel, a photo or a second list, never a widget beside
 * empty space.
 *
 * Review round 1 (defect 5): every service page used to repeat the full
 * five-stage process, the five handover items and the cost-tracking list,
 * word for word. Those shared blocks are now compact here and link to the
 * one full explanation (/about#how-we-work), so each page's length goes
 * to what is unique to that service.
 */
import Link from "next/link";
import { Check, Plus, X } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { CaseCard, ProductCard, cardGrid, lastRowSpan } from "@/components/sections/detail/Cards";
import { StatusChip } from "@/components/ui/DeviceFrame";
import { PRIMARY_CTA } from "@/data/navigation";
import type { CaseStudy } from "@/data/caseStudies";
import type { Product } from "@/data/products";
import { COST_SUMMARY, LAST_UPDATED } from "./serviceCopy";
import { cn, formatDate } from "@/lib/utils";

type Ground = "base" | "band";
const rule = "border-[color:var(--color-border)]";

/* ------------------------------------------------------------------ */
/* When this fits / when it doesn't                                    */
/* ------------------------------------------------------------------ */
export function FitSection({
  fits,
  notFit,
  ground = "base",
}: {
  fits: string[];
  notFit: { text: string; href?: string; link?: string }[];
  ground?: Ground;
}) {
  return (
    <Section ground={ground} heading="When this fits, and when it doesn't">
      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <div className="rounded-lg bg-surface p-6 md:p-9">
          <h3 className="text-xl text-text">It fits if</h3>
          <ul className="mt-5 space-y-4">
            {fits.map((f) => (
              <li key={f} className="flex gap-3 text-md text-text">
                <Check aria-hidden className="mt-1 size-5 shrink-0 text-success" />
                {f}
              </li>
            ))}
          </ul>
        </div>
        <div className={`rounded-lg border ${rule} p-6 md:p-9`}>
          <h3 className="text-xl text-text">Look elsewhere if</h3>
          <ul className="mt-5 space-y-4">
            {notFit.map((n) => (
              <li key={n.text} className="flex gap-3 text-md text-text-2">
                <X aria-hidden className="mt-1 size-5 shrink-0 text-muted" />
                <span>
                  {n.text}
                  {n.href && n.link && (
                    <>
                      {" "}
                      <Link
                        href={n.href}
                        className="font-semibold text-link underline underline-offset-4 hover:no-underline"
                      >
                        {n.link}
                      </Link>
                    </>
                  )}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Problems we solve, in the buyer's words                             */
/* ------------------------------------------------------------------ */
export function ProblemsSection({
  intro,
  problems,
  photo,
  /* The items are the buyer's own questions, so the band says so
     (review round 3, defect 11). */
  heading = "Questions owners ask",
  ground = "band",
  children,
}: {
  intro?: string;
  problems: { q: string; a: string }[];
  photo?: string;
  heading?: string;
  ground?: Ground;
  children?: React.ReactNode;
}) {
  return (
    <Section ground={ground}>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <h2 className="text-3xl text-text">{heading}</h2>
          {intro && <p className="mt-5 max-w-measure text-md text-text-2">{intro}</p>}
          {photo && (
            <Photo
              slug={photo}
              small
              aspect="aspect-[4/3]"
              sizes="38vw"
              /* Beside the list on desktop; on a phone it only added a
                 screen of height between the heading and the answers. */
              className="mt-9 hidden rounded-lg lg:block"
            />
          )}
        </div>
        <ul className="lg:col-span-7 lg:pt-2">
          {problems.map((p) => (
            <li key={p.q} className={`border-t ${rule} py-6 first:border-t-0 first:pt-0 md:py-8`}>
              <h3 className="text-xl text-text md:text-2xl">{p.q}</h3>
              <p className="mt-3 max-w-measure text-md text-text-2">{p.a}</p>
            </li>
          ))}
        </ul>
      </div>
      {children}
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* What we build                                                       */
/* ------------------------------------------------------------------ */
export function BuildSection({
  lede,
  stages,
  scope,
  outcomes,
  tools,
  heading = "What we build",
  id,
  note,
  ground = "base",
}: {
  id?: string;
  /** One honest closing line, e.g. when no published work covers this service. */
  note?: React.ReactNode;
  lede?: string;
  stages?: { title: string; body: string }[];
  scope: string[];
  outcomes: string[];
  /**
   * The tools for this service, shown under what we build. Folded in here
   * from a section of its own (review round 1, defect 5); StackSection is
   * kept for pages that still want it standalone.
   */
  tools?: string[];
  heading?: string;
  ground?: Ground;
}) {
  return (
    <Section id={id} ground={ground} heading={heading} lede={lede}>
      {stages && stages.length > 0 && (
        /* The stages are the order the work happens in, so they're numbered. */
        <ol className={cn("mt-12 grid gap-8", stages.length >= 3 ? "md:grid-cols-3" : "md:grid-cols-2")}>
          {stages.map((s, i) => (
            <li key={s.title} className={`border-t-2 border-[color:var(--color-border-strong)] pt-6`}>
              <span className="font-data text-sm font-semibold text-link">Step {i + 1}</span>
              <h3 className="mt-2 text-xl text-text">{s.title}</h3>
              <p className="mt-3 text-base text-text-2">{s.body}</p>
            </li>
          ))}
        </ol>
      )}
      <div className={`mt-12 grid gap-6 rounded-lg border ${rule} p-7 md:p-9 lg:grid-cols-12 lg:gap-10`}>
        <h3 className="text-xl text-text lg:col-span-3">What&rsquo;s included</h3>
        <ul className="grid gap-x-10 sm:grid-cols-2 lg:col-span-9">
          {scope.map((b) => (
            <li key={b} className={`flex gap-3 border-b ${rule} py-3.5 text-base text-text-2`}>
              <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-link" />
              {b}
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-6 rounded-lg bg-surface p-7 md:p-9">
        <h3 className="text-xl text-text">What you can check on day one</h3>
        <ul className="mt-6 grid gap-6 md:grid-cols-3">
          {outcomes.map((o) => (
            <li key={o} className="flex gap-3 text-md text-text">
              <Check aria-hidden className="mt-1 size-5 shrink-0 text-link" />
              {o}
            </li>
          ))}
        </ul>
      </div>
      {tools && tools.length > 0 && (
        <div className="mt-12 grid gap-5 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <h3 className="text-xl text-text">The tools we use</h3>
            <p className="mt-2 max-w-measure text-base text-text-2">
              No lock-in to one AI supplier: the model can be switched with a settings change, and
              the quality checks show whether the new one holds up.
            </p>
          </div>
          <ul className="flex flex-wrap content-start gap-2 lg:col-span-8">
            {tools.map((t) => (
              <li
                key={t}
                className={`flex min-h-[44px] items-center rounded-md border ${rule} bg-bg px-4 text-base font-semibold text-text`}
              >
                {t}
              </li>
            ))}
          </ul>
        </div>
      )}
      {note && <p className="mt-12 max-w-[68ch] text-base text-text-2">{note}</p>}
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Proof: case studies with photos, products with real screens          */
/* ------------------------------------------------------------------ */
export function ProofSection({
  cases,
  products,
  heading = "Where we've done this before",
  lede,
  ground = "band",
  compactProducts = false,
}: {
  cases: { study: CaseStudy; photo?: string }[];
  products: Product[];
  heading?: string;
  lede?: string;
  ground?: Ground;
  /**
   * Prototypes as a short linked list instead of screenshot cards. Service
   * pages use it: client case studies are the stronger proof, and three
   * screenshot cards made this the longest block on the page.
   */
  compactProducts?: boolean;
}) {
  /* Nothing to show means no band at all: a heading over a "we haven't
     done this yet" box left half a row empty (review round 3, defect 4).
     Pages with no related work say so in one line elsewhere. */
  if (cases.length === 0 && products.length === 0) return null;
  return (
    <Section
      id="work"
      ground={ground}
      heading={heading}
      lede={
        lede ??
        (cases.length > 0
          ? "Our contracts keep client names private. The prototypes are our own builds, made to test a method, and not for sale."
          : "These are our own prototypes, built to test a method and not for sale. No client case study covers this service yet.")
      }
    >
      {cases.length > 0 && (
        <>
          {products.length > 0 && <h3 className="mt-12 text-xl text-text">Case studies</h3>}
          <ul className={cn(products.length > 0 ? "mt-5" : "mt-12", cardGrid(cases.length))}>
            {cases.map(({ study, photo }, i) => (
              <li key={study.slug} className={lastRowSpan(i, cases.length)}>
                <CaseCard study={study} photo={photo} wide={cases.length === 1} />
              </li>
            ))}
          </ul>
        </>
      )}

      {products.length > 0 && (
        <>
          <h3 className={cn("text-xl text-text", cases.length > 0 ? "mt-14" : "mt-12")}>Our prototypes</h3>
          {compactProducts ? (
            <ul
              className={cn(
                `mt-5 grid border-t ${rule} md:gap-x-10`,
                products.length >= 3 ? "md:grid-cols-3" : products.length === 2 && "md:grid-cols-2"
              )}
            >
              {products.map((p) => (
                <li key={p.slug} className={`border-b ${rule}`}>
                  <Link href={`/products/${p.slug}`} className="group block py-5">
                    <span className="flex flex-wrap items-center gap-3">
                      <span className="text-lg font-semibold text-text group-hover:text-link group-hover:underline group-hover:underline-offset-4">
                        {p.name}
                      </span>
                      <StatusChip status={p.status} />
                    </span>
                    <span className="mt-2 block text-base text-text-2">{p.tagline}</span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <ul className={cn("mt-5", cardGrid(products.length))}>
              {products.map((p, i) => (
                <li key={p.slug} className={lastRowSpan(i, products.length)}>
                  <ProductCard product={p} wide={products.length === 1} />
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* How the engagement runs, and what you own                           */
/* ------------------------------------------------------------------ */
const textLink = "font-semibold text-link underline underline-offset-4 hover:no-underline";

/** The one line that stands in for the shared process block. */
export function ProcessLink({ className }: { className?: string }) {
  return (
    <p className={cn("max-w-[68ch] text-base text-text-2", className)}>
      Every project follows the same stages, with a working version on your own data each week.{" "}
      <Link href="/about#how-we-work" className={textLink}>
        How a project runs, and what you keep
      </Link>
    </p>
  );
}

/**
 * A service's own steps (strategy, staffing, managed support), which differ
 * from the five project stages. The five stages themselves are spelled out
 * once, on /about#how-we-work; every other service page links there
 * (review round 3, defect 6).
 */
export function EngagementSection({
  steps,
  ground = "base",
}: {
  steps?: { title: string; body: string }[];
  ground?: Ground;
}) {
  if (!steps) return null;
  return (
    <Section ground={ground} heading="How this kind of work runs">
      <ol className={cn("mt-8 grid gap-6 md:grid-cols-2", steps.length === 5 ? "lg:grid-cols-5" : "lg:grid-cols-4")}>
        {steps.map((p, i) => (
          <li key={p.title} className={`border-t-2 border-[color:var(--color-border-strong)] pt-4`}>
            <span className="font-data text-sm font-semibold text-link">Step {i + 1}</span>
            <h3 className="mt-1 text-lg text-text">{p.title}</h3>
            <p className="mt-2 text-base text-text-2">{p.body}</p>
          </li>
        ))}
      </ol>
      <ProcessLink className="mt-6" />
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* What it costs                                                       */
/* ------------------------------------------------------------------ */
export function CostSection({
  drivers,
  ground = "band",
  process = true,
  children,
}: {
  drivers: string[];
  ground?: Ground;
  /** The one-line link to how a project runs (off where the page has its own steps). */
  process?: boolean;
  /** Extra page-specific material under the two panels. */
  children?: React.ReactNode;
}) {
  return (
    <Section ground={ground}>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-6">
          <h2 className="text-3xl text-text">What it costs</h2>
          <p className="mt-5 max-w-measure text-md text-text-2">
            Projects range from about 5,000 for a focused assessment or a small build to 300,000
            or more for a large program, in dollars, pounds or euros. Each is quoted at a fixed
            price in writing after a scoping call. These are the things that move the price.
          </p>
          <ul className={`mt-8 border-t ${rule}`}>
            {drivers.map((d) => (
              <li key={d} className={`border-b ${rule} py-4 text-md text-text`}>
                {d}
              </li>
            ))}
          </ul>
          {process && <ProcessLink className="mt-6" />}
        </div>
        <div className="lg:col-span-6">
          {/* The same on every service page, so it's said in two lines
              rather than as a four-item list repeated twenty times. */}
          <div className="h-full rounded-lg bg-bg p-6 shadow-1 md:p-9">
            <h3 className="text-xl text-text">How you keep track of the cost</h3>
            <p className="mt-4 max-w-measure text-md text-text-2">{COST_SUMMARY}</p>
            <div className="mt-6">
              <Button href={PRIMARY_CTA.href}>{PRIMARY_CTA.label}</Button>
            </div>
          </div>
        </div>
      </div>
      {children}
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Stack, with the model kept replaceable                              */
/* ------------------------------------------------------------------ */
export function StackSection({ tools, ground = "base" }: { tools: string[]; ground?: Ground }) {
  return (
    <Section
      ground={ground}
      heading="The tools we use, with no lock-in to one AI supplier"
      lede="We choose the tools for each project and change them when something works better. The AI model can be switched to another supplier's with a settings change, and the quality checks show whether the new one holds up."
    >
      <ul className="mt-8 flex flex-wrap gap-2 md:mt-10 md:gap-3">
        {tools.map((t) => (
          <li
            key={t}
            className={`flex min-h-[44px] items-center rounded-md border ${rule} bg-bg px-4 text-base font-semibold text-text md:min-h-[52px] md:px-5 md:text-md`}
          >
            {t}
          </li>
        ))}
      </ul>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* FAQ                                                                 */
/* ------------------------------------------------------------------ */
export function FaqSection({
  heading,
  faqs,
  aside,
  ground = "band",
}: {
  heading: string;
  faqs: { question: string; answer: string }[];
  aside?: React.ReactNode;
  ground?: Ground;
}) {
  /* A "1 more" link hides one answer behind a click it isn't worth
     (review round 3, defect 11), so a lone extra question is shown. */
  const shown = faqs.length === FAQ_SHOWN + 1 ? faqs.length : FAQ_SHOWN;
  return (
    <Section id="faq" ground={ground}>
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <h2 className="text-3xl text-text">{heading}</h2>
          {aside ?? (
            <p className="mt-5 max-w-measure text-md text-text-2">
              Who owns the work, where your data is kept and what it costs to run are answered in
              the{" "}
              <Link href="/#faq" className="font-semibold text-link underline underline-offset-4 hover:no-underline">
                main FAQ
              </Link>
              . Anything else, ask on the call.
            </p>
          )}
        </div>
        <div className="lg:col-span-7">
          <ul>
            {faqs.slice(0, shown).map((f, i) => (
              <FaqItem key={f.question} f={f} open={i === 0} />
            ))}
          </ul>
          {/* Three questions, then the rest on request (review round 2,
              defect 9). Native details: keyboard and screen reader for free,
              and the answers stay on the page for the FAQ schema. */}
          {faqs.length > shown && (
            <details className="group/more">
              <summary className="my-2 inline-flex min-h-[44px] cursor-pointer list-none items-center text-base font-semibold text-link underline underline-offset-4 marker:content-none hover:no-underline [&::-webkit-details-marker]:hidden">
                <span className="group-open/more:hidden">{`${faqs.length - shown} more questions`}</span>
                <span className="hidden group-open/more:inline">Fewer questions</span>
              </summary>
              <ul>
                {faqs.slice(shown).map((f) => (
                  <FaqItem key={f.question} f={f} />
                ))}
              </ul>
            </details>
          )}
        </div>
      </div>
    </Section>
  );
}

const FAQ_SHOWN = 3;

function FaqItem({ f, open = false }: { f: { question: string; answer: string }; open?: boolean }) {
  return (
    <li className={`border-t ${rule} last:border-b`}>
      <details className="group" open={open}>
        <summary className="-mx-3 flex min-h-[60px] cursor-pointer list-none items-center justify-between gap-6 rounded-sm px-3 py-4 text-md font-semibold text-text transition-colors duration-[var(--motion-fast)] marker:content-none hover:bg-text/[0.04] [&::-webkit-details-marker]:hidden">
          {f.question}
          <Plus
            aria-hidden="true"
            className="size-5 shrink-0 text-muted transition-transform duration-[var(--motion-fast)] group-open:rotate-45 motion-reduce:transition-none"
          />
        </summary>
        <p className="max-w-measure pb-6 pr-10 text-base text-text-2">{f.answer}</p>
      </details>
    </li>
  );
}

/* ------------------------------------------------------------------ */
/* Related services, industries and insights                           */
/* ------------------------------------------------------------------ */
export function RelatedSection({
  heading = "Related services, industries and articles",
  services,
  industries,
  insights,
  ground = "base",
}: {
  heading?: string;
  services: { slug: string; title: string; short: string }[];
  industries: { slug: string; name: string }[];
  insights: { key: string; title: string; href: string; date: string; external: boolean }[];
  ground?: Ground;
}) {
  const cols = [services.length > 0, industries.length > 0, insights.length > 0].filter(Boolean).length;
  return (
    <Section ground={ground} heading={heading}>
      <div className={cn("mt-10 grid gap-10 lg:gap-12", cols === 3 ? "lg:grid-cols-3" : cols === 2 ? "lg:grid-cols-2" : "")}>
        {services.length > 0 && (
          <div>
            <h3 className="text-lg text-text">Services</h3>
            <ul className={`mt-4 border-t ${rule}`}>
              {services.map((s) => (
                <li key={s.slug} className={`border-b ${rule}`}>
                  <Link href={`/services/${s.slug}`} className="group flex min-h-[44px] flex-col justify-center py-3 md:block md:py-4">
                    <span className="block text-base font-semibold text-text group-hover:text-link group-hover:underline group-hover:underline-offset-4">
                      {s.title}
                    </span>
                    {/* The one-line summary from md up; on a phone the title is
                        enough to choose by, and the list stays short. */}
                    <span className="mt-1 hidden text-sm text-text-2 md:block">{s.short}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
        {industries.length > 0 && (
          <div>
            <h3 className="text-lg text-text">Industries</h3>
            <ul className={`mt-4 border-t ${rule}`}>
              {industries.map((d) => (
                <li key={d.slug} className={`border-b ${rule}`}>
                  <Link href={`/industries/${d.slug}`} className="group flex min-h-[44px] items-center py-3 md:py-4">
                    <span className="text-base font-semibold text-text group-hover:text-link group-hover:underline group-hover:underline-offset-4">
                      {d.name}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
        {insights.length > 0 && (
          <div>
            <h3 className="text-lg text-text">Articles</h3>
            <ul className={`mt-4 border-t ${rule}`}>
              {insights.map((p) => {
                const inner = (
                  <>
                    <span className="block text-base font-semibold text-text group-hover:text-link group-hover:underline group-hover:underline-offset-4">
                      {p.title}
                    </span>
                    <span className="mt-1 block text-sm text-muted">
                      {formatDate(p.date)}
                      {p.external ? ", on our blog" : ""}
                    </span>
                  </>
                );
                return (
                  <li key={p.key} className={`border-b ${rule}`}>
                    {p.external ? (
                      <a href={p.href} className="group block py-4">
                        {inner}
                      </a>
                    ) : (
                      <Link href={p.href} className="group block py-4">
                        {inner}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>
    </Section>
  );
}

/** The visible freshness date (research/keywords-2026.md §4.2, item 12). */
export function LastUpdated() {
  return (
    <Container className="pb-12">
      <p className="text-sm text-muted">
        Last updated: <time dateTime="2026-11">{LAST_UPDATED}</time>
      </p>
    </Container>
  );
}
