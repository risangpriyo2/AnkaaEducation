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
  description:
    "Ankaa Education helps you prepare for greater opportunities through structured learning, personalized guidance, and purposeful development.",
};

export const programLinks = [
  { href: "/ankaa-ielts", label: "Ankaa IELTS", note: "English Proficiency Development" },
  { href: "/ankaa-lpdp", label: "Ankaa LPDP", note: "Scholarship Preparation" },
];

export const programsAnchor = "/#programs";
