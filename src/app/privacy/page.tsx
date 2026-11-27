import { Container } from "@/components/ui/Container";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  path: "/privacy",
  description:
    "How QentrixAI handles personal information, project data, and communications.",
});

export default function PrivacyPage() {
  return (
    <>
      <section className="bg-surface pb-10 pt-8 md:pb-14 md:pt-12">
        <Container>
          <h1 className="text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.03] text-text">
            Privacy Policy
          </h1>
          <p className="mt-4 text-sm text-muted">
            Last updated: 27 November 2026
          </p>
        </Container>
      </section>
      <section className="pb-24 pt-12 md:pt-16">
        <Container>
          <div className="max-w-measure text-md text-text-2 [&_a]:text-link [&_h2]:mt-12 [&_h2]:text-2xl [&_p]:leading-relaxed [&_h2]:text-text [&_li]:mt-2 [&_p]:mt-4 [&_strong]:font-semibold [&_strong]:text-text [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:pl-6">
            <h2 className="!mt-0">Overview</h2>
            <p>
              QentrixAI is the trading name of Qentrix, Inc., registered at 2810
              N Church St, STE 89718, Wilmington, DE 19802, United States.
              Qentrix, Inc. ("we", "us") provides AI engineering services,
              operates this website and is the controller of the personal
              information described here. This policy explains what information
              we collect, why, and how we handle it. We aim for plain language
              and minimum data collection.
            </p>

            <h2>Information we collect</h2>
            <ul>
              <li>
                <strong>Contact form data:</strong> name, email, company, phone,
                budget range, service of interest, and the message you send us.
              </li>
              <li>
                <strong>Analytics:</strong> if enabled, privacy-respecting
                analytics (e.g. Plausible) records anonymous, aggregated
                page-view data with no cookies.
              </li>
              <li>
                <strong>Project data:</strong> when we engage on a project, we
                handle data covered by a written agreement (MSA / DPA). We don't
                reuse client data for other engagements.
              </li>
            </ul>

            <h2>How we use it</h2>
            <ul>
              <li>To respond to your enquiry and follow up.</li>
              <li>To deliver the services agreed under a project contract.</li>
              <li>
                To improve the website (aggregated, anonymous analytics only).
              </li>
            </ul>

            <h2>Data sharing</h2>
            <p>
              We don't sell personal data. We use a small set of service
              providers (email, hosting, analytics) under appropriate data
              processing terms. For client engagements, sub-processors are
              listed in our DPA on request.
            </p>

            <h2>Your rights</h2>
            <p>
              You can request access, correction, or deletion of personal data
              we hold about you by emailing the contact below. We will respond
              within a reasonable timeframe.
            </p>

            <h2>Contact</h2>
            <p>
              For any privacy-related question, email{" "}
              <a
                className="text-link underline underline-offset-4"
                href="mailto:talk@qentrix-ai.com"
              >
                talk@qentrix-ai.com
              </a>
              .
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
