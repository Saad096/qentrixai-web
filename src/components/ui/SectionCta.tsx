import { Button } from "./Button";

/**
 * The link that closes a section: "All 6 case studies", "All 21 services".
 *
 * A secondary button rather than coloured text, so it reads as something to
 * press. Left-aligned with the section's heading: Runbook content is never
 * centred except in the final CTA band (DESIGN.md › Space, grid and shape).
 * The label names the destination; no arrow is appended.
 */
export function SectionCta({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mt-10 flex">
      <Button href={href} variant="secondary">
        {children}
      </Button>
    </div>
  );
}
