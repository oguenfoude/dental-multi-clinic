import type { ClassValue } from "@/types/ui";

export function cn(...inputs: ClassValue[]):string {
  return inputs.flatMap((input) => {
    if (!input) return [];
    if (typeof input === "string") return [input];
    if (Array.isArray(input)) return [cn(...input)];
    return Object.entries(input)
      .filter(([, value]) => Boolean(value))
      .map(([key]) => key);
  }).join(" ");
}

export function formatPhoneForLink(phone: string) {
  return phone.replace(/[^\d+]/g, "");
}
