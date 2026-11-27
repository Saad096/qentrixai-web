import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Linkedin,
  Github,
  Instagram,
  Facebook,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHeading } from "@/components/ui/PageHeading";
import { Button } from "@/components/ui/Button";
import { ContactForm } from "@/components/forms/ContactForm";
import { FaqCta } from "@/components/sections/FaqCta";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { publicEnv, getBookingUrl } from "@/lib/env";
import { formatPhone, telHref, whatsappHref } from "@/lib/phone";
import { company } from "@/data/company";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Contact",
  path: "/contact",
  description:
    "Talk to QentrixAI about your AI project. Send a brief or book a strategy call. A person replies within one business day.",
});

/** A contact line: the whole row is the target, 44px tall. */
const LINE =
  "flex min-h-[48px] flex-1 items-center text-text underline-offset-4 hover:text-link hover:underline";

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
      <PageHeading
        eyebrow="Contact"
        title="Tell us what you're building."
        lede="Send a brief and a person replies within one business day. If you'd rather talk it through, book a 30-minute strategy call."
        art="index-contact"
      />

      <section className="pb-20">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <div className="rounded-md bg-surface p-6 shadow-1 md:p-8">
                <h2 className="text-2xl text-text">Send a brief</h2>
                <p className="mt-2 max-w-measure text-base text-text-2">
                  The problem, the timeline, your stack and how you&rsquo;ll measure success.
                  Whatever you have is enough to start.
                </p>
                <div className="mt-6">
                  <ContactForm />
                </div>
              </div>
              <div className="mt-8 max-w-measure">
                <h3 className="text-lg text-text">What happens after you send it</h3>
                <ol className="mt-3 space-y-2 text-base text-text-2">
                  <li className="flex gap-3">
                    <span className="font-data text-muted">1</span>
                    <span>A person reads it and replies within one business day.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-data text-muted">2</span>
                    <span>If it&rsquo;s a fit, we suggest a time for a strategy call.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-data text-muted">3</span>
                    <span>On the call we sketch an architecture and a timeline with you.</span>
                  </li>
                </ol>
              </div>
            </div>

            <aside className="space-y-10 lg:col-span-5">
              <div>
                <h2 className="text-xl text-text">Prefer to talk?</h2>
                <p className="mt-2 text-base text-text-2">
                  Book a 30-minute strategy call. Bring the problem; there&rsquo;s no pitch deck.
                </p>
                <div className="mt-5 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                  <Button href={booking}>Book a strategy call</Button>
                  <Button href={`mailto:${p.email}`} variant="secondary">
                    Email us
                  </Button>
                </div>
              </div>

              <div>
                <h2 className="text-xl text-text">Direct lines</h2>
                <ul className="mt-3 divide-y divide-[color:var(--color-border)] border-y border-[color:var(--color-border)] text-base">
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
                        {formatPhone(p.whatsapp)}
                        <span className="sr-only"> on WhatsApp</span>
                      </a>
                    </li>
                  )}
                  <li className="flex items-start gap-3 py-3 text-text-2">
                    <MapPin aria-hidden="true" className="mt-1 size-4 shrink-0 text-muted" />
                    <span>{p.location}</span>
                  </li>
                  <li className="flex items-start gap-3 py-3 text-text-2">
                    <Clock aria-hidden="true" className="mt-1 size-4 shrink-0 text-muted" />
                    <span>{company.hours}</span>
                  </li>
                </ul>
              </div>

              {(s.linkedin || s.github || s.instagram || s.facebook) && (
                <div>
                  <h2 className="text-xl text-text">Elsewhere</h2>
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
            </aside>
          </div>
        </Container>
      </section>

      {/* form={false}: this page already opens with the form. */}
      <FaqCta form={false} />
    </>
  );
}
