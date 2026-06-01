"use client";

import Image from "next/image";
import { MotionDiv, MotionSection, fadeUp } from "@/components/animated";
import { SectionHeading } from "@/components/section-heading";
import { useApp } from "@/contexts/app-providers";
import type { ClinicConfig } from "@/types/clinic";

export function GallerySection({ clinic }: { clinic: ClinicConfig }) {
  const { dictionary, locale } = useApp();

  return (
    <MotionSection id="gallery" className="py-20 md:py-28">
      <div className="section-shell">
        <SectionHeading kicker={dictionary.sections.gallery} title={clinic.clinicName[locale]} body={clinic.contactInfo.address[locale]} />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {clinic.gallery.map((item, index) => (
            <MotionDiv key={item.src} variants={fadeUp} className={index === 0 ? "md:col-span-2" : ""}>
              <div className="overflow-hidden rounded-[1.5rem] border border-[rgb(var(--border))] bg-[rgb(var(--card))] shadow-sm">
                <Image src={item.src} alt={item.alt[locale]} width={900} height={680} className="aspect-[4/3] w-full object-cover transition duration-700 hover:scale-105" loading="lazy" />
              </div>
            </MotionDiv>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}
