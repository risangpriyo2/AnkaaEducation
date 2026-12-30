/**
 * Every price, duration and curriculum on the site is read from this file.
 * Prices are whole rupiah. Use `null` to show "Contact for pricing".
 */

export type IeltsService = {
  slug: string;
  name: string;
  summary: string;
  details: { label: string; value: string }[];
  price: number | null;
};

export const ielts = {
  name: "Ankaa IELTS",
  category: "English Proficiency Development",
  tagline: "Build Your English, Expand Your Opportunities.",
  href: "/ankaa-ielts",
  cardText:
    "Ankaa IELTS focuses on English language development and IELTS Academic preparation, helping learners strengthen their English proficiency, understand the IELTS examination, and pursue their target scores.",
  description: [
    "Ankaa IELTS is a specialized learning division focused on English proficiency development and IELTS Academic preparation.",
    "Our programs help learners understand their current English proficiency, develop their language skills, improve test-taking strategies, and work toward their academic or professional goals.",
  ],
  services: [
    {
      slug: "ielts-diagnostic-lite",
      name: "IELTS Diagnostic Test – Lite",
      summary: "Initial assessment of English proficiency.",
      details: [{ label: "Focus", value: "Reading and Listening" }],
      price: 49_000,
    },
    {
      slug: "ielts-diagnostic-complete",
      name: "IELTS Diagnostic Test – Complete",
      summary: "Identify strengths and areas for improvement.",
      details: [{ label: "Focus", value: "Comprehensive IELTS diagnostic assessment" }],
      price: null,
    },
    {
      slug: "ielts-private",
      name: "IELTS Private 1-on-1",
      summary: "Personalized IELTS preparation.",
      details: [
        { label: "Format", value: "Online private tutoring" },
        { label: "Duration", value: "10 meetings, 60 minutes each" },
      ],
      price: null,
    },
    {
      slug: "ielts-skill-coaching",
      name: "IELTS Selected Skill Coaching",
      summary: "Intensive preparation for selected IELTS skills.",
      details: [
        { label: "Format", value: "Focused coaching" },
        { label: "Duration", value: "2 meetings" },
      ],
      price: null,
    },
  ] as IeltsService[],
};

export type LpdpProgram = {
  slug: string;
  name: string;
  privatePrice: number;
  /** `null` means the program is private only. */
  groupPrice: number | null;
  sessions: number;
  sessionLength: string | null;
  curriculum: { title: string; topics?: string[] }[];
};

export const lpdpGroupSize = "3–5 participants";

const lpdpPrograms: LpdpProgram[] = [
  {
    slug: "lpdp-administration-essay",
    name: "Administration & Essay Preparation",
    privatePrice: 449_000,
    groupPrice: null,
    sessions: 4,
    sessionLength: "60 minutes per session",
    curriculum: [
      {
        title: "General Explanation",
        topics: ["LPDP overview", "Requirements", "Selection stages", "Application strategy"],
      },
      {
        title: "Essay Structuring",
        topics: ["Brainstorming", "Key message", "Essay structure", "Argument flow"],
      },
      {
        title: "Essay Writing & Review",
        topics: ["Writing practice", "Content review", "Feedback"],
      },
      {
        title: "Final Document Review",
        topics: ["Final essay review", "CV review", "Supporting document review"],
      },
    ],
  },
  {
    slug: "lpdp-scholastic-aptitude",
    name: "Scholastic Aptitude Preparation",
    privatePrice: 699_000,
    groupPrice: 449_000,
    sessions: 6,
    sessionLength: "90 minutes per session",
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
    privatePrice: 999_000,
    groupPrice: 699_000,
    sessions: 6,
    sessionLength: "60–90 minutes per session",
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

export const lpdp = {
  name: "Ankaa LPDP",
  category: "Scholarship Preparation",
  tagline: "Prepare with Purpose, Pursue with Confidence.",
  href: "/ankaa-lpdp",
  cardText:
    "Ankaa LPDP provides structured preparation for prospective scholarship applicants through administration and essay preparation, scholastic aptitude training, and substantive selection preparation.",
  description: [
    "Ankaa LPDP is a specialized preparation program designed to help prospective scholarship applicants prepare for LPDP selection through systematic learning, guided practice, and constructive evaluation.",
    "The programs cover administration and essay preparation, scholastic aptitude, and substantive selection.",
  ],
  disclaimer:
    "Ankaa LPDP is an independent preparation program and does not guarantee scholarship acceptance.",
  programs: lpdpPrograms,
  flagship: {
    slug: "lpdp-end-to-end",
    name: "LPDP End-to-End Preparation",
    privatePrice: 1_999_000,
    groupPrice: 1_499_000,
    sessions: 16,
    parts: lpdpPrograms.map(({ slug, name, sessions }) => ({ slug, name, sessions })),
  },
};

/** Every service a visitor can ask about, used to prefill the contact form. */
export const inquiryServices = [
  ...ielts.services.map(({ slug, name }) => ({ slug, name, program: ielts.name })),
  ...[lpdp.flagship, ...lpdp.programs].map(({ slug, name }) => ({ slug, name, program: lpdp.name })),
];

export const programNames = [ielts.name, lpdp.name];

export const inquiryHref = (slug: string) => `/contact?service=${slug}`;

export const formatRupiah = (amount: number) =>
  `Rp${amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")}`;
