/**
 * The sections of a service page, in the template order from
 * research/keywords-2026.md §4.2. Each one fills both halves of its row:
 * a list beside a panel, a photo or a second list, never a widget beside
 * empty space.
 */
import Link from "next/link";
import { Check, Plus, X } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { CaseCard, ProductCard, cardGrid, lastRowSpan } from "@/components/sections/detail/Cards";
import { phases } from "@/data/company";
import { PRIMARY_CTA } from "@/data/navigation";
import type { CaseStudy } from "@/data/caseStudies";
import type { Product } from "@/data/products";
import { COST_VISIBLE, LAST_UPDATED } from "./serviceCopy";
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
        <div className="rounded-lg bg-surface p-7 md:p-9">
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
        <div className={`rounded-lg border ${rule} p-7 md:p-9`}>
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
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <h2 className="text-3xl text-text">{heading}</h2>
          {intro && <p className="mt-5 max-w-measure text-md text-text-2">{intro}</p>}
          {photo && (
            <Photo
              slug={photo}
              small
              aspect="aspect-[4/3]"
              sizes="(min-width: 1024px) 38vw, 100vw"
              className="mt-9 rounded-lg"
            />
          )}
        </div>
        <ul className="lg:col-span-7 lg:pt-2">
          {problems.map((p) => (
            <li key={p.q} className={`border-t ${rule} py-8 first:border-t-0 first:pt-0`}>
              <h3 className="text-2xl text-text">{p.q}</h3>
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
  heading = "What we build",
  ground = "base",
}: {
  lede?: string;
  stages?: { title: string; body: string }[];
  scope: string[];
  outcomes: string[];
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
}: {
  cases: { study: CaseStudy; photo?: string }[];
  products: Product[];
  heading?: string;
  lede?: string;
  ground?: Ground;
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
          <ul className={cn("mt-5", cardGrid(products.length))}>
            {products.map((p, i) => (
              <li key={p.slug} className={lastRowSpan(i, products.length)}>
                <ProductCard product={p} wide={products.length === 1} />
              </li>
            ))}
          </ul>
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

export function EngagementSection({
  steps,
  ground = "base",
}: {
  /** Overrides the five build phases for staffing, operations and strategy work. */
  steps?: { title: string; body: string }[];
  ground?: Ground;
}) {
  const seq = steps
    ? steps.map((s) => ({ title: s.title, body: s.body, keep: undefined as string | undefined }))
    : phases.map((p) => ({ title: p.title, body: p.body, keep: p.artifact }));
  const cols = seq.length === 5 ? "lg:grid-cols-5" : "lg:grid-cols-4";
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
  children,
}: {
  drivers: string[];
  ground?: Ground;
  /** Extra page-specific material under the two panels. */
  children?: React.ReactNode;
}) {
  return (
    <Section ground={ground}>
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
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
        </div>
        <div className="lg:col-span-6">
          <div className="h-full rounded-lg bg-bg p-7 shadow-1 md:p-9">
            <h3 className="text-xl text-text">How you keep track of the cost</h3>
            <ul className="mt-5 space-y-4">
              {COST_VISIBLE.map((c) => (
                <li key={c} className="flex gap-3 text-md text-text-2">
                  <Check aria-hidden className="mt-1 size-5 shrink-0 text-link" />
                  {c}
                </li>
              ))}
            </ul>
            <p className="mt-8 max-w-measure text-base text-text-2">
              Bring rough numbers to a call (how many calls, documents or requests a month) and
              we&rsquo;ll talk through what it would cost to build and to run.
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
      <ul className="mt-10 flex flex-wrap gap-3">
        {tools.map((t) => (
          <li
            key={t}
            className={`flex min-h-[52px] items-center rounded-md border ${rule} bg-bg px-5 text-md font-semibold text-text`}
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
        <ul className="lg:col-span-7">
          {faqs.map((f, i) => (
            <li key={f.question} className={`border-t ${rule} last:border-b`}>
              <details className="group" open={i === 0}>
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
          ))}
        </ul>
      </div>
    </Section>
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
  industries: { slug: string; name: string; photo?: string }[];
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
        {industries.length > 0 && (
          <div>
            <h3 className="text-lg text-text">Industries</h3>
            <ul className={`mt-4 border-t ${rule}`}>
              {industries.map((d) => (
                <li key={d.slug} className={`border-b ${rule}`}>
                  <Link href={`/industries/${d.slug}`} className="group flex min-h-[64px] items-center gap-4 py-2.5">
                    {d.photo && (
                      <Photo slug={d.photo} small aspect="aspect-square" sizes="56px" className="w-14 shrink-0 rounded-sm" decorative />
                    )}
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
