import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { publicEnv } from "@/lib/env";
import { company, offices } from "@/data/company";

/**
 * Terms of Use for the website, written in full on the owner's instruction
 * of 2026-11-29 (docs/decisions.md #36). They govern the site only; client
 * work runs under a separate signed MSA/SOW, NDA and DPA.
 *
 * The automated-access section keeps the substance of the earlier version:
 * the robots.txt allows search, answer and training crawlers (owner,
 * 2026-11-27) and blocks a short list of scraping tools, and the remedy for
 * a copied site is contractual, so the prohibition has to be stated.
 */

const EFFECTIVE = "November 29, 2026";

export const metadata = buildMetadata({
  title: "Terms of Use",
  path: "/terms",
  description:
    "The terms for using the QentrixAI website: permitted use, automated access, intellectual property, prototypes, liability, governing law and client work.",
});

const toc = [
  { id: "about", label: "About these terms" },
  { id: "using-the-site", label: "Using the site" },
  { id: "automated-access", label: "Automated access and AI crawlers" },
  { id: "intellectual-property", label: "Intellectual property" },
  { id: "information", label: "Articles and information" },
  { id: "prototypes", label: "Prototypes" },
  { id: "prices", label: "Prices and proposals" },
  { id: "client-engagements", label: "Client engagements" },
  { id: "what-you-send", label: "What you send us" },
  { id: "third-parties", label: "Third-party links and services" },
  { id: "disclaimers", label: "Disclaimers" },
  { id: "liability", label: "Limitation of liability" },
  { id: "indemnity", label: "Indemnity" },
  { id: "law", label: "Governing law and disputes" },
  { id: "general", label: "General" },
  { id: "contact", label: "Contact" },
];

const prose =
  "max-w-measure text-md text-text-2 [&_a]:text-link [&_a]:underline [&_a]:underline-offset-4 [&_h2]:mt-14 [&_h2]:scroll-mt-28 [&_h2]:text-2xl [&_h2]:text-text [&_li]:mt-2 [&_p]:mt-4 [&_p]:leading-relaxed [&_strong]:font-semibold [&_strong]:text-text [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:pl-6";

export default function TermsPage() {
  const email = publicEnv.profile.email;
  const mail = <a href={`mailto:${email}`}>{email}</a>;
  const registered = offices.find((o) => o.kind === "Registered office")!;

  return (
    <>
      <script
        id="ld-breadcrumb"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Terms of Use", path: "/terms" },
            ])
          ),
        }}
      />

      <section className="bg-surface pb-10 pt-8 md:pb-14 md:pt-12">
        <Container>
          <Breadcrumb trail={[{ name: "Home", href: "/" }, { name: "Terms of Use" }]} />
          <h1 className="mt-6 text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.03] text-text">
            Terms of Use
          </h1>
          <p className="mt-4 max-w-measure text-lg text-text-2">
            The rules for using this website. Work we do for clients is covered by a separate
            signed agreement.
          </p>
          <p className="mt-4 text-sm text-muted">Effective {EFFECTIVE}</p>
        </Container>
      </section>

      <section className="pb-24 pt-12 md:pt-16">
        <Container>
          <div className="lg:grid lg:grid-cols-12 lg:gap-12">
            <nav aria-labelledby="toc-heading" className="mb-12 lg:col-span-4 lg:mb-0 xl:col-span-3">
              <div className="rounded-[14px] border border-[color:var(--color-border)] bg-surface p-6 lg:sticky lg:top-28">
                <h2 id="toc-heading" className="text-sm font-semibold uppercase tracking-[0.08em] text-muted">
                  Contents
                </h2>
                <ol className="mt-4 space-y-1 text-base">
                  {toc.map((t, i) => (
                    <li key={t.id}>
                      <a
                        href={`#${t.id}`}
                        className="flex min-h-[44px] items-center gap-3 text-text-2 underline-offset-4 hover:text-text hover:underline lg:min-h-[36px]"
                      >
                        <span className="font-data w-6 shrink-0 text-sm text-muted">{i + 1}.</span>
                        {t.label}
                      </a>
                    </li>
                  ))}
                </ol>
              </div>
            </nav>

            <article className={`${prose} lg:col-span-8 xl:col-span-9`}>
              <h2 id="about" className="!mt-0">
                1. About these terms
              </h2>
              <p>
                This website is operated by {company.legalName}, a Delaware corporation trading as{" "}
                {company.name}, with its registered office at {registered.lines.join(", ")}. In
                these terms, “we”, “us” and “our” mean {company.legalName}, and “you” means anyone
                who uses the site.
              </p>
              <p>
                By using this website, you agree to these terms. If you use it on behalf of a
                company, you agree to them for that company too. If you don’t agree, please don’t
                use the site. Our <Link href="/privacy">Privacy Policy</Link> explains how we handle
                personal data.
              </p>

              <h2 id="using-the-site">2. Using the site</h2>
              <p>You may browse, read and share this website for any lawful purpose. You may not:</p>
              <ul>
                <li>use it in a way that breaks any law or infringes anyone’s rights;</li>
                <li>
                  try to gain unauthorized access to the site, its servers or any connected system,
                  or test its vulnerabilities without our written permission;
                </li>
                <li>
                  send malware, or overload or interfere with the site, for example through a
                  denial-of-service attack;
                </li>
                <li>submit false information, or impersonate another person or company in a form;</li>
                <li>send spam or unsolicited advertising through our forms.</li>
              </ul>
              <p>
                We can suspend or block access to the site for anyone who breaks these rules.
              </p>

              <h2 id="automated-access">3. Automated access and AI crawlers</h2>
              <p>
                Search engines and AI crawlers, including those that index content for AI answers or
                model training, may access the site as our{" "}
                <a href="/robots.txt">robots.txt</a> file allows. Beyond that, without our written
                permission, you may not:
              </p>
              <ul>
                <li>
                  copy, extract or store the site’s text, images, illustrations, layout, styling or
                  source code in bulk by any automated method;
                </li>
                <li>
                  reproduce the site’s design, structure or copy to make a substantially similar
                  website, including by giving this site to a generative tool and asking it to build
                  something that resembles it;
                </li>
                <li>get around our robots.txt rules, rate limits or other access controls.</li>
              </ul>
              <p>
                Automated access that our robots.txt disallows is unauthorized access under these
                terms, even when the server answered the request.
              </p>

              <h2 id="intellectual-property">4. Intellectual property</h2>
              <p>
                The content of this website, including its text, case studies, articles, prototype
                descriptions, illustrations, design and code, belongs to {company.legalName} or is
                used under license. Photographs are used under their own licenses, which belong to
                their owners. “{company.name}” and our logo are our trademarks.
              </p>
              <p>
                You may view the site, print or save pages for your own use or for internal use in
                your business, and quote short passages with a link back to the source. Any other
                copying, republishing or commercial use needs our written permission. Nothing on the
                site grants you a license to our trademarks, code or methods.
              </p>

              <h2 id="information">5. Articles and information</h2>
              <p>
                Our articles, guides, industry figures and service descriptions are general
                information about AI in business. They aren’t legal, regulatory, financial, tax or
                technical advice for your situation. Where we quote a law, such as the EU AI Act,
                or a statistic, we give the source and date. Laws and figures change after
                publication, so check the current position before you rely on them. For advice on
                your own circumstances, talk to us or to a qualified adviser.
              </p>

              <h2 id="prototypes">6. Prototypes</h2>
              <p>
                The prototypes on our <Link href="/products">Prototypes</Link> pages are systems we
                built to test our methods. Each one is labelled as a working demo, a prototype or a
                concept. They are demonstrations. They aren’t offered for sale or license, and they
                come with no service commitment. Screens may show sample data. Where a prototype
                touches a regulated area, such as health, its page states what it isn’t for.
              </p>

              <h2 id="prices">7. Prices and proposals</h2>
              <p>
                Prices and budget ranges on this site show what projects of that kind usually cost.
                They aren’t offers. A price binds us only when it appears in a signed statement of
                work, after we have scoped the work with you.
              </p>

              <h2 id="client-engagements">8. Client engagements</h2>
              <p>
                Nothing on this website is a contract to provide services. Every engagement is
                governed by a separate written agreement signed by both parties, normally:
              </p>
              <ul>
                <li>a master services agreement (MSA) and a statement of work (SOW) for each project;</li>
                <li>a non-disclosure agreement (NDA), signed before you share confidential information or data;</li>
                <li>a data processing agreement (DPA) wherever we handle personal data for you.</li>
              </ul>
              <p>
                Those documents set out the scope, price, ownership of the work, confidentiality and
                liability for the project. Where they differ from anything on this site, they take
                priority.
              </p>

              <h2 id="what-you-send">9. What you send us</h2>
              <p>
                Please don’t send confidential information, trade secrets or personal data about
                other people through our forms before we have signed an NDA with you. We handle what
                you send under our <Link href="/privacy">Privacy Policy</Link>. If you send us ideas
                or feedback about our services, we may use them without paying you, but we never
                publish your name or your company’s name without your permission.
              </p>

              <h2 id="third-parties">10. Third-party links and services</h2>
              <p>
                The site links to services run by others, including Calendly for booking calls,
                WhatsApp for messages, and LinkedIn, Instagram and Facebook. Their own terms and
                privacy policies apply when you use them. We don’t control them and aren’t
                responsible for their content or availability. A link to another site isn’t an
                endorsement of it.
              </p>

              <h2 id="disclaimers">11. Disclaimers</h2>
              <p>
                We take care to keep the site accurate and available. Even so, it is provided “as
                is” and “as available”. To the extent the law allows, we make no warranties about
                it, express or implied, including warranties of merchantability, fitness for a
                particular purpose, accuracy, or uninterrupted, error-free or virus-free operation.
              </p>

              <h2 id="liability">12. Limitation of liability</h2>
              <p>
                The website is free to use, so our liability for it is limited. To the extent the
                law allows, {company.legalName} is not liable for any indirect, incidental, special
                or consequential loss, or for loss of profit, revenue, business or data, arising
                from your use of the site or your reliance on its content. Our total liability to
                you for any claim about the site is limited to US$100.
              </p>
              <p>
                Nothing in these terms limits or excludes liability for death or personal injury
                caused by negligence, for fraud or fraudulent misrepresentation, or for anything
                else that cannot be limited or excluded by law. If you are a consumer in the EU or
                the UK, you keep every right that consumer law gives you, and nothing in these terms
                affects those rights.
              </p>
              <p>
                Liability for client work is set by the signed agreement for that work, not by these
                terms.
              </p>

              <h2 id="indemnity">13. Indemnity</h2>
              <p>
                If you break sections 2, 3 or 4 of these terms, or use the site to infringe
                someone else’s rights, you agree to cover the reasonable costs, including legal
                fees, that {company.legalName} incurs because of it. This applies only to the extent
                the loss was caused by you, and it doesn’t apply to consumers in the EU or the UK
                where the law doesn’t allow it.
              </p>

              <h2 id="law">14. Governing law and disputes</h2>
              <p>
                These terms are governed by the laws of the State of Delaware, United States,
                without regard to its conflict-of-law rules. The state and federal courts located in
                Delaware have jurisdiction over any dispute about the site or these terms.
              </p>
              <p>
                If you are a consumer in the EU or the UK, you also keep the protection of the
                mandatory laws of the country where you live, and you can bring a claim in the
                courts there. Before going to court, please write to us at {mail}. Most issues can
                be settled by a conversation.
              </p>

              <h2 id="general">15. General</h2>
              <ul>
                <li>
                  If a court finds part of these terms unenforceable, the rest stays in force, and
                  the affected part is applied as far as the law allows.
                </li>
                <li>If we don’t enforce a term straight away, we can still enforce it later.</li>
                <li>
                  You may not transfer your rights under these terms. We may transfer ours as part
                  of a merger, acquisition or sale of our business.
                </li>
                <li>
                  These terms and our Privacy Policy are the whole agreement between you and us
                  about using this website.
                </li>
              </ul>

              <h2 id="contact">16. Contact</h2>
              <p>
                Questions about these terms go to {mail}, or by post to {company.legalName},{" "}
                {registered.lines.join(", ")}.
              </p>
              <p className="!mt-10 text-sm text-muted">Effective {EFFECTIVE}</p>
            </article>
          </div>
        </Container>
      </section>
    </>
  );
}
