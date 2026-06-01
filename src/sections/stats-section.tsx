"use client";

import { MotionDiv, MotionSection, fadeUp } from "@/components/animated";
import { useApp } from "@/contexts/app-providers";
import type { ClinicConfig } from "@/types/clinic";

export function StatsSection({ clinic }: { clinic: ClinicConfig }) {
  const { dictionary, locale } = useApp();

  return (
    <MotionSection className="border-y border-[rgb(var(--border))] bg-[rgb(var(--card))] py-10">
      <div className="section-shell">
        <p className="mb-7 text-center text-sm font-semibold uppercase tracking-[0.18em] text-[rgb(var(--primary))]">{dictionary.sections.stats}</p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {clinic.stats.map((stat) => (
            <MotionDiv key={stat.value} variants={fadeUp} className="rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--background))] p-6 text-center">
              <p className="text-4xl font-semibold text-[rgb(var(--foreground))]">{stat.value}</p>
              <p className="mt-2 text-sm text-[rgb(var(--muted))]">{stat.label[locale]}</p>
            </MotionDiv>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}
