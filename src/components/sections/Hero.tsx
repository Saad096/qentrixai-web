/**
 * Petrol hero (2026-11-27). Left: what we do, for whom, and the two
 * actions, in the owner's words (docs/seo-plan.md: H1 for "/").
 * Right: a real photograph of the team at work, with a plain business
 * example docked over it: one customer email handled step by step.
 * The <h1> is the LCP element and is server-rendered, never animated.
 */
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { LiveRun } from "@/components/sections/LiveRun";
import { PRIMARY_CTA } from "@/data/navigation";

export function Hero() {
  return (
    <section className="on-petrol relative overflow-hidden">
      <Container className="relative pb-16 pt-14 md:pb-24 md:pt-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <p className="hero-in text-sm font-semibold text-link">AI consultancy that also builds</p>
            <h1 className="mt-4 max-w-[18ch] text-hero text-text">
              AI consultants who also build what they recommend
            </h1>
            <p className="hero-in hero-in-1 mt-7 max-w-[54ch] text-md text-text-2">
              For owners and managers of established businesses in the US, UK and Germany. We find
              the work AI can safely take off your staff, build it into the systems you already
              use, and hand everything over to you. The first working version takes six weeks.
            </p>
            <div className="hero-in hero-in-2 mt-9 flex flex-col gap-3 sm:flex-row">
              <Button href={PRIMARY_CTA.href} size="lg">
                {PRIMARY_CTA.label}
              </Button>
              <Button href="/case-studies" size="lg" variant="secondary">
                See client case studies
              </Button>
            </div>

          </div>

          <div className="relative lg:col-span-6">
            <Photo
              slug="hero-engineering"
              aspect="aspect-[4/3]"
              priority
              sizes="(min-width: 1024px) 46vw, 100vw"
              className="photo-settle rounded-lg"
            />
            <LiveRun className="relative -mt-10 ml-3 mr-3 sm:ml-auto sm:mr-6 sm:max-w-[380px] lg:absolute lg:-bottom-10 lg:-left-10 lg:m-0 lg:w-[380px]" />
          </div>
        </div>
      </Container>
    </section>
  );
}
