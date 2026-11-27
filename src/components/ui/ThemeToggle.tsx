"use client";

/**
 * Light is the default (Runbook). The class toggled is `.light`; dark is the
 * :root palette. Preference persists under "qx-theme" and is applied
 * pre-paint by the bootstrap in layout.tsx. 44px hit area, control radius.
 */
import * as React from "react";
import { Sun, Moon } from "lucide-react";
import { cn } from "@/lib/utils";

export function ThemeToggle({ className }: { className?: string }) {
  const [theme, setTheme] = React.useState<"light" | "dark">("light");

  React.useEffect(() => {
    setTheme(document.documentElement.classList.contains("light") ? "light" : "dark");
  }, []);

  function toggle() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.classList.toggle("light", next === "light");
    try {
      localStorage.setItem("qx-theme", next);
    } catch {
      /* private mode: the preference simply will not persist */
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
      className={cn(
        "grid size-11 shrink-0 place-items-center rounded-sm text-text-2 transition-[background-color,color,transform] duration-[var(--motion-fast)] hover:bg-text/[0.06] hover:text-text active:scale-[0.94] motion-reduce:active:scale-100",
        className
      )}
    >
      {theme === "dark" ? <Moon className="size-[18px]" /> : <Sun className="size-[18px]" />}
    </button>
  );
}
