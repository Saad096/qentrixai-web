/**
 * Petrol hero (2026-11-27). Left: what we build, for whom, and the two
 * actions, in the words buyers search with (research/keywords-2026.md §3).
 * Right: a real photograph of engineers at work, with a live agent trace
 * docked over it, the kind of interface a client gets at handover.
 * The <h1> is the LCP element and is server-rendered, never animated.
 */
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { LiveRun } from "@/components/sections/LiveRun";
import { clients } from "@/data/clients";
import { PRIMARY_CTA } from "@/data/navigation";

export function Hero() {
  return (
    <section className="on-petrol relative overflow-hidden">
      <Container className="relative pb-16 pt-14 md:pb-24 md:pt-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <p className="hero-in text-sm font-semibold text-link">AI development studio</p>
            <h1 className="mt-4 max-w-[15ch] text-hero text-text">
              Custom AI agents your team can run, audit and afford.
            </h1>
            <p className="hero-in hero-in-1 mt-7 max-w-[54ch] text-md text-text-2">
              We build agents, RAG search, voice and document AI for startups and mid-market teams.
              Every release ships with evals, cost tracking and the code in your repository. First
              release in six weeks.
            </p>
            <div className="hero-in hero-in-2 mt-9 flex flex-col gap-3 sm:flex-row">
              <Button href={PRIMARY_CTA.href} size="lg">
                {PRIMARY_CTA.label}
              </Button>
              <Button href="/case-studies" size="lg" variant="secondary">
                See case studies
              </Button>
            </div>

            <div className="hero-in hero-in-3 mt-12">
              <p className="text-sm text-muted">Shipped for</p>
              {/* Logos keep their own colours on a white chip: two of the three
                  files have filled backgrounds, so recolouring them turns them
                  into blank blocks. */}
              <ul className="mt-3 flex flex-wrap items-center gap-3">
                {clients.map((c) => (
                  <li key={c.name} className="flex h-12 items-center rounded-sm bg-white px-4">
                    <Image src={c.logo} alt={c.name} width={120} height={32} className="h-6 w-auto max-w-[110px] object-contain" />
                  </li>
                ))}
              </ul>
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
