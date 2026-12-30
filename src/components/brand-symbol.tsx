import Image from "next/image";
import { symbolMeanings } from "@/data/content";
import star from "../../public/brand/ankaa-star.png";
import { CompassRing, Reveal } from "./motion";

export function BrandSymbol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="on-navy section overflow-hidden" aria-labelledby="symbol-title">
      <div className="shell grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div className="relative mx-auto aspect-square w-full max-w-[21rem] lg:max-w-[33rem]">
          <CompassRing className="absolute inset-0 size-full text-white/60" />
          <Image
            src={star}
            alt="The Ankaa symbol: a gold eight-point geometric compass star with one split blade"
            sizes="(min-width: 64rem) 30rem, 20rem"
            className="absolute inset-0 m-auto h-[92%] w-auto"
          />
        </div>
        <Reveal>
          <h2 id="symbol-title" className="text-title font-bold">
            {title}
          </h2>
          <div className="mt-6 max-w-[56ch] text-lg text-white/85">{children}</div>
          <dl className="mt-10 grid gap-x-10 gap-y-8 border-t border-gold/50 pt-10 sm:grid-cols-2">
            {symbolMeanings.map((meaning) => (
              <div key={meaning.title}>
                <dt className="font-heading text-lg leading-snug font-bold text-gold">{meaning.title}</dt>
                <dd className="mt-2 text-white/85">{meaning.text}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
