/**
 * Small controls and marks shared by the scenes. Real buttons, 44px targets,
 * the global focus ring, a press that scales to 0.97.
 */
import { cn } from "@/lib/utils";

const press =
  "select-none transition-[background-color,border-color,color,transform] duration-[var(--motion-fast)] ease-[var(--ease-out)] active:scale-[0.97] motion-reduce:active:scale-100";

/** An on/off switch. aria-pressed carries the state; the label never changes. */
export function SceneToggle({
  label,
  on,
  onChange,
}: {
  label: string;
  on: boolean;
  onChange: (next: boolean) => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={() => onChange(!on)}
      className={cn(
        press,
        "inline-flex min-h-[44px] items-center gap-3 rounded-sm border bg-bg px-3.5 text-sm font-semibold",
        on ? "border-[color:var(--color-brand)] text-text" : "border-[color:var(--color-border-strong)] text-text-2"
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "relative h-5 w-9 shrink-0 rounded-full transition-colors duration-[var(--motion-fast)]",
          on ? "bg-brand" : "bg-n-300"
        )}
      >
        <span
          className={cn(
            "absolute left-0.5 top-0.5 size-4 rounded-full bg-n-0 shadow-1 transition-transform duration-[var(--motion-fast)] ease-[var(--ease-out)]",
            on && "translate-x-4"
          )}
        />
      </span>
      {label}
      <span className="sr-only">{on ? "(on)" : "(off)"}</span>
    </button>
  );
}

/** Pause and resume the scene's own motion (WCAG 2.2.2). */
export function PauseButton({ paused, onChange }: { paused: boolean; onChange: (next: boolean) => void }) {
  return (
    <button
      type="button"
      aria-pressed={paused}
      onClick={() => onChange(!paused)}
      className={cn(
        press,
        "inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-sm px-3 text-sm font-semibold text-text-2 hover:bg-text/[0.06]"
      )}
    >
      <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4 fill-current">
        {paused ? <path d="M4 2.5v11l9-5.5z" /> : <path d="M4 2.5h3v11H4zM9 2.5h3v11H9z" />}
      </svg>
      {paused ? "Play" : "Pause"}
    </button>
  );
}

/** One of a set of choices (a document type, a board item). */
export function ChoiceButton({
  selected,
  onClick,
  children,
  className,
  ...rest
}: {
  selected: boolean;
  onClick: () => void;
  children: React.ReactNode;
  className?: string;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onClick">) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={cn(
        press,
        "inline-flex min-h-[44px] items-center gap-2 rounded-sm border px-3.5 text-sm font-semibold",
        selected
          ? "border-[color:var(--color-brand)] bg-brand/10 text-text"
          : "border-[color:var(--color-border-strong)] bg-bg text-text-2 hover:bg-text/[0.04]",
        className
      )}
      {...rest}
    >
      {children}
    </button>
  );
}

export type Tone = "success" | "warn" | "danger" | "brand" | "neutral";

const tones: Record<Tone, string> = {
  success: "bg-success/[0.12] text-success",
  warn: "bg-warn/[0.12] text-warn",
  danger: "bg-danger/10 text-danger",
  brand: "bg-brand/[0.12] text-link",
  neutral: "bg-text/[0.06] text-text-2",
};

/** A short status word: Answered, Routed, Needs review. */
export function StatusChip({ tone, children, className }: { tone: Tone; children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center rounded-full px-2 py-0.5 text-xs font-semibold leading-5 transition-colors duration-[var(--motion-base)]",
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  );
}

/** Panel heading inside a scene. Sentence case, no eyebrow styling. */
export function PanelHeading({ children, className }: { children: React.ReactNode; className?: string }) {
  return <p className={cn("text-xs font-semibold text-muted", className)}>{children}</p>;
}

/** A label laid over a drawing. Real text, sized to the drawing's width. */
export function ArtLabel({ className, children, muted }: { className: string; children: React.ReactNode; muted?: boolean }) {
  return (
    <span
      className={cn(
        "absolute whitespace-nowrap text-[clamp(12px,1.9cqw,15px)] font-semibold leading-none transition-colors duration-[var(--motion-base)]",
        muted ? "text-muted" : "text-text",
        className
      )}
    >
      {children}
    </span>
  );
}
