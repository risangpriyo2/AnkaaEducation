import { Suspense } from "react";
import { ContactDetails } from "@/components/contact-details";
import { ContactForm, PrefilledContactForm } from "@/components/contact-form";
import { contact } from "@/data/site";
import { pageLang, type PageProps } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";

const copy = {
  id: {
    title: "Daftar kelas",
    lead: "Pilih program dan jenis kelas, lalu tinggalkan nama dan nomor WhatsApp-mu.",
    next: "Setelah kamu mendaftar",
    steps: [
      "Kami menghubungimu lewat WhatsApp.",
      "Kita cocokkan program, jadwal, dan jenis kelas.",
      "Kamu mulai belajar sesuai jadwal yang disepakati.",
    ],
    contact: "Kontak kami",
  },
  en: {
    title: "Register for a class",
    lead: "Choose a program and class type, then leave your name and WhatsApp number.",
    next: "After you register",
    steps: [
      "We contact you on WhatsApp.",
      "We match the program, schedule, and class type with you.",
      "You start learning on the agreed schedule.",
    ],
    contact: "Contact us",
  },
};

export async function generateMetadata({ params }: PageProps) {
  return pageMetadata(
    await pageLang(params),
    "/contact",
    { id: "Daftar dan Kontak | Ankaa Education", en: "Register and Contact | Ankaa Education" },
    {
      id: "Daftar kelas IELTS atau persiapan LPDP di Ankaa Education. Pilih program, lihat harganya, lalu kirim pendaftaranmu.",
      en: "Register for an IELTS or LPDP preparation class. Choose a program, see its price, and send your registration.",
    },
  );
}

export default async function ContactPage({ params }: PageProps) {
  const lang = await pageLang(params);
  const t = copy[lang];
  const formProps = {
    lang,
    hasService: Boolean(process.env.CONTACT_WEBHOOK_URL?.trim()),
    whatsapp: contact.whatsapp,
  };
  return (
    <section className="shell grid gap-x-14 gap-y-8 py-9 lg:grid-cols-[1fr_1.3fr] lg:py-14">
      <div>
        <h1 className="text-display">{t.title}</h1>
        <p className="mt-3 max-w-[46ch] text-muted sm:text-lg">{t.lead}</p>
        <div className="mt-8 hidden lg:block"><Aside lang={lang} /></div>
      </div>
      <div className="rounded-card bg-white p-5 shadow-card sm:p-8">
        <Suspense fallback={<ContactForm {...formProps} />}>
          <PrefilledContactForm {...formProps} />
        </Suspense>
      </div>
      <div className="lg:hidden"><Aside lang={lang} /></div>
    </section>
  );
}

function Aside({ lang }: { lang: keyof typeof copy }) {
  const t = copy[lang];
  return (
    <>
      <h2 className="text-xl">{t.next}</h2>
      <ol className="mt-3 space-y-2">
        {t.steps.map((step, index) => (
          <li key={step} className="grid grid-cols-[1.75rem_1fr]">
            <span aria-hidden="true" className="font-extrabold text-bronze">{index + 1}</span>
            {step}
          </li>
        ))}
      </ol>
      <h2 className="mt-8 mb-4 text-xl">{t.contact}</h2>
      <ContactDetails lang={lang} />
    </>
  );
}
