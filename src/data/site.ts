import type { Text } from "@/lib/i18n";

const clean = (value: string | undefined) => value?.trim() || undefined;

/** Contact details come from environment variables. See .env.example. */
export const contact = {
  whatsapp: clean(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER)?.replace(/\D/g, "") || undefined,
  email: clean(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
  instagram: clean(process.env.NEXT_PUBLIC_INSTAGRAM_HANDLE)?.replace(/^@/, ""),
  location: clean(process.env.NEXT_PUBLIC_BUSINESS_LOCATION),
};

export const site = {
  name: "Ankaa Education",
  tagline: "Every Ambition Deserves a Brighter Direction.",
  url: (clean(process.env.NEXT_PUBLIC_SITE_URL) ?? "http://localhost:3000").replace(/\/$/, ""),
};

export const programLinks: { href: string; label: string; note: Text }[] = [
  {
    href: "/ielts",
    label: "IELTS Academy",
    note: { id: "Tes diagnostik dan kelas IELTS", en: "Diagnostic test and IELTS classes" },
  },
  {
    href: "/lpdp",
    label: "LPDP Preparation Program",
    note: { id: "Administrasi, skolastik, wawancara", en: "Administration, aptitude, interview" },
  },
];
