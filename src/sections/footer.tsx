"use client";

import Image from "next/image";
import { icons } from "@/constants/icons";
import { useApp } from "@/contexts/app-providers";
import { formatPhoneForLink } from "@/lib/utils";
import type { ClinicConfig } from "@/types/clinic";

export function Footer({ clinic }: { clinic: ClinicConfig }) {
  const { dictionary, locale } = useApp();

  return (
    <footer className="border-t border-[rgb(var(--border))] bg-[rgb(var(--card))] py-10">
      <div className="section-shell flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div>
          <Image src={clinic.logo} alt="" width={156} height={39} className="h-9 w-auto text-[rgb(var(--foreground))]" />
          <p className="mt-4 max-w-xl leading-7 text-[rgb(var(--muted))]">{dictionary.footer.platform}</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <a href={`tel:${formatPhoneForLink(clinic.contactInfo.phone)}`} className="focus-ring inline-flex size-10 items-center justify-center rounded-full border border-[rgb(var(--border))]">
            <icons.phone size={18} aria-hidden="true" />
          </a>
          <a href={`mailto:${clinic.contactInfo.email}`} className="focus-ring inline-flex size-10 items-center justify-center rounded-full border border-[rgb(var(--border))]">
            <icons.mail size={18} aria-hidden="true" />
          </a>
          {Object.entries(clinic.socialLinks).map(([name, href]) => href ? (
            <a key={name} href={href} target="_blank" rel="noreferrer" className="focus-ring inline-flex h-10 items-center rounded-full border border-[rgb(var(--border))] px-4 text-sm font-semibold capitalize">
              {name}
            </a>
          ) : null)}
        </div>
      </div>
      <div className="section-shell mt-8 border-t border-[rgb(var(--border))] pt-6 text-sm text-[rgb(var(--muted))]">
        © {new Date().getFullYear()} {clinic.clinicName[locale]}. {dictionary.footer.rights}
      </div>
    </footer>
  );
}
