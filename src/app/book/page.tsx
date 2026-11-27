import { Check, Mail, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { BookingCalendar } from "@/components/booking/BookingCalendar";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { publicEnv } from "@/lib/env";
import { formatPhone, telHref, whatsappHref } from "@/lib/phone";
import { offices } from "@/data/company";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";
import Link from "next/link";

export const metadata = buildMetadata({
  title: "Book a strategy call",
  path: "/book",
  description:
    "Book a free 30-minute strategy call with QentrixAI. Pick a date and time, tell us what you're building, and we'll email you the meeting link.",
});

/** A contact line: the whole row is the target, 48px tall. */
const LINE =
  "flex min-h-[48px] flex-1 items-center text-text underline-offset-4 hover:text-link hover:underline";

const YOU_GET = [
  "A suggested architecture for your problem",
  "A realistic timeline and what the first release would contain",
  "A straight answer if we're the wrong fit",
];

/**
 * One goal: pick a slot. The calendar is in the first viewport on desktop
 * and straight after the promise on a phone. What the call gives you and
 * what happens after you book sit beside it, where the hesitation is.
 */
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

      <section className="pb-20 pt-8 md:pb-24 md:pt-12">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <h1 className="max-w-[14ch] text-[clamp(2.5rem,4.4vw,4rem)] leading-[1.03] text-text">
                Book a strategy call
              </h1>
              <p className="mt-6 text-md text-text-2">
                Thirty minutes on your problem with a senior engineer. Free, and no pitch deck.
              </p>

              <h2 className="mt-9 text-lg text-text">You leave with</h2>
              <ul className="mt-3 space-y-3">
                {YOU_GET.map((t) => (
                  <li key={t} className="flex items-start gap-3 text-base text-text">
                    <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-link" />
                    {t}
                  </li>
                ))}
              </ul>

              <h2 className="mt-9 text-lg text-text">After you pick a slot</h2>
              <p className="mt-2 text-base text-text-2">
                A person confirms it by email within one business day and sends the meeting link.
                Happy to sign an NDA before the call.
              </p>
            </div>

            <div className="lg:col-span-8">
              <div className="rounded-lg bg-surface p-5 shadow-2 md:p-8">
                <h2 className="text-2xl text-text">Pick a date and time</h2>
                <p className="mt-2 max-w-measure text-base text-text-2">
                  Times are in Pakistan Standard Time (PKT).
                </p>
                <div className="mt-6">
                  <BookingCalendar />
                </div>
              </div>
              <p className="mt-5 text-base text-text-2">
                Prefer to write?{" "}
                <Link
                  href="/contact"
                  className="inline-flex min-h-[44px] items-center font-semibold text-link underline underline-offset-4 hover:text-text"
                >
                  Send a brief instead
                </Link>
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="section rule">
        <Container>
          <h2 className="text-2xl text-text">Where to find us</h2>
          <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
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
              <h3 className="text-sm font-semibold text-muted">Direct lines</h3>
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
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Phone aria-hidden="true" className="size-4 shrink-0 text-muted" />
                  <a href={telHref(p.phone2)} className={LINE}>
                    {formatPhone(p.phone2)}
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
              </ul>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
