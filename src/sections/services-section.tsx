"use client";

import { MotionDiv, MotionSection, fadeUp } from "@/components/animated";
import { SectionHeading } from "@/components/section-heading";
import { icons } from "@/constants/icons";
import { useApp } from "@/contexts/app-providers";
import type { ClinicConfig } from "@/types/clinic";

export function ServicesSection({ clinic }: { clinic: ClinicConfig }) {
  const { dictionary, locale } = useApp();

  return (
    <MotionSection id="services" className="bg-[rgb(var(--card))] py-20 md:py-28">
      <div className="section-shell">
        <SectionHeading kicker={dictionary.sections.services} title={clinic.specialty[locale]} body={clinic.heroContent.subheadline[locale]} />
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {clinic.services.map((service) => {
            const Icon = icons[service.icon];
            return (
              <MotionDiv key={service.title.en} variants={fadeUp} whileHover={{ y: -6 }} className="rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--background))] p-6 shadow-sm transition">
                <span className="grid size-12 place-items-center rounded-2xl bg-[rgb(var(--primary)_/_0.12)] text-[rgb(var(--primary))]">
                  <Icon size={23} aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-xl font-semibold">{service.title[locale]}</h3>
                <p className="mt-3 leading-7 text-[rgb(var(--muted))]">{service.description[locale]}</p>
              </MotionDiv>
            );
          })}
        </div>
      </div>
    </MotionSection>
  );
}
