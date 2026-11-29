"use client";

/**
 * The contents of each nav dropdown. The interaction is shared (NavMenu);
 * what differs is what each panel is for:
 *
 *   Services       every service page, in the four groups, plus sovereign AI
 *   Case studies   each study, by the technique it demonstrates
 *   Built by us    the internal products, plus the industries they serve
 *   About          the company page and the five delivery phases
 *   Insights       the most recent articles
 *
 * Each panel opens with a link to its hub page, named by where it goes, so
 * making the trigger a button never costs anyone the page itself. Runbook:
 * no arrows appended to link text, no all-caps labels, control radius on
 * every hover surface.
 */
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { NavMenu, NavColumn } from "./NavMenu";
import { Photo } from "@/components/ui/Photo";
import { services, SERVICE_GROUPS } from "@/data/services";
import { caseStudies } from "@/data/caseStudies";
import { products } from "@/data/products";
import { industries } from "@/data/industries";
import { phases } from "@/data/company";
import { blogs } from "@/data/blogs";

/** One row in a column. Hover is a faint ink wash, the same on every panel. */
const itemClass =
  "-mx-2.5 flex min-h-[44px] items-center rounded-sm px-2.5 py-1.5 text-base leading-snug text-text transition-colors duration-[var(--motion-fast)] hover:bg-text/[0.06]";

/** A two-line row (label over title) for studies, phases and articles. */
const blockClass =
  "-mx-2.5 block rounded-sm px-2.5 py-2 transition-colors duration-[var(--motion-fast)] hover:bg-text/[0.06]";

/** The panel's closing links: "All 6 case studies" and the like. */
const footClass =
  "-mx-2.5 inline-flex min-h-[44px] items-center rounded-sm px-2.5 text-base font-semibold text-link underline-offset-4 transition-colors duration-[var(--motion-fast)] hover:bg-text/[0.06] hover:underline";

/** The hub link at the top of a panel. The title is the destination. */
function Overview({
  href,
  title,
  blurb,
  photo,
}: {
  href: string;
  title: string;
  blurb: string;
  /** A slug from src/data/photos.ts, shown as a small thumbnail. */
  photo?: string;
}) {
  return (
    <Link
      href={href}
      className="group mb-6 flex items-center gap-5 rounded-sm border-b border-[color:var(--color-border)] pb-5 pt-1"
    >
      {photo && (
        <Photo
          slug={photo}
          small
          decorative
          aspect="aspect-[4/3]"
          sizes="128px"
          className="hidden w-32 shrink-0 rounded-sm sm:block"
        />
      )}
      <span>
        <span className="block text-md font-semibold text-link underline-offset-4 group-hover:underline">
          {title}
        </span>
        <span className="mt-1 block text-base text-text-2">{blurb}</span>
      </span>
    </Link>
  );
}

function PanelFoot({ children }: { children: React.ReactNode }) {
  return (
    <div className="mt-6 flex flex-wrap items-center gap-x-6 border-t border-[color:var(--color-border)] pt-3">
      {children}
    </div>
  );
}

export function ServicesMenu({ active }: { active: boolean }) {
  return (
    <NavMenu id="menu-services" label="Services" active={active} width="w-[min(94vw,980px)]">
      <Overview
        href="/services"
        photo="hero-engineering"
        title="Services overview"
        blurb={`All ${services.length} services, grouped by the problem they solve.`}
      />
      <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
        {SERVICE_GROUPS.map((group) => (
          <NavColumn key={group} title={group}>
            {services
              .filter((s) => s.group === group)
              .map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className={itemClass}>
                    {s.title}
                  </Link>
                </li>
              ))}
          </NavColumn>
        ))}
      </div>

      {/* Sovereign AI gets the one brand surface in the menu: it is the
          service buyers most often ask about first. Flat fill, no glow. */}
      <Link
        href="/services/sovereign-ai"
        className="mt-7 flex items-start gap-3 rounded-sm bg-brand p-5 text-on-brand transition-colors duration-[var(--motion-fast)] hover:bg-link"
      >
        <ShieldCheck aria-hidden="true" className="mt-0.5 size-[18px] shrink-0" />
        <span>
          <span className="block text-md font-semibold">Private AI on your own servers</span>
          <span className="mt-1 block text-base">
            AI that runs on your servers or in your own cloud account, so your documents and the
            questions asked about them stay with you.
          </span>
        </span>
      </Link>

      <PanelFoot>
        <Link href="/industries" className={footClass}>
          {`All ${industries.length} industries`}
        </Link>
        <Link href="/services/inference-engineering#model-radar" className={footClass}>
          How we choose an AI model
        </Link>
      </PanelFoot>
    </NavMenu>
  );
}

export function CaseStudiesMenu({ active }: { active: boolean }) {
  return (
    <NavMenu id="menu-cases" label="Case studies" active={active} width="w-[min(94vw,720px)]">
      <Overview
        href="/case-studies"
        photo="architecture-session"
        title={`All ${caseStudies.length} case studies`}
        blurb="Work for clients: the problem, what we built and what changed for their staff."
      />
      <ul className="grid gap-x-8 gap-y-1 sm:grid-cols-2">
        {caseStudies.map((c) => (
          <li key={c.slug}>
            <Link href={`/case-studies/${c.slug}`} className={blockClass}>
              <span className="block text-sm text-muted">{c.category}</span>
              <span className="mt-0.5 block text-base text-text">{c.title}</span>
            </Link>
          </li>
        ))}
      </ul>
    </NavMenu>
  );
}

export function SolutionsMenu({ active }: { active: boolean }) {
  return (
    <NavMenu id="menu-solutions" label="Prototypes" active={active} width="w-[min(94vw,860px)]">
      <Overview
        href="/products"
        photo="code-desk"
        title="Prototypes"
        blurb={`${products.length} working demos and concept builds. Built by us, not for sale.`}
      />
      <div className="grid gap-x-8 gap-y-7 sm:grid-cols-3">
        <NavColumn title="Prototypes">
          {products.slice(0, 6).map((p) => (
            <li key={p.slug}>
              <Link href={`/products/${p.slug}`} className={itemClass}>
                {p.name}
              </Link>
            </li>
          ))}
        </NavColumn>
        <NavColumn title="More prototypes">
          {products.slice(6).map((p) => (
            <li key={p.slug}>
              <Link href={`/products/${p.slug}`} className={itemClass}>
                {p.name}
              </Link>
            </li>
          ))}
        </NavColumn>
        <NavColumn title="By industry">
          {industries.slice(0, 6).map((i) => (
            <li key={i.slug}>
              <Link href={`/industries/${i.slug}`} className={itemClass}>
                {i.name}
              </Link>
            </li>
          ))}
        </NavColumn>
      </div>
      <PanelFoot>
        <Link href="/industries" className={footClass}>
          {`All ${industries.length} industries`}
        </Link>
      </PanelFoot>
    </NavMenu>
  );
}

export function HowWeWorkMenu({ active }: { active: boolean }) {
  return (
    <NavMenu id="menu-how" label="About" active={active} width="w-[min(94vw,820px)]">
      <Overview
        href="/about"
        photo="product-sprint"
        title="About QentrixAI"
        blurb="Who we are, where we work from, and how a project runs."
      />
      <p className="text-sm font-semibold text-muted">How we work</p>
      <ol className="mt-2 grid gap-x-8 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
        {phases.map((p) => (
          <li key={p.step}>
            <Link href="/about#how-we-work" className={blockClass}>
              <span className="flex items-baseline gap-2">
                <span className="font-data text-sm text-muted">{p.step}</span>
                <span className="text-base font-semibold text-text">{p.title}</span>
              </span>
              <span className="mt-0.5 block text-sm text-text-2">You keep {p.artifact}</span>
            </Link>
          </li>
        ))}
      </ol>
      <PanelFoot>
        <Link href="/careers" className={footClass}>
          Careers
        </Link>
        <Link href="/contact" className={footClass}>
          Contact
        </Link>
      </PanelFoot>
    </NavMenu>
  );
}

export function InsightsMenu({ active }: { active: boolean }) {
  const recent = [...blogs].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 6);
  return (
    <NavMenu id="menu-insights" label="Insights" active={active} width="w-[min(94vw,720px)]">
      <Overview
        href="/blogs"
        photo="documents"
        title={`All ${blogs.length} articles`}
        blurb="Plain-English articles on what AI pays for, what fails and what it costs."
      />
      <ul className="grid gap-x-8 gap-y-1 sm:grid-cols-2">
        {recent.map((b) => (
          <li key={b.slug}>
            <Link href={`/blogs/${b.slug}`} className={blockClass}>
              <span className="block text-sm text-muted">{b.category}</span>
              <span className="mt-0.5 block text-base text-text">{b.title}</span>
            </Link>
          </li>
        ))}
      </ul>
    </NavMenu>
  );
}

/** Maps a nav href to its panel, so Header stays a layout file. */
export const NAV_MENUS: Record<string, (p: { active: boolean }) => React.ReactElement> = {
  "/services": ServicesMenu,
  "/case-studies": CaseStudiesMenu,
  "/products": SolutionsMenu,
  "/about": HowWeWorkMenu,
  "/blogs": InsightsMenu,
};
