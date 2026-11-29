"use client";

/**
 * The tech stack, by layer, for the buyer's IT team.
 *
 * Review round 1 (defect 5): the tab wall was a screen of tool names on
 * About that the owner doesn't need. It is now closed by default behind one
 * button, so the IT team can still open it and the page stays short. Inside,
 * tabs show one layer at a time (full tabs pattern: roving tabindex, arrow
 * keys, and a tabpanel for every tab so each aria-controls resolves).
 * Items are tags (control radius), not pills.
 *
 * Review round 2 (defect 14): as a section of its own it was an empty band
 * (a heading, a line and a closed button). It now sits inside "Company
 * facts" on /about as a sub-block, so it has no band of its own.
 */
import * as React from "react";
import { Plus } from "lucide-react";
import { TabPill, useTabs } from "@/components/ui/Tabs";
import { techStack } from "@/data/techStack";

export function StackTabs() {
  const tabs = useTabs(techStack.length);
  const [open, setOpen] = React.useState(false);

  return (
    <div className="mt-12 border-t border-[color:var(--color-border)] pt-8">
      <h3 className="text-xl text-text">The tools we build with</h3>
      <p className="mt-2 max-w-measure text-base text-text-2">
        For your IT team: the software we use at each layer of a system.
      </p>
      <button
        type="button"
        aria-expanded={open}
        aria-controls="stack-tools"
        onClick={() => setOpen((o) => !o)}
        className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-sm px-4 text-base font-semibold text-text shadow-1 transition-colors duration-[var(--motion-fast)] hover:bg-text/[0.06]"
      >
        <Plus
          aria-hidden="true"
          className={`size-4 transition-transform duration-[var(--motion-fast)] motion-reduce:transition-none ${open ? "rotate-45" : ""}`}
        />
        {open ? "Hide the tools" : "Show the tools, layer by layer"}
      </button>

      <div id="stack-tools" hidden={!open} className="mt-8">
        <div {...tabs.tablistProps("Technology stack")} className="flex flex-wrap gap-2">
          {techStack.map((group, i) => (
            <button key={group.name} type="button" ref={tabs.registerRef(i)} {...tabs.tabProps(i, "stack")}>
              <TabPill selected={i === tabs.active}>{group.name}</TabPill>
            </button>
          ))}
        </div>

        {techStack.map((group, i) =>
          i === tabs.active ? (
            <div key={group.name} {...tabs.panelProps("stack")} className="pt-8">
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item} className="rounded-sm bg-surface-2 px-3 py-1.5 text-base text-text">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <div
              key={group.name}
              role="tabpanel"
              id={`stack-panel-${i}`}
              aria-labelledby={`stack-tab-${i}`}
              hidden
            />
          )
        )}
      </div>
    </div>
  );
}
