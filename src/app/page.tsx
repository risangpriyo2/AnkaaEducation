import Image from "next/image";
import Link from "next/link";
import { BrandSymbol } from "@/components/brand-symbol";
import { ClosingCta } from "@/components/closing-cta";
import { Reveal } from "@/components/motion";
import { PageHero } from "@/components/page-hero";
import { ButtonLink } from "@/components/ui";
import { coreValues } from "@/data/content";
import { photos } from "@/data/photos";
import { ielts, lpdp } from "@/data/programs";
import { programsAnchor, site } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Ankaa Education | IELTS and LPDP Preparation",
  description: site.description,
  path: "/",
  keywords: ["Ankaa Education", "Ankaa IELTS", "Ankaa LPDP", "IELTS Academic Preparation", "LPDP Preparation"],
});

const programCards = [
  { program: ielts, photo: photos.collegeTower, navy: false },
  { program: lpdp, photo: photos.rotunda, navy: true },
];

export default function HomePage() {
  return (
    <>
      <PageHero
        tall
        title={site.tagline}
        lead="Your Journey. Your Ambition. Our Guidance."
        photo={photos.cloisters}
        photoPosition="30% 50%"
      >
        <p className="mt-5 max-w-[50ch] text-lg text-white/85">{site.description}</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <ButtonLink href={programsAnchor} variant="gold">Explore Our Programs</ButtonLink>
          <ButtonLink href="/about" variant="outlineOnNavy">Discover Ankaa</ButtonLink>
        </div>
      </PageHero>

      <section className="section bg-ivory">
        <Reveal className="shell grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <h2 className="text-title font-bold">Education That Moves Your Ambition Forward.</h2>
          <div className="max-w-[60ch] space-y-5 text-lg text-navy/85">
            <p>
              Ankaa Education is an education and preparation institution committed to helping individuals
              strengthen their capabilities and prepare for greater opportunities.
            </p>
            <p>
              Through structured programs, personalized learning, and relevant guidance, we help learners turn
              their ambitions into meaningful progress.
            </p>
          </div>
        </Reveal>
      </section>

      <section id="programs" className="section bg-white" aria-labelledby="programs-title">
        <div className="shell">
          <h2 id="programs-title" className="text-title font-bold">Our Programs</h2>
          <div className="mt-12 grid gap-6 lg:grid-cols-2 lg:gap-8">
            {programCards.map(({ program, photo, navy }) => (
              <article
                key={program.href}
                className={`group relative flex flex-col overflow-hidden rounded-card shadow-card ${navy ? "on-navy" : "bg-ivory"}`}
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    placeholder="blur"
                    sizes="(min-width: 64rem) 40rem, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transform-none"
                  />
                </div>
                <div className="flex flex-1 flex-col border-t-4 border-gold p-7 sm:p-10">
                  <h3 className="text-[clamp(1.75rem,2.6vw,2.25rem)] leading-tight font-bold">{program.name}</h3>
                  <p className={`mt-1.5 font-medium ${navy ? "text-gold" : "text-navy"}`}>{program.category}</p>
                  <p className={`mt-5 mb-8 ${navy ? "text-white/85" : "text-navy/85"}`}>{program.cardText}</p>
                  <Link
                    href={program.href}
                    className={`mt-auto inline-flex min-h-12 w-fit items-center justify-center rounded-md px-6 font-semibold transition-colors duration-200 after:absolute after:inset-0 ${navy ? "bg-gold text-navy group-hover:bg-white" : "bg-navy text-white group-hover:bg-gold group-hover:text-navy"}`}
                  >
                    Explore {program.name}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-ivory" aria-labelledby="why-title">
        <div className="shell grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-20">
          <h2 id="why-title" className="text-title font-bold">Why Ankaa Education?</h2>
          <Reveal>
            <ul className="grid gap-x-12 sm:grid-cols-2">
              {coreValues.map(({ title, text, icon: Icon }) => (
                <li key={title} className="border-t border-navy/20 pt-7 pb-10">
                  <Icon aria-hidden="true" strokeWidth={1.4} className="size-9 text-gold" />
                  <h3 className="mt-5 text-xl font-bold">{title}</h3>
                  <p className="mt-2 text-navy/80">{text}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <BrandSymbol title="Find Your Direction. Build Your Future.">
        <p>
          The name Ankaa represents direction, aspiration, and the journey toward achievement. Our symbol, an
          eight-point geometric compass star, carries the same idea.
        </p>
      </BrandSymbol>

      <ClosingCta
        title="Your Next Chapter Starts Here."
        text="Take the next step toward your academic and personal ambitions with Ankaa Education."
      >
        <ButtonLink href={programsAnchor} variant="navy">Explore Our Programs</ButtonLink>
      </ClosingCta>
    </>
  );
}
