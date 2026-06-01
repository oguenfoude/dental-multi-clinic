"use client";

import Image from "next/image";
import { MotionDiv, MotionSection, fadeUp } from "@/components/animated";
import { SectionHeading } from "@/components/section-heading";
import { icons } from "@/constants/icons";
import { useApp } from "@/contexts/app-providers";
import type { ClinicConfig } from "@/types/clinic";

export function DoctorSection({ clinic }: { clinic: ClinicConfig }) {
  const { dictionary, locale } = useApp();

  return (
    <MotionSection id="doctor" className="bg-[rgb(var(--card))] py-20 md:py-28">
      <div className="section-shell grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
        <MotionDiv variants={fadeUp} className="overflow-hidden rounded-[2rem] border border-[rgb(var(--border))] bg-[rgb(var(--background))] shadow-xl shadow-[rgb(var(--foreground)_/_0.08)]">
          <Image src={clinic.doctorProfile.image} alt={clinic.doctorName[locale]} width={860} height={920} className="aspect-[5/5.4] w-full object-cover" />
        </MotionDiv>
        <div>
          <SectionHeading kicker={dictionary.sections.doctor} title={clinic.doctorName[locale]} body={clinic.specialty[locale]} align="start" />
          <p className="mt-7 text-lg leading-9 text-[rgb(var(--muted))]">{clinic.doctorProfile.bio[locale]}</p>
          <div className="mt-7 grid gap-3">
            {clinic.doctorProfile.credentials.map((credential) => (
              <MotionDiv key={credential.en} variants={fadeUp} className="flex items-center gap-3 rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--background))] p-4">
                <span className="grid size-9 place-items-center rounded-full bg-[rgb(var(--primary)_/_0.12)] text-[rgb(var(--primary))]">
                  <icons.shield size={17} aria-hidden="true" />
                </span>
                <span className="font-semibold">{credential[locale]}</span>
              </MotionDiv>
            ))}
          </div>
        </div>
      </div>
    </MotionSection>
  );
}
