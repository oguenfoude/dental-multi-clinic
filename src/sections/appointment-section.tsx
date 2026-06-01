"use client";

import { MotionDiv, MotionSection, fadeUp } from "@/components/animated";
import { SectionHeading } from "@/components/section-heading";
import { icons } from "@/constants/icons";
import { useApp } from "@/contexts/app-providers";
import type { ClinicConfig } from "@/types/clinic";

export function AppointmentSection({ clinic }: { clinic: ClinicConfig }) {
  const { dictionary, locale } = useApp();

  return (
    <MotionSection id="appointment" className="py-20 md:py-28">
      <div className="section-shell grid gap-10 lg:grid-cols-[0.86fr_1.14fr] lg:items-center">
        <SectionHeading
          kicker={dictionary.sections.appointment}
          title={clinic.heroContent.primaryCta[locale]}
          body={dictionary.forms.privacy}
          align="start"
        />
        <MotionDiv variants={fadeUp} className="rounded-[2rem] border border-[rgb(var(--border))] bg-[rgb(var(--card))] p-6 shadow-2xl shadow-[rgb(var(--foreground)_/_0.08)] md:p-8">
          <form className="grid gap-5" action={`mailto:${clinic.contactInfo.email}`}>
            <div className="grid gap-5 md:grid-cols-2">
              <label className="grid gap-2 text-sm font-semibold">
                {dictionary.forms.name}
                <input required name="name" className="focus-ring h-12 rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--background))] px-4 text-base font-normal" />
              </label>
              <label className="grid gap-2 text-sm font-semibold">
                {dictionary.forms.phone}
                <input required name="phone" inputMode="tel" className="focus-ring h-12 rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--background))] px-4 text-base font-normal" />
              </label>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              <label className="grid gap-2 text-sm font-semibold">
                {dictionary.forms.service}
                <select name="service" className="focus-ring h-12 rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--background))] px-4 text-base font-normal">
                  {clinic.services.map((service) => (
                    <option key={service.title.en}>{service.title[locale]}</option>
                  ))}
                </select>
              </label>
              <label className="grid gap-2 text-sm font-semibold">
                {dictionary.forms.date}
                <input name="date" type="date" className="focus-ring h-12 rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--background))] px-4 text-base font-normal" />
              </label>
            </div>
            <label className="grid gap-2 text-sm font-semibold">
              {dictionary.forms.message}
              <textarea name="message" rows={5} className="focus-ring resize-none rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--background))] p-4 text-base font-normal" />
            </label>
            <button type="submit" className="focus-ring inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[rgb(var(--primary))] px-6 font-semibold text-[rgb(var(--background))] shadow-xl shadow-[rgb(var(--primary)_/_0.22)] transition hover:-translate-y-0.5">
              <icons.send size={18} aria-hidden="true" />
              {dictionary.forms.submit}
            </button>
          </form>
        </MotionDiv>
      </div>
    </MotionSection>
  );
}
