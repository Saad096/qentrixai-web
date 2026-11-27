import { Container } from "@/components/ui/Container";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Terms of Service",
  path: "/terms",
  description:
    "The terms governing your use of the QentrixAI website, including acceptable use, intellectual property and limitation of liability.",
});

export default function TermsPage() {
  return (
    <>
      <section className="bg-surface pb-10 pt-8 md:pb-14 md:pt-12">
        <Container>
          <h1 className="text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.03] text-text">
            Terms of Service
          </h1>
          <p className="mt-4 text-sm text-muted">
            Last updated: 27 November 2026
          </p>
        </Container>
      </section>
      <section className="pb-24 pt-12 md:pt-16">
        <Container>
          <div className="max-w-measure text-md text-text-2 [&_a]:text-link [&_h2]:mt-12 [&_h2]:text-2xl [&_p]:leading-relaxed [&_h2]:text-text [&_li]:mt-2 [&_p]:mt-4 [&_strong]:font-semibold [&_strong]:text-text [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:pl-6">
            <h2 className="!mt-0">Use of this site</h2>
            <p>
              This website ("Site") is provided by Qentrix, Inc., trading as
              QentrixAI, registered at 2810 N Church St, STE 89718, Wilmington,
              DE 19802, United States, for informational purposes. Content is
              provided "as is" without warranties of any kind. By using the Site
              you agree to these Terms.
            </p>

            <h2>Engagements</h2>
            <p>
              Anything on this Site is marketing content, not a contract.
              Project engagements are governed by a separate written agreement
              signed by both parties (typically an MSA and an SOW).
            </p>

            <h2>Intellectual property</h2>
            <p>
              All Site content, including text, design, code, and graphics, is
              owned by Qentrix, Inc. or licensed to it. Don&rsquo;t reuse it
              without permission.
            </p>

            {/* The enforceable part. A scraper cannot be stopped at the wire --
              anything a browser renders has already been delivered -- so the
              remedy for a copied site is contractual and legal, and that
              requires the prohibition to be stated rather than implied. */}
            <h2>Automated access and AI crawlers</h2>
            <p>
              Search engines and AI crawlers, including those that index content
              for AI answers or model training, may access the Site as our
              robots.txt allows. Beyond that, and without our prior written
              permission, you may not:
            </p>
            <ul>
              <li>
                Extract, copy or store the Site&rsquo;s text, images,
                illustrations, layout, styling or source in bulk, by any
                automated method.
              </li>
              <li>
                Reproduce the Site&rsquo;s design, structure or copy to create a
                derivative or substantially similar website, including by giving
                this Site to a generative tool and asking it to build something
                that resembles it.
              </li>
              <li>
                Circumvent our{" "}
                <a
                  className="text-link underline underline-offset-4"
                  href="/robots.txt"
                >
                  robots.txt
                </a>
                , rate limits or other access controls.
              </li>
            </ul>
            <p>
              Our robots.txt allows search, AI answer and AI training crawlers
              and blocks a short list of scraping tools. Accessing the Site by
              an automated means it disallows is unauthorised access under these
              Terms, regardless of whether the request was technically
              permitted. Our case studies, product descriptions and written
              research are original work; copying them is copyright
              infringement, and we will pursue it.
            </p>

            <h2>Third-party links</h2>
            <p>
              We link to third-party tools (calendar, social platforms, payment
              processors). Those services have their own terms; we're not
              responsible for their content.
            </p>

            <h2>Limitation of liability</h2>
            <p>
              To the maximum extent allowed by law, Qentrix, Inc. is not liable
              for indirect, incidental, or consequential damages arising from
              your use of the Site.
            </p>

            <h2>Changes</h2>
            <p>
              We may update these Terms over time. Material changes will be
              flagged at the top of this page.
            </p>

            <h2>Contact</h2>
            <p>
              Questions about these Terms? Email{" "}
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
