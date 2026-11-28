/**
 * The sections of a service page, in the template order from
 * research/keywords-2026.md §4.2. Each one fills both halves of its row:
 * a list beside a panel, a photo or a second list, never a widget beside
 * empty space.
 *
 * Review round 1 (defect 5): every service page used to repeat the full
 * five-stage process, the five handover items and the cost-tracking list,
 * word for word. Those shared blocks are now compact here and link to the
 * one full explanation (/about#how-we-work and the six-week pilot page),
 * so each page's length goes to what is unique to that service.
 */
import Link from "next/link";
import { Check, Plus, X } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { CaseCard, ProductCard, cardGrid, lastRowSpan } from "@/components/sections/detail/Cards";
import { StatusChip } from "@/components/ui/DeviceFrame";
import { phases } from "@/data/company";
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
  heading = "Problems this solves",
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
  ground = "base",
}: {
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
    <Section ground={ground} heading={heading} lede={lede}>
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
  const none = cases.length === 0 && products.length === 0;
  return (
    <Section
      id="work"
      ground={ground}
      heading={heading}
      lede={
        lede ??
        (none
          ? undefined
          : "Our contracts keep client names private. The prototypes are our own builds, made to test a method, and not for sale.")
      }
    >
      {none && (
        <div className={`mt-10 rounded-lg border ${rule} p-7 md:p-9`}>
          <p className="max-w-measure text-md text-text-2">
            We haven&rsquo;t published a case study for this service yet. The same way of working
            (quality checks, a record of every answer, cost tracking and a full handover) runs
            through every case study we have.
          </p>
          <div className="mt-6">
            <Button href="/case-studies" variant="secondary">
              Read our case studies
            </Button>
          </div>
        </div>
      )}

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
const HANDOVER = [
  { item: "The software", detail: "All the code, in your company's own accounts." },
  { item: "Quality checks", detail: "Tests that stop a change making answers worse." },
  { item: "A record of every answer", detail: "What the system did and why, searchable." },
  { item: "A running-cost view", detail: "Spend per task, per day and per supplier." },
  { item: "Operating instructions", detail: "How to update it and undo an update. Your staff do both before we step back." },
];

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

export function EngagementSection({
  steps,
  full = false,
  ground = "base",
}: {
  /** Overrides the five build phases for staffing, operations and strategy work. */
  steps?: { title: string; body: string }[];
  /**
   * The full timeline with the handover panel. Only the six-week pilot page
   * uses it: it is the one place the whole process is spelled out for a
   * service. Every other page shows the compact version and links there.
   */
  full?: boolean;
  ground?: Ground;
}) {
  const seq = steps
    ? steps.map((s) => ({ title: s.title, body: s.body, keep: undefined as string | undefined }))
    : phases.map((p) => ({ title: p.title, body: p.body, keep: p.artifact }));
  const cols = seq.length === 5 ? "lg:grid-cols-5" : "lg:grid-cols-4";

  if (!full) {
    /* The shared five stages were the same block on 23 pages (review
       round 2, defect 9). Pages without their own steps now carry a
       one-line link in CostSection instead, and render nothing here. */
    if (!steps) return null;
    return (
      <Section ground={ground} heading="How this kind of work runs">
        {/* This service's own steps are unique to the page, so they keep
            their one-line descriptions. */}
        <ol className={cn("mt-8 grid gap-6 md:grid-cols-2", cols)}>
          {seq.map((p, i) => (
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

  return (
    <Section
      ground={ground}
      heading="How a project runs"
      lede="You see it working on your own data every week, measured against a target we agree with you in week one."
    >
      <div className="relative mt-12">
        <div aria-hidden="true" className="absolute left-0 right-0 top-[15px] hidden h-px bg-[color:var(--color-border-strong)] lg:block" />
        <div aria-hidden="true" data-reveal className="rule-fill absolute left-0 right-0 top-[15px] hidden h-px bg-brand lg:block" />
        <ol className={cn("relative grid gap-8 md:grid-cols-2 lg:gap-6", cols)}>
          {seq.map((p, i) => (
            <li key={p.title}>
              <span className="relative z-10 grid size-8 place-items-center rounded-full bg-brand text-sm font-semibold text-on-brand">
                {i + 1}
              </span>
              <h3 className="mt-5 text-xl text-text">{p.title}</h3>
              <p className="mt-2 text-base text-text-2">{p.body}</p>
              {p.keep && (
                <p className="mt-3 text-sm text-muted">
                  You keep <span className="text-text">{p.keep}</span>
                </p>
              )}
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-14 rounded-lg bg-surface p-7 md:p-9">
        <h3 className="text-xl text-text">What you keep at handover</h3>
        <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {HANDOVER.map((h) => (
            <li key={h.item} className="flex gap-3">
              <Check aria-hidden className="mt-1 size-5 shrink-0 text-link" />
              <div>
                <p className="text-md font-semibold text-text">{h.item}</p>
                <p className="mt-1 text-sm text-text-2">{h.detail}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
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
            We agree the scope before we quote, so there&rsquo;s no rate card. These are the
            things that move the price.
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
            <p className="mt-4 max-w-measure text-base text-text-2">
              Bring rough monthly volumes to a call and we&rsquo;ll talk through the cost to build
              and to run.
            </p>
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
            {faqs.slice(0, FAQ_SHOWN).map((f, i) => (
              <FaqItem key={f.question} f={f} open={i === 0} />
            ))}
          </ul>
          {/* Three questions, then the rest on request (review round 2,
              defect 9). Native details: keyboard and screen reader for free,
              and the answers stay on the page for the FAQ schema. */}
          {faqs.length > FAQ_SHOWN && (
            <details className="group/more">
              <summary className="my-2 inline-flex min-h-[44px] cursor-pointer list-none items-center text-base font-semibold text-link underline underline-offset-4 marker:content-none hover:no-underline [&::-webkit-details-marker]:hidden">
                <span className="group-open/more:hidden">{`More questions (${faqs.length - FAQ_SHOWN})`}</span>
                <span className="hidden group-open/more:inline">Fewer questions</span>
              </summary>
              <ul>
                {faqs.slice(FAQ_SHOWN).map((f) => (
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
