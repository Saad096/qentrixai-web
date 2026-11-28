"use client";

/**
 * The tech stack, by layer. Tabs show one layer at a time and keep the rest
 * one click away. Items are tags (control radius), not pills.
 */
import * as React from "react";
import { Section } from "@/components/ui/Section";
import { TabPill, useTabs } from "@/components/ui/Tabs";
import { techStack } from "@/data/techStack";

export function StackTabs() {
  const tabs = useTabs(techStack.length);

  return (
    <Section
      heading="The tools we build with"
      lede="For your IT team: the software we use at each layer of a system. Pick a layer to see it."
      className="rule"
    >
      <div className="mt-11">
        <div {...tabs.tablistProps("Technology stack")} className="flex flex-wrap gap-2">
          {techStack.map((group, i) => (
            <button key={group.name} ref={tabs.registerRef(i)} {...tabs.tabProps(i, "stack")}>
              <TabPill selected={i === tabs.active}>{group.name}</TabPill>
            </button>
          ))}
        </div>

        <div {...tabs.panelProps("stack")} className="pt-8">
          <ul className="flex flex-wrap gap-2">
            {techStack[tabs.active].items.map((item) => (
              <li
                key={item}
                className="rounded-sm bg-surface-2 px-3 py-1.5 text-base text-text"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
