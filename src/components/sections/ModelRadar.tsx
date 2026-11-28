"use client";

/**
 * Model selection radar, across text, voice and images.
 *
 * Adapted from an interactive radar the owner shared: candidates placed in
 * four groups by a weighted score, with the weights under the reader's
 * control so the ranking rescores live. The motion serves the argument
 * rather than decorating it.
 *
 * What it argues: there is no best model, only a best model for what you
 * care about. Raise "Keeps data in-house" on the Text tab and the big cloud
 * models fall out of the top group on their own. Do the same on the Images
 * tab and almost nothing moves, because the strong image models are already
 * free to run yourself and small enough for an on-site device. That contrast
 * is why the three kinds of model sit in one component.
 *
 * Review round 1 (defect 2, owner keeps it on home): plain labels for a
 * non-technical owner, a visible sources line, and a short default view.
 * Each group shows its top two models until the reader asks for all of
 * them. Below lg the five sliders sit behind a toggle; the presets stay
 * visible, so the tool still works in one tap.
 *
 * The tabs are the full ARIA tabs pattern (defect 13) via useTabs: roving
 * tabindex, arrow keys, Home/End, and one tabpanel that holds everything
 * the tab changes.
 */
import * as React from "react";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { useTabs } from "@/components/ui/Tabs";
import {
  ACCESS_LABEL,
  AXES,
  BANDS,
  CANDIDATES,
  MODALITIES,
  PRESETS,
  RADAR_REVIEWED_ISO,
  RADAR_REVIEWED_LABEL,
  RADAR_PRICE_NOTE,
  RADAR_SOURCES,
  bandOf,
  rank,
  type Axis,
} from "@/data/modelRadar";

/** Models shown per group before "Show all". */
const PER_GROUP = 2;

const control =
  "min-h-[44px] rounded-sm px-4 text-sm transition-[background-color,color,transform] duration-[var(--motion-fast)] active:scale-[0.97] motion-reduce:active:scale-100";
const controlState = (active: boolean) =>
  active
    ? "bg-brand font-semibold text-on-brand"
    : "text-text-2 shadow-1 hover:bg-text/[0.06] hover:text-text";

export function ModelRadar() {
  const tabs = useTabs(MODALITIES.length);
  const activeModality = MODALITIES[tabs.active];
  const modality = activeModality.key;

  const [weights, setWeights] = React.useState<Record<Axis, number>>(PRESETS[0].weights);
  const [expanded, setExpanded] = React.useState(false);
  const [slidersOpen, setSlidersOpen] = React.useState(false);
  /* Below md the whole tool sits behind one button (review round 2,
     defect 7): the heading and lede say what it is, and a phone reader
     who wants it opens it. From md up it is always shown. */
  const [open, setOpen] = React.useState(false);

  const ranked = React.useMemo(() => rank(modality, weights), [modality, weights]);
  const grouped = BANDS.map((band) => ({
    band,
    models: ranked.filter((m) => bandOf(m.score).name === band.name),
  }));
  const total = CANDIDATES[modality].length;
  const hidden = grouped.reduce((n, g) => n + Math.max(0, g.models.length - PER_GROUP), 0);

  const activePreset = PRESETS.find((p) =>
    AXES.every((a) => p.weights[a.key] === weights[a.key])
  );

  /* A polite status line, so a screen-reader user hears that the list
     reordered (review round 2, defect 20; WCAG 4.1.3). Silent on first
     render, and only spoken once the reader stops dragging. */
  const top = ranked.slice(0, 2).map((m) => m.name).join("|");
  const [status, setStatus] = React.useState("");
  const firstRender = React.useRef(true);
  React.useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    const [first, second] = top.split("|");
    const id = window.setTimeout(
      () => setStatus(`Shortlist updated. Top pick: ${first}${second ? `, then ${second}` : ""}.`),
      400
    );
    return () => window.clearTimeout(id);
  }, [top, weights, modality]);

  return (
    <section id="model-radar" className="section rule">
      <Container>
        <div className="grid grid-cols-1 gap-x-12 gap-y-5 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="mb-4 text-sm font-semibold text-muted">How we choose an AI model</p>
            <h2 className="max-w-[24ch] text-3xl text-text">
              The right AI model depends on what matters most to you
            </h2>
          </div>
          <p className="max-w-measure self-end text-md text-text-2 lg:col-span-5">
            The model we pick sets your monthly bill and decides where your data goes. Pick what
            matters most and the shortlist reorders.
          </p>
        </div>

        <button
          type="button"
          aria-expanded={open}
          aria-controls="radar-body"
          onClick={() => setOpen((o) => !o)}
          className={cn(control, "mt-6 text-base md:hidden", controlState(open))}
        >
          {open ? "Hide the model comparison" : "Compare AI models"}
        </button>

        <p role="status" aria-live="polite" className="sr-only">
          {status}
        </p>

        <div id="radar-body" className={cn(open ? "block" : "hidden", "md:block")}>
        {/* Type of model. Each is a different market, so the lede changes
            with the tab rather than trying to say one thing about all three. */}
        <div {...tabs.tablistProps("Type of AI model")} className="mt-8 flex flex-wrap gap-2 md:mt-10">
          {MODALITIES.map((m, i) => (
            <button
              key={m.key}
              type="button"
              ref={tabs.registerRef(i)}
              {...tabs.tabProps(i, "radar")}
              className={cn(control, "px-5 text-base", controlState(i === tabs.active))}
            >
              {m.label}
            </button>
          ))}
        </div>

        {/* One panel per tab so every aria-controls points at a real
            element; only the active one is rendered and visible. */}
        {MODALITIES.map((m, i) =>
          i === tabs.active ? null : (
            <div key={m.key} role="tabpanel" id={`radar-panel-${i}`} aria-labelledby={`radar-tab-${i}`} hidden />
          )
        )}
        <div {...tabs.panelProps("radar")}>
          <p className="mt-6 max-w-measure text-base text-text-2">{activeModality.lede}</p>

          <div className="mt-8 grid gap-8 md:mt-10 lg:grid-cols-12 lg:gap-12">
            {/* Not sticky any more: with the short default list the controls
                and the list are about the same height. */}
            <div className="lg:col-span-4">
              <h3 className="text-sm font-semibold text-muted">Start from what matters most</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {PRESETS.map((p) => (
                  <button
                    key={p.label}
                    type="button"
                    aria-pressed={activePreset?.label === p.label}
                    onClick={() => setWeights(p.weights)}
                    /* Filled when active, a filled hover when not: an
                       outline that only changes color doesn't read as a
                       control. on-brand is the ink token, not white. */
                    className={cn(control, controlState(activePreset?.label === p.label))}
                  >
                    {p.label}
                  </button>
                ))}
              </div>

              {/* On a phone the sliders open on request; above lg they are
                  always shown beside the list. */}
              <button
                type="button"
                aria-expanded={slidersOpen}
                aria-controls="radar-sliders"
                onClick={() => setSlidersOpen((o) => !o)}
                className="mt-5 inline-flex min-h-[44px] items-center text-base font-semibold text-link underline underline-offset-4 hover:no-underline lg:hidden"
              >
                {slidersOpen ? "Hide the sliders" : "Fine-tune with sliders"}
              </button>

              <div id="radar-sliders" className={cn(slidersOpen ? "block" : "hidden", "lg:block")}>
                <h3 className="mt-6 text-sm font-semibold text-muted lg:mt-9">
                  Then adjust what matters
                </h3>
                <div className="mt-4 space-y-5">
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
                        aria-describedby={`w-${a.key}-hint`}
                        onChange={(e) =>
                          setWeights((w) => ({ ...w, [a.key]: Number(e.target.value) }))
                        }
                        className="mt-2 h-11 w-full accent-[color:rgb(var(--color-link))]"
                      />
                      <p id={`w-${a.key}-hint`} className="text-sm text-muted">
                        {a.hint[modality]}
                      </p>
                    </div>
                  ))}
                </div>
                <p className="mt-6 text-sm text-muted">
                  On every slider, higher means it matters more to you. A cheaper or faster model
                  scores higher.
                </p>
              </div>
            </div>

            <div className="lg:col-span-8">
              <ul id="radar-list" className="space-y-6">
                {grouped.map(({ band, models }) => {
                  const shown = expanded ? models : models.slice(0, PER_GROUP);
                  const more = models.length - shown.length;
                  return (
                    <li key={band.name}>
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-[color:var(--color-border)] pb-2">
                        <h3 className="text-md font-semibold text-text">{band.name}</h3>
                        <span className="text-sm text-muted">{band.blurb}</span>
                      </div>

                      {models.length === 0 ? (
                        <p className="pt-3 text-sm text-muted">None with these settings.</p>
                      ) : (
                        <ul className="pt-1">
                          {shown.map((m) => (
                            <li key={m.name} className="py-3">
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
                                {/* The bar makes a rescore read as movement. It
                                    repeats the score, so it stays out of the
                                    accessibility tree. */}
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
                                  <span className="sr-only">Fit score </span>
                                  {m.score}
                                </span>
                              </div>

                              <p className="mt-2 text-base text-text-2">{m.note}</p>
                            </li>
                          ))}
                        </ul>
                      )}
                      {more > 0 && (
                        <p className="text-sm text-muted">
                          {more} more in this group
                        </p>
                      )}
                    </li>
                  );
                })}
              </ul>

              {(hidden > 0 || expanded) && (
                <button
                  type="button"
                  aria-expanded={expanded}
                  aria-controls="radar-list"
                  onClick={() => setExpanded((e) => !e)}
                  className={cn(control, "mt-6 text-base", controlState(false))}
                >
                  {expanded ? "Show the top models only" : `Show all ${total} models`}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Rule 2: every price and score is traceable. The line names only
            the sources the data file actually used. */}
        <p className="mt-8 max-w-[90ch] border-t border-[color:var(--color-border)] pt-5 text-sm text-muted">
          <span className="font-semibold text-text-2">Sources, checked </span>
          <time dateTime={RADAR_REVIEWED_ISO} className="font-semibold text-text-2">
            {RADAR_REVIEWED_LABEL}
          </time>
          <span className="font-semibold text-text-2">:</span> {RADAR_SOURCES} {RADAR_PRICE_NOTE}
        </p>
        </div>
      </Container>
    </section>
  );
}
