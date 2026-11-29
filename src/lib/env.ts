/**
 * Public, browser-safe env helpers. All values originate from NEXT_PUBLIC_* env
 * variables so they can be inlined at build time. Missing values fall back to
 * sensible defaults so the UI never breaks.
 */

const pick = (v: string | undefined, fallback = "") => (v && v.trim().length > 0 ? v : fallback);

/* wa.me takes bare digits: no +, no spaces. */
const waLink = (v: string) => {
  const digits = v.replace(/\D/g, "");
  return digits ? `https://wa.me/${digits}` : "";
};

export const publicEnv = {
  // The apex host 308-redirects to www, so the canonical must be www or every
  // canonical points at a redirect (audit B-06). Vercel env must match this.
  siteUrl: pick(process.env.NEXT_PUBLIC_SITE_URL, "https://www.qentrix-ai.com"),
  siteName: pick(process.env.NEXT_PUBLIC_SITE_NAME, "QentrixAI"),

  profile: {
    /* No people are named on the site (owner, 2026-11-27). Nothing renders
       this any more; the default is the brand so a future use cannot put a
       person's name back by accident. */
    name: pick(process.env.NEXT_PUBLIC_PROFILE_NAME, "QentrixAI"),
    role: pick(
      process.env.NEXT_PUBLIC_PROFILE_ROLE,
      "AI & Data Science Consultant | GenAI & Agentic AI Specialist"
    ),
    tagline: pick(
      process.env.NEXT_PUBLIC_PROFILE_TAGLINE,
      "AI systems that make it to production"
    ),
    email: pick(process.env.NEXT_PUBLIC_PROFILE_EMAIL, "talk@qentrix-ai.com"),
    /* E.164, always. Everything the visitor reads goes through
       formatPhone() in lib/phone.ts; this is storage, not display. */
    phone: pick(process.env.NEXT_PUBLIC_PROFILE_PHONE, "+13026653382"),
    /* The Lahore line, which is the one that answers on WhatsApp. Different
       number from the Delaware one above on purpose -- a US DID does not
       carry a WhatsApp account.

       Deliberately a NEW variable rather than reusing
       NEXT_PUBLIC_PROFILE_WHATSAPP, which held a full wa.me URL. Reusing it
       would have meant the old value -- still set here and on Vercel --
       silently kept pointing at the old number, which is exactly what the
       first version of this change did. A new name makes the stale one
       inert instead of wrong. */
    whatsapp: pick(process.env.NEXT_PUBLIC_PROFILE_WHATSAPP_NUMBER, "+923196828506"),
    /* Second phone line, shown as a plain tel: link wherever the first one
       appears (owner, 2026-11-27). Same Lahore number as WhatsApp. */
    phone2: pick(process.env.NEXT_PUBLIC_PROFILE_PHONE_2, "+923196828506"),
    location: pick(process.env.NEXT_PUBLIC_PROFILE_LOCATION, "Wilmington, Delaware and Lahore, Pakistan"),
    availability: pick(
      process.env.NEXT_PUBLIC_PROFILE_AVAILABILITY,
      "Open for Projects, Ideas & Remote Positions"
    ),
    resumeUrl: pick(process.env.NEXT_PUBLIC_PROFILE_RESUME_URL, "/api/resume"),
  },

  /* The scheduling event behind the booking dialog. /book stays a real route
     for no-JS, for direct links and for search engines; the dialog is what
     opens when JS is on. */
  calendlyUrl: pick(
    process.env.NEXT_PUBLIC_CALENDLY_URL,
    "https://calendly.com/talk2saad/30-min-growth-strategy-call"
  ),

  socials: {
    /* Company accounts. The freelance marketplaces are gone on the owner's
       instruction: Upwork, Fiverr and Freelancer were a personal profile
       under a studio's masthead, and they undercut the thing the rest of the
       site argues. Instagram and Facebook are the studio's own. */
    linkedin: pick(
      process.env.NEXT_PUBLIC_PROFILE_LINKEDIN,
      "https://www.linkedin.com/company/qentrixai"
    ),
    /* A personal account, not a company org. It may be linked in the UI
       but is deliberately kept out of Organization `sameAs` (lib/seo.ts):
       sameAs asserts identity, and the company is not a person. Replace
       with a company org URL if one is created. */
    github: pick(process.env.NEXT_PUBLIC_PROFILE_GITHUB, "https://github.com/Saad096"),
    instagram: pick(
      process.env.NEXT_PUBLIC_PROFILE_INSTAGRAM,
      "https://www.instagram.com/qentrixai/"
    ),
    facebook: pick(
      process.env.NEXT_PUBLIC_PROFILE_FACEBOOK,
      "https://www.facebook.com/Qentrixai"
    ),
    /* Derived from profile.whatsapp rather than stored twice: two copies of
       a phone number is one copy that goes stale. */
    whatsapp: waLink(pick(process.env.NEXT_PUBLIC_PROFILE_WHATSAPP_NUMBER, "+923196828506")),
  },

  team: {
    shahidLinkedIn: pick(process.env.NEXT_PUBLIC_TEAM_SHAHID_LINKEDIN, ""),
    saadLinkedIn: pick(
      process.env.NEXT_PUBLIC_TEAM_SAAD_LINKEDIN,
      "https://www.linkedin.com/in/saad-alam-b9a304217/"
    ),
    shafaatLinkedIn: pick(process.env.NEXT_PUBLIC_TEAM_SHAFAAT_LINKEDIN, ""),
    mawraLinkedIn: pick(process.env.NEXT_PUBLIC_TEAM_MAWRA_LINKEDIN, ""),
  },

  analytics: {
    plausibleDomain: pick(process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN, ""),
    gaId: pick(process.env.NEXT_PUBLIC_GA_ID, ""),
  },
};

/**
 * Booking is handled in-house — every "Book a call" CTA points here.
 */
export function getBookingUrl(): string {
  return "/book";
}

export type PublicEnv = typeof publicEnv;
