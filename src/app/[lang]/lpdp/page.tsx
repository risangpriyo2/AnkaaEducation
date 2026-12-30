import { ChevronDown } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { ClosingBand, FaqSection } from "@/components/sections";
import { ButtonLink } from "@/components/ui";
import { faqs } from "@/data/content";
import { photos } from "@/data/photos";
import { formatRupiah, lpdpFlagship, lpdpPrograms, registerPath, type Program } from "@/data/programs";
import { localePath, pageLang, type Lang, type PageProps } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";

const copy = {
  id: {
    lead: "Persiapan komprehensif untuk setiap tahap seleksi beasiswa LPDP: lebih terarah, strategis, dan percaya diri.",
    prices: "Lihat Program dan Harga",
    ask: "Daftar LPDP",
    flagship: "Program unggulan",
    includes: "Tiga program dalam satu paket",
    sessions: "sesi",
    total: "Total",
    register: "Daftar",
    registerFlagship: "Daftar End-to-End",
    stages: "Atau pilih sesuai tahap seleksimu",
    curriculum: "Lihat materi per sesi",
    disclaimer: "Ankaa adalah program persiapan independen dan tidak menjamin kelulusan beasiswa.",
    closing: "Mulai siapkan aplikasimu",
    closingText: "Pilih program sesuai tahap yang sedang kamu hadapi, atau siapkan semuanya sekaligus.",
  },
  en: {
    lead: "Complete preparation for every stage of the LPDP scholarship selection: focused, strategic, and confident.",
    prices: "See Programs and Prices",
    ask: "Register for LPDP",
    flagship: "Flagship program",
    includes: "Three programs in one package",
    sessions: "sessions",
    total: "Total",
    register: "Register",
    registerFlagship: "Register for End-to-End",
    stages: "Or choose by selection stage",
    curriculum: "See what each session covers",
    disclaimer: "Ankaa is an independent preparation program and does not guarantee scholarship acceptance.",
    closing: "Start preparing your application",
    closingText: "Choose the program for the stage you are facing, or prepare for all of them at once.",
  },
};

export async function generateMetadata({ params }: PageProps) {
  return pageMetadata(
    await pageLang(params),
    "/lpdp",
    {
      id: "Persiapan Beasiswa LPDP: Esai, Skolastik, Wawancara | Ankaa Education",
      en: "LPDP Scholarship Preparation: Essay, Aptitude, Interview | Ankaa Education",
    },
    {
      id: "Program persiapan LPDP independen: administrasi dan esai, Tes Bakat Skolastik, serta simulasi wawancara. Mulai Rp449.000.",
      en: "Independent LPDP preparation: administration and essays, scholastic aptitude, and mock interviews. From Rp449.000.",
    },
  );
}

function Prices({ lang, program, onNavy = false }: { lang: Lang; program: Program; onNavy?: boolean }) {
  return (
    <dl className={`divide-y border-y ${onNavy ? "divide-white/20 border-white/20" : "divide-navy/10 border-navy/10"}`}>
      {program.options.map(({ id, label, price }) => (
        <div key={id} className="flex flex-wrap items-baseline justify-between gap-x-4 py-2.5">
          <dt className={onNavy ? "text-mist" : "text-muted"}>{label[lang]}</dt>
          <dd className={`font-extrabold tracking-tight ${onNavy ? "text-2xl text-gold" : "text-xl"}`}>
            {formatRupiah(price)}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export default async function LpdpPage({ params }: PageProps) {
  const lang = await pageLang(params);
  const t = copy[lang];
  return (
    <>
      <PageHero lang={lang} title="LPDP Preparation Program" lead={t.lead} photo={photos.rotunda}>
        <div className="mt-7 flex flex-wrap gap-3">
          <ButtonLink href="#prices" variant="gold">{t.prices}</ButtonLink>
          <ButtonLink href={localePath(lang, registerPath(lpdpFlagship.slug))} variant="outlineOnNavy">{t.ask}</ButtonLink>
        </div>
      </PageHero>

      <section id="prices" className="section" aria-labelledby="flagship-title">
        <div className="shell">
          <article className="on-navy relative grid gap-x-14 gap-y-8 rounded-card border-2 border-gold p-6 pt-13 shadow-card sm:p-9 sm:pt-14 lg:grid-cols-[1.1fr_1fr]">
            <p className="absolute top-0 left-6 rounded-b-md bg-gold px-3.5 py-1.5 text-sm font-bold text-navy sm:left-9">
              {t.flagship}
            </p>
            <div>
              <h2 id="flagship-title" className="text-title">
                {lpdpFlagship.name.split(/(End-to-End)/).map((part) =>
                  part === "End-to-End" ? <span key={part} className="whitespace-nowrap">{part}</span> : part,
                )}
              </h2>
              <p className="mt-2 max-w-[52ch] text-mist sm:text-lg">{lpdpFlagship.summary[lang]}</p>
              <div className="mt-5 max-w-md"><Prices lang={lang} program={lpdpFlagship} onNavy /></div>
              <ButtonLink href={localePath(lang, registerPath(lpdpFlagship.slug))} variant="gold" className="mt-6">
                {t.registerFlagship}
              </ButtonLink>
            </div>
            <div className="self-center">
              <h3 className="text-lg">{t.includes}</h3>
              <ol className="mt-3 divide-y divide-white/20 border-y border-white/20">
                {lpdpPrograms.map((program) => (
                  <li key={program.slug} className="flex items-center justify-between gap-6 py-3">
                    <span>
                      <span className="block leading-snug font-semibold">{program.name}</span>
                      <span className="text-[0.9375rem] text-mist">{program.stage[lang]}</span>
                    </span>
                    <span className="shrink-0 font-semibold">{program.sessions} {t.sessions}</span>
                  </li>
                ))}
              </ol>
              <p className="flex justify-between pt-3 font-bold">
                <span>{t.total}</span>
                <span>{lpdpFlagship.sessions} {t.sessions}</span>
              </p>
            </div>
          </article>

          <h2 className="mt-12 text-title">{t.stages}</h2>
          <div className="mt-6 grid items-start gap-5 lg:grid-cols-3">
            {lpdpPrograms.map((program) => (
              <article key={program.slug} id={program.slug} className="rounded-card bg-white p-6 shadow-card">
                <div className="flex flex-col lg:min-h-[22rem]">
                  <h3 className="text-[1.375rem] leading-tight font-extrabold">{program.stage[lang]}</h3>
                  <p className="mt-1 font-bold text-bronze">{program.name}</p>
                  <p className="mt-2 text-muted">{program.summary[lang]}</p>
                  <p className="mt-3 mb-4 font-semibold">
                    {program.sessions} {t.sessions}, {program.sessionLength[lang]}
                  </p>
                  <div className="mt-auto">
                    <Prices lang={lang} program={program} />
                    <ButtonLink href={localePath(lang, registerPath(program.slug))} variant="navy" className="mt-5 w-full">
                      {t.register}
                      <span className="sr-only">: {program.name}</span>
                    </ButtonLink>
                  </div>
                </div>
                <details className="group mt-3">
                  <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 font-semibold [&::-webkit-details-marker]:hidden">
                    {t.curriculum}
                    <ChevronDown aria-hidden="true" className="size-5 text-bronze transition-transform duration-200 group-open:rotate-180" />
                  </summary>
                  <ol className="mt-1 space-y-2.5">
                    {program.curriculum.map(({ title, topics }, index) => (
                      <li key={title} className="grid grid-cols-[1.5rem_1fr]">
                        <span aria-hidden="true" className="font-bold text-bronze">{index + 1}</span>
                        <span>
                          <span className="font-semibold">{title}</span>
                          {topics && <span className="block text-[0.9375rem] text-muted">{topics[lang]}</span>}
                        </span>
                      </li>
                    ))}
                  </ol>
                </details>
              </article>
            ))}
          </div>
          <p className="mt-6 text-muted">{t.disclaimer}</p>
        </div>
      </section>

      <FaqSection lang={lang} items={[faqs.flagship, faqs.classes, faqs.guarantee, faqs.register]} />
      <ClosingBand title={t.closing} text={t.closingText}>
        <ButtonLink href={localePath(lang, registerPath(lpdpFlagship.slug))} variant="navy">{t.ask}</ButtonLink>
      </ClosingBand>
    </>
  );
}
