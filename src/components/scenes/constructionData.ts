/**
 * What arrives on the construction project board and what is made of it.
 * Plain data shared by the scene and its fallback. All values illustrative.
 */
import type { Tone } from "./SceneParts";

export type Lane = "drawings" | "rfis" | "reports" | "safety";

export const LANES: Lane[] = ["drawings", "rfis", "reports", "safety"];

export const LANE_LABEL: Record<Lane, string> = {
  drawings: "Drawings",
  rfis: "Design questions",
  reports: "Daily reports",
  safety: "Safety photos",
};

export type SiteItem = {
  id: string;
  lane: Lane;
  title: string;
  from: string;
  summary: [string, string];
  flags: { text: string; tone: Tone }[];
  next: string;
  /** Safety photos only: whether the photo shows a missing hard hat. */
  ppeMissing?: boolean;
};

export const ITEMS: SiteItem[] = [
  {
    id: "a201",
    lane: "drawings",
    title: "Drawing A-201, rev C",
    from: "From the architect",
    summary: ["Level 2 floor plan. Stair core moved 300 mm east.", "Replaces rev B in the site set."],
    flags: [
      { text: "Missing sign-off", tone: "warn" },
      { text: "Replaces rev B", tone: "neutral" },
    ],
    next: "Ask the architect to sign rev C before it goes to site.",
  },
  {
    id: "rfi42",
    lane: "rfis",
    title: "RFI 042: beam size at C4",
    from: "From the site engineer",
    summary: ["The beam on drawing S-110 does not match the steel schedule.", "Steel fabrication starts next week."],
    flags: [{ text: "Answer due in 2 days", tone: "warn" }],
    next: "Chase the structural engineer for an answer today.",
  },
  {
    id: "dr-tue",
    lane: "reports",
    title: "Daily report, Tuesday",
    from: "From the site manager",
    summary: ["34 people on site. Level 3 slab poured.", "Rain stopped work for 2 hours."],
    flags: [{ text: "Summary ready", tone: "success" }],
    next: "Added to this week's report for the client.",
  },
  {
    id: "ph-l3",
    lane: "safety",
    title: "Photo, Level 3 east",
    from: "From the site camera, 10:42",
    summary: ["Two people working on the scaffold.", "One is not wearing a hard hat."],
    flags: [{ text: "Hard hat not detected", tone: "danger" }],
    next: "Site manager alerted with the photo and location.",
    ppeMissing: true,
  },
  {
    id: "m310",
    lane: "drawings",
    title: "Drawing M-310, rev A",
    from: "From the building services engineer",
    summary: ["Duct route for Level 3.", "Runs into the beam at C4, the one in RFI 042."],
    flags: [{ text: "Clash found", tone: "warn" }],
    next: "Linked to RFI 042 and sent to the design team.",
  },
  {
    id: "rfi43",
    lane: "rfis",
    title: "RFI 043: door handles",
    from: "From the fit-out contractor",
    summary: ["Asked which handle goes on fire doors.", "The architect answered with the spec."],
    flags: [{ text: "Answered", tone: "success" }],
    next: "Answer filed with the door schedule.",
  },
  {
    id: "dr-wed",
    lane: "reports",
    title: "Daily report, Wednesday",
    from: "From the site manager",
    summary: ["31 people on site. Level 3 walls started.", "Rebar delivery arrives a day late."],
    flags: [{ text: "Delay noted", tone: "warn" }],
    next: "Schedule risk raised with the project manager.",
  },
  {
    id: "ph-l1",
    lane: "safety",
    title: "Photo, Level 1 entrance",
    from: "From the site camera, 11:05",
    summary: ["Barrier and signs in place.", "Everyone in view wears a hard hat."],
    flags: [{ text: "No issues", tone: "success" }],
    next: "Filed to the safety log.",
    ppeMissing: false,
  },
];

export const BY_ID = Object.fromEntries(ITEMS.map((i) => [i.id, i])) as Record<string, SiteItem>;

/** On the board when the scene opens: one per lane. */
export const START = ["a201", "rfi42", "dr-tue", "ph-l3"];

/** The order items keep arriving in. */
export const FEED = ["m310", "rfi43", "dr-wed", "ph-l1", "a201", "rfi42", "dr-tue", "ph-l3"];
