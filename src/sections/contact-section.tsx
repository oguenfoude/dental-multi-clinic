"use client";

import { MotionDiv, MotionSection, fadeUp } from "@/components/animated";
import { SectionHeading } from "@/components/section-heading";
import { icons } from "@/constants/icons";
import { useApp } from "@/contexts/app-providers";
import { formatPhoneForLink } from "@/lib/utils";
import type { ClinicConfig } from "@/types/clinic";

export function ContactSection({ clinic }: { clinic: ClinicConfig }) {
  const { dictionary, locale } = useApp();
  const items = [
    { label: dictionary.labels.phone, value: clinic.contactInfo.phone, href: `tel:${formatPhoneForLink(clinic.contactInfo.phone)}`, Icon: icons.phone },
    { label: dictionary.labels.email, value: clinic.contactInfo.email, href: `mailto:${clinic.contactInfo.email}`, Icon: icons.mail },
    { label: dictionary.labels.address, value: clinic.contactInfo.address[locale], Icon: icons.mapPin },
    { label: dictionary.labels.hours, value: clinic.contactInfo.workingHours[locale], Icon: icons.calendar }
  ];

  return (
    <MotionSection id="contact" className="bg-[rgb(var(--card))] py-20 md:py-28">
      <div className="section-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionHeading kicker={dictionary.sections.contact} title={clinic.contactInfo.address[locale]} align="start" />
          <div className="mt-8 grid gap-4">
            {items.map(({ label, value, href, Icon }) => {
              const content = (
                <div className="flex gap-4 rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--background))] p-5 transition hover:border-[rgb(var(--primary))]">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[rgb(var(--primary)_/_0.12)] text-[rgb(var(--primary))]">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-sm text-[rgb(var(--muted))]">{label}</span>
                    <span className="mt-1 block font-semibold leading-7">{value}</span>
                  </span>
                </div>
              );

              return href ? <a key={label} href={href} className="focus-ring rounded-2xl">{content}</a> : <div key={label}>{content}</div>;
            })}
          </div>
        </div>
        <MotionDiv variants={fadeUp} className="min-h-[420px] overflow-hidden rounded-[2rem] border border-[rgb(var(--border))] bg-[linear-gradient(135deg,rgb(var(--primary)_/_0.16),rgb(var(--secondary)_/_0.10)),rgb(var(--background))] p-6">
          <div className="flex h-full min-h-[360px] flex-col items-center justify-center rounded-[1.5rem] border border-dashed border-[rgb(var(--primary)_/_0.38)] text-center">
            <icons.mapPin size={42} className="text-[rgb(var(--primary))]" aria-hidden="true" />
            <h3 className="mt-5 text-2xl font-semibold">{dictionary.sections.map}</h3>
            <p className="mt-3 max-w-md leading-8 text-[rgb(var(--muted))]">{clinic.contactInfo.mapEmbedLabel[locale]}</p>
          </div>
        </MotionDiv>
      </div>
    </MotionSection>
  );
}
