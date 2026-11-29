import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { CtaBlock, CLOSING } from "@/components/sections/FaqCta";
import { DetailHero } from "@/components/sections/detail/DetailHero";
import { ProcessLink, LastUpdated } from "@/components/sections/service/ServiceSections";
import { serviceCopy } from "@/components/sections/service/serviceCopy";
import { services, SERVICE_GROUPS } from "@/data/services";
import { INDEX_PHOTOS } from "@/data/servicePhotos";
import { buildMetadata, breadcrumbJsonLd, itemListJsonLd } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "AI Consulting and Implementation Services",
  path: "/services",
  description:
    "Advice, build and support from one team: AI strategy, document processing, voice agents, private AI and automation for established businesses.",
});

/** One line per group: what an owner comes to it for. Keys follow
    SERVICE_GROUPS in src/data/services.ts. */
const GROUP_LINE: Record<string, string> = {
  "Plan, pilot and staff":
    "Before you spend much: where AI would pay, a first working version in six weeks, or experienced engineers joining your team.",
  "Automate the routine work":
    "Phone calls, emails, paperwork and repeated steps between your systems, handled by AI with a person approving what matters.",
  "Put your documents and data to work":
    "Answers from your own files, forecasts from your own history, and AI tuned to how your business writes and works.",
  "Run it safely":
    "AI governance, evaluation and cost control: where the AI runs, what it costs each month, who checks it, and who looks after it once it's live.",
};


/** "Which one do we need?" in the buyer's words, pointing at one page each. */
const CHOOSER: { need: string; slug: string }[] = [
  { need: "We don't know where AI would pay in our business", slug: "ai-strategy-consulting" },
  { need: "Staff re-type invoices, orders and forms into our systems", slug: "nlp-document-ai" },
  { need: "Calls go unanswered, or staff spend the day on the phone", slug: "voice-ai" },
  { need: "People can't find answers in our own policies and files", slug: "rag-enterprise-search" },
  { need: "The same steps are repeated across email, CRM and accounts", slug: "agentic-ai" },
  { need: "Our data can't leave our own servers", slug: "sovereign-ai" },
];

export default function ServicesPage() {
  return (
    <>
      <script
        id="ld-itemlist"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            itemListJsonLd("AI consulting and implementation services", services.map((s) => ({ name: s.title, path: `/services/${s.slug}` })))
          ),
        }}
      />
      <script
        id="ld-breadcrumb"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Services", path: "/services" },
            ])
          ),
        }}
      />

      <DetailHero
        size="index"
        trail={[{ name: "Home", href: "/" }, { name: "Services" }]}
        title="AI consulting and implementation services"
        sub={`${services.length} services from one team: advice on where AI would pay, building it into your systems, and looking after it once it's live. Every project is confidential under NDA, tested on your own examples before each release and measured against your current process. At the end, the software, its quality checks and the operating instructions are yours.`}
        photo={INDEX_PHOTOS.services}
        secondary={{ label: "See client case studies", href: "/case-studies" }}
      />

      <Section
        ground="base"
        heading="Which service do you need?"
        lede="Start from the problem. Each line opens the service that solves it. If yours isn't here, describe it on a call."
      >
        <ul className="mt-10 grid gap-x-10 border-t border-[color:var(--color-border)] md:grid-cols-2">
          {CHOOSER.map((c) => {
            const s = services.find((x) => x.slug === c.slug);
            if (!s) return null;
            return (
              <li key={c.slug} className="border-b border-[color:var(--color-border)]">
                <Link href={`/services/${s.slug}`} className="group flex min-h-[88px] flex-col justify-center gap-1 py-5">
                  <span className="text-md text-text">{c.need}</span>
                  <span className="text-sm font-semibold text-link group-hover:underline group-hover:underline-offset-4">
                    {serviceCopy[s.slug]?.h1 ?? s.title}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
        {/* The shared process, as one line (review round 2, defect 9). */}
        <ProcessLink className="mt-8" />
      </Section>

      {SERVICE_GROUPS.map((group, gi) => {
        const items = services.filter((s) => s.group === group);
        return (
          <Section key={group} ground={gi % 2 === 0 ? "band" : "base"}>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-4">
                <div className="lg:sticky lg:top-28">
                  <h2 className="text-3xl text-text">{group}</h2>
                  <p className="mt-4 max-w-measure text-md text-text-2">{GROUP_LINE[group]}</p>
                </div>
              </div>
              <ul className="grid content-start gap-4 sm:grid-cols-2 lg:col-span-8">
                {items.map((s, i) => (
                  <li
                    key={s.slug}
                    className={i === items.length - 1 && items.length % 2 === 1 ? "sm:col-span-2" : undefined}
                  >
                    <Link
                      href={`/services/${s.slug}`}
                      className="group flex h-full flex-col rounded-lg bg-bg p-6 shadow-1 transition-shadow duration-[var(--motion-base)] hover:shadow-3 md:p-7"
                    >
                      <h3 className="text-xl text-text">{s.title}</h3>
                      <p className="mt-2 text-base text-text-2">{s.short}</p>
                      {/* The whole card is the link, named by the service's
                          title and summary; the cue is visual only, so a
                          screen reader's links list doesn't read 21 identical
                          labels (review round 3, defect 11). */}
                      <span aria-hidden="true" className="mt-auto pt-5 text-sm font-semibold text-link group-hover:underline group-hover:underline-offset-4">
                        What this involves
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </Section>
        );
      })}

      <CtaBlock {...CLOSING.servicesIndex} />
      <LastUpdated />
    </>
  );
}
