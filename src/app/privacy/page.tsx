import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { publicEnv } from "@/lib/env";
import { company, offices } from "@/data/company";
import { formatPhone, telHref } from "@/lib/phone";

/**
 * Privacy Policy, written in full on the owner's instruction of 2026-11-29
 * (docs/decisions.md #36). Every data flow named here was traced in the code:
 *
 *   - /api/contact and /api/booking: the fields are emailed, not stored in a
 *     database (src/lib/mail.ts; provider Resend per .env.example), with
 *     Reply-To set to the sender. The inbox is CONTACT_RECEIVER_EMAIL.
 *   - The booking dialog embeds Calendly as an iframe (BookingDialog.tsx).
 *   - /api/subscribe (CaptureCard.tsx) sends the email and the page path.
 *   - Rate limiting holds the IP in memory for 10 minutes (lib/rateLimit.ts).
 *   - Browser storage: qx-capture (localStorage), qx-capture-t and
 *     qx-capture-shown (sessionStorage), from components/capture/rules.ts.
 *   - Fonts are self-hosted by next/font. Plausible and GA are wired in
 *     layout.tsx but load only when their env vars are set; neither is set
 *     in .env.example. If either is ever switched on, this page and a
 *     consent banner must change first.
 *
 * Owner rules: no person is named, no DPO or Article 27 representative is
 * claimed, and no "GDPR-compliant" claim (decision 14).
 */

const EFFECTIVE = "November 29, 2026";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  path: "/privacy",
  description:
    "What personal data QentrixAI collects through this website, why, how long we keep it, who processes it and how to use your GDPR, UK GDPR and US rights.",
});

const toc = [
  { id: "summary", label: "Summary" },
  { id: "who-we-are", label: "Who we are" },
  { id: "what-we-collect", label: "What we collect" },
  { id: "purposes", label: "Why we use it, and our lawful bases" },
  { id: "retention", label: "How long we keep it" },
  { id: "recipients", label: "Who we share it with" },
  { id: "transfers", label: "International transfers" },
  { id: "security", label: "How we protect it" },
  { id: "your-rights", label: "Your rights (EU and UK)" },
  { id: "us-rights", label: "Your rights (United States)" },
  { id: "cookies", label: "Cookies and browser storage" },
  { id: "children", label: "Children" },
  { id: "automated-decisions", label: "Automated decisions" },
  { id: "client-data", label: "Client project data" },
  { id: "contact", label: "Contact and complaints" },
];

const prose =
  "max-w-measure text-md text-text-2 [&_a]:text-link [&_a]:underline [&_a]:underline-offset-4 [&_h2]:mt-14 [&_h2]:scroll-mt-28 [&_h2]:text-2xl [&_h2]:text-text [&_h3]:mt-8 [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-text [&_li]:mt-2 [&_p]:mt-4 [&_p]:leading-relaxed [&_strong]:font-semibold [&_strong]:text-text [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:pl-6 [&_table]:mt-6 [&_table]:w-full [&_table]:text-base [&_th]:border-b [&_th]:border-[color:var(--color-border-strong)] [&_th]:py-2 [&_th]:pr-4 [&_th]:text-left [&_th]:align-bottom [&_th]:font-semibold [&_th]:text-text [&_td]:border-b [&_td]:border-[color:var(--color-border)] [&_td]:py-3 [&_td]:pr-4 [&_td]:align-top";

export default function PrivacyPage() {
  const email = publicEnv.profile.email;
  const mail = <a href={`mailto:${email}`}>{email}</a>;
  const registered = offices.find((o) => o.kind === "Registered office")!;
  const hub = offices.find((o) => o.kind === "Engineering hub")!;

  return (
    <>
      <script
        id="ld-breadcrumb"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Privacy Policy", path: "/privacy" },
            ])
          ),
        }}
      />

      <section className="bg-surface pb-10 pt-8 md:pb-14 md:pt-12">
        <Container>
          <Breadcrumb trail={[{ name: "Home", href: "/" }, { name: "Privacy Policy" }]} />
          <h1 className="mt-6 text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.03] text-text">
            Privacy Policy
          </h1>
          <p className="mt-4 max-w-measure text-lg text-text-2">
            What we collect through this website, why we collect it, how long we keep it and how
            you can control it.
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
              <h2 id="summary" className="!mt-0">
                1. Summary
              </h2>
              <ul>
                <li>
                  We collect what you type into our forms, a booking request or the email sign-up,
                  plus the technical data any web server receives, such as your IP address.
                </li>
                <li>
                  We use it to reply to you, arrange calls, send the emails you asked for and keep
                  the site secure. We don’t sell it, and we don’t use it for advertising.
                </li>
                <li>
                  This website sets no advertising, analytics or tracking cookies.
                </li>
                <li>
                  Our team in Lahore, Pakistan can access your data. We protect that transfer with
                  the European Commission’s Standard Contractual Clauses and, for UK data, the UK
                  International Data Transfer Addendum.
                </li>
                <li>
                  You can ask to see, correct or delete your data at any time by emailing {mail}.
                </li>
              </ul>

              <h2 id="who-we-are">2. Who we are</h2>
              <p>
                {company.name} is the trading name of {company.legalName}, a Delaware corporation.
                In this policy, “we”, “us” and “our” mean {company.legalName}, the{" "}
                <strong>controller</strong> of the personal data described here. That means we
                decide why and how it is used.
              </p>
              <ul>
                <li>
                  <strong>Registered office:</strong> {registered.lines.join(", ")}
                </li>
                <li>
                  <strong>Engineering hub:</strong> {hub.lines.join(", ")}
                </li>
                <li>
                  <strong>Data protection contact:</strong> {mail}
                </li>
                <li>
                  <strong>Phone:</strong>{" "}
                  <a href={telHref(publicEnv.profile.phone)}>{formatPhone(publicEnv.profile.phone)}</a>{" "}
                  (US) or{" "}
                  <a href={telHref(publicEnv.profile.phone2)}>{formatPhone(publicEnv.profile.phone2)}</a>{" "}
                  (Pakistan)
                </li>
              </ul>
              <p>
                This policy covers visitors to this website and people who contact us about our
                services. It doesn’t cover data we handle for clients during a project; see{" "}
                <a href="#client-data">Client project data</a>.
              </p>

              <h2 id="what-we-collect">3. What we collect</h2>
              <p>
                We only collect what you give us and what a web server needs to deliver the page.
                We don’t buy data about you or collect it from data brokers.
              </p>

              <h3>Contact form</h3>
              <p>
                Your name, work email and message are required. Company, phone number, the service
                you’re interested in and a budget range are optional. The form also contains a
                hidden field that only automated spam tools fill in.
              </p>

              <h3>Booking a call</h3>
              <p>
                The “Book a 30-minute call” button opens a scheduling calendar provided by Calendly.
                Calendly collects your name, email address, the time you choose and any answers you
                add, and sends the booking to us. On our <Link href="/book">booking page</Link>, you
                can instead send a request directly to us with your name, work email, preferred
                date and time, and, if you choose, your company, phone number and a note.
              </p>

              <h3>Email sign-up</h3>
              <p>
                If you sign up for our occasional emails about AI in business, we collect your email
                address, the time you signed up, the page you signed up from and the consent wording
                you saw, which together are our record of your consent. Before we send anything
                else, we email you once to confirm the sign-up. You are added to the list only after
                you confirm.
              </p>

              <h3>Email, phone and WhatsApp</h3>
              <p>
                If you write to us, call or message us on WhatsApp, we receive your contact details
                and whatever you choose to tell us. WhatsApp messages are also handled by WhatsApp
                under its own terms.
              </p>

              <h3>Technical data</h3>
              <p>
                When your browser loads a page, our hosting provider receives your IP address, your
                browser and device type, the page requested, the referring page and the time. Our
                forms use your IP address to limit how often one address can submit, which stops
                automated spam. The site also reads your device’s time zone to show prices in your
                currency and call times in your local time. That happens in your browser. The time
                zone is sent to us only with a call request from our booking page, so we can confirm
                the time in your local time.
              </p>

              <p>
                We don’t ask for sensitive data, such as health information, religious beliefs or
                government ID numbers. Please don’t include it in a message.
              </p>

              <h2 id="purposes">4. Why we use it, and our lawful bases</h2>
              <p>
                Under the EU General Data Protection Regulation (GDPR) and the UK GDPR, we need a
                lawful basis for each use of your data. These are ours.
              </p>
              <div className="overflow-x-auto">
                <table>
                  <thead>
                    <tr>
                      <th scope="col">What we do</th>
                      <th scope="col">Lawful basis</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Reply to your inquiry, arrange and hold a call, and follow up on it</td>
                      <td>
                        Steps you ask us to take before a possible contract (Article 6(1)(b)), and
                        our legitimate interest in answering business inquiries (Article 6(1)(f))
                      </td>
                    </tr>
                    <tr>
                      <td>Prepare a proposal and agree a contract with you or your company</td>
                      <td>Steps before a contract, and performing the contract (Article 6(1)(b))</td>
                    </tr>
                    <tr>
                      <td>Send our occasional emails about AI in business</td>
                      <td>Your consent (Article 6(1)(a)), which you can withdraw at any time</td>
                    </tr>
                    <tr>
                      <td>Keep the site running and secure, and block spam and abuse</td>
                      <td>Our legitimate interest in a working, secure website (Article 6(1)(f))</td>
                    </tr>
                    <tr>
                      <td>Keep business and tax records, and establish or defend legal claims</td>
                      <td>
                        Legal obligation (Article 6(1)(c)) and our legitimate interest in protecting
                        our legal position (Article 6(1)(f))
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>
                Where we rely on legitimate interests, we have weighed them against your rights. A
                business that writes to us expects a reply and expects us to keep a record of the
                conversation. You can object to any use based on legitimate interests; see{" "}
                <a href="#your-rights">Your rights</a>.
              </p>
              <p>
                We don’t add people who contact us to our email list. You’re only on it if you sign
                up yourself.
              </p>

              <h2 id="retention">5. How long we keep it</h2>
              <div className="overflow-x-auto">
                <table>
                  <thead>
                    <tr>
                      <th scope="col">Data</th>
                      <th scope="col">How long</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Inquiries, booking requests and related emails</td>
                      <td>
                        24 months after our last contact with you, then deleted. If a contract
                        follows, we keep them with the contract records instead.
                      </td>
                    </tr>
                    <tr>
                      <td>Contract and invoicing records</td>
                      <td>
                        Six years after the engagement ends, to meet tax and accounting rules and
                        the usual period for legal claims
                      </td>
                    </tr>
                    <tr>
                      <td>Email list</td>
                      <td>
                        Until you unsubscribe. We then keep only your email address on a
                        do-not-email list, so we never write to you again by mistake, and your
                        consent record for three years to show the consent was given. A sign-up you
                        don’t confirm is deleted after 30 days.
                      </td>
                    </tr>
                    <tr>
                      <td>IP addresses used for spam protection</td>
                      <td>Ten minutes, held in memory and never written to storage</td>
                    </tr>
                    <tr>
                      <td>Hosting logs</td>
                      <td>Deleted automatically by our hosting provider within 30 days</td>
                    </tr>
                    <tr>
                      <td>Records of privacy requests and complaints</td>
                      <td>Two years after the request is closed, to show how we handled it</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>
                Calendly keeps booking records under its own retention rules. We delete bookings
                from our Calendly account on the same schedule as other inquiries.
              </p>

              <h2 id="recipients">6. Who we share it with</h2>
              <p>
                We don’t sell personal data, and we don’t share it with advertisers. We use a small
                number of service providers, called processors, who handle data only on our
                instructions and under written data processing terms.
              </p>
              <div className="overflow-x-auto">
                <table>
                  <thead>
                    <tr>
                      <th scope="col">Provider</th>
                      <th scope="col">What it does</th>
                      <th scope="col">Where</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Vercel Inc.</td>
                      <td>Hosts this website and receives the technical data above</td>
                      <td>United States, with a global delivery network</td>
                    </tr>
                    <tr>
                      <td>Resend</td>
                      <td>Delivers form submissions and sign-ups to our inbox</td>
                      <td>United States</td>
                    </tr>
                    <tr>
                      <td>Google LLC</td>
                      <td>Hosts the email inbox where form submissions arrive</td>
                      <td>United States</td>
                    </tr>
                    <tr>
                      <td>Calendly LLC</td>
                      <td>Runs the booking calendar</td>
                      <td>United States</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>
                WhatsApp (Meta) handles messages you choose to send us on WhatsApp, under its own
                terms. Links to our LinkedIn, Instagram and Facebook pages take you to those
                services, which apply their own privacy policies.
              </p>
              <p>
                We disclose personal data to others only when the law requires it, to protect our
                legal rights, or as part of a merger or sale of our business, in which case the
                buyer must honor this policy.
              </p>

              <h2 id="transfers">7. International transfers</h2>
              <p>
                {company.legalName} is based in the United States, and our engineering team works
                from Lahore, Pakistan. Team members there can access personal data where their work
                needs it, for example to reply to an inquiry or prepare a proposal.
              </p>
              <p>
                The European Commission and the UK government haven’t found that Pakistan’s laws
                give personal data an equivalent level of protection. So, for data from the European
                Economic Area, we use the European Commission’s Standard Contractual Clauses. For
                data from the UK, we add the UK International Data Transfer Addendum to those
                clauses. Access is limited to the people who need it, under the controls in{" "}
                <a href="#security">How we protect it</a>.
              </p>
              <p>
                Our US providers rely on the EU-US Data Privacy Framework and its UK Extension where
                they are certified under it, and on Standard Contractual Clauses where they aren’t.
                You can ask us for a copy of the safeguards that apply to your data by emailing{" "}
                {mail}.
              </p>

              <h2 id="security">8. How we protect it</h2>
              <ul>
                <li>Every page and form is served over an encrypted HTTPS connection.</li>
                <li>
                  Form submissions travel to our inbox by email. The website doesn’t keep them in a
                  database of its own.
                </li>
                <li>
                  Access to inboxes and accounts that hold personal data is limited to the people
                  who need it for their work.
                </li>
                <li>
                  Passwords and service keys stay on our servers and are never sent to your
                  browser.
                </li>
                <li>Spam filtering and rate limits protect our forms from automated abuse.</li>
              </ul>
              <p>
                If a personal data breach puts your rights at risk, we report it to the relevant
                data protection authority within 72 hours of becoming aware of it, and we tell you
                without undue delay when the risk to you is high.
              </p>

              <h2 id="your-rights">9. Your rights (EU and UK)</h2>
              <p>
                If the GDPR or the UK GDPR applies to you, you have the right to:
              </p>
              <ul>
                <li>
                  <strong>Access</strong> the personal data we hold about you and get a copy.
                </li>
                <li>
                  <strong>Rectification:</strong> have inaccurate data corrected or incomplete data
                  completed.
                </li>
                <li>
                  <strong>Erasure:</strong> have your data deleted when we no longer need it or have
                  no lawful basis to keep it.
                </li>
                <li>
                  <strong>Restriction:</strong> ask us to pause using your data while a concern is
                  resolved.
                </li>
                <li>
                  <strong>Portability:</strong> receive data you gave us in a common,
                  machine-readable format, or have it sent to another organization.
                </li>
                <li>
                  <strong>Object</strong> to our use of your data based on legitimate interests.
                  You can object to direct marketing at any time, and we will stop.
                </li>
                <li>
                  <strong>Withdraw consent</strong> to our emails at any time, using the
                  unsubscribe link in every email or by writing to us. This doesn’t affect anything
                  done before you withdrew.
                </li>
              </ul>
              <p>
                To use any of these rights, email {mail}. We reply within one month. If a request
                is complex, we can extend that by up to two more months, and we tell you why within
                the first month. We may ask you to confirm your identity before we act. Using your
                rights is free.
              </p>

              <h2 id="us-rights">10. Your rights (United States)</h2>
              <p>
                California’s Consumer Privacy Act, as amended by the California Privacy Rights Act,
                gives California residents specific rights. Colorado, Connecticut, Virginia, Texas,
                Oregon and a growing number of other states give their residents similar ones. We
                honor the following rights for every US resident, whichever state you live in:
              </p>
              <ul>
                <li>
                  <strong>Right to know</strong> what personal information we have collected about
                  you, where it came from, why we collected it and who we disclosed it to.
                </li>
                <li>
                  <strong>Right to delete</strong> personal information we collected from you.
                </li>
                <li>
                  <strong>Right to correct</strong> inaccurate personal information.
                </li>
                <li>
                  <strong>Right to opt out of sale or sharing.</strong> We don’t sell personal
                  information, and we don’t share it for cross-context behavioral advertising. We
                  have not done so in the past 12 months. We don’t use or disclose sensitive
                  personal information.
                </li>
                <li>
                  <strong>Right not to be discriminated against</strong> for using any of these
                  rights.
                </li>
              </ul>
              <p>
                In the past 12 months, we collected these categories of personal information, from
                you and from your device, for the purposes in section 4:
              </p>
              <ul>
                <li>
                  <strong>Identifiers:</strong> name, email address, phone number and IP address.
                </li>
                <li>
                  <strong>Professional information:</strong> the company you work for.
                </li>
                <li>
                  <strong>Commercial information:</strong> the service you’re interested in and a
                  budget range, if you give them.
                </li>
                <li>
                  <strong>Internet activity:</strong> the pages you request and the technical data
                  in section 3.
                </li>
              </ul>
              <p>
                We disclosed these categories only to the service providers in section 6, for the
                purposes described there. We keep each category for the periods in section 5.
              </p>
              <p>
                To make a request, email {mail} or call{" "}
                <a href={telHref(publicEnv.profile.phone)}>{formatPhone(publicEnv.profile.phone)}</a>
                . We confirm receipt within 10 business days and respond within 45 days. We verify
                your identity by matching the details you give us with the data we hold. You can use
                an authorized agent, who must show us your signed permission. If we decline a
                request, you can appeal by replying to our decision, and we will answer the appeal
                within 45 days.
              </p>

              <h2 id="cookies">11. Cookies and browser storage</h2>
              <p>
                This website sets no cookies of its own, and it runs no analytics, advertising or
                tracking scripts. Our fonts are served from our own domain, so loading a page
                doesn’t contact Google Fonts or any other font service.
              </p>
              <p>
                The email sign-up prompt uses your browser’s own storage to remember your choice.
                It contains no personal data, only the choice and when you made it:
              </p>
              <div className="overflow-x-auto">
                <table>
                  <thead>
                    <tr>
                      <th scope="col">Name</th>
                      <th scope="col">Purpose</th>
                      <th scope="col">How long</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <code>qx-capture</code>
                      </td>
                      <td>Remembers that you closed the prompt or signed up, so it doesn’t ask again</td>
                      <td>
                        Stays in your browser until you clear it. The site ignores it after 30 days
                        if you closed the prompt, or 365 days if you signed up.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <code>qx-capture-t</code>, <code>qx-capture-shown</code>
                      </td>
                      <td>
                        Counts reading time in this visit and records whether the prompt has
                        appeared, so it shows at most once per visit
                      </td>
                      <td>Deleted when you close the browser tab</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>
                You can delete these at any time in your browser settings. The site works normally
                without them; the prompt may simply appear again.
              </p>
              <p>
                When you open the booking calendar, it loads from Calendly. Calendly sets the cookies
                its scheduler needs to work and handles them under its own cookie policy.
              </p>
              <p>
                We honor Global Privacy Control signals. Because we don’t sell or share personal
                information, there is nothing further for the signal to switch off.
              </p>

              <h2 id="children">12. Children</h2>
              <p>
                This website is for businesses and isn’t directed at anyone under 16. We don’t
                knowingly collect personal data from children. If you believe a child has sent us
                personal data, email {mail} and we will delete it.
              </p>

              <h2 id="automated-decisions">13. Automated decisions</h2>
              <p>
                We don’t make decisions about you on this website by automated means alone, and we
                don’t build profiles of visitors. A person reads every inquiry and booking request.
              </p>

              <h2 id="client-data">14. Client project data</h2>
              <p>
                When we work for a client, we handle the client’s data under a separate signed
                contract and data processing agreement. For that work we act as the client’s{" "}
                <strong>processor</strong>: the client decides how its data is used, and its own
                privacy notice tells the people concerned. We sign a non-disclosure agreement before
                any data is shared. How we govern the AI systems we build is set out on our{" "}
                <Link href="/ai-governance">AI governance</Link> page.
              </p>

              <h2 id="contact">15. Contact and complaints</h2>
              <p>
                For any question about this policy or your data, email {mail}, or write to{" "}
                {company.legalName}, {registered.lines.join(", ")}. We acknowledge every complaint
                within 30 days and tell you the outcome without undue delay.
              </p>
              <p>
                You also have the right to complain to a data protection authority. In the UK, that
                is the Information Commission (ICO), at{" "}
                <a href="https://ico.org.uk/make-a-complaint/" rel="noopener noreferrer">
                  ico.org.uk/make-a-complaint
                </a>
                . In the EU, you can complain to the authority in the country where you live or
                work, for example the Data Protection Commission in Ireland or your state’s data
                protection authority in Germany. The European Data Protection Board lists them all
                at{" "}
                <a
                  href="https://www.edpb.europa.eu/about-edpb/about-edpb/members_en"
                  rel="noopener noreferrer"
                >
                  edpb.europa.eu
                </a>
                . In California, you can contact the California Privacy Protection Agency at{" "}
                <a href="https://cppa.ca.gov/" rel="noopener noreferrer">
                  cppa.ca.gov
                </a>
                .
              </p>
              <p>
                If you’re unhappy with how we have handled your data, we would appreciate the chance
                to put it right, so please tell us first if you can.
              </p>
              <p className="!mt-10 text-sm text-muted">Effective {EFFECTIVE}</p>
            </article>
          </div>
        </Container>
      </section>
    </>
  );
}
