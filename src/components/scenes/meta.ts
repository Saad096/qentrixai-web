/**
 * Shared words for each industry scene. The interactive scene and its still
 * fallback both read from here, so the frame (title, caption) is identical in
 * both and swapping one for the other never moves the page.
 */
export type SceneId = "manufacturing" | "property" | "professional-services" | "construction";

export type SceneMeta = {
  title: string;
  /** One plain sentence: what the picture shows. Also the accessible description. */
  caption: string;
};

export const SCENE_META: Record<SceneId, SceneMeta> = {
  manufacturing: {
    title: "A production line with AI checks",
    caption:
      "A camera checks every part and holds back faulty ones, and machine sensors raise a repair ticket before a motor fails.",
  },
  property: {
    title: "A building that runs its own inbox",
    caption:
      "Tenant questions, repair requests, rent estimates and lease checks are handled for each unit, and anything that needs a decision waits for you.",
  },
  "professional-services": {
    title: "Paperwork that sorts itself",
    caption:
      "Contracts, invoices and letters are read, sorted, checked against your rules, and either approved, filed or passed to a person to review.",
  },
  construction: {
    title: "A project board that reads the site",
    caption:
      "Drawings, questions to the design team, daily reports and safety photos are sorted and summarised, and problems are flagged for the site team.",
  },
};

export const ILLUSTRATIVE_NOTE = "Illustrative example, not a client result.";
