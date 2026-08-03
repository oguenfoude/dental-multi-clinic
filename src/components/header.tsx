"use client";

import Image from "next/image";
import { useState } from "react";
import { icons } from "@/constants/icons";
import { LanguageSwitcher } from "@/components/language-switcher";
import { ThemeToggle } from "@/components/theme-toggle";
import { useApp } from "@/contexts/app-providers";
import { cn, formatPhoneForLink } from "@/lib/utils";
import type { ClinicConfig } from "@/types/clinic";

const navItems = [
  ["about", "about"],
  ["services", "services"],
  ["doctor", "doctor"],
  ["gallery", "gallery"],
  ["testimonials", "testimonials"],
  ["contact", "contact"]
] as const;

export function Header({ clinic }: { clinic: ClinicConfig }) {
  const { dictionary, locale } = useApp();
  const [open, setOpen] = useState(false);

  const nav = (
    <nav className="flex flex-col gap-2 lg:flex-row lg:items-center lg:gap-1" aria-label={dictionary.labels.primaryNavigation}>
      {navItems.map(([id, label]) => (
        <a
          key={id}
          href={`#${id}`}
          onClick={() => setOpen(false)}
          className="rounded-full px-4 py-2 text-sm font-medium text-[rgb(var(--muted))] transition hover:bg-[rgb(var(--primary)_/_0.08)] hover:text-[rgb(var(--foreground))]"
        >
          {dictionary.navigation[label]}
        </a>
      ))}
    </nav>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-[rgb(var(--border)_/_0.72)] bg-[rgb(var(--background)_/_0.82)] backdrop-blur-xl">
      <div className="section-shell flex min-h-20 items-center justify-between gap-4">
        <a href="#" className="focus-ring flex items-center gap-2.5 rounded-xl" aria-label={clinic.clinicName[locale]}>
          <Image src="/favicon.svg" alt="" width={36} height={36} priority className="h-9 w-9" />
          <span className="text-base font-semibold text-[rgb(var(--foreground))]">{clinic.clinicName[locale]}</span>
        </a>

        <div className="hidden lg:block">{nav}</div>

        <div className="hidden items-center gap-2 lg:flex">
          <LanguageSwitcher />
          <ThemeToggle />
          <a
            href="#appointment"
            className="focus-ring inline-flex h-11 items-center gap-2 rounded-full bg-[rgb(var(--primary))] px-5 text-sm font-semibold text-[rgb(var(--background))] shadow-lg shadow-[rgb(var(--primary)_/_0.22)] transition hover:-translate-y-0.5"
          >
            <icons.calendar size={17} aria-hidden="true" />
            {dictionary.actions.bookAppointment}
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="focus-ring inline-grid size-11 place-items-center rounded-full border border-[rgb(var(--border))] bg-[rgb(var(--card))] lg:hidden"
          aria-label={open ? dictionary.actions.closeMenu : dictionary.actions.openMenu}
          aria-expanded={open}
        >
          {open ? <icons.x size={20} aria-hidden="true" /> : <icons.menu size={20} aria-hidden="true" />}
        </button>
      </div>

      <div className={cn("section-shell grid transition-all lg:hidden", open ? "grid-rows-[1fr] pb-5" : "grid-rows-[0fr]")}>
        <div className="overflow-hidden">
          <div className="rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--card))] p-3 shadow-xl shadow-[rgb(var(--foreground)_/_0.05)]">
            {nav}
            <div className="mt-4 flex flex-wrap gap-2">
              <LanguageSwitcher />
              <ThemeToggle />
              <a
                href="#appointment"
                onClick={() => setOpen(false)}
                className="focus-ring inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-full bg-[rgb(var(--primary))] px-4 text-sm font-semibold text-[rgb(var(--background))]"
              >
                <icons.calendar size={16} aria-hidden="true" />
                {dictionary.actions.bookAppointment}
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
