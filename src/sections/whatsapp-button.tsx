"use client";

import { icons } from "@/constants/icons";
import { useApp } from "@/contexts/app-providers";
import { formatPhoneForLink } from "@/lib/utils";
import type { ClinicConfig } from "@/types/clinic";

export function WhatsAppButton({ clinic }: { clinic: ClinicConfig }) {
  const { dictionary } = useApp();
  const phone = formatPhoneForLink(clinic.contactInfo.whatsapp);

  return (
    <a
      href={`https://wa.me/${phone.replace("+", "")}`}
      className="focus-ring fixed bottom-5 end-5 z-40 inline-flex size-14 items-center justify-center rounded-full bg-[rgb(var(--secondary))] text-[rgb(var(--background))] shadow-2xl shadow-[rgb(var(--secondary)_/_0.25)] transition hover:-translate-y-1"
      aria-label={dictionary.actions.whatsapp}
      title={dictionary.actions.whatsapp}
      target="_blank"
      rel="noreferrer"
    >
      <icons.phone size={24} aria-hidden="true" />
    </a>
  );
}
