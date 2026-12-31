import Image from "next/image";
import { FounderMessage } from "@/components/founder-message";
import { PageHero } from "@/components/page-hero";
import { BrandSymbol, ClosingBand } from "@/components/sections";
import { ButtonLink } from "@/components/ui";
import { photos } from "@/data/photos";
import { localePath, pageLang, type PageProps } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";

const copy = {
  id: {
    title: "Teman perjalanan untuk ambisi pendidikanmu.",
    lead: "Ankaa Education membantumu mengembangkan bahasa Inggris, menyiapkan IELTS, dan mempersiapkan studi lanjut.",
    belief: "Setiap orang punya potensi dan ambisi untuk berkembang.",
    story: [
      "Kami hadir untuk membantu setiap individu mempersiapkan diri secara terarah, terstruktur, dan percaya diri dalam meraih kesempatan pendidikan di tingkat internasional.",
      "Sebagai teman perjalanan, kami memberikan arah, bekal yang tepat, dan dukungan berkelanjutan agar setiap ambisi berpeluang menjadi nyata.",
    ],
    vision: "Visi",
    visionText:
      "Menjadi brand pendidikan tepercaya yang memberdayakan individu untuk meraih kesempatan pendidikan di tingkat internasional melalui pengalaman belajar yang bermakna dan berkualitas.",
    mission: "Misi",
    missionItems: [
      "Menyelenggarakan program pembelajaran bahasa Inggris, termasuk persiapan IELTS, yang terstruktur dan relevan.",
      "Memberikan pendampingan komprehensif dalam persiapan studi ke luar negeri.",
      "Menghadirkan pengalaman belajar yang personal, fleksibel, dan berorientasi pada hasil.",
      "Membangun kepercayaan diri, konsistensi, dan kemandirian belajar pada setiap peserta.",
      "Menjaga kualitas, integritas, dan keberlanjutan layanan dalam setiap program.",
    ],
    values: "Nilai yang kami pegang",
    valueItems: [
      ["Growth", "Terus belajar dan berkembang."],
      ["Direction", "Memberikan arah yang jelas dan terarah."],
      ["Excellence", "Mengutamakan kualitas dalam setiap proses."],
      ["Integrity", "Menjunjung tinggi kejujuran dan tanggung jawab."],
      ["Innovation", "Terbuka terhadap gagasan dan pendekatan baru."],
    ],
    who: "Siapa yang kami dampingi",
    whoItems: [
      ["Pelajar SMA/sederajat", "Persiapan bahasa Inggris, ujian, dan aplikasi beasiswa untuk studi S1."],
      ["Mahasiswa", "Peningkatan kemampuan akademik dan persiapan studi lanjut."],
      ["Profesional & ASN", "Bahasa Inggris untuk karier, seleksi beasiswa, atau studi lanjut."],
      ["Umum", "Siapa pun yang ingin meningkatkan kemampuan bahasa Inggris."],
    ],
    symbol: "Makna simbol kami",
    symbolText: "Delapan bilah, satu pusat. Bintang kompas Ankaa menggambarkan banyak pilihan dengan satu arah yang jelas.",
    closing: "Tentukan arah belajarmu",
    closingText: "Lihat program IELTS dan LPDP, lalu pilih kelas yang cocok.",
    lpdp: "Persiapan LPDP",
  },
  en: {
    title: "A learning partner for your education goals.",
    lead: "Ankaa Education helps you develop your English, prepare for IELTS, and get ready for further study.",
    belief: "Everyone has the potential and ambition to grow.",
    story: [
      "We are committed to helping individuals prepare themselves in a focused, structured, and confident way to pursue educational opportunities at the international level.",
      "As a learning partner, we provide clear direction, the right preparation, and continuous support to turn those ambitions into real opportunities.",
    ],
    vision: "Vision",
    visionText:
      "To become a trusted education brand that empowers individuals to pursue global education opportunities through meaningful and high-quality learning experiences.",
    mission: "Mission",
    missionItems: [
      "Deliver structured and relevant English language programs, including IELTS preparation.",
      "Provide comprehensive guidance for studying abroad preparation.",
      "Offer personalized, flexible, and result-oriented learning experiences.",
      "Build learners’ confidence, consistency, and independent learning habits.",
      "Maintain quality, integrity, and sustainability across all programs.",
    ],
    values: "What we value",
    valueItems: [
      ["Growth", "A commitment to continuous learning and improvement."],
      ["Direction", "Providing clear and purposeful guidance."],
      ["Excellence", "Upholding quality in every learning experience."],
      ["Integrity", "Upholding honesty and responsibility in all we do."],
      ["Innovation", "Embracing new ideas and adaptive approaches."],
    ],
    who: "Who we serve",
    whoItems: [
      ["High school students", "English, exam, and scholarship preparation for undergraduate study."],
      ["University students", "Stronger academic skills and preparation for further study."],
      ["Professionals & civil servants", "English for careers, scholarship selection, or further study."],
      ["Lifelong learners", "Anyone who wants to improve their English."],
    ],
    symbol: "What our symbol means",
    symbolText: "Eight blades, one center. The Ankaa compass star stands for many choices with one clear direction.",
    closing: "Set your learning direction",
    closingText: "Explore the IELTS and LPDP programs, then choose the class that fits.",
    lpdp: "LPDP Preparation",
  },
};

export async function generateMetadata({ params }: PageProps) {
  return pageMetadata(
    await pageLang(params),
    "/about",
    { id: "Tentang Kami | Ankaa Education", en: "About Us | Ankaa Education" },
    {
      id: "Kenali Ankaa Education: visi, misi, nilai, dan siapa saja yang kami dampingi dalam persiapan IELTS dan beasiswa.",
      en: "Get to know Ankaa Education: our vision, mission, values, and the learners we support.",
    },
  );
}

export default async function AboutPage({ params }: PageProps) {
  const lang = await pageLang(params);
  const t = copy[lang];
  return (
    <>
      <PageHero lang={lang} title={t.title} lead={t.lead} photo={photos.archive} />

      <section className="section">
        <div className="shell grid gap-x-14 gap-y-5 lg:grid-cols-2">
          <h2 className="text-title">{t.belief}</h2>
          <div className="space-y-4 text-muted sm:text-lg">
            {t.story.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </div>
      </section>

      <FounderMessage lang={lang} />

      <section className="section bg-white">
        <div className="shell grid gap-x-14 gap-y-10 lg:grid-cols-2">
          <div className="flex flex-col">
            <h2 className="text-title">{t.vision}</h2>
            <p className="mt-4 mb-6 text-lg leading-relaxed font-semibold">{t.visionText}</p>
            <div className="relative min-h-48 flex-1 overflow-hidden rounded-card">
              <Image
                src={photos.libraryAisle.src}
                alt={photos.libraryAisle.alt[lang]}
                fill
                placeholder="blur"
                sizes="(min-width: 64rem) 36rem, 100vw"
                className="object-cover"
              />
            </div>
          </div>
          <div>
            <h2 className="text-title">{t.mission}</h2>
            <ol className="mt-4 divide-y divide-navy/10 border-y border-navy/10">
              {t.missionItems.map((item, index) => (
                <li key={item} className="grid grid-cols-[2rem_1fr] py-3">
                  <span aria-hidden="true" className="font-extrabold text-bronze">{index + 1}</span>
                  {item}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="section bg-sand">
        <div className="shell grid gap-x-14 gap-y-10 lg:grid-cols-2">
          {[
            { title: t.values, items: t.valueItems },
            { title: t.who, items: t.whoItems },
          ].map(({ title, items }) => (
            <div key={title}>
              <h2 className="text-title">{title}</h2>
              <dl className="mt-4 divide-y divide-navy/15 border-y border-navy/15">
                {items.map(([term, text]) => (
                  <div key={term} className="grid gap-x-6 py-3 sm:grid-cols-[11rem_1fr]">
                    <dt className="font-bold">{term}</dt>
                    <dd className="text-muted">{text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </section>

      <BrandSymbol lang={lang} title={t.symbol} text={t.symbolText} />
      <ClosingBand title={t.closing} text={t.closingText}>
        <ButtonLink href={localePath(lang, "/ielts")} variant="navy">IELTS Academy</ButtonLink>
        <ButtonLink href={localePath(lang, "/lpdp")} variant="outline">{t.lpdp}</ButtonLink>
      </ClosingBand>
    </>
  );
}
