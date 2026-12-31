import type { Text } from "@/lib/i18n";

const clean = (value: string | undefined) => value?.trim() || undefined;

/** Public contact details, shown in the footer and on the registration page. */
export const contact = {
  /** International format, digits only. Registrations open a chat with this number. */
  whatsapp: "628988247524",
  whatsappLabel: "+62 898-8247-524",
  email: "ankaaeducation@gmail.com",
  /** Handles without the @. */
  instagram: "ankaaeducation",
  tiktok: "ankaaeducation",
};

export const founder = {
  name: "Risang",
  role: "Founder",
  linkedin: "https://www.linkedin.com/in/risang-priyo-wijoyo/",
};

/** Used for the structured data that search engines read. */
export const socialLinks = [
  `https://www.instagram.com/${contact.instagram}`,
  `https://www.tiktok.com/@${contact.tiktok}`,
];

/** Netlify provides the site's main address as URL while it builds. */
const netlifyUrl = process.env.NETLIFY ? clean(process.env.URL) : undefined;

export const site = {
  name: "Ankaa Education",
  tagline: "Every Ambition Deserves a Brighter Direction.",
  url: (clean(process.env.NEXT_PUBLIC_SITE_URL) ?? netlifyUrl ?? "http://localhost:3000").replace(/\/$/, ""),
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
