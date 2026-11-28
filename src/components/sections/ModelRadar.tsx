"use client";

/**
 * Model selection radar, across language, speech and vision.
 *
 * Adapted from an interactive radar the owner shared: candidates placed in
 * Adopt / Trial / Assess / Hold rings by a weighted composite, with the
 * weights under the reader's control so the ranking rescores live. The thing
 * worth borrowing was the principle -- the motion serves the argument rather
 * than decorating it.
 *
 * What it argues: there is no best model, only a best model *for a set of
 * weights*, and picking one is an engineering decision you can show your
 * work on. Drag sovereignty up on the language tab and the hosted frontier
 * models fall out of Adopt on their own. Do the same on the vision tab and
 * almost nothing moves, because the strong vision models are already open,
 * permissively licensed and small enough for a Jetson. That contrast is the
 * reason the three modalities sit in one component rather than three.
 *
 * The scores are our read, sourced in /docs/revamp/09-model-landscape.md,
 * and the component says so on the page. Publishing them as measurements
 * would be inventing evidence.
 */
import * as React from "react";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import {
  ACCESS_LABEL,
  AXES,
  BANDS,
  MODALITIES,
  PRESETS,
  RADAR_UPDATED,
  bandOf,
  rank,
  type Axis,
  type Modality,
} from "@/data/modelRadar";

export function ModelRadar() {
  const [modality, setModality] = React.useState<Modality>("language");
  const [weights, setWeights] = React.useState<Record<Axis, number>>(PRESETS[0].weights);

  const ranked = React.useMemo(() => rank(modality, weights), [modality, weights]);
  const grouped = BANDS.map((band) => ({
    band,
    models: ranked.filter((m) => bandOf(m.score).name === band.name),
  }));

  const activeModality = MODALITIES.find((m) => m.key === modality)!;
  const activePreset = PRESETS.find((p) =>
    AXES.every((a) => p.weights[a.key] === weights[a.key])
  );

  return (
    <section id="model-radar" className="section rule">
      <Container>
        <div className="grid grid-cols-1 gap-x-12 gap-y-5 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="mb-4 text-sm font-semibold text-muted">How we choose an AI model</p>
            <h2 className="max-w-[24ch] text-3xl text-text">
              The right AI model depends on what matters most to you
            </h2>
            <p className="mt-4 text-sm text-muted">
              Last reviewed: <time className="font-data text-text-2">{RADAR_UPDATED}</time>
            </p>
          </div>
          <p className="max-w-measure self-end text-md text-text-2 lg:col-span-5">
            The model we pick sets your monthly bill and decides where your data goes. Some models
            are cheap but less capable. Some can run on your own servers, so your data never
            reaches an outside supplier. Move the sliders and the shortlist reorders. Raise
            Sovereignty (keeping data on your own servers) and the large hosted models drop
            down the list.
          </p>
        </div>

        {/* Modality tabs. Each one is a different market with different
            physics, so the lede changes with the tab rather than trying to
            say one thing about all three. */}
        <div className="mt-10 flex flex-wrap gap-2" role="tablist" aria-label="Type of AI model">
          {MODALITIES.map((m) => {
            const active = m.key === modality;
            return (
              <button
                key={m.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setModality(m.key)}
                className={cn(
                  "min-h-[44px] rounded-sm px-5 text-base transition-[background-color,color,transform] duration-[var(--motion-fast)] active:scale-[0.97] motion-reduce:active:scale-100",
                  active
                    ? "bg-brand font-semibold text-on-brand"
                    : "text-text-2 shadow-1 hover:bg-text/[0.06] hover:text-text"
                )}
              >
                {m.label}
              </button>
            );
          })}
        </div>

        <p className="mt-6 max-w-measure text-base text-text-2">{activeModality.lede}</p>

        <div className="mt-11 grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Sticky so the controls stay beside the list they rescore; the
              list runs far longer than the controls, which left a tall empty
              column on the left. */}
          <div className="lg:sticky lg:top-[88px] lg:col-span-4 lg:max-h-[calc(100vh-104px)] lg:self-start lg:overflow-y-auto lg:overscroll-contain lg:pb-4 lg:pl-1 lg:pr-3">
            <h3 className="text-sm font-semibold text-muted">Start from a priority</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {PRESETS.map((p) => {
                const active = activePreset?.label === p.label;
                return (
                  <button
                    key={p.label}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setWeights(p.weights)}
                    /* Filled when active, and a filled hover when not. An
                       outline that only changes its border colour does not
                       read as a control -- the same complaint as the nav
                       tabs. on-brand is the ink token, not white: white on
                       verdigris is 3.00:1. */
                    className={cn(
                      "min-h-[44px] rounded-sm px-4 text-sm transition-[background-color,color,transform] duration-[var(--motion-fast)] active:scale-[0.97] motion-reduce:active:scale-100",
                      active
                        ? "bg-brand font-semibold text-on-brand"
                        : "text-text-2 shadow-1 hover:bg-text/[0.06] hover:text-text"
                    )}
                  >
                    {p.label}
                  </button>
                );
              })}
            </div>

            <h3 className="mt-9 text-sm font-semibold text-muted">Then adjust what matters</h3>
            <div className="mt-4 space-y-6">
              {AXES.map((a) => (
                <div key={a.key}>
                  <label htmlFor={`w-${a.key}`} className="flex items-baseline justify-between gap-4">
                    <span className="text-base font-semibold text-text">{a.label}</span>
                    <span className="font-data text-sm font-semibold text-link">{weights[a.key]}</span>
                  </label>
                  <input
                    id={`w-${a.key}`}
                    type="range"
                    min={0}
                    max={100}
                    value={weights[a.key]}
                    onChange={(e) =>
                      setWeights((w) => ({ ...w, [a.key]: Number(e.target.value) }))
                    }
                    className="mt-2 h-11 w-full accent-[color:rgb(var(--color-link))]"
                  />
                  <p className="text-sm text-muted">{a.hint[modality]}</p>
                </div>
              ))}
            </div>

            <p className="mt-8 border-t border-[color:var(--color-border)] pt-5 text-sm text-muted">
              Our own assessment as of {RADAR_UPDATED}, from published test results, suppliers&rsquo;
              list prices and what other engineers report from live use. We haven&rsquo;t run these
              tests ourselves. On every slider a higher score is better, so a cheaper or faster
              model scores higher.
            </p>
          </div>

          <div className="lg:col-span-8">
            <ul className="space-y-7">
              {grouped.map(({ band, models }) => (
                <li key={band.name}>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-[color:var(--color-border)] pb-2">
                    <span className="text-md font-semibold text-text">{band.name}</span>
                    <span className="text-sm text-muted">{band.blurb}</span>
                  </div>

                  {models.length === 0 ? (
                    <p className="pt-3 text-sm text-muted">No model falls in this group with these settings.</p>
                  ) : (
                    <ul className="pt-2">
                      {models.map((m) => (
                        <li key={m.name} className="py-3">
                          {/* One left edge for name, bar and note. The score
                              sits at the end of its bar, so no column of
                              blank indent runs down the list. */}
                          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                            <span className="text-base font-semibold text-text">{m.name}</span>
                            <span className="text-sm text-muted">{m.vendor}</span>
                            <span
                              className={cn(
                                "rounded-full border px-2 py-0.5 text-xs",
                                m.access === "hosted"
                                  ? "border-transparent text-muted"
                                  : "border-[color:var(--color-border)] text-text"
                              )}
                            >
                              {ACCESS_LABEL[m.access]}
                            </span>
                          </div>

                          <div className="mt-2 flex items-center gap-3">
                            {/* The bar is the only reason a rescore reads as
                                movement rather than as numbers changing. It
                                carries no information the score does not, so
                                it stays out of the accessibility tree. */}
                            <span
                              aria-hidden="true"
                              className="h-1.5 flex-1 overflow-hidden rounded-sm bg-surface-2"
                            >
                              <span
                                className="block h-full rounded-sm bg-brand transition-[width] duration-500 ease-out motion-reduce:transition-none"
                                style={{ width: `${m.score}%` }}
                              />
                            </span>
                            <span className="w-8 shrink-0 text-right font-data text-sm font-semibold text-link">
                              <span className="sr-only">Score </span>
                              {m.score}
                            </span>
                          </div>

                          <p className="mt-2 text-base text-text-2">{m.note}</p>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
