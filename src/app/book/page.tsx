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
  title: "Book a Free AI Consultation",
  path: "/book",
  description:
    "Book a 30-minute call with a senior consultant. We look at one problem in your business and tell you straight whether AI is worth it.",
});

/** A contact line: the whole row is the target, 48px tall. */
const LINE =
  "flex min-h-[48px] flex-1 items-center text-text underline-offset-4 hover:text-link hover:underline";

const YOU_GET = [
  "A plain view of whether AI would help with your problem",
  "A rough cost and timeline, and what a first working version would include",
  "A straight answer if we're the wrong fit, or AI is",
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
              <h1 className="max-w-[16ch] text-balance text-[clamp(2.5rem,4.4vw,4rem)] leading-[1.03] text-text">
                Book a <span className="whitespace-nowrap">30-minute</span> AI consultation
              </h1>
              <p className="mt-6 text-md text-text-2">
                Free, by video call, with one of our consultants rather than a salesperson. We talk
                about one problem in your business.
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

              <h2 className="mt-9 text-lg text-text">After you request a time</h2>
              <p className="mt-2 text-base text-text-2">
                It isn&rsquo;t booked until we reply. We confirm it by email within one business day
                and send the meeting link. If you
                want an NDA in place first, we&rsquo;ll sign one before the call.
              </p>
            </div>

            <div className="lg:col-span-8">
              <div className="rounded-lg bg-surface p-5 shadow-2 md:p-8">
                <h2 className="text-2xl text-text">Pick a date and time</h2>
                <p className="mt-2 max-w-measure text-base text-text-2">
                  Calls run Monday to Friday, in the US morning and the UK and German afternoon.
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
                  Describe your problem in writing instead
                </Link>
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="section rule">
        <Container>
          <h2 className="text-2xl text-text">Other ways to reach us</h2>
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
              <h3 className="text-sm font-semibold text-muted">Email and phone</h3>
              <ul className="mt-1 text-base">
                <li className="flex items-center gap-3">
                  <Mail aria-hidden="true" className="size-4 shrink-0 text-muted" />
                  <a href={`mailto:${p.email}`} className={LINE}>
                    {p.email}
                  </a>
                </li>
                {/* The US line leads; the Lahore line follows as a plain
                    number (audit §3.7). */}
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
          </div>
        </Container>
      </section>
    </>
  );
}
