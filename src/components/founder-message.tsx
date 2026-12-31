import { ArrowUpRight } from "lucide-react";
import { Mrs_Saint_Delafield } from "next/font/google";
import Image from "next/image";
import { founder } from "@/data/site";
import type { Lang } from "@/lib/i18n";
import photo from "../../public/images/founder.jpg";

const signature = Mrs_Saint_Delafield({ subsets: ["latin"], weight: "400", display: "swap" });

const copy = {
  id: {
    title: "Pesan dari Founder",
    lead: "Banyak orang punya mimpi kuliah lebih tinggi, tetapi bingung harus mulai dari mana. Skor IELTS terasa jauh, dan tahapan beasiswa terlihat rumit.",
    paragraphs: [
      "Ankaa saya bangun untuk membantu di titik itu. Kita lihat dulu posisimu sekarang, lalu susun langkahnya satu per satu.",
      "Kamu tidak harus sudah siap untuk memulai. Ceritakan dulu tujuanmu, nanti kita cari arahnya bersama.",
    ],
    linkedin: "Lihat profil LinkedIn",
  },
  en: {
    title: "A message from our Founder",
    lead: "Many people dream of further study but do not know where to begin. The IELTS score feels far away, and the scholarship stages look complicated.",
    paragraphs: [
      "I built Ankaa to help at exactly that point. We look at where you are now, then plan the steps one by one.",
      "You do not have to feel ready to start. Tell us your goal first, and we will find the direction together.",
    ],
    linkedin: "View LinkedIn profile",
  },
};

export function FounderMessage({ lang }: { lang: Lang }) {
  const t = copy[lang];
  return (
    <section className="on-navy section" aria-labelledby="founder-title">
      <div className="shell grid gap-x-14 gap-y-6 items-center md:grid-cols-[minmax(0,1fr)_1.5fr] lg:grid-cols-[24rem_1fr]">
        <Image
          src={photo}
          alt={`${founder.name}, ${founder.role} Ankaa Education`}
          placeholder="blur"
          sizes="(min-width: 64rem) 24rem, (min-width: 48rem) 40vw, 20rem"
          className="w-full max-w-80 rounded-card md:max-w-none"
        />
        <div className="max-w-[44rem]">
          <h2 id="founder-title" className="mb-4 text-title">{t.title}</h2>
          <p className="text-xl leading-relaxed font-semibold sm:text-2xl sm:leading-relaxed">{t.lead}</p>
          <div className="mt-5 space-y-4 text-mist sm:text-lg">
            {t.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <div className="mt-6 flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
            <div>
              <p className={`${signature.className} pt-2 pr-4 text-[6.5rem] leading-[1] text-gold`}>{founder.name}</p>
              <p className="mt-5 font-bold">{founder.role}, Ankaa Education</p>
            </div>
            <a
              href={founder.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1.5 font-bold underline decoration-gold decoration-2 underline-offset-[5px] hover:text-gold"
            >
              {t.linkedin}
              <ArrowUpRight aria-hidden="true" className="size-5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
