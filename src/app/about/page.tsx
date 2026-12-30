import { BrandSymbol } from "@/components/brand-symbol";
import { ClosingCta } from "@/components/closing-cta";
import { Reveal } from "@/components/motion";
import { PageHero } from "@/components/page-hero";
import { ButtonLink } from "@/components/ui";
import { mission } from "@/data/content";
import { photos } from "@/data/photos";
import { programsAnchor, site } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "About Us | Ankaa Education",
  description:
    "Ankaa Education was established with a simple belief: every ambition deserves a clear direction. Read our story, vision, mission, and the meaning of our symbol.",
  path: "/about",
  keywords: ["Ankaa Education", "About Ankaa Education", "Education and preparation institution"],
});

export default function AboutPage() {
  return (
    <>
      <PageHero title="About Ankaa Education" lead={site.tagline} photo={photos.archive} tone="ivory" />

      <section className="section bg-white" aria-labelledby="story-title">
        <Reveal className="shell grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-20">
          <h2 id="story-title" className="text-title font-bold">Our Story</h2>
          <div className="max-w-[62ch]">
            <p className="font-heading text-[clamp(1.5rem,2.4vw,2.125rem)] leading-snug font-semibold tracking-tight">
              Ankaa Education was established with a simple belief: every ambition deserves a clear direction.
            </p>
            <div className="mt-8 space-y-5 text-lg text-navy/85">
              <p>
                We believe education is not only about acquiring knowledge, but also about building the
                capabilities, confidence, and preparation needed to pursue meaningful opportunities.
              </p>
              <p>
                Through our specialized learning programs, we aim to become a trusted learning partner for
                individuals pursuing academic and professional growth.
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="section bg-ivory">
        <div className="shell grid gap-16 lg:grid-cols-2 lg:gap-20">
          <Reveal className="lg:sticky lg:top-32 lg:self-start">
            <h2 className="text-title font-bold">Our Vision</h2>
            <p className="mt-6 max-w-[34ch] border-l-4 border-gold pl-6 font-heading text-subtitle font-medium">
              To become a trusted education and preparation institution that empowers individuals to pursue
              greater academic and professional opportunities.
            </p>
          </Reveal>
          <div>
            <h2 className="text-title font-bold">Our Mission</h2>
            <ol className="mt-6 border-b border-navy/20">
              {mission.map((item, index) => (
                <li key={item} className="grid grid-cols-[2.5rem_1fr] items-baseline border-t border-navy/20 py-6 text-lg">
                  <span aria-hidden="true" className="font-heading font-bold">{index + 1}</span>
                  {item}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <BrandSymbol title="Our Brand Symbol">
        <p>
          The name Ankaa represents direction, aspiration, and the journey toward achievement. The eight-point
          compass star gives that philosophy a form: many possible paths, one shared center, and a clear
          direction toward future achievement.
        </p>
      </BrandSymbol>

      <ClosingCta title="Find the program for your ambition." text="Explore Ankaa IELTS and Ankaa LPDP, or ask us which one fits your goals.">
        <ButtonLink href={programsAnchor} variant="navy">Explore Our Programs</ButtonLink>
        <ButtonLink href="/contact" variant="outline">Contact Us</ButtonLink>
      </ClosingCta>
    </>
  );
}
