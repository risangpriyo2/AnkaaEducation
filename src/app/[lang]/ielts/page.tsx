import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { SampleReport } from "@/components/sample-report";
import { ClosingBand, FaqSection } from "@/components/sections";
import { ButtonLink, CheckList } from "@/components/ui";
import { faqs } from "@/data/content";
import { photos } from "@/data/photos";
import {
  diagnostic,
  diagnosticIncludes,
  formatRupiah,
  ieltsFormats,
  ieltsPrograms,
  registerPath,
  type Program,
} from "@/data/programs";
import { localePath, pageLang, type Lang, type PageProps } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";

const copy = {
  id: {
    lead: "Mulai dari tes level, lalu pilih kelas yang sesuai dengan kebutuhan dan target band-mu.",
    prices: "Lihat Harga Kelas",
    test: "Tes Level Dulu",
    diagnosticButton: "Daftar Tes",
    programs: "Program dan harga",
    programsText: "Pilih salah satu harga untuk langsung mendaftar.",
    program: "Program",
    sessions: "Sesi",
    sessionUnit: "sesi",
    groupSize: "3–6 peserta",
    unavailable: "Tidak tersedia",
    register: "Daftar",
    closing: "Sudah menemukan kelasnya?",
    closingText: "Isi formulir singkat. Program dan jenis kelas bisa kamu ubah kapan saja sebelum mengirim.",
    closingButton: "Daftar Kelas IELTS",
  },
  en: {
    lead: "Start with a level test, then choose the class that fits your needs and target band.",
    prices: "See Class Prices",
    test: "Test Your Level First",
    diagnosticButton: "Register for the Test",
    programs: "Programs and prices",
    programsText: "Choose any price to register for that class.",
    program: "Program",
    sessions: "Sessions",
    sessionUnit: "sessions",
    groupSize: "3–6 participants",
    unavailable: "Not available",
    register: "Register",
    closing: "Found your class?",
    closingText: "Fill in a short form. You can change the program and class type before you send it.",
    closingButton: "Register for IELTS",
  },
};

export async function generateMetadata({ params }: PageProps) {
  return pageMetadata(
    await pageLang(params),
    "/ielts",
    {
      id: "IELTS Academy | Kursus IELTS Online dan Offline Jakarta | Ankaa Education",
      en: "IELTS Academy | Online and Jakarta IELTS Classes | Ankaa Education",
    },
    {
      id: "Kelas IELTS private dan group, online atau offline di Jakarta, mulai Rp299.000. Tes diagnostik 4 keterampilan Rp199.000.",
      en: "Private and group IELTS classes, online or in Jakarta, from Rp299.000. Four-skill diagnostic test for Rp199.000.",
    },
  );
}

function PriceLink({ lang, program, format, className }: { lang: Lang; program: Program; format: string; className: string }) {
  const option = program.options.find(({ id }) => id === format);
  if (!option)
    return (
      <span className="text-muted">
        <span aria-hidden="true">–</span>
        <span className="sr-only">{copy[lang].unavailable}</span>
      </span>
    );
  return (
    <Link href={localePath(lang, registerPath(program.slug, format))} className={className}>
      <span className="sr-only">
        {copy[lang].register} {program.name}, {option.label[lang]}:{" "}
      </span>
      {formatRupiah(option.price)}
    </Link>
  );
}

export default async function IeltsPage({ params }: PageProps) {
  const lang = await pageLang(params);
  const t = copy[lang];
  const modes = [ieltsFormats.slice(0, 2), ieltsFormats.slice(2)];
  const typeNote = (type: string) => (type === "Private" ? "1-on-1" : t.groupSize);

  return (
    <>
      <PageHero lang={lang} title="IELTS Academy" lead={t.lead} photo={photos.collegeTower} photoPosition="38% 25%">
        <div className="mt-7 flex flex-wrap gap-3">
          <ButtonLink href="#prices" variant="gold">{t.prices}</ButtonLink>
          <ButtonLink href="#diagnostic" variant="outlineOnNavy">{t.test}</ButtonLink>
        </div>
      </PageHero>

      <section id="diagnostic" className="bg-sand" aria-labelledby="diagnostic-title">
        <div className="shell grid items-center gap-x-12 gap-y-6 py-10 lg:grid-cols-[1.1fr_1.1fr_auto]">
          <div>
            <h2 id="diagnostic-title" className="text-title">{diagnostic.name}</h2>
            <p className="mt-2 max-w-[48ch] text-muted">{diagnostic.summary[lang]}</p>
          </div>
          <CheckList items={diagnosticIncludes.map((item) => item[lang])} className="font-medium [&_svg]:text-bronze" />
          <div className="flex items-center gap-5 lg:flex-col lg:items-stretch lg:gap-3">
            <p className="text-3xl font-extrabold tracking-tight">
              {formatRupiah(diagnostic.options[0].price)}
            </p>
            <ButtonLink href={localePath(lang, registerPath(diagnostic.slug, "full"))} variant="navy">
              {t.diagnosticButton}
            </ButtonLink>
          </div>
        </div>
      </section>

      <SampleReport lang={lang} />

      <section id="prices" className="section" aria-labelledby="prices-title">
        <div className="shell">
          <h2 id="prices-title" className="text-title">{t.programs}</h2>
          <p className="mt-2 text-muted sm:text-lg">{t.programsText}</p>

          <div className="mt-7 hidden overflow-hidden rounded-card bg-white shadow-card lg:block">
            <table className="w-full border-collapse text-left">
              <thead className="text-white">
                <tr className="bg-navy">
                  <th rowSpan={2} scope="col" className="px-6 py-4 font-bold">{t.program}</th>
                  <th rowSpan={2} scope="col" className="px-4 py-4 text-center font-bold">{t.sessions}</th>
                  {modes.map(([{ mode }], index) => (
                    <th
                      key={mode.en}
                      colSpan={2}
                      scope="colgroup"
                      className={`px-4 pt-3 pb-1 text-center text-lg font-bold ${index ? "bg-gold text-navy" : "bg-royal"}`}
                    >
                      {mode[lang]}
                    </th>
                  ))}
                </tr>
                <tr>
                  {ieltsFormats.map(({ id, type, mode }, index) => (
                    <th
                      key={id}
                      scope="col"
                      className={`px-3 pt-1 pb-3 text-center font-semibold ${index > 1 ? "bg-gold text-navy" : "bg-royal"}`}
                    >
                      <span className="sr-only">{mode[lang]} </span>
                      {type}
                      <span className="block text-sm font-medium">{typeNote(type)}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-navy/10">
                {ieltsPrograms.map((program) => (
                  <tr key={program.slug}>
                    <th scope="row" className="max-w-[19rem] px-6 py-4 font-normal">
                      <span className="block text-lg font-bold">{program.name}</span>
                      <span className="block text-[0.9375rem] leading-snug text-muted">{program.summary[lang]}</span>
                    </th>
                    <td className="px-4 text-center text-xl font-extrabold">{program.sessions}</td>
                    {ieltsFormats.map(({ id }) => (
                      <td key={id} className="px-2 text-center">
                        <PriceLink
                          lang={lang}
                          program={program}
                          format={id}
                          className="inline-flex min-h-11 items-center rounded-control px-3 text-[1.0625rem] font-bold underline decoration-gold decoration-2 underline-offset-[5px] transition-colors hover:bg-navy hover:text-white hover:no-underline"
                        />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:hidden">
            {ieltsPrograms.map((program) => (
              <li key={program.slug} className="rounded-card bg-white p-5 shadow-card">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-xl font-extrabold">{program.name}</h3>
                  <p className="font-bold whitespace-nowrap text-bronze">{program.sessions} {t.sessionUnit}</p>
                </div>
                <p className="mt-1 text-muted">{program.summary[lang]}</p>
                {modes
                  .filter((formats) => formats.some(({ id }) => program.options.some((option) => option.id === id)))
                  .map((formats) => (
                    <div key={formats[0].mode.en} className="mt-4">
                      <h4 className="text-[0.9375rem] font-bold">{formats[0].mode[lang]}</h4>
                      <div className="mt-1.5 grid grid-cols-2 gap-2">
                        {formats
                          .filter(({ id }) => program.options.some((option) => option.id === id))
                          .map(({ id, type }) => (
                            <div key={id} className="relative rounded-control border border-navy/20 px-3 py-2">
                              <p className="text-sm leading-snug text-muted">{type}, {typeNote(type)}</p>
                              <PriceLink
                                lang={lang}
                                program={program}
                                format={id}
                                className="font-bold underline decoration-gold decoration-2 underline-offset-4 after:absolute after:inset-0"
                              />
                            </div>
                          ))}
                      </div>
                    </div>
                  ))}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FaqSection lang={lang} items={[faqs.level, faqs.classes, faqs.sessions, faqs.register]} />
      <ClosingBand title={t.closing} text={t.closingText}>
        <ButtonLink href={localePath(lang, registerPath("ielts-preparation"))} variant="navy">{t.closingButton}</ButtonLink>
      </ClosingBand>
    </>
  );
}
