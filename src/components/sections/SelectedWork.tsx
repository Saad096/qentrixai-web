/**
 * Three case studies, each shown with the original scene for the capability
 * it exercised (CASE_SCENE). Problem, then what changed. Client names are
 * withheld where the contract says so, and no figure is shown that the
 * client has not agreed to publish.
 */
import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { Scene, type SceneKey } from "@/components/art/scenes";
import { caseStudies } from "@/data/caseStudies";
import { CASE_SCENE } from "@/data/illustrations";
import { SectionCta } from "@/components/ui/SectionCta";

const HOME_SLUGS = [
  "multi-agent-ai-platform",
  "enterprise-document-intelligence",
  "voice-recruitment-automation",
];

export function SelectedWork() {
  const shown = HOME_SLUGS.map((slug) => caseStudies.find((c) => c.slug === slug)).filter(
    (c): c is (typeof caseStudies)[number] => Boolean(c)
  );

  return (
    <Section
      id="work"
      heading="Systems we built, and what changed for the team using them."
      lede="Client names are withheld under NDA. Each study names the problem, the system and what the team owns now."
      ground="band"
    >
      <ul className="mt-12 grid gap-6 md:grid-cols-3">
        {shown.map((study) => (
          <li key={study.slug} data-reveal>
            <Link
              href={`/case-studies/${study.slug}`}
              className="group flex h-full flex-col rounded-md bg-surface shadow-1 transition-shadow duration-[var(--motion-fast)] hover:shadow-3"
            >
              <Scene name={(CASE_SCENE[study.slug] ?? "agentic-ai") as SceneKey} />
              <div className="flex flex-1 flex-col gap-3 p-6">
                <span className="text-sm text-muted">{study.category}</span>
                <h3 className="text-xl text-text group-hover:underline group-hover:underline-offset-4">
                  {study.title}
                </h3>
                <p className="text-base text-text-2">{study.problem}</p>
                <p className="mt-auto border-t border-[color:var(--color-border)] pt-4 text-base text-text">
                  {study.outcome}
                </p>
              </div>
            </Link>
          </li>
        ))}
      </ul>

      <SectionCta href="/case-studies">{`All ${caseStudies.length} case studies`}</SectionCta>
    </Section>
  );
}
