/**
 * "How we keep AI reliable, measurable and confidential" (owner,
 * 2026-11-29). Written for larger companies that worry about
 * confidentiality and real quality. Six practices, each a plain sentence
 * naming what we actually do. Each title links to the page that goes
 * deeper (the governance point to /ai-governance).
 *
 * No numbers: none of these practices has a sourced figure behind it, so
 * none is given. Placed after the services and industries, before the
 * client work, so the proof that follows reads against these standards.
 *
 * The /about page carries a shorter version ("Standards we hold ourselves
 * to") that points here rather than repeating each line.
 */
import Link from "next/link";
import { Section } from "@/components/ui/Section";

export const STANDARDS: { title: string; body: string; href: string }[] = [
  {
    title: "Confidential from day one",
    body: "We sign your NDA before we see anything. Your data stays in your own cloud account and region, is never used to train another company's AI model, and only named people can reach it.",
    href: "/services/sovereign-ai",
  },
  {
    title: "AI governance in writing",
    body: "Each AI use has a named owner, a written risk check and a person who approves it before it reaches customers or staff.",
    href: "/ai-governance",
  },
  {
    title: "Evaluation on your own examples",
    body: "A test set built from real cases in your business runs before every release, and we compare the AI with a simpler or non-AI option.",
    href: "/services/responsible-ai",
  },
  {
    title: "Results measured, not promised",
    body: "We measure your current process first, then report what changed in hours, errors and revenue, including when AI didn't help.",
    href: "/case-studies",
  },
  {
    title: "Reliable under pressure",
    body: "Load-tested before launch, with a fallback if a supplier fails and a person approving anything the system is unsure of.",
    href: "/services/cloud-devops-mlops",
  },
  {
    title: "Running costs under control",
    body: "The smallest model that passes your tests, saved answers to repeat questions, cheaper models for simple work, and no lock-in to one supplier.",
    href: "/services/inference-engineering",
  },
];

export function Standards() {
  return (
    <Section
      id="standards"
      ground="base"
      className="rule"
      heading="How we keep AI reliable, measurable and confidential"
      lede="The standards behind every project, for companies that can't afford a leak or a wrong answer. We choose the simple solution that keeps working over the impressive one."
    >
      <ul className="mt-8 grid gap-x-10 border-t border-[color:var(--color-border)] md:mt-12 md:grid-cols-2 xl:grid-cols-3">
        {STANDARDS.map((s) => (
          <li key={s.title} className="border-b border-[color:var(--color-border)] py-4 md:py-7">
            {/* The title is the link: it names the page that goes deeper. */}
            <h3 className="text-xl text-text">
              <Link
                href={s.href}
                className="inline-flex min-h-[44px] items-center text-link underline-offset-4 hover:underline"
              >
                {s.title}
              </Link>
            </h3>
            <p className="mt-1 max-w-measure text-base text-text-2">{s.body}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
