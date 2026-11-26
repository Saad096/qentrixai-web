# Brand landscape: how AI brands choose colour and type in 2026

Input for the Phase 3 identity sets. The owner asked that colour and type be decided from research, not taste (2026-11-27). Every claim has a source.

## Colour

| Finding | Source |
|---|---|
| In an audit of 60 AI company sites at the start of 2026, 94% used a purple-to-cyan gradient (or a near sibling: blue-to-magenta, green-to-blue) as the main hero signal, 81% opened the H1 with "AI-powered", "next-generation", "mission-critical" or "intelligent", and 71% used stock or AI-generated stock photography. | everything.design, "Every AI Company Looks the Same", 2026-06-04, https://www.everything.design/blog/branding-for-ai-companies |
| Purple became "the AI colour" because it was the default in templates and coding tools (Tailwind UI's `indigo-500`), not because of any colour meaning. A purple palette is "the absence of a choice". Advice: take the accent from the buyer's working world, give it one job, build everything else from quiet neutrals. | Studio Maydit, "AI Brand Colors: Beyond the Purple Gradient", 2026-11-05, https://studiomaydit.com/blog/ai-startup-brand-colors |
| Observed as likely **under-used**: deep forest and olive greens, ochre/amber/mustard, terracotta/rust, warm tinted off-whites, muted mid-tones. Likely **over-used**: indigo/violet, blue 500–600, purple-to-pink gradients, pure white with slate, neon on dark. The author flags this as observation, not a count. | AWS Builder Center, "AI Loves Purple", 2026-11-15, https://builder.aws.com/content/3M8m7JQ2rVPIhDRic1a5BGg1TWa/ai-loves-purple-most-and-least-used-ai-colors |
| "Shades of off-white" is now the "quiet-luxury uniform of AI" (Anthropic, Cursor, Intercom, Sierra): calm, warm, muted, low-risk. Organic, grainy gradients are the second most common trend. | A Color Bright, "Aesthetics of AI", 2026-02-23, https://www.acolorbright.com/observations/aesthetics-of-ai |
| B2B category conventions: enterprise and infrastructure use deep navy, corporate blue and charcoal. AI and deep tech split between legacy enterprise blues and dark electric palettes aimed at engineers. Choose by primary buyer and how much differentiation you need. | RNO1, "Color Psychology in Branding: What Works for B2B Tech", 2026-07-07, https://rno1.global/blog/color-psychology-branding |
| Category clichés to avoid: the purple-blue gradient, the glowing orb, neural-net node motifs, glowing brains and particle swarms. Lead with the application and signal substance over magic. | Brandson, "Brand Identity for AI Startups", 2026-07-23, https://www.brandson.digital/insights/ai-startup-brand-identity |
| Conversion claims (for example "navy + orange is perceived 34% more trustworthy") are cited without a traceable study. **Not used as evidence.** | ACS Creative, 2026-01-13 |

**What this means for QentrixAI**
1. The current verdigris on stone already avoids purple, which is good. But the warm off-white base puts it in the most crowded "quiet luxury" lane, and the single green does every job (C/M findings in 01-audit).
2. An ownable palette needs a base outside both the purple-gradient lane and the beige-uniform lane, plus one accent with one job.
3. The accent should come from the buyer's world. For engineering and ops buyers that's the world of terminals, schematics, signal and status colours, and instrument panels.
4. The under-used hues (forest/olive, ochre/amber, terracotta/rust) are the candidates for differentiation. Every pair must still clear WCAG AA.

## Typography

| Finding | Source |
|---|---|
| Of 2,190 gallery-featured sites in 2026, 60% use one family for headline and body. Inter is on 13% (24% of Framer sites, where it's the default); nothing else reaches 5%. Geist is on 3.5%, mostly SaaS. | Muzli, "Font pairings 2026", 2026-10-21, https://muz.li/blog/font-pairings-2026/ |
| Top-tier brands either commission a custom face (Vercel, Figma, GitHub, Cursor, Notion) or license a premium face few competitors use (Stripe with Söhne, Anthropic with Tiempos). Inter, Geist and Instrument Serif are the "safe defaults"; Playfair, Montserrat and Cormorant now read as template fonts. | Plinth, "Best Fonts for Startup Websites in 2026", 2026-06-16, https://plinthstudio.dev/blog/best-fonts-startup-websites |
| Plus Jakarta Sans (the current site font) reads as "warm and slightly rounded … for consumer brands that want to feel approachable". Space Grotesk "suits technical brands that want to look built". Geist has "become something of a default". | Fueled by Punch, "Best Web Fonts of 2026", 2026-11-10, https://www.fueledbypunch.com/blog/best-web-fonts-2026 |
| Three patterns at the top: (1) one family with weight and size contrast; (2) an expressive display face over a quiet workhorse; (3) a monospace accent for labels and metrics, which "only survives in small doses". | Norrly, "Font Pairing for the Web", 2026-07-05, https://norrly.io/guides/font-pairing-web-design |
| 2026 movements: expressive variable serifs, soft "bouba" grotesks, and variable fonts going mainstream for performance (one file instead of 6–10 weights). | Made Good Designs, 2026-05-21, https://madegooddesigns.com/font-trends-2026; Creatives Wall, 2026-11-04, https://www.creativeswall.com/best-variable-fonts-for-web-design |

**What this means for QentrixAI**
1. Plus Jakarta Sans signals consumer warmth, which is the wrong signal for a vendor selling production engineering to CTOs.
2. The most defensible choice on a free-licence budget is a distinctive, licence-clean variable display face plus a highly legible workhorse, with a monospace limited to metrics and identifiers (the current site uses DM Mono 96 times, far past "small doses").
3. Inter, Geist and Space Grotesk are excluded as defaults the category already owns.

## Competitor palettes and type

See `competitors.md` §visual landscape (Phase 2 competitor pass).
