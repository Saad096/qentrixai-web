import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import type { Metadata } from "next";

/* Its own title, written in full: otherwise a 404 inherits the home
   page's title. `robots` overrides the layout's "index, follow", which
   would otherwise sit beside the noindex Next adds to a 404. */
export const metadata: Metadata = {
  title: "Page not found | QentrixAI",
  robots: { index: false, follow: true },
};

/**
 * The old 404 said "That route hasn't been wired up yet" -- developer voice
 * on a customer-facing page. An empty screen is an invitation to act.
 */
export default function NotFound() {
  const links = [
    { label: "Services", href: "/services" },
    { label: "Case studies", href: "/case-studies" },
    { label: "Built by us", href: "/products" },
    { label: "Insights", href: "/blogs" },
    { label: "About", href: "/about" },
  ];

  return (
    <section className="py-24 md:py-32">
      <Container>
        <p className="text-sm font-semibold text-muted">Error 404</p>
        <h1 className="mt-4 max-w-[18ch] text-hero text-text">This page doesn&rsquo;t exist.</h1>
        <p className="mt-6 max-w-measure text-md text-text-2">
          The link may be old, or the address mistyped. These pages cover most of the site.
        </p>

        <ul className="mt-10 max-w-measure border-b border-[color:var(--color-border)]">
          {links.map((l) => (
            <li key={l.href} className="border-t border-[color:var(--color-border)]">
              <Link
                href={l.href}
                className="flex min-h-[56px] items-center text-md text-link underline-offset-4 transition-colors duration-[var(--motion-fast)] hover:underline"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Button href="/">Go to the homepage</Button>
          <Button href="/contact" variant="secondary">
            Send a brief
          </Button>
        </div>
      </Container>
    </section>
  );
}
