import { ImageResponse } from "next/og";

/**
 * The one share-card renderer. Every opengraph-image.tsx route calls this,
 * so the card is the same object everywhere and only the words change.
 *
 * Runbook palette (DESIGN.md): paper ground, ink type, a bottle-green bar.
 * No gradients, no glow. The hexes live here rather than in tokens because
 * next/og renders outside the CSS cascade; they are the DESIGN.md
 * primitives, not new colours.
 *
 * Fonts: Instrument Sans (display) and Hanken Grotesk (text) are fetched
 * from Google Fonts, subset to the card's own characters, when the card is
 * generated -- at build time for every statically generated route. If the
 * fetch fails (offline build, Google unreachable) the card still renders
 * in the system sans rather than failing the build.
 */

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";

const PAPER = "#F4F5F3";
const INK = "#17201C";
const MUTED = "#56615B";
const BOTTLE = "#1E4D3B";
const RULE = "#D3D8D5";

type FontWeight = 400 | 600;
type Font = { name: string; data: ArrayBuffer; weight: FontWeight; style: "normal" };

async function googleFont(
  family: string,
  axes: string,
  weight: FontWeight,
  text: string
): Promise<Font | null> {
  try {
    const css = await fetch(
      `https://fonts.googleapis.com/css2?family=${family.replace(/ /g, "+")}:${axes}&text=${encodeURIComponent(text)}`,
      { signal: AbortSignal.timeout(8000) }
    ).then((r) => (r.ok ? r.text() : ""));
    // The first face is the one asked for; satori reads TTF/OTF, not WOFF2.
    const src = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
    if (!src) return null;
    const res = await fetch(src, { signal: AbortSignal.timeout(8000) });
    if (!res.ok) return null;
    return { name: family, data: await res.arrayBuffer(), weight, style: "normal" };
  } catch {
    return null;
  }
}

/** Long titles step down so they stay on three lines at most. */
function titleSize(title: string) {
  if (title.length > 90) return 50;
  if (title.length > 60) return 58;
  return 68;
}

export async function renderOg({ title, label }: { title: string; label: string }) {
  const brand = "QentrixAI";
  const domain = "qentrix-ai.com";
  const tagline = "AI consultancy that also builds";
  const display = await googleFont(
    "Instrument Sans",
    // wdth 88 is the narrowed setting the site uses for headings.
    "wdth,wght@88,600",
    600,
    `${brand}${title}`
  );
  const text = await googleFont("Hanken Grotesk", "wght@400", 400, `${label.toUpperCase()}${domain}${tagline}`);
  const fonts = [display, text].filter((f): f is Font => f !== null);

  const displayFamily = display ? "Instrument Sans" : "sans-serif";
  const textFamily = text ? "Hanken Grotesk" : "sans-serif";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: PAPER,
          color: INK,
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            flexGrow: 1,
            padding: "64px 80px 56px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              justifyContent: "space-between",
              paddingBottom: 24,
              borderBottom: `2px solid ${RULE}`,
            }}
          >
            <div style={{ display: "flex", fontFamily: displayFamily, fontWeight: 600, fontSize: 34 }}>
              {brand}
            </div>
            <div
              style={{
                display: "flex",
                fontFamily: textFamily,
                fontSize: 24,
                color: MUTED,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
              }}
            >
              {label}
            </div>
          </div>

          <div
            style={{
              display: "flex",
              flexGrow: 1,
              alignItems: "center",
              fontFamily: displayFamily,
              fontWeight: 600,
              fontSize: titleSize(title),
              lineHeight: 1.08,
              letterSpacing: "-0.02em",
              maxWidth: 1000,
            }}
          >
            {title}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            height: 72,
            padding: "0 80px",
            background: BOTTLE,
            color: PAPER,
            fontFamily: textFamily,
            fontSize: 24,
          }}
        >
          <div style={{ display: "flex" }}>{domain}</div>
          <div style={{ display: "flex" }}>{tagline}</div>
        </div>
      </div>
    ),
    { ...OG_SIZE, fonts: fonts.length ? fonts : undefined }
  );
}
