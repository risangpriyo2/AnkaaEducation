import type { Lang } from "@/lib/i18n";
import { buttonClass } from "./ui";

/** An invented result that shows what a diagnostic report looks like. Matches public/contoh-laporan-ielts.pdf. */
const sample = {
  overall: 6,
  target: 7,
  skills: [
    { name: "Listening", band: 6 },
    { name: "Reading", band: 6.5 },
    { name: "Writing", band: 5.5 },
    { name: "Speaking", band: 6 },
  ],
};

const copy = {
  id: {
    title: "Ini yang kamu terima setelah tes",
    text: "Laporan dua halaman berisi perkiraan band, rincian tiap keterampilan, dan langkah belajar berikutnya.",
    open: "Buka Contoh Laporan",
    file: "PDF, 2 halaman",
    sample: "Contoh",
    note: "Nama dan nilai pada contoh ini bukan milik peserta sungguhan. Perkiraan band bukan skor IELTS resmi.",
    overall: "Perkiraan band",
    target: "Target",
    now: "Band saat ini",
    priorities: "Prioritas belajar",
    items: [
      "Writing Task 2: kembangkan argumen dengan alasan dan contoh.",
      "Writing Task 1: tulis overview yang merangkum tren utama.",
      "Listening Part 3 dan 4: catat kata kunci dan kenali parafrase.",
    ],
    program: "Program yang disarankan",
    programName: "Intensive, 16 sesi",
  },
  en: {
    title: "What you receive after the test",
    text: "A two-page report with your estimated band, details for each skill, and your next study steps.",
    open: "Open Sample Report",
    file: "PDF, 2 pages, in Indonesian",
    sample: "Sample",
    note: "The name and scores in this sample do not belong to a real participant. An estimated band is not an official IELTS score.",
    overall: "Estimated band",
    target: "Target",
    now: "Current band",
    priorities: "Study priorities",
    items: [
      "Writing Task 2: develop arguments with reasons and examples.",
      "Writing Task 1: write an overview of the main trends.",
      "Listening Parts 3 and 4: note keywords and recognize paraphrases.",
    ],
    program: "Suggested program",
    programName: "Intensive, 16 sessions",
  },
};

const width = (band: number) => `${(band / 9) * 100}%`;

export function SampleReport({ lang }: { lang: Lang }) {
  const t = copy[lang];
  return (
    <section id="sample-report" className="section bg-white" aria-labelledby="sample-title">
      <div className="shell grid items-center gap-x-14 gap-y-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <h2 id="sample-title" className="text-title">{t.title}</h2>
          <p className="mt-3 max-w-[48ch] text-muted sm:text-lg">{t.text}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
            <a href="/contoh-laporan-ielts.pdf" target="_blank" className={buttonClass("navy")}>{t.open}</a>
            <span className="text-[0.9375rem] text-muted">{t.file}</span>
          </div>
          <p className="mt-6 max-w-[52ch] text-[0.9375rem] text-muted">{t.note}</p>
        </div>

        <div className="overflow-hidden rounded-card bg-cream shadow-card">
          <div className="grid sm:grid-cols-[13rem_1fr]">
            <div className="on-navy flex flex-col justify-center p-6">
              <p className="mb-3 self-start rounded-md bg-gold px-2.5 py-0.5 text-sm font-bold text-navy">{t.sample}</p>
              <p className="text-mist">{t.overall}</p>
              <p className="text-6xl leading-none font-extrabold tracking-tight text-gold">{sample.overall.toFixed(1)}</p>
              <p className="mt-2 font-bold">{t.target} {sample.target.toFixed(1)}</p>
            </div>
            <div className="p-6">
              <ul className="space-y-3.5">
                {sample.skills.map(({ name, band }) => (
                  <li key={name} className="grid grid-cols-[5.25rem_1fr_2rem] items-center gap-3">
                    <span className="font-bold">{name}</span>
                    <span aria-hidden="true" className="relative h-3 rounded-full bg-[#e5dac5]">
                      <span className="absolute inset-y-0 left-0 rounded-full bg-navy" style={{ width: width(band) }} />
                      <span
                        className="absolute -inset-y-1.5 -ml-0.5 w-1 bg-gold ring-1 ring-cream"
                        style={{ left: width(sample.target) }}
                      />
                    </span>
                    <span className="text-right text-lg font-extrabold">{band.toFixed(1)}</span>
                  </li>
                ))}
              </ul>
              <p aria-hidden="true" className="mt-4 flex gap-5 text-sm text-muted">
                <span className="flex items-center gap-2"><span className="h-2 w-5 rounded-full bg-navy" />{t.now}</span>
                <span className="flex items-center gap-2"><span className="h-4 w-1 bg-gold" />{t.target}</span>
              </p>
            </div>
          </div>
          <div className="grid gap-x-8 gap-y-5 border-t border-navy/10 p-6 sm:grid-cols-[1.7fr_1fr]">
            <div>
              <h3>{t.priorities}</h3>
              <ol className="mt-2 space-y-1.5 text-[0.9375rem] text-muted">
                {t.items.map((item, index) => (
                  <li key={item} className="grid grid-cols-[1.25rem_1fr]">
                    <span aria-hidden="true" className="font-bold text-bronze">{index + 1}</span>
                    {item}
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <h3>{t.program}</h3>
              <p className="mt-2 text-lg leading-snug font-extrabold text-bronze">{t.programName}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
