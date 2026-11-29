/**
 * The building drawn as a front elevation: parapet, four floors of three
 * units, a lobby. Each unit's contents come from `renderUnit`, so the
 * interactive scene can make them buttons and the still fallback can make
 * them plain tiles. No hooks: renders on the server too.
 */
import { cn } from "@/lib/utils";
import { FLOORS, type Unit } from "./propertyData";

export function Building({
  renderUnit,
  className,
}: {
  renderUnit: (unit: Unit) => React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex h-full w-full max-w-[520px] flex-col", className)}>
      {/* parapet and roof plant */}
      <div aria-hidden="true" className="relative mx-[6%] h-6 shrink-0">
        <div className="absolute bottom-0 left-[10%] h-4 w-[18%] rounded-t-[3px] border border-b-0 border-[color:var(--color-border-strong)] bg-surface-2" />
        <div className="absolute bottom-0 right-[14%] h-2.5 w-[9%] border border-b-0 border-[color:var(--color-border-strong)] bg-surface-2" />
      </div>
      <div className="flex min-h-0 flex-1 flex-col rounded-t-[4px] border-2 border-b-0 border-text/70 bg-surface-2 px-[4%] pt-[3%]">
        {FLOORS.map((floor, i) => (
          <div
            key={i}
            className="grid min-h-[44px] flex-1 grid-cols-3 gap-[4%] border-b border-[color:var(--color-border)] py-[2.2%]"
          >
            {floor.map((u) => (
              <div key={u.id} className="relative min-h-0">
                {renderUnit(u)}
              </div>
            ))}
          </div>
        ))}
        {/* lobby */}
        <div aria-hidden="true" className="flex h-[17%] min-h-[40px] items-end justify-center gap-[6%] pt-[2%]">
          <div className="h-[70%] w-[18%] rounded-t-[3px] border border-b-0 border-[color:var(--color-border-strong)] bg-bg/70" />
          <div className="h-full w-[16%] rounded-t-[3px] border-2 border-b-0 border-text/60 bg-bg" />
          <div className="h-[70%] w-[18%] rounded-t-[3px] border border-b-0 border-[color:var(--color-border-strong)] bg-bg/70" />
        </div>
      </div>
      <div aria-hidden="true" className="h-[3px] shrink-0 rounded-full bg-text/70" />
    </div>
  );
}

/** The two panes every unit shows, so the tiles read as windows. */
export function Panes({ vacant }: { vacant?: boolean }) {
  return (
    <span aria-hidden="true" className="pointer-events-none absolute inset-x-[10%] bottom-[14%] flex h-[34%] gap-[8%]">
      <span className={cn("flex-1 rounded-[2px] border border-[color:var(--color-border)]", vacant ? "bg-transparent" : "bg-surface")} />
      <span className={cn("flex-1 rounded-[2px] border border-[color:var(--color-border)]", vacant ? "bg-transparent" : "bg-surface")} />
    </span>
  );
}
