import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { PageHeading } from "@/components/ui/PageHeading";
import { BookingCalendar } from "@/components/booking/BookingCalendar";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { publicEnv } from "@/lib/env";
import { formatPhone, telHref, whatsappHref } from "@/lib/phone";
import { company } from "@/data/company";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Book a strategy call",
  path: "/book",
  description:
    "Book a free 30-minute strategy call with QentrixAI. Pick a date and time, tell us what you're building, and we'll email you the meeting link.",
});

/** A contact line: the whole row is the target, 44px tall. */
const LINE =
  "flex min-h-[48px] flex-1 items-center text-text underline-offset-4 hover:text-link hover:underline";

export default function BookPage() {
  const p = publicEnv.profile;

  return (
    <>
      <script
        id="ld-breadcrumb"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Book a call", path: "/book" },
            ])
          ),
        }}
      />
      <PageHeading
        eyebrow="Strategy call"
        title="Book a strategy call"
        lede="Thirty minutes on your problem, free. You leave with a suggested architecture and a realistic timeline. If we're the wrong fit, we'll say so on the call."
        art="index-book"
      />

      <section className="pb-20">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-8">
              <div className="rounded-md bg-surface p-6 shadow-1 md:p-8">
                <h2 className="text-2xl text-text">Pick a date and time</h2>
                <p className="mt-2 max-w-measure text-base text-text-2">
                  Times are in Pakistan Standard Time (PKT). After you request a slot, we confirm it
                  and email you the meeting link.
                </p>
                <div className="mt-6">
                  <BookingCalendar />
                </div>
              </div>
            </div>

            <aside className="space-y-10 lg:col-span-4">
              <div>
                <h2 className="text-xl text-text">Prefer to write?</h2>
                <p className="mt-2 text-base text-text-2">
                  Send a brief instead. A person replies within one business day.
                </p>
                <div className="mt-5 flex flex-col gap-3">
                  <Button href="/contact" variant="secondary">
                    Send a brief
                  </Button>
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
            </aside>
          </div>
        </Container>
      </section>
    </>
  );
}
