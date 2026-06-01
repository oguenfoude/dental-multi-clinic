import { dentalCenterClinic } from "./dental-center";
import { drAhmedClinic } from "./dr-ahmed";
import { drMohamedClinic } from "./dr-mohamed";

export const clinics = {
  "dr-ahmed": drAhmedClinic,
  "dr-mohamed": drMohamedClinic,
  "dental-center": dentalCenterClinic
};

export type ClinicSlug = keyof typeof clinics;

export const defaultClinicSlug: ClinicSlug = "dr-ahmed";

export function getClinic(slug?: string) {
  if (slug && slug in clinics) {
    return clinics[slug as ClinicSlug];
  }

  return clinics[defaultClinicSlug];
}

export function getClinicSlugs() {
  return Object.keys(clinics) as ClinicSlug[];
}
