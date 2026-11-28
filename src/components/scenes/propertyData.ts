/**
 * The building in the property scene: twelve units and what has been handled
 * for each. Plain data, shared by the interactive scene and its fallback.
 * Every figure here is illustrative.
 */
import type { Tone } from "./SceneParts";

export type ItemKind = "question" | "repair" | "estimate" | "lease";

export type Handled = {
  kind: ItemKind;
  asked: string;
  done: string;
  status: string;
  tone: Tone;
};

export type Unit = { id: string; kind: string; vacant?: boolean };

export const KIND_LABEL: Record<ItemKind, string> = {
  question: "Tenant question",
  repair: "Repair request",
  estimate: "Rent estimate",
  lease: "Lease check",
};

export const FLOORS: Unit[][] = [
  [
    { id: "4A", kind: "Two-bed apartment" },
    { id: "4B", kind: "One-bed apartment", vacant: true },
    { id: "4C", kind: "Two-bed apartment" },
  ],
  [
    { id: "3A", kind: "Studio" },
    { id: "3B", kind: "Two-bed apartment" },
    { id: "3C", kind: "One-bed apartment" },
  ],
  [
    { id: "2A", kind: "One-bed apartment" },
    { id: "2B", kind: "Studio" },
    { id: "2C", kind: "Two-bed apartment", vacant: true },
  ],
  [
    { id: "1A", kind: "Office suite" },
    { id: "1B", kind: "Office suite" },
    { id: "1C", kind: "Shop unit" },
  ],
];

export const UNITS = FLOORS.flat();

const Q: Handled[] = [
  {
    kind: "question",
    asked: "When is rent due this month?",
    done: "Answered from the lease: the 1st, by bank transfer.",
    status: "Answered",
    tone: "success",
  },
  {
    kind: "question",
    asked: "Can I keep a cat?",
    done: "Answered from the lease: yes, with written consent. Consent form sent.",
    status: "Answered",
    tone: "success",
  },
  {
    kind: "question",
    asked: "How do I get a parking permit?",
    done: "Sent the permit form and the office hours.",
    status: "Answered",
    tone: "success",
  },
];

const R: Handled[] = [
  {
    kind: "repair",
    asked: "Kitchen tap leaking, photo attached.",
    done: "Sent to your usual plumber. Visit booked Tuesday 10:00, tenant told.",
    status: "Routed",
    tone: "brand",
  },
  {
    kind: "repair",
    asked: "No heating since last night.",
    done: "Marked urgent and sent to your heating engineer. Tenant told the arrival time.",
    status: "Urgent, routed",
    tone: "brand",
  },
  {
    kind: "repair",
    asked: "Window latch broken.",
    done: "Sent to your handyman with the photo. Visit booked Thursday.",
    status: "Routed",
    tone: "brand",
  },
];

const E_OCC: Handled = {
  kind: "estimate",
  asked: "Rent review due next month.",
  done: "Estimate drafted: $2,350 to $2,500 a month, from 6 nearby rentals.",
  status: "Waiting for you",
  tone: "warn",
};

const E_VAC: Handled = {
  kind: "estimate",
  asked: "Unit empty since May.",
  done: "Asking rent drafted from 8 recent lets nearby. Listing text ready to approve.",
  status: "Waiting for you",
  tone: "warn",
};

const L: Handled[] = [
  {
    kind: "lease",
    asked: "Renewal returned for signing.",
    done: "Checked against your standard terms. Two clauses differ: break date and pets.",
    status: "Flagged",
    tone: "warn",
  },
  {
    kind: "lease",
    asked: "New lease draft from the agent.",
    done: "Every clause matches your template. Ready to sign.",
    status: "Checked",
    tone: "success",
  },
];

/** What was already handled for each unit when the scene opens. */
export function historyFor(i: number, unit: Unit): Handled[] {
  if (unit.vacant) {
    return [
      E_VAC,
      {
        kind: "question",
        asked: "Viewing request from a prospective tenant.",
        done: "Offered three viewing slots this week. Saturday 11:00 booked.",
        status: "Answered",
        tone: "success",
      },
    ];
  }
  return [R[i % R.length], L[i % L.length], Q[i % Q.length]];
}

/** The order new items arrive in while the scene runs. */
export const FEED: { unit: string; item: Handled }[] = [
  { unit: "3B", item: R[0] },
  { unit: "1C", item: Q[2] },
  { unit: "4A", item: E_OCC },
  { unit: "2B", item: L[0] },
  { unit: "2C", item: E_VAC },
  { unit: "1A", item: R[1] },
  { unit: "3C", item: Q[1] },
  { unit: "4C", item: L[1] },
  { unit: "2A", item: R[2] },
  { unit: "3A", item: Q[0] },
];
