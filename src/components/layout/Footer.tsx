import Link from "next/link";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { Logo } from "@/components/ui/Logo";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { PRIMARY_CTA } from "@/data/navigation";
import { services, SERVICE_GROUPS } from "@/data/services";
import { industries } from "@/data/industries";
import { company, offices } from "@/data/company";
import { publicEnv } from "@/lib/env";
import { formatPhone, telHref } from "@/lib/phone";

/**
 * Footer, on the reference's structure: a brand column with the positioning
 * line and the two ways to make contact, then link columns, then the office
 * block, then the legal row.
 *
 * An ink band in both themes (`.footer-deep`): the one deep band that closes
 * the page. Its tokens are re-declared in globals.css, so `brand` here is
 * the sage fill and the primary button reads ink on sage.
 *
 * What is deliberately NOT carried across from the reference: its two office
 * addresses. QentrixAI has two as of 2026-09-22, both supplied by the owner;
 * the earlier note here said it had one and that inventing a US HQ would be a
 * lie a buyer can check) and its "Reviewed on Clutch 5.0" badge (we have no
 * Clutch rating, and a fabricated review score is the worst thing on a page
 * whose whole argument is that the proof is real).
 */
const COLUMNS = [
  /* The first and third service groups (build, run in production), read
     from services.ts so the footer can never name a group that no longer
     exists. */
  ...[SERVICE_GROUPS[0], SERVICE_GROUPS[2]].map((group) => ({
    title: group as string,
    links: services
      .filter((s) => s.group === group)
      .slice(0, 6)
      .map((s) => ({ label: s.title, href: `/services/${s.slug}` })),
  })),
  {
    title: "Industries",
    // Every one of these used to point at /#industries -- six labels, one
    // destination. They have their own pages now.
    // The sectors the site leads with (docs/research-2026-11.md §C), then
    // the first of the rest, so the column always holds five.
    links: [
      ...[
        ...["manufacturing", "property-and-real-estate", "professional-services", "construction"]
          .map((slug) => industries.find((i) => i.slug === slug))
          .filter((i): i is (typeof industries)[number] => Boolean(i)),
        ...industries,
      ]
        .filter((i, idx, all) => all.findIndex((j) => j.slug === i.slug) === idx)
        .slice(0, 5)
        .map((i) => ({ label: i.name, href: `/industries/${i.slug}` })),
      { label: "All industries", href: "/industries" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Case studies", href: "/case-studies" },
      { label: "Prototypes", href: "/products" },
      { label: "Insights", href: "/blogs" },
      { label: "Careers", href: "/careers" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

/** Footer link: a 44px row, hover underlines and brightens. No surface chip. */
const LINK =
  "flex min-h-[44px] items-center py-1.5 text-base leading-snug text-text-2 underline-offset-4 transition-colors duration-[var(--motion-fast)] hover:text-text hover:underline";

const SOCIALS = [
  /* LinkedIn first: it is where an owner checks a firm is real. WhatsApp
     stays, but no longer leads (audit §3.7: it reads as informal to this
     buyer). */
  { label: "LinkedIn", href: publicEnv.socials.linkedin },
  { label: "WhatsApp", href: publicEnv.socials.whatsapp },
  { label: "Instagram", href: publicEnv.socials.instagram },
  { label: "Facebook", href: publicEnv.socials.facebook },
].filter((s) => s.href);

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer-deep border-t border-[color:var(--color-border)]">
      <Container width="footer">
        {/* Brand block, left-aligned like every other block on the site
            (DESIGN.md: content is never centred except the final CTA band).
            The mission on the left, the two ways to act on the right. */}
        <div className="py-14 md:py-16">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <Logo />
              <p className="mt-5 max-w-[60ch] text-base text-text-2">{company.mission}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button href={PRIMARY_CTA.href}>{PRIMARY_CTA.label}</Button>
              {/* .footer-deep re-declares --color-border but not -strong, so
                  the outline is set from the footer's own text colour. */}
              <Button
                href={`mailto:${publicEnv.profile.email}`}
                variant="secondary"
                className="border-text/40 hover:border-text/70"
              >
                Email us
              </Button>
            </div>
          </div>

          {/* Phones: each column is a tap-to-open group, which takes about
              1,000px off every page. The desktop grid below is display:none
              on phones, so links are never in the accessibility tree twice. */}
          <div className="mt-10 divide-y divide-[color:var(--color-border)] border-y border-[color:var(--color-border)] md:hidden">
            {COLUMNS.map((col) => (
              <details key={col.title} className="group">
                <summary className="flex min-h-[52px] cursor-pointer list-none items-center justify-between text-base font-semibold text-text [&::-webkit-details-marker]:hidden">
                  {col.title}
                  <span aria-hidden="true" className="text-xl leading-none text-muted transition-transform duration-[var(--motion-fast)] group-open:rotate-45">
                    +
                  </span>
                </summary>
                <ul className="pb-3">
                  {col.links.map((link) => (
                    <li key={col.title + link.label}>
                      <Link href={link.href} className={LINK}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </details>
            ))}
          </div>

          {/* Four equal columns, so this row and the office row below line
              up with each other. */}
          <div className="mt-14 hidden grid-cols-2 gap-x-10 gap-y-8 md:grid lg:grid-cols-4">
            {COLUMNS.map((col) => (
              <div key={col.title}>
                <h2 className="text-sm font-semibold text-muted">{col.title}</h2>
                <ul className="mt-2">
                  {col.links.map((link) => (
                    <li key={col.title + link.label}>
                      <Link href={link.href} className={LINK}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Same four-column grid and same gutter as the link block above, so
            the two rows line up rather than each finding its own rhythm. */}
        <div className="grid grid-cols-2 gap-x-10 gap-y-8 border-t border-[color:var(--color-border)] py-10 lg:grid-cols-4">
          {offices.map((o) => (
            <div key={o.city}>
              <h2 className="text-sm font-semibold text-muted">{o.kind}</h2>
              <address className="mt-2 not-italic text-base text-text-2">
                {o.lines.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </address>
            </div>
          ))}
          <div>
            <h2 className="text-sm font-semibold text-muted">Response time</h2>
            <p className="mt-2 max-w-[24ch] text-base text-text-2">{company.hours}</p>
          </div>
          <div>
            <h2 className="text-sm font-semibold text-muted">Talk to us</h2>
            <p className="mt-1 text-base text-text-2">
              {/* min-h rather than a bare line box. These were 26px tall,
                  which is a thumb-sized miss on a phone. */}
              <a
                href={`mailto:${publicEnv.profile.email}`}
                className={LINK}
              >
                {/* May break after the "@", never inside the domain's
                    hyphen (review round 2, defect 25). */}
                <span>
                  {publicEnv.profile.email.split("@")[0]}@<wbr />
                  <span className="whitespace-nowrap">{publicEnv.profile.email.split("@").slice(1).join("@")}</span>
                </span>
              </a>
              {/* Grouped for reading, E.164 in the href. "+13026653382" is
                  what a database stores; nobody reads a ten-digit run. */}
              <a
                href={telHref(publicEnv.profile.phone)}
                className={LINK}
              >
                <span className="mr-2 text-muted">US</span>
                {formatPhone(publicEnv.profile.phone)}
              </a>
              <a
                href={telHref(publicEnv.profile.phone2)}
                className={LINK}
              >
                <span className="mr-2 text-muted">Lahore</span>
                {formatPhone(publicEnv.profile.phone2)}
              </a>
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-5 border-t border-[color:var(--color-border)] py-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex flex-wrap items-center gap-x-6 gap-y-1 text-sm text-text-2">
            <span>© {year} Qentrix, Inc. QentrixAI is a trading name of Qentrix, Inc.</span>
            <Link href="/privacy" className="inline-flex min-h-[44px] items-center underline-offset-4 hover:text-text hover:underline">
              Privacy
            </Link>
            <Link href="/terms" className="inline-flex min-h-[44px] items-center underline-offset-4 hover:text-text hover:underline">
              Terms
            </Link>
          </p>

          <ul className="flex items-center gap-2">
            {SOCIALS.map(({ label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid size-11 place-items-center rounded-sm text-text-2 shadow-1 transition-[background-color,color,transform] duration-[var(--motion-fast)] hover:bg-text/[0.08] hover:text-link active:scale-[0.94] motion-reduce:active:scale-100"
                >
                  {/* One colour on petrol, copper on hover: the platforms' own
                      blues, greens and pinks drifted off the palette
                      (review round 3, defect 17). */}
                  <BrandIcon name={label} tone="current" className="size-[18px]" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}
