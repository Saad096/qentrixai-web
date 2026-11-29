/**
 * The frame every industry scene sits in: a title bar, a stage at 16:10 from
 * 768px up, and a caption that says what the picture shows and that the
 * figures are illustrative. The interactive scene and its still fallback both
 * render this frame with the same words, so one replaces the other without
 * the page moving.
 *
 * No hooks, so it renders on the server for the fallback and on the client
 * inside the scenes.
 */
import { cn } from "@/lib/utils";
import { ILLUSTRATIVE_NOTE, SCENE_META, type SceneId } from "./meta";

export function SceneShell({
  scene,
  interactive,
  children,
  className,
  stageClassName,
}: {
  scene: SceneId;
  interactive: boolean;
  children: React.ReactNode;
  className?: string;
  stageClassName?: string;
}) {
  const meta = SCENE_META[scene];
  const captionId = `scene-${scene}-caption`;
  return (
    <figure
      aria-labelledby={`scene-${scene}-title`}
      aria-describedby={captionId}
      className={cn("overflow-hidden rounded-lg bg-bg text-text shadow-2", className)}
    >
      <div className="flex items-center justify-between gap-4 border-b px-5 py-3">
        <p id={`scene-${scene}-title`} className="text-sm font-semibold">
          {meta.title}
        </p>
        <p className="shrink-0 text-xs text-muted">{interactive ? "Interactive illustration" : "Illustration"}</p>
      </div>
      <div className={cn("relative bg-surface md:aspect-[16/10]", stageClassName)}>{children}</div>
      <figcaption id={captionId} className="border-t px-5 py-3 text-xs text-muted">
        {meta.caption} {ILLUSTRATIVE_NOTE}
      </figcaption>
    </figure>
  );
}
