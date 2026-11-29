import { Section } from "@/components/ui/Section";
import { PageHeading } from "@/components/ui/PageHeading";
import { Button } from "@/components/ui/Button";
import { CtaBlock, CLOSING } from "@/components/sections/FaqCta";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { publicEnv } from "@/lib/env";

export const metadata = buildMetadata({
  title: "Careers: AI Engineers and Consultants",
  path: "/careers",
  description:
    "Join a small, senior team that advises businesses on AI and builds the systems. Open roles for engineers and consultants in Lahore and remote.",
});

const principles = [
  {
    title: "A small, senior team",
    body: "We keep the team small and senior on purpose. If you've put AI systems into daily use and want a clean engineering culture, we should talk.",
  },
  {
    title: "Production first",
    body: "A demo takes a week. Keeping a system working on Monday morning takes the rest of the year. Testing the answers, watching the system in daily use and being able to roll a release back are part of the work, not extras.",
  },
  {
    title: "Async by default",
    body: "We write things down, meet when a meeting is the fastest way to decide, and work across time zones. The core team is in Lahore; collaborators are remote.",
  },
  {
    title: "Advise and build",
    body: "The people who advise a client also build the system, so you hear the problem from the person who has it, not from a ticket.",
  },
];

const openRoles = [
  {
    title: "Senior AI Engineer (GenAI and agentic)",
    location: "Remote or Lahore",
    type: "Full-time",
    summary:
      "Lead delivery on agentic and GenAI client engagements. You've used LangChain or LangGraph in production, written evals, and deployed what you built.",
  },
  {
    title: "Voice AI Engineer",
    location: "Remote",
    type: "Full-time or contract",
    summary:
      "Build streaming speech-to-text and text-to-speech systems on phone-grade audio. Experience with Whisper, WhisperX or Parakeet is a strong plus.",
  },
  {
    title: "Cloud and DevOps Engineer",
    location: "Remote or Lahore",
    type: "Full-time",
    summary:
      "Own the deployment layer across client engagements: Docker, Kubernetes-ready architecture, CI/CD and observability.",
  },
  {
    title: "Product Designer (UI/UX)",
    location: "Remote",
    type: "Contract",
    summary:
      "Design product surfaces for AI applications: dense data views, review queues, and motion that respects the person using it.",
  },
];

export default function CareersPage() {
  return (
    <>
      <script
        id="ld-breadcrumb"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Careers", path: "/careers" },
            ]),
          ),
        }}
      />
      <PageHeading
        title="Work with us"
        lede="We're a small, senior team that advises established businesses on AI and builds the systems: agents, document search and voice. Apply by email; a person reads every application."
        photoSlug="code-desk"
      >
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button href="#open-roles" size="lg">
            {`See the ${openRoles.length} open roles`}
          </Button>
        </div>
      </PageHeading>

      <Section heading="How we work together" ground="band">
        {/* Four short principles in one row from lg, two from md: each
            column is a readable measure, with no empty half-cells (review
            round 1, defect 21). */}
        <dl className="mt-10 grid gap-x-10 gap-y-2 md:grid-cols-2 lg:grid-cols-4">
          {principles.map((p) => (
            <div key={p.title} className="border-t border-[color:var(--color-border)] py-6">
              <dt className="text-lg font-semibold text-text">{p.title}</dt>
              <dd className="mt-2 text-base text-text-2">{p.body}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="open-roles" heading="Open roles" ground="base">
        {/* Role cards two-up, with the action at the foot of each card
            rather than 1,000px away at the end of a full-width row. */}
        <ul className="mt-10 grid gap-5 md:grid-cols-2">
          {openRoles.map((r) => (
            <li key={r.title} className="flex flex-col items-start rounded-lg bg-surface p-7 shadow-1">
              <h3 className="text-xl text-text">{r.title}</h3>
              <dl className="mt-2 flex flex-wrap gap-x-6 gap-y-1 text-sm">
                <div className="flex gap-1.5">
                  <dt className="text-muted">Location</dt>
                  <dd className="text-text">{r.location}</dd>
                </div>
                <div className="flex gap-1.5">
                  <dt className="text-muted">Type</dt>
                  <dd className="text-text">{r.type}</dd>
                </div>
              </dl>
              <p className="mt-3 mb-6 text-base text-text-2">{r.summary}</p>
              <Button
                href={`mailto:${publicEnv.profile.email}?subject=${encodeURIComponent(`Application: ${r.title}`)}`}
                variant="secondary"
                className="mt-auto"
              >
                Apply by email
                <span className="sr-only">{` for ${r.title}`}</span>
              </Button>
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-measure text-base text-text-2">
          Don&rsquo;t see your role? Email{" "}
          <a
            href={`mailto:${publicEnv.profile.email}`}
            className="text-link underline underline-offset-4 hover:text-text"
          >
            {publicEnv.profile.email}
          </a>{" "}
          with what you do best and links to work you&rsquo;ve shipped.
        </p>
      </Section>

      <CtaBlock
        {...CLOSING.careers}
        primary={{
          label: "Email us about a role",
          href: `mailto:${publicEnv.profile.email}?subject=${encodeURIComponent("Careers at QentrixAI")}`,
        }}
      />
    </>
  );
}
