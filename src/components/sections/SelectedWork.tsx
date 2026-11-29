/**
 * "Work we've done for clients". Three engagements as
 * wide rows: a photograph of the setting, then problem, what we built and
 * what the team owns now. NDA client names are withheld; no figures appear
 * that the client hasn't agreed to publish.
 *
 * The photo sits beside the text only from lg, and isn't shown below that
 * (review round 2, defect 7); the problem/result columns get the full card
 * width (review round 1, defect 8: at 768 they were 150px wide).
 */
import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { Photo } from "@/components/ui/Photo";
import { SectionCta } from "@/components/ui/SectionCta";
import { caseStudies } from "@/data/caseStudies";
import { ClientLine } from "@/components/sections/detail/Cards";

const HOME: { slug: string; photo: string }[] = [
  { slug: "multi-agent-ai-platform", photo: "ind-enterprise-it-and-workforce" },
  { slug: "enterprise-document-intelligence", photo: "ind-legal-tech" },
  { slug: "voice-recruitment-automation", photo: "ind-customer-operations" },
];

export function SelectedWork() {
  const rows = HOME.map((h) => ({ ...h, c: caseStudies.find((c) => c.slug === h.slug) })).filter(
    (r): r is typeof r & { c: (typeof caseStudies)[number] } => Boolean(r.c)
  );

  return (
    <Section
      id="work"
      ground="band"
      heading="Work we've done for clients"
      lede="Clients are not named: every engagement runs under NDA. Each case study describes the kind of company, what was going wrong, what we built and what the client's staff use today."
    >
      <ul className="mt-12 space-y-6">
        {rows.map(({ c, photo }, i) => (
          <li key={c.slug}>
            <Link
              href={`/case-studies/${c.slug}`}
              className="group grid overflow-hidden rounded-lg bg-surface shadow-1 transition-shadow duration-[var(--motion-base)] hover:shadow-3 lg:grid-cols-12"
            >
              {/* From lg only: on a phone the photo added a screen of height
                  per row (review round 2, defect 7). */}
              <Photo
                slug={photo}
                small
                aspect="lg:aspect-auto lg:h-full"
                sizes="42vw"
                className={`hidden lg:col-span-5 lg:block ${i % 2 === 1 ? "lg:order-2" : ""}`}
                decorative
              />
              <div className="flex flex-col gap-4 p-7 md:p-10 lg:col-span-7">
                <span className="text-sm font-semibold text-link">{c.category}</span>
                <h3 className="text-2xl text-text">{c.title}</h3>
                <ClientLine study={c} className="-mt-1" />
                <dl className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <dt className="text-sm text-muted">The problem</dt>
                    <dd className="mt-1 text-base text-text-2">{c.problem}</dd>
                  </div>
                  <div>
                    <dt className="text-sm text-muted">The result</dt>
                    {/* What changed; the handover list is on the study's page. */}
                    <dd className="mt-1 text-base text-text-2">{c.outcome.split(" Handed over:")[0]}</dd>
                  </div>
                </dl>
                <span className="mt-auto text-sm font-semibold text-link group-hover:underline group-hover:underline-offset-4">
                  Read the case study
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
      <SectionCta href="/case-studies">{`All ${caseStudies.length} case studies`}</SectionCta>
    </Section>
  );
}
