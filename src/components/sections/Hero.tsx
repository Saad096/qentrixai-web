/**
 * Petrol hero (2026-11-27). Left: what we do, for whom, and the two
 * actions, in the owner's words (docs/seo-plan.md: H1 for "/").
 * Right: a real photograph of the team at work, with a plain business
 * example docked over it: one customer email handled step by step.
 * The <h1> is the LCP element and is server-rendered, never animated.
 *
 * Review round 1: the copy and CTAs render without a reveal (defect 27,
 * a late fade and a 3px nudge on slow 4G). The CTAs never wrap (defect 7);
 * between 1024 and 1280 they tighten, and the example card docks below the
 * photo instead of covering most of it.
 */
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { LiveRun } from "@/components/sections/LiveRun";
import { PRIMARY_CTA } from "@/data/navigation";

/** One line at every width; a little tighter where the column is narrowest. */
const CTA_FIT = "whitespace-nowrap lg:px-5 lg:text-base xl:px-7 xl:text-md";

export function Hero() {
  return (
    <section className="on-petrol relative overflow-hidden">
      <Container className="relative pb-16 pt-14 md:pb-24 md:pt-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <p className="text-sm font-semibold text-link">AI consultancy that also builds</p>
            <h1 className="mt-4 max-w-[18ch] text-hero text-text">
              AI consultants who also build what they recommend
            </h1>
            <p className="mt-7 max-w-[54ch] text-md text-text-2">
              For owners and managers of established businesses in the US, UK and Germany. We find
              the work AI can safely take off your staff, build it into the systems you already
              use, and hand everything over to you. The first working version takes six weeks.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button href={PRIMARY_CTA.href} size="lg" className={CTA_FIT}>
                {PRIMARY_CTA.label}
              </Button>
              <Button href="/case-studies" size="lg" variant="secondary" className={CTA_FIT}>
                See client case studies
              </Button>
            </div>

          </div>

          <div className="relative lg:col-span-6">
            <Photo
              slug="hero-engineering"
              aspect="aspect-[4/3]"
              priority
              sizes="(min-width: 1440px) 640px, (min-width: 1024px) 46vw, calc(100vw - 40px)"
              className="photo-settle rounded-lg"
            />
            <LiveRun className="relative -mt-10 ml-3 mr-3 sm:ml-auto sm:mr-6 sm:max-w-[380px] xl:absolute xl:-bottom-10 xl:-left-10 xl:m-0 xl:w-[380px]" />
          </div>
        </div>
      </Container>
    </section>
  );
}
