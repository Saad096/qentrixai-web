/**
 * The one component pages use:
 *
 *   <IndustryScene scene="manufacturing" />
 *
 * Server component. It renders the still scene into the HTML, and SceneGate
 * upgrades it to the interactive one on screens 768px and wider when the
 * visitor has not asked for reduced motion.
 */
import { SceneGate } from "./SceneGate";
import { SceneFallback } from "./fallbacks";
import type { SceneId } from "./meta";

export type { SceneId as IndustrySceneId } from "./meta";

export function IndustryScene({ scene, className }: { scene: SceneId; className?: string }) {
  return (
    <div className={className}>
      <SceneGate scene={scene}>
        <SceneFallback scene={scene} />
      </SceneGate>
    </div>
  );
}
