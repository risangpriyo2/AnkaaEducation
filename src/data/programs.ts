import type { Text } from "@/lib/i18n";

/**
 * Every price and program detail on the site is read from this file.
 * Source: the IELTS Academy and LPDP Preparation Program brochures.
 * Prices are whole rupiah.
 */

export type Option = { id: string; label: Text; price: number };

export type Program = {
  slug: string;
  name: string;
  summary: Text;
  sessions: number | null;
  options: Option[];
};

const online = { id: "Online", en: "Online" };
const offline = { id: "Offline Jakarta", en: "Offline Jakarta" };
const join = (a: Text, b: string): Text => ({ id: `${a.id}, ${b}`, en: `${a.en}, ${b}` });

type IeltsPrices = {
  onlinePrivate: number;
  onlineGroup?: number;
  offlinePrivate: number;
  offlineGroup?: number;
};

export const ieltsFormats = [
  { id: "online-private", mode: online, type: "Private" },
  { id: "online-group", mode: online, type: "Group" },
  { id: "offline-private", mode: offline, type: "Private" },
  { id: "offline-group", mode: offline, type: "Group" },
] as const;

function ieltsOptions(prices: IeltsPrices): Option[] {
  const byFormat = {
    "online-private": prices.onlinePrivate,
    "online-group": prices.onlineGroup,
    "offline-private": prices.offlinePrivate,
    "offline-group": prices.offlineGroup,
  };
  return ieltsFormats.flatMap(({ id, mode, type }) => {
    const price = byFormat[id];
    return price === undefined ? [] : [{ id, label: join(mode, type), price }];
  });
}

export const diagnostic: Program = {
  slug: "ielts-diagnostic",
  name: "IELTS Diagnostic Test",
  summary: {
    id: "Kenali level kemampuan IELTS-mu dan dapatkan rekomendasi program yang tepat.",
    en: "Identify your IELTS level and get a personalized learning recommendation.",
  },
  sessions: null,
  options: [
    { id: "full", label: { id: "Tes 4 keterampilan", en: "Four-skill test" }, price: 199_000 },
  ],
};

export const diagnosticIncludes: Text[] = [
  {
    id: "Tes 4 keterampilan: Reading, Listening, Writing, Speaking",
    en: "A four-skill test: Reading, Listening, Writing, Speaking",
  },
  { id: "Pemetaan level (band estimate)", en: "Level mapping (band estimate)" },
  { id: "Rekomendasi program belajar", en: "A study program recommendation" },
];

export const ieltsPrograms: Program[] = [
  {
    slug: "ielts-short",
    name: "Short Preparation",
    summary: { id: "Langkah awal persiapan IELTS-mu.", en: "Kickstart your IELTS preparation." },
    sessions: 5,
    options: ieltsOptions({
      onlinePrivate: 745_000,
      onlineGroup: 559_000,
      offlinePrivate: 849_000,
      offlineGroup: 639_000,
    }),
  },
  {
    slug: "ielts-preparation",
    name: "Preparation",
    summary: {
      id: "Bangun fondasi yang kuat di semua keterampilan IELTS.",
      en: "Build a solid foundation across all IELTS skills.",
    },
    sessions: 12,
    options: ieltsOptions({
      onlinePrivate: 1_499_000,
      onlineGroup: 1_299_000,
      offlinePrivate: 1_699_000,
      offlineGroup: 1_469_000,
    }),
  },
  {
    slug: "ielts-intensive",
    name: "Intensive",
    summary: {
      id: "Persiapan yang lebih lengkap dan fokus pada ujian.",
      en: "A more comprehensive and exam-focused preparation.",
    },
    sessions: 16,
    options: ieltsOptions({
      onlinePrivate: 1_999_000,
      onlineGroup: 1_729_000,
      offlinePrivate: 2_249_000,
      offlineGroup: 1_949_000,
    }),
  },
  {
    slug: "ielts-skill-booster",
    name: "Skill Booster",
    summary: {
      id: "Fokus pada satu keterampilan: Reading, Listening, Writing, atau Speaking.",
      en: "Focus on one skill: Reading, Listening, Writing, or Speaking.",
    },
    sessions: 2,
    options: ieltsOptions({ onlinePrivate: 299_000, offlinePrivate: 349_000 }),
  },
];

export type LpdpProgram = Program & {
  sessions: number;
  sessionLength: Text;
  stage: Text;
  curriculum: { title: string; topics?: Text }[];
};

const groupClass = (price: number): Option => ({
  id: "group",
  label: { id: "Group, 3–5 peserta", en: "Group, 3–5 participants" },
  price,
});
const privateClass = (price: number): Option => ({
  id: "private",
  label: { id: "Private, 1-on-1", en: "Private, 1-on-1" },
  price,
});

export const lpdpPrograms: LpdpProgram[] = [
  {
    slug: "lpdp-administration-essay",
    name: "Administration & Essay Preparation",
    stage: { id: "Seleksi administrasi", en: "Administrative selection" },
    summary: {
      id: "Pendampingan intensif untuk menyiapkan dokumen aplikasi dan esai yang kuat.",
      en: "Intensive guidance to prepare strong application documents and essays.",
    },
    sessions: 4,
    sessionLength: { id: "60 menit/sesi", en: "60 minutes/session" },
    options: [privateClass(449_000)],
    curriculum: [
      {
        title: "General Explanation",
        topics: {
          id: "Gambaran LPDP, persyaratan, tahapan seleksi, strategi pendaftaran",
          en: "LPDP overview, requirements, selection stages, application strategy",
        },
      },
      {
        title: "Essay Structuring",
        topics: {
          id: "Brainstorming, pesan utama, struktur esai, alur argumen",
          en: "Brainstorming, key message, essay structure, argument flow",
        },
      },
      {
        title: "Essay Writing & Review",
        topics: {
          id: "Latihan menulis, ulasan isi, umpan balik",
          en: "Writing practice, content review, feedback",
        },
      },
      {
        title: "Final Document Review",
        topics: {
          id: "Ulasan akhir esai, CV, dan dokumen pendukung",
          en: "Final review of the essay, CV, and supporting documents",
        },
      },
    ],
  },
  {
    slug: "lpdp-scholastic-aptitude",
    name: "Scholastic Aptitude Preparation",
    stage: { id: "Tes Bakat Skolastik", en: "Scholastic aptitude test" },
    summary: {
      id: "Peningkatan kemampuan skolastik untuk menghadapi Tes Bakat Skolastik LPDP.",
      en: "Build the scholastic skills you need for the LPDP Scholastic Aptitude Test.",
    },
    sessions: 6,
    sessionLength: { id: "90 menit/sesi", en: "90 minutes/session" },
    options: [groupClass(449_000), privateClass(699_000)],
    curriculum: [
      { title: "Diagnostic Test" },
      { title: "Verbal Reasoning I" },
      { title: "Verbal Reasoning II" },
      { title: "Quantitative Reasoning" },
      { title: "Logical Reasoning" },
      { title: "Tryout & Discussion" },
    ],
  },
  {
    slug: "lpdp-substantive-selection",
    name: "Substantive Selection Preparation",
    stage: { id: "Seleksi substansi (wawancara)", en: "Substantive selection (interview)" },
    summary: {
      id: "Pembekalan strategi dan simulasi untuk menghadapi seleksi substansi (wawancara).",
      en: "Strategy and simulations to prepare you for the substantive selection interview.",
    },
    sessions: 6,
    sessionLength: { id: "60–90 menit/sesi", en: "60–90 minutes/session" },
    options: [groupClass(699_000), privateClass(999_000)],
    curriculum: [
      { title: "Personal Branding & Self-Reflection" },
      { title: "Study Plan" },
      { title: "Contribution Plan" },
      { title: "Strategic Issues" },
      { title: "Mock Interview I" },
      { title: "Mock Interview II & Evaluation" },
    ],
  },
];

export const lpdpFlagship: Program & { sessions: number } = {
  slug: "lpdp-end-to-end",
  name: "LPDP End-to-End Preparation",
  summary: {
    id: "Program menyeluruh dari persiapan administrasi, kemampuan skolastik, hingga seleksi substansi.",
    en: "One complete program, from administration and scholastic aptitude to substantive selection.",
  },
  sessions: 16,
  options: [groupClass(1_499_000), privateClass(1_999_000)],
};

export const programGroups: { id: string; name: string; programs: Program[] }[] = [
  { id: "ielts", name: "IELTS Academy", programs: [diagnostic, ...ieltsPrograms] },
  { id: "lpdp", name: "LPDP Preparation Program", programs: [lpdpFlagship, ...lpdpPrograms] },
];

export const findProgram = (slug: string | null | undefined) =>
  programGroups.flatMap(({ programs }) => programs).find((program) => program.slug === slug);

export const lowestPrice = (programs: Program[]) =>
  Math.min(...programs.flatMap(({ options }) => options.map(({ price }) => price)));

export const registerPath = (slug: string, option?: string) =>
  `/contact?program=${slug}${option ? `&class=${option}` : ""}`;

export const formatRupiah = (amount: number) =>
  `Rp${amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")}`;
