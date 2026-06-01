"use client";

import Image from "next/image";
import { MotionDiv, fadeUp } from "@/components/animated";
import { icons } from "@/constants/icons";
import { useApp } from "@/contexts/app-providers";
import { formatPhoneForLink } from "@/lib/utils";
import type { ClinicConfig } from "@/types/clinic";

export function HeroSection({ clinic }: { clinic: ClinicConfig }) {
  const { dictionary, locale } = useApp();

  return (
    <section className="medical-gradient overflow-hidden py-16 md:py-24">
      <div className="section-shell grid items-center gap-12 lg:grid-cols-[1.02fr_0.98fr]">
        <MotionDiv initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.65 }}>
          <p className="inline-flex items-center gap-2 rounded-full border border-[rgb(var(--border))] bg-[rgb(var(--card)_/_0.78)] px-4 py-2 text-sm font-semibold text-[rgb(var(--primary))] shadow-sm">
            <icons.sparkles size={16} aria-hidden="true" />
            {clinic.heroContent.eyebrow[locale]}
          </p>
          <h1 className="mt-6 max-w-3xl text-4xl font-semibold leading-[1.05] text-[rgb(var(--foreground))] md:text-6xl">
            {clinic.heroContent.headline[locale]}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[rgb(var(--muted))] md:text-xl">
            {clinic.heroContent.subheadline[locale]}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#appointment" className="focus-ring inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[rgb(var(--primary))] px-6 font-semibold text-[rgb(var(--background))] shadow-xl shadow-[rgb(var(--primary)_/_0.24)] transition hover:-translate-y-0.5">
              <icons.calendar size={18} aria-hidden="true" />
              {clinic.heroContent.primaryCta[locale]}
            </a>
            <a href="#services" className="focus-ring inline-flex h-12 items-center justify-center gap-2 rounded-full border border-[rgb(var(--border))] bg-[rgb(var(--card)_/_0.86)] px-6 font-semibold transition hover:-translate-y-0.5 hover:border-[rgb(var(--primary))]">
              {clinic.heroContent.secondaryCta[locale]}
            </a>
          </div>
          <div className="mt-9 grid gap-3 text-sm text-[rgb(var(--muted))] sm:grid-cols-3">
            {clinic.aboutContent.highlights.map((item) => (
              <div key={item.en} className="flex items-center gap-2">
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-[rgb(var(--primary)_/_0.12)] text-[rgb(var(--primary))]">
                  <icons.shield size={14} aria-hidden="true" />
                </span>
                <span>{item[locale]}</span>
              </div>
            ))}
          </div>
        </MotionDiv>

        <MotionDiv initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.1 }} className="relative">
          <div className="absolute -inset-6 rounded-[2rem] bg-[rgb(var(--primary)_/_0.10)] blur-3xl" aria-hidden="true" />
          <div className="relative overflow-hidden rounded-[2rem] border border-[rgb(var(--border))] bg-[rgb(var(--card))] shadow-2xl shadow-[rgb(var(--foreground)_/_0.15)]">
            <Image src={clinic.heroImage} alt={clinic.doctorName[locale]} width={900} height={760} priority className="aspect-[4/4.15] w-full object-cover" />
            <div className="absolute inset-x-5 bottom-5 rounded-2xl border border-[rgb(var(--background)_/_0.20)] bg-[rgb(var(--foreground)_/_0.72)] p-5 text-[rgb(var(--background))] shadow-2xl backdrop-blur-md">
              <p className="text-sm text-[rgb(var(--background)_/_0.72)]">{dictionary.labels.trustedBy}</p>
              <div className="mt-3 flex flex-wrap items-center gap-4">
                <span className="font-semibold">{clinic.doctorName[locale]}</span>
                <a href={`tel:${formatPhoneForLink(clinic.contactInfo.phone)}`} className="inline-flex items-center gap-2 text-sm text-[rgb(var(--background))]">
                  <icons.phone size={15} aria-hidden="true" />
                  {dictionary.actions.callNow}
                </a>
              </div>
            </div>
          </div>
        </MotionDiv>
      </div>
    </section>
  );
}
