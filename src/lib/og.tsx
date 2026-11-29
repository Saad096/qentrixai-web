import { ImageResponse } from "next/og";

/**
 * The one share-card renderer. Every opengraph-image.tsx route calls this,
 * so the card is the same object everywhere and only the words change.
 *
 * Petrol palette (DESIGN.md): stone ground, ink type, a petrol bar with a
 * copper rule. No gradients, no glow. The hexes live here rather than in
 * tokens because next/og renders outside the CSS cascade; they are the
 * DESIGN.md values, not new colours. (The bar was the old Runbook green,
 * #1E4D3B, until review round 3, defect 17.)
 *
 * Fonts: Funnel Display (headings) and Funnel Sans (text) are fetched
 * from Google Fonts, subset to the card's own characters, when the card is
 * generated -- at build time for every statically generated route. If the
 * fetch fails (offline build, Google unreachable) the card still renders
 * in the system sans rather than failing the build.
 */

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";

const STONE = "#F6F4F0";
const INK = "#12191B";
const MUTED = "#5B6365";
const PETROL = "#0E2E33";
const ON_PETROL = "#F3F1EC";
const COPPER = "#B9592A";
const RULE = "#DCDAD5";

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
  const display = await googleFont("Funnel Display", "wght@600", 600, `${brand}${title}`);
  const text = await googleFont("Funnel Sans", "wght@400", 400, `${label}${domain}${tagline}`);
  const fonts = [display, text].filter((f): f is Font => f !== null);

  const displayFamily = display ? "Funnel Display" : "sans-serif";
  const textFamily = text ? "Funnel Sans" : "sans-serif";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: STONE,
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
            background: PETROL,
            borderTop: `6px solid ${COPPER}`,
            color: ON_PETROL,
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
