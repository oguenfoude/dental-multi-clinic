"use client";

import { MotionDiv, MotionSection, fadeUp } from "@/components/animated";
import { SectionHeading } from "@/components/section-heading";
import { icons } from "@/constants/icons";
import { useApp } from "@/contexts/app-providers";
import type { ClinicConfig } from "@/types/clinic";

export function TestimonialsSection({ clinic }: { clinic: ClinicConfig }) {
  const { dictionary, locale } = useApp();

  return (
    <MotionSection id="testimonials" className="bg-[rgb(var(--card))] py-20 md:py-28">
      <div className="section-shell">
        <SectionHeading kicker={dictionary.sections.testimonials} title={clinic.clinicName[locale]} />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {clinic.testimonials.map((testimonial) => (
            <MotionDiv key={testimonial.name.en} variants={fadeUp} className="rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--background))] p-6">
              <div className="flex gap-1 text-[rgb(var(--accent))]" aria-label={`${testimonial.rating} ${dictionary.labels.rating}`}>
                {Array.from({ length: testimonial.rating }).map((_, index) => (
                  <icons.star key={index} size={17} fill="currentColor" aria-hidden="true" />
                ))}
              </div>
              <p className="mt-5 leading-8 text-[rgb(var(--muted))]">{`"${testimonial.quote[locale]}"`}</p>
              <div className="mt-6 border-t border-[rgb(var(--border))] pt-5">
                <p className="font-semibold">{testimonial.name[locale]}</p>
                <p className="mt-1 text-sm text-[rgb(var(--muted))]">{testimonial.role[locale]}</p>
              </div>
            </MotionDiv>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}
