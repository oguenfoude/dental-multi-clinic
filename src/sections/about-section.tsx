"use client";

import { MotionDiv, MotionSection, fadeUp } from "@/components/animated";
import { SectionHeading } from "@/components/section-heading";
import { icons } from "@/constants/icons";
import { useApp } from "@/contexts/app-providers";
import type { ClinicConfig } from "@/types/clinic";

export function AboutSection({ clinic }: { clinic: ClinicConfig }) {
  const { dictionary, locale } = useApp();

  return (
    <MotionSection id="about" className="py-20 md:py-28">
      <div className="section-shell grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        <SectionHeading kicker={dictionary.sections.about} title={clinic.aboutContent.title[locale]} align="start" />
        <MotionDiv variants={fadeUp} className="space-y-6">
          {clinic.aboutContent.body[locale].map((paragraph) => (
            <p key={paragraph} className="text-lg leading-9 text-[rgb(var(--muted))]">{paragraph}</p>
          ))}
          <div className="grid gap-3 sm:grid-cols-3">
            {clinic.aboutContent.highlights.map((highlight) => (
              <div key={highlight.en} className="rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--card))] p-5 shadow-sm">
                <icons.shield className="mb-4 text-[rgb(var(--primary))]" size={22} aria-hidden="true" />
                <p className="font-semibold">{highlight[locale]}</p>
              </div>
            ))}
          </div>
        </MotionDiv>
      </div>
    </MotionSection>
  );
}
