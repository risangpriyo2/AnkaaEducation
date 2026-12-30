import { ArrowRight, Laptop, MapPin, UserRound, UsersRound } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { BrandSymbol, ClosingBand, FaqSection } from "@/components/sections";
import { ButtonLink } from "@/components/ui";
import { coreValues, faqs, learningSteps } from "@/data/content";
import { photos } from "@/data/photos";
import {
  diagnostic,
  formatRupiah,
  ieltsPrograms,
  lowestPrice,
  lpdpFlagship,
  lpdpPrograms,
  registerPath,
} from "@/data/programs";
import { site } from "@/data/site";
import { localePath, pageLang, type PageProps } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";

const copy = {
  id: {
    title: "Persiapan IELTS dan beasiswa LPDP yang lebih terarah.",
    lead: "Belajar private atau dalam grup kecil, dengan materi terstruktur dan umpan balik personal.",
    see: "Lihat Program",
    test: "Tes Level IELTS",
    goal: "Apa tujuanmu?",
    goals: [
      { title: "Meningkatkan skor IELTS", text: "Kelas 2 sampai 16 sesi, online atau di Jakarta" },
      { title: "Mendaftar beasiswa LPDP", text: "Dari esai sampai simulasi wawancara" },
      { title: "Cari tahu level IELTS saya", text: `Tes diagnostik 4 keterampilan, ${formatRupiah(199_000)}` },
    ],
    programs: "Pilih program sesuai tujuanmu",
    ielts: "Persiapan IELTS dari dasar sampai fokus ujian, dengan pilihan kelas online dan offline.",
    lpdp: "Pendampingan untuk setiap tahap seleksi LPDP: administrasi, skolastik, dan substansi.",
    from: "Mulai",
    sessions: "sesi",
    all: "Lihat semua harga",
    journey: "Cara belajar di Ankaa",
    journeyText: "Kamu tahu posisi awalmu, apa yang dilatih, dan apa langkah berikutnya.",
    why: "Belajar dengan arah yang jelas",
    options: "Pilihan kelas",
    optionItems: ["Private 1-on-1", "Group kecil", "Online se-Indonesia", "Offline di Jakarta"],
    symbol: "Bintang yang menunjukkan arah",
    symbolText:
      "Nama Ankaa melambangkan arah, cita-cita, dan perjalanan menuju pencapaian. Simbol kami adalah bintang kompas delapan arah.",
    closing: "Siap mulai?",
    closingText: "Pilih program dan jenis kelas. Kami bantu atur langkah berikutnya.",
    register: "Daftar Sekarang",
  },
  en: {
    title: "IELTS and LPDP scholarship preparation with clear direction.",
    lead: "Learn privately or in a small group, with structured material and personal feedback.",
    see: "See Programs",
    test: "Test Your IELTS Level",
    goal: "What is your goal?",
    goals: [
      { title: "Improve my IELTS score", text: "Classes of 2 to 16 sessions, online or in Jakarta" },
      { title: "Apply for an LPDP scholarship", text: "From essays to mock interviews" },
      { title: "Find out my IELTS level", text: `Four-skill diagnostic test, ${formatRupiah(199_000)}` },
    ],
    programs: "Choose a program for your goal",
    ielts: "IELTS preparation from the basics to exam focus, with online and offline classes.",
    lpdp: "Guidance for every LPDP selection stage: administration, aptitude, and interview.",
    from: "From",
    sessions: "sessions",
    all: "See all prices",
    journey: "How you learn at Ankaa",
    journeyText: "You know where you start, what to practice, and what comes next.",
    why: "Learn with a clear direction",
    options: "Class options",
    optionItems: ["Private 1-on-1", "Small group", "Online across Indonesia", "Offline in Jakarta"],
    symbol: "A star that shows the way",
    symbolText:
      "The name Ankaa represents direction, aspiration, and the journey toward achievement. Our symbol is an eight-point compass star.",
    closing: "Ready to start?",
    closingText: "Choose a program and class type. We will help you with the next step.",
    register: "Register Now",
  },
};

export async function generateMetadata({ params }: PageProps) {
  return pageMetadata(
    await pageLang(params),
    "/",
    {
      id: "Ankaa Education | Kursus IELTS dan Persiapan Beasiswa LPDP",
      en: "Ankaa Education | IELTS and LPDP Scholarship Preparation",
    },
    {
      id: "Persiapan IELTS dan beasiswa LPDP dengan kelas private atau grup kecil, materi terstruktur, dan umpan balik personal.",
      en: "IELTS and LPDP scholarship preparation in private or small-group classes, with structured material and personal feedback.",
    },
  );
}

const goalLinks = ["/ielts", "/lpdp", "/ielts#diagnostic"];
const optionIcons = [UserRound, UsersRound, Laptop, MapPin];

export default async function HomePage({ params }: PageProps) {
  const lang = await pageLang(params);
  const t = copy[lang];
  const cards = [
    { name: "IELTS Academy", href: "/ielts", text: t.ielts, photo: photos.collegeTower, programs: ieltsPrograms },
    {
      name: "LPDP Preparation Program",
      href: "/lpdp",
      text: t.lpdp,
      photo: photos.rotunda,
      programs: [lpdpFlagship, ...lpdpPrograms],
    },
  ];

  return (
    <>
      <PageHero lang={lang} title={t.title} lead={t.lead} photo={photos.cloisters} photoPosition="30% 50%" roomBelow>
        <div className="mt-7 flex flex-wrap gap-3">
          <ButtonLink href={localePath(lang, "/#programs")} variant="gold">{t.see}</ButtonLink>
          <ButtonLink href={localePath(lang, "/ielts#diagnostic")} variant="outlineOnNavy">{t.test}</ButtonLink>
        </div>
      </PageHero>

      <section className="shell relative -mt-6 lg:-mt-14" aria-labelledby="goal-title">
        <div className="grid overflow-hidden rounded-card bg-white shadow-card lg:grid-cols-[13rem_repeat(3,1fr)]">
          <h2 id="goal-title" className="bg-sand px-6 py-4 text-xl lg:flex lg:items-center lg:py-6">{t.goal}</h2>
          {t.goals.map(({ title, text }, index) => (
            <Link
              key={title}
              href={localePath(lang, goalLinks[index])}
              className="group flex items-center justify-between gap-4 border-navy/10 px-6 py-4 transition-colors not-last:border-b hover:bg-cream focus-visible:-outline-offset-4 lg:border-l lg:py-6 lg:not-last:border-b-0"
            >
              <span>
                <span className="block leading-snug font-bold">{title}</span>
                <span className="mt-0.5 block text-[0.9375rem] leading-snug text-muted">{text}</span>
              </span>
              <ArrowRight aria-hidden="true" className="size-5 shrink-0 text-bronze transition-transform group-hover:translate-x-1" />
            </Link>
          ))}
        </div>
      </section>

      <section id="programs" className="section" aria-labelledby="programs-title">
        <div className="shell">
          <h2 id="programs-title" className="text-title">{t.programs}</h2>
          <div className="mt-7 grid gap-6 lg:grid-cols-2">
            {cards.map((card) => (
              <article key={card.href} className="flex flex-col overflow-hidden rounded-card bg-white shadow-card">
                <div className="relative h-44 sm:h-52">
                  <Image
                    src={card.photo.src}
                    alt={card.photo.alt[lang]}
                    fill
                    placeholder="blur"
                    sizes="(min-width: 64rem) 38rem, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <h3 className="text-2xl font-extrabold">{card.name}</h3>
                  <p className="mt-1.5 text-muted">{card.text}</p>
                  <ul className="mt-4 mb-6 divide-y divide-navy/10 border-y border-navy/10">
                    {card.programs.map((program) => (
                      <li key={program.slug} className="grid grid-cols-[1fr_auto] items-baseline gap-x-4 py-2.5">
                        <span>
                          <span className="font-semibold">{program.name}</span>{" "}
                          <span className="text-[0.9375rem] whitespace-nowrap text-muted">
                            {program.sessions} {t.sessions}
                          </span>
                        </span>
                        <span className="text-right whitespace-nowrap">
                          {program.options.length > 1 && (
                            <span className="text-[0.9375rem] text-muted">{t.from} </span>
                          )}
                          <span className="font-bold">{formatRupiah(lowestPrice([program]))}</span>
                        </span>
                      </li>
                    ))}
                  </ul>
                  <ButtonLink href={localePath(lang, card.href)} variant="navy" className="mt-auto sm:self-start">
                    {t.all}
                    <span className="sr-only">: {card.name}</span>
                  </ButtonLink>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section on-navy" aria-labelledby="journey-title">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
            <div>
              <h2 id="journey-title" className="text-title">{t.journey}</h2>
              <p className="mt-2 text-mist sm:text-lg">{t.journeyText}</p>
            </div>
            <ButtonLink href={localePath(lang, registerPath(diagnostic.slug, "full"))} variant="gold">
              {t.test}
            </ButtonLink>
          </div>
          <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {learningSteps.map(({ title, text }, index) => (
              <li key={title.en} className="border-t-2 border-gold pt-4">
                <h3 className="text-lg">
                  <span className="text-gold">{index + 1}.</span> {title[lang]}
                </h3>
                <p className="mt-1.5 text-mist">{text[lang]}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" aria-labelledby="why-title">
        <div className="shell grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <div className="relative min-h-56 overflow-hidden rounded-card">
            <Image
              src={photos.libraryAisle.src}
              alt={photos.libraryAisle.alt[lang]}
              fill
              placeholder="blur"
              sizes="(min-width: 64rem) 32rem, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <h2 id="why-title" className="text-title">{t.why}</h2>
            <ul className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2">
              {coreValues.map(({ title, text, icon: Icon }) => (
                <li key={title.en} className="grid grid-cols-[2rem_1fr] gap-x-3">
                  <Icon aria-hidden="true" strokeWidth={1.75} className="mt-0.5 size-6 text-bronze" />
                  <div>
                    <h3 className="text-lg leading-snug">{title[lang]}</h3>
                    <p className="mt-1 text-muted">{text[lang]}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-7 rounded-card bg-sand p-5">
              <h3>{t.options}</h3>
              <ul className="mt-3 grid gap-3 font-semibold sm:grid-cols-2">
                {t.optionItems.map((item, index) => {
                  const Icon = optionIcons[index];
                  return (
                    <li key={item} className="flex items-center gap-3">
                      <Icon aria-hidden="true" strokeWidth={1.75} className="size-5 text-bronze" />
                      {item}
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <BrandSymbol lang={lang} title={t.symbol} text={`${t.symbolText} ${site.tagline}`} />
      <FaqSection lang={lang} items={[faqs.level, faqs.classes, faqs.sessions, faqs.register]} />
      <ClosingBand title={t.closing} text={t.closingText}>
        <ButtonLink href={localePath(lang, "/contact")} variant="navy">{t.register}</ButtonLink>
      </ClosingBand>
    </>
  );
}
