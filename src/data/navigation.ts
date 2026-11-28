/**
 * Five items in the order an owner asks the questions: what do you do, do
 * you know my sector, has it worked for anyone, can I see your methods,
 * who are you.
 *
 * - "Industries" is in the top nav because this buyer looks for their own
 *   sector first (docs/research-2026-11.md §C).
 * - "Prototypes" names the concept builds honestly (docs/decisions.md #11).
 *   The URL stays /products.
 * - Insights moves to the footer to keep the top nav at five items.
 *
 * The primary CTA names the commitment in plain words: thirty minutes, the
 * same length the /book page offers. "Strategy call" was vaguer and read as
 * consultancy jargon to this buyer. The nav, hero and footer all use this
 * constant, so the wording stays identical everywhere.
 */
export type NavItem = { label: string; href: string };

export const primaryNav: NavItem[] = [
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "Case studies", href: "/case-studies" },
  { label: "Prototypes", href: "/products" },
  { label: "About", href: "/about" },
];

export const PRIMARY_CTA = { label: "Book a 30-minute call", href: "/book" } as const;

export const footerSections: { title: string; links: NavItem[] }[] = [
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Case studies", href: "/case-studies" },
      { label: "Careers", href: "/careers" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Explore",
    links: [
      { label: "Services", href: "/services" },
      { label: "Industries", href: "/industries" },
      { label: "Prototypes", href: "/products" },
      { label: "Insights", href: "/blogs" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy policy", href: "/privacy" },
      { label: "Terms of service", href: "/terms" },
    ],
  },
];
