"use client";

import { MotionDiv, MotionSection, fadeUp } from "@/components/animated";
import { SectionHeading } from "@/components/section-heading";
import { icons } from "@/constants/icons";
import { useApp } from "@/contexts/app-providers";
import type { ClinicConfig } from "@/types/clinic";

export function WhyChooseUsSection({ clinic }: { clinic: ClinicConfig }) {
  const { dictionary, locale } = useApp();

  return (
    <MotionSection className="py-20 md:py-28">
      <div className="section-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <SectionHeading kicker={dictionary.sections.whyChooseUs} title={clinic.clinicName[locale]} align="start" />
        <div className="grid gap-4 sm:grid-cols-2">
          {clinic.whyChooseUs.map((item, index) => (
            <MotionDiv key={item.en} variants={fadeUp} className="rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--card))] p-5">
              <div className="mb-4 flex items-center gap-3">
                <span className="grid size-9 place-items-center rounded-full bg-[rgb(var(--secondary)_/_0.12)] text-sm font-bold text-[rgb(var(--secondary))]">{index + 1}</span>
                <icons.stethoscope size={19} className="text-[rgb(var(--primary))]" aria-hidden="true" />
              </div>
              <p className="font-semibold leading-7">{item[locale]}</p>
            </MotionDiv>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}
