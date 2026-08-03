import { cabinetBlancheClinic } from "./cabinet-blanche";
import { cabinetPerleClinic } from "./cabinet-perle";
import { cliniqueMansCentreClinic } from "./clinique-mans-centre";
import { dentalCenterClinic } from "./dental-center";
import { drAhmedClinic } from "./dr-ahmed";
import { drMartinClinic } from "./dr-martin";
import { drMohamedClinic } from "./dr-mohamed";
import { orthodontieModerneClinic } from "./orthodontie-moderne";

export const clinics = {
  "cabinet-blanche": cabinetBlancheClinic,
  "cabinet-perle": cabinetPerleClinic,
  "clinique-mans-centre": cliniqueMansCentreClinic,
  "dr-ahmed": drAhmedClinic,
  "dr-martin": drMartinClinic,
  "dr-mohamed": drMohamedClinic,
  "dental-center": dentalCenterClinic,
  "orthodontie-moderne": orthodontieModerneClinic
};

export type ClinicSlug = keyof typeof clinics;

export const defaultClinicSlug: ClinicSlug = "cabinet-blanche";

export function getClinic(slug?: string) {
  if (slug && slug in clinics) {
    return clinics[slug as ClinicSlug];
  }

  return clinics[defaultClinicSlug];
}

export function getClinicSlugs() {
  return Object.keys(clinics) as ClinicSlug[];
}
