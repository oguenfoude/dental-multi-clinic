"use client";

import { MotionDiv, MotionSection, fadeUp } from "@/components/animated";
import { SectionHeading } from "@/components/section-heading";
import { icons } from "@/constants/icons";
import { useApp } from "@/contexts/app-providers";
import type { ClinicConfig } from "@/types/clinic";

export function FaqSection({ clinic }: { clinic: ClinicConfig }) {
  const { dictionary, locale } = useApp();

  return (
    <MotionSection className="py-20 md:py-28">
      <div className="section-shell">
        <SectionHeading kicker={dictionary.sections.faq} title={clinic.clinicName[locale]} />
        <div className="mx-auto mt-12 grid max-w-4xl gap-4">
          {clinic.faqs.map((faq) => (
            <MotionDiv key={faq.question.en} variants={fadeUp}>
              <details className="group rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--card))] p-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                  {faq.question[locale]}
                  <icons.chevronDown className="shrink-0 text-[rgb(var(--primary))] transition group-open:rotate-180" size={19} aria-hidden="true" />
                </summary>
                <p className="mt-4 leading-8 text-[rgb(var(--muted))]">{faq.answer[locale]}</p>
              </details>
            </MotionDiv>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}
