"use client";

import { icons } from "@/constants/icons";
import { useApp } from "@/contexts/app-providers";
import { cn } from "@/lib/utils";

export function ThemeToggle({ className }: { className?: string }) {
  const { dictionary, resolvedTheme, toggleTheme } = useApp();
  const Icon = resolvedTheme === "dark" ? icons.sun : icons.moon;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={cn("focus-ring inline-grid size-10 place-items-center rounded-full border border-[rgb(var(--border))] bg-[rgb(var(--card))] text-[rgb(var(--foreground))] transition hover:-translate-y-0.5 hover:border-[rgb(var(--primary))]", className)}
      aria-label={dictionary.actions.toggleTheme}
      title={dictionary.actions.toggleTheme}
    >
      <Icon size={18} aria-hidden="true" />
    </button>
  );
}
