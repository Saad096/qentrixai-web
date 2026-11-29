import { Mail, Phone, Linkedin, Github, Instagram, Facebook, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ContactForm } from "@/components/forms/ContactForm";
import { FaqCta, CLOSING } from "@/components/sections/FaqCta";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { publicEnv, getBookingUrl } from "@/lib/env";
import { formatPhone, telHref, whatsappHref } from "@/lib/phone";
import { offices } from "@/data/company";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Contact an AI Consultant",
  path: "/contact",
  description:
    "Tell us what slows your business down. A consultant replies by email within one business day, and we can sign an NDA before you share anything.",
});

/** A contact line: the whole row is the target, 48px tall. */
const LINE =
  "flex min-h-[48px] flex-1 items-center text-text underline-offset-4 hover:text-link hover:underline";

const NEXT = [
  "A consultant reads your message and replies by email within one business day.",
  "If AI could help, we suggest a time for a 30-minute call.",
  "On the call we talk through the problem and give you a rough cost and timeline.",
];

/**
 * One goal: send the brief. The form sits in the first viewport beside the
 * promise and the three steps that follow it, so nobody scrolls to find
 * out what happens. Booking is the alternative, offered once, quietly.
 */
export default function ContactPage() {
  const p = publicEnv.profile;
  const s = publicEnv.socials;
  const booking = getBookingUrl();

  return (
    <>
      <script
        id="ld-breadcrumb"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Contact", path: "/contact" },
            ])
          ),
        }}
      />

      <section className="pb-20 pt-8 md:pb-24 md:pt-12">
        <Container>
          {/* Three blocks so a phone gets the form straight after the promise:
              intro, form, then the steps. On desktop the form spans both rows. */}
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-14 lg:gap-y-0">
            <div className="lg:col-span-5">
              <h1 className="max-w-[14ch] text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.03] text-text">
                Talk to an AI consultant
              </h1>
              <p className="mt-6 max-w-[48ch] text-md text-text-2">
                A few lines on what takes your staff too long, and when you&rsquo;d like it
                solved, are enough to start. A consultant reads every message.
              </p>
            </div>

            <div className="lg:col-span-5 lg:col-start-1 lg:row-start-2">
              <h2 className="text-lg text-text lg:mt-10">What happens next</h2>
              <ol className="mt-4 space-y-4">
                {NEXT.map((step, i) => (
                  <li key={step} className="flex gap-4">
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-surface-2 text-sm font-semibold text-text">
                      {i + 1}
                    </span>
                    <span className="pt-1 text-base text-text-2">{step}</span>
                  </li>
                ))}
              </ol>

              <p className="mt-8 flex items-start gap-3 rounded-lg bg-surface p-4 text-base text-text-2">
                <ShieldCheck aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-success" />
                <span>
                  We sign an NDA before you share anything sensitive. Everything we build for you
                  is yours.
                </span>
              </p>
            </div>

            <div className="lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1">
              <div className="rounded-lg bg-surface p-6 shadow-2 md:p-9">
                <h2 className="text-2xl text-text">Describe your problem</h2>
                <div className="mt-6">
                  <ContactForm />
                </div>
              </div>
              <p className="mt-5 text-base text-text-2">
                Rather talk it through?{" "}
                <a
                  href={booking}
                  className="inline-flex min-h-[44px] items-center font-semibold text-link underline underline-offset-4 hover:text-text"
                >
                  Book a 30-minute call
                </a>
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Trust: two real offices, direct lines and the profiles. */}
      <section className="section rule">
        <Container>
          <h2 className="text-2xl text-text">Offices and phone numbers</h2>
          <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {offices.map((o) => (
              <div key={o.city}>
                <h3 className="text-sm font-semibold text-muted">{o.kind}</h3>
                <address className="mt-2 not-italic text-base text-text">
                  {o.lines.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                </address>
              </div>
            ))}
            <div>
              <h3 className="text-sm font-semibold text-muted">Email and phone</h3>
              <ul className="mt-1 text-base">
                <li className="flex items-center gap-3">
                  <Mail aria-hidden="true" className="size-4 shrink-0 text-muted" />
                  <a href={`mailto:${p.email}`} className={LINE}>
                    {p.email}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Phone aria-hidden="true" className="size-4 shrink-0 text-muted" />
                  <a href={telHref(p.phone)} className={LINE}>
                    {formatPhone(p.phone)}
                    <span className="ml-2 text-sm text-muted">United States</span>
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Phone aria-hidden="true" className="size-4 shrink-0 text-muted" />
                  {/* Labelled like the first number, everywhere it appears
                      (review round 3, defect 16). */}
                  <a href={telHref(p.phone2)} className={LINE}>
                    {formatPhone(p.phone2)}
                    <span className="ml-2 text-sm text-muted">Lahore, engineering hub</span>
                  </a>
                </li>
                {p.whatsapp && (
                  <li className="flex items-center gap-3">
                    <BrandIcon name="WhatsApp" className="size-4 shrink-0" />
                    <a
                      href={whatsappHref(p.whatsapp)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={LINE}
                    >
                      Message us on WhatsApp
                    </a>
                  </li>
                )}
              </ul>
            </div>
            {(s.linkedin || s.github || s.instagram || s.facebook) && (
              <div>
                <h3 className="text-sm font-semibold text-muted">Elsewhere</h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {[
                    { label: "LinkedIn", href: s.linkedin, Icon: Linkedin },
                    { label: "GitHub", href: s.github, Icon: Github },
                    { label: "Instagram", href: s.instagram, Icon: Instagram },
                    { label: "Facebook", href: s.facebook, Icon: Facebook },
                  ]
                    .filter((l) => l.href)
                    .map(({ label, href, Icon }) => (
                      <li key={label}>
                        <a
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] items-center gap-2 rounded-sm px-4 text-sm font-semibold text-text-2 shadow-1 transition-[background-color,color,transform] duration-[var(--motion-fast)] hover:bg-text/[0.06] hover:text-text active:scale-[0.97] motion-reduce:active:scale-100"
                        >
                          <Icon aria-hidden="true" className="size-4" /> {label}
                        </a>
                      </li>
                    ))}
                </ul>
              </div>
            )}
          </div>
        </Container>
      </section>

      {/* form={false}: this page already opens with the form. */}
      <FaqCta form={false} closing={CLOSING.default} />
    </>
  );
}
