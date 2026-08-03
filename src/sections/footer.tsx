"use client";

import Image from "next/image";
import { icons } from "@/constants/icons";
import { useApp } from "@/contexts/app-providers";
import { formatPhoneForLink } from "@/lib/utils";
import type { ClinicConfig } from "@/types/clinic";

export function Footer({ clinic }: { clinic: ClinicConfig }) {
  const { dictionary, locale } = useApp();

  return (
    <footer className="border-t border-[rgb(var(--border))] bg-[rgb(var(--card))]">
      <div className="section-shell py-12">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5">
              <Image src="/favicon.svg" alt="" width={36} height={36} className="h-9 w-9" />
              <span className="text-lg font-semibold text-[rgb(var(--foreground))]">{clinic.clinicName[locale]}</span>
            </div>
            <p className="mt-4 max-w-md leading-7 text-[rgb(var(--muted))]">{dictionary.footer.platform}</p>
            <div className="mt-5 flex items-center gap-3">
              {clinic.socialLinks.facebook && (
                <a href={clinic.socialLinks.facebook} target="_blank" rel="noreferrer" className="focus-ring inline-flex size-10 items-center justify-center rounded-full border border-[rgb(var(--border))] transition hover:border-[rgb(var(--primary))] hover:text-[rgb(var(--primary))]">
                  <icons.sparkles size={18} aria-hidden="true" />
                </a>
              )}
              {clinic.socialLinks.instagram && (
                <a href={clinic.socialLinks.instagram} target="_blank" rel="noreferrer" className="focus-ring inline-flex size-10 items-center justify-center rounded-full border border-[rgb(var(--border))] transition hover:border-[rgb(var(--primary))] hover:text-[rgb(var(--primary))]">
                  <icons.star size={18} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-[rgb(var(--foreground))]">{dictionary.labels.contact || "Contact"}</h4>
            <ul className="mt-4 space-y-3">
              <li>
                <a href={`tel:${formatPhoneForLink(clinic.contactInfo.phone)}`} className="flex items-center gap-2 text-sm text-[rgb(var(--muted))] transition hover:text-[rgb(var(--primary))]">
                  <icons.phone size={16} aria-hidden="true" />
                  {clinic.contactInfo.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${clinic.contactInfo.email}`} className="flex items-center gap-2 text-sm text-[rgb(var(--muted))] transition hover:text-[rgb(var(--primary))]">
                  <icons.mail size={16} aria-hidden="true" />
                  {clinic.contactInfo.email}
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm text-[rgb(var(--muted))]">
                <icons.mapPin size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
                {clinic.contactInfo.address[locale]}
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-[rgb(var(--foreground))]">{dictionary.labels.hours || "Horaires"}</h4>
            <p className="mt-4 text-sm text-[rgb(var(--muted))]">{clinic.contactInfo.workingHours[locale]}</p>
            <a href="#appointment" className="mt-5 inline-flex h-10 items-center gap-2 rounded-full bg-[rgb(var(--primary))] px-5 text-sm font-semibold text-[rgb(var(--background))] transition hover:-translate-y-0.5">
              {dictionary.actions.bookAppointment}
            </a>
          </div>
        </div>
      </div>

      <div className="section-shell border-t border-[rgb(var(--border))] py-6 text-center text-sm text-[rgb(var(--muted))]">
        &copy; {new Date().getFullYear()} {clinic.clinicName[locale]}. {dictionary.footer.rights}
      </div>
    </footer>
  );
}
