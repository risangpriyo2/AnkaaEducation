import { CalendarClock, Layers, MessageSquareText, UserRound, type LucideIcon } from "lucide-react";
import type { Text } from "@/lib/i18n";

export const coreValues: { title: Text; text: Text; icon: LucideIcon }[] = [
  {
    title: { id: "Belajar sesuai kebutuhanmu", en: "Personalized learning" },
    text: {
      id: "Pembelajaran mengikuti kebutuhan dan tujuanmu.",
      en: "Tailored to your goals and needs.",
    },
    icon: UserRound,
  },
  {
    title: { id: "Kurikulum terstruktur", en: "Structured curriculum" },
    text: {
      id: "Materi terarah, sistematis, dan relevan dengan ujian atau seleksi.",
      en: "Focused, systematic material that is relevant to your exam or selection.",
    },
    icon: Layers,
  },
  {
    title: { id: "Umpan balik yang jelas", en: "Focused feedback" },
    text: {
      id: "Masukan detail agar kamu tahu apa yang perlu diperbaiki.",
      en: "Detailed feedback, so you know what to improve.",
    },
    icon: MessageSquareText,
  },
  {
    title: { id: "Jadwal fleksibel", en: "Flexible learning" },
    text: {
      id: "Pilih kelas private atau group dengan jadwal yang fleksibel.",
      en: "Choose private or group classes with flexible schedules.",
    },
    icon: CalendarClock,
  },
];

export const learningSteps: { title: Text; text: Text }[] = [
  {
    title: { id: "Pemetaan & rencana", en: "Assessment & planning" },
    text: {
      id: "Pemetaan kemampuan dan penyusunan rencana belajar personal.",
      en: "We map your skills and build a personal study plan.",
    },
  },
  {
    title: { id: "Belajar & latihan", en: "Learning & practice" },
    text: {
      id: "Belajar terstruktur dengan metode yang interaktif dan aplikatif.",
      en: "Structured learning with interactive, practical methods.",
    },
  },
  {
    title: { id: "Progres & masukan", en: "Progress & feedback" },
    text: {
      id: "Perkembanganmu dipantau berkala, disertai umpan balik personal.",
      en: "Regular progress reviews with personal feedback.",
    },
  },
  {
    title: { id: "Persiapan tes atau aplikasi", en: "Test or application preparation" },
    text: {
      id: "Latihan intensif menuju tes atau penyusunan dokumen beasiswa.",
      en: "Intensive practice for your test or scholarship documents.",
    },
  },
];

export const symbolMeanings: { title: Text; text: Text }[] = [
  {
    title: { id: "Delapan arah", en: "Eight directions" },
    text: {
      id: "Cakrawala belajar yang luas, dengan banyak peluang pengembangan diri.",
      en: "Broad horizons of learning, with many ways to grow.",
    },
  },
  {
    title: { id: "Bilah terbelah", en: "The split blade" },
    text: {
      id: "Akselerasi, pertumbuhan, dan arah kemajuan yang lebih tinggi.",
      en: "Acceleration, growth, and progress toward something higher.",
    },
  },
  {
    title: { id: "Titik pusat", en: "The center point" },
    text: {
      id: "Fondasi ilmu dan nilai yang menyatukan setiap arah belajar.",
      en: "The knowledge and values that unite every path.",
    },
  },
  {
    title: { id: "Bentuk geometris", en: "The geometric form" },
    text: {
      id: "Modern, tegas, dan adaptif, seperti pendidikan yang relevan.",
      en: "Modern, firm, and adaptive, like education that stays relevant.",
    },
  },
];

export type Faq = { question: Text; answer: Text };

export const faqs: Record<"classes" | "level" | "register" | "sessions" | "guarantee" | "flagship", Faq> = {
  classes: {
    question: { id: "Apa beda kelas private dan group?", en: "How do private and group classes differ?" },
    answer: {
      id: "Kelas private berlangsung 1-on-1, jadi lebih intensif dan personal. Kelas group lebih interaktif dan biayanya lebih rendah: 3–6 peserta untuk IELTS, 3–5 peserta untuk LPDP.",
      en: "Private classes are 1-on-1, so they are more intensive and personal. Group classes are more interactive and cost less: 3–6 participants for IELTS, 3–5 for LPDP.",
    },
  },
  level: {
    question: { id: "Saya belum tahu level IELTS saya. Mulai dari mana?", en: "I don’t know my IELTS level. Where do I start?" },
    answer: {
      id: "Mulai dari IELTS Diagnostic Test seharga Rp199.000. Tes ini mencakup empat keterampilan, perkiraan band, dan rekomendasi program belajar.",
      en: "Start with the IELTS Diagnostic Test for Rp199.000. It covers all four skills and gives you a band estimate and a program recommendation.",
    },
  },
  register: {
    question: { id: "Bagaimana cara mendaftar?", en: "How do I register?" },
    answer: {
      id: "Pilih program dan jenis kelas, lalu isi formulir pendaftaran. Kami akan mengonfirmasi jadwal dan langkah berikutnya bersamamu.",
      en: "Choose a program and class type, then fill in the registration form. We will confirm the schedule and next steps with you.",
    },
  },
  sessions: {
    question: { id: "Di mana kelas IELTS berlangsung?", en: "Where do IELTS classes take place?" },
    answer: {
      id: "Kelas online bisa diikuti dari seluruh Indonesia. Kelas offline tersedia di Jakarta.",
      en: "You can join online classes from anywhere in Indonesia. Offline classes are available in Jakarta.",
    },
  },
  guarantee: {
    question: { id: "Apakah Ankaa menjamin lolos beasiswa LPDP?", en: "Does Ankaa guarantee an LPDP scholarship?" },
    answer: {
      id: "Tidak. Ankaa adalah program persiapan independen. Kami membantu kamu bersiap, tetapi keputusan seleksi sepenuhnya ada di pihak LPDP.",
      en: "No. Ankaa is an independent preparation program. We help you prepare, but LPDP alone makes the selection decision.",
    },
  },
  flagship: {
    question: { id: "Kapan sebaiknya memilih End-to-End?", en: "When should I choose End-to-End?" },
    answer: {
      id: "Pilih End-to-End kalau kamu ingin menyiapkan semua tahap seleksi dalam satu program 16 sesi. Kalau hanya butuh satu tahap, ambil program terpisah.",
      en: "Choose End-to-End to prepare for every selection stage in one 16-session program. If you only need one stage, take that program on its own.",
    },
  },
};
