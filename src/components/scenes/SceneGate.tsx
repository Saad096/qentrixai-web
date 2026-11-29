"use client";

/**
 * Decides, after mount, whether a visitor gets the interactive scene or keeps
 * the still one. The still one arrives from the server as `children`, so it is
 * what everyone sees first. It stays on screens under 768px and when the
 * visitor asks for reduced motion; both are re-checked if they change.
 *
 * Each scene is its own chunk (next/dynamic, ssr: false), fetched only when it
 * will be shown. While the chunk loads, the still scene stays in place: the
 * loading component reads it from context, so nothing blinks or shifts.
 */
import * as React from "react";
import dynamic from "next/dynamic";
import type { SceneId } from "./meta";

const FallbackContext = React.createContext<React.ReactNode>(null);

function FallbackFromContext() {
  return <>{React.useContext(FallbackContext)}</>;
}

const loading = () => <FallbackFromContext />;

const SCENES: Record<SceneId, React.ComponentType> = {
  manufacturing: dynamic(() => import("./ManufacturingScene").then((m) => m.ManufacturingScene), { ssr: false, loading }),
  property: dynamic(() => import("./PropertyScene").then((m) => m.PropertyScene), { ssr: false, loading }),
  "professional-services": dynamic(
    () => import("./ProfessionalServicesScene").then((m) => m.ProfessionalServicesScene),
    { ssr: false, loading }
  ),
  construction: dynamic(() => import("./ConstructionScene").then((m) => m.ConstructionScene), { ssr: false, loading }),
};

const WIDE = "(min-width: 768px)";
const STILL = "(prefers-reduced-motion: reduce)";

export function SceneGate({ scene, children }: { scene: SceneId; children: React.ReactNode }) {
  const [live, setLive] = React.useState(false);

  React.useEffect(() => {
    const wide = window.matchMedia(WIDE);
    const still = window.matchMedia(STILL);
    const update = () => setLive(wide.matches && !still.matches);
    update();
    wide.addEventListener("change", update);
    still.addEventListener("change", update);
    return () => {
      wide.removeEventListener("change", update);
      still.removeEventListener("change", update);
    };
  }, []);

  if (!live) return <>{children}</>;
  const Scene = SCENES[scene];
  return (
    <FallbackContext.Provider value={children}>
      <Scene />
    </FallbackContext.Provider>
  );
}
