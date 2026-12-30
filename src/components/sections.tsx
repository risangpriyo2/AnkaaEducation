import { ChevronDown } from "lucide-react";
import Image from "next/image";
import type { ReactNode } from "react";
import { symbolMeanings, type Faq } from "@/data/content";
import type { Lang } from "@/lib/i18n";
import star from "../../public/brand/ankaa-star.png";
import { CompassRing } from "./motion";

/** The meaning of the logo, on navy. */
export function BrandSymbol({ lang, title, text }: { lang: Lang; title: string; text: string }) {
  return (
    <section className="on-navy section overflow-hidden" aria-labelledby="symbol-title">
      <div className="shell grid items-center gap-10 lg:grid-cols-[22rem_1fr] lg:gap-16">
        <div className="relative mx-auto aspect-square w-full max-w-[16rem] lg:max-w-none">
          <CompassRing className="absolute inset-0 size-full text-white/60" />
          <Image
            src={star}
            alt={
              lang === "id"
                ? "Simbol Ankaa: bintang kompas emas delapan arah dengan satu bilah terbelah"
                : "The Ankaa symbol: a gold eight-point compass star with one split blade"
            }
            sizes="(min-width: 64rem) 20rem, 15rem"
            className="absolute inset-0 m-auto h-[92%] w-auto"
          />
        </div>
        <div>
          <h2 id="symbol-title" className="text-title">{title}</h2>
          <p className="mt-3 max-w-[64ch] text-mist sm:text-lg">{text}</p>
          <dl className="mt-7 grid gap-x-10 gap-y-5 sm:grid-cols-2">
            {symbolMeanings.map((meaning) => (
              <div key={meaning.title.en}>
                <dt className="text-lg font-bold text-gold">{meaning.title[lang]}</dt>
                <dd className="mt-1 text-mist">{meaning.text[lang]}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

export function FaqSection({ lang, items }: { lang: Lang; items: Faq[] }) {
  return (
    <section className="section bg-white" aria-labelledby="faq-title">
      <div className="shell grid gap-6 lg:grid-cols-[1fr_2fr] lg:gap-14">
        <h2 id="faq-title" className="text-title">
          {lang === "id" ? "Pertanyaan yang sering muncul" : "Common questions"}
        </h2>
        <div className="divide-y divide-navy/15 border-y border-navy/15">
          {items.map(({ question, answer }) => (
            <details key={question.en} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg font-bold [&::-webkit-details-marker]:hidden">
                {question[lang]}
                <ChevronDown
                  aria-hidden="true"
                  className="size-5 shrink-0 text-bronze transition-transform duration-200 group-open:rotate-180"
                />
              </summary>
              <p className="max-w-[68ch] pb-5 text-muted">{answer[lang]}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ClosingBand({ title, text, children }: { title: string; text: string; children: ReactNode }) {
  return (
    <section className="bg-gold text-navy">
      <div className="shell flex flex-col gap-6 py-10 lg:flex-row lg:items-center lg:justify-between lg:py-12">
        <div>
          <h2 className="text-title">{title}</h2>
          <p className="mt-2 max-w-[60ch] font-medium">{text}</p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-3">{children}</div>
      </div>
    </section>
  );
}
