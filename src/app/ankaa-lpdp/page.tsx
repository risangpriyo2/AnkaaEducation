import Link from "next/link";
import { ClosingCta } from "@/components/closing-cta";
import { Reveal } from "@/components/motion";
import { PageHero } from "@/components/page-hero";
import { ButtonLink } from "@/components/ui";
import { photos } from "@/data/photos";
import { formatRupiah, inquiryHref, lpdp, lpdpGroupSize, type LpdpProgram } from "@/data/programs";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Ankaa LPDP | LPDP Essay, Scholastic Aptitude and Interview Preparation",
  description:
    "Independent LPDP preparation with clear prices and curriculum: essay and administration, scholastic aptitude, and interview preparation for substantive selection.",
  path: lpdp.href,
  keywords: ["Ankaa LPDP", "LPDP Preparation", "LPDP Essay Preparation", "LPDP Scholastic Aptitude", "LPDP Interview Preparation"],
});

function Prices({ program, onNavy = false }: { program: Pick<LpdpProgram, "groupPrice" | "privatePrice">; onNavy?: boolean }) {
  const muted = onNavy ? "text-white/85" : "text-navy/80";
  const rows = [
    ...(program.groupPrice === null
      ? []
      : [{ label: "Group", amount: program.groupPrice, note: `per participant, ${lpdpGroupSize}` }]),
    {
      label: program.groupPrice === null ? "Private only" : "Private",
      amount: program.privatePrice,
      note: null,
    },
  ];
  return (
    <dl className="flex flex-wrap gap-x-12 gap-y-6">
      {rows.map(({ label, amount, note }) => (
        <div key={label}>
          <dt className={`font-medium ${muted}`}>{label}</dt>
          <dd>
            <span className="block font-heading text-[1.875rem] leading-tight font-bold tracking-tight tabular-nums">
              {formatRupiah(amount)}
            </span>
            {note && <span className={`text-[0.9375rem] ${muted}`}>{note}</span>}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export default function LpdpPage() {
  const { flagship, programs } = lpdp;
  return (
    <>
      <PageHero title={lpdp.name} lead={lpdp.tagline} photo={photos.rotunda} photoPosition="50% 50%">
        <p className="mt-3 text-lg text-white/85">{lpdp.category}</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <ButtonLink href="#programs" variant="gold">See Programs and Prices</ButtonLink>
          <ButtonLink href="/contact?program=lpdp" variant="outlineOnNavy">Ask About LPDP</ButtonLink>
        </div>
      </PageHero>

      <section className="bg-ivory pt-[clamp(4.5rem,9vw,8rem)]">
        <Reveal className="shell grid gap-8 lg:grid-cols-2 lg:gap-20">
          <p className="font-heading text-subtitle font-semibold">{lpdp.description[0]}</p>
          <div className="max-w-[60ch] space-y-5">
            <p className="text-lg text-navy/85">{lpdp.description[1]}</p>
            <p className="border-l-4 border-gold pl-5 font-medium">{lpdp.disclaimer}</p>
          </div>
        </Reveal>
      </section>

      <section id="programs" className="section bg-ivory" aria-labelledby="flagship-title">
        <div className="shell">
          <article className="on-navy relative rounded-card border-2 border-gold p-7 pt-14 shadow-card sm:p-12 sm:pt-16 lg:p-16">
            <p className="absolute top-0 left-7 rounded-b-md bg-gold px-4 py-2 font-heading text-sm font-bold text-navy sm:left-12 lg:left-16">
              Flagship Program
            </p>
            <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
              <div>
                <h2 id="flagship-title" className="text-title font-bold">
                  {flagship.name.split(/(End-to-End)/).map((part) =>
                    part === "End-to-End" ? <span key={part} className="whitespace-nowrap">{part}</span> : part,
                  )}
                </h2>
                <p className="mt-4 mb-10 max-w-[48ch] text-lg text-white/85">
                  All three preparation programs in one path of {flagship.sessions} sessions.
                </p>
                <Prices program={flagship} onNavy />
                <ButtonLink href={inquiryHref(flagship.slug)} variant="gold" className="mt-10">
                  Register for End-to-End
                </ButtonLink>
              </div>
              <div>
                <h3 className="text-lg font-bold">Program composition</h3>
                <ul className="mt-4 border-b border-white/25">
                  {flagship.parts.map((part) => (
                    <li key={part.slug} className="flex items-baseline justify-between gap-6 border-t border-white/25 py-5">
                      <Link href={`#${part.slug}`} className="underline decoration-gold/70 underline-offset-4 hover:decoration-gold hover:decoration-2">
                        {part.name}
                      </Link>
                      <span className="shrink-0 text-white/85">{part.sessions} sessions</span>
                    </li>
                  ))}
                </ul>
                <p className="flex justify-between py-5 font-semibold">
                  <span>Total</span>
                  <span>{flagship.sessions} sessions</span>
                </p>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="bg-white" aria-label="Individual programs">
        <div className="shell">
          {programs.map((program) => (
            <article
              key={program.slug}
              id={program.slug}
              className="section grid gap-12 border-navy/20 not-last:border-b lg:grid-cols-2 lg:gap-20"
            >
              <div className="lg:sticky lg:top-32 lg:self-start">
                <h2 className="text-title font-bold">{program.name}</h2>
                <p className="mt-4 mb-9 text-lg text-navy/80">
                  {program.sessions} sessions, {program.sessionLength}
                </p>
                <Prices program={program} />
                <ButtonLink href={inquiryHref(program.slug)} variant="navy" className="mt-9">
                  Register<span className="sr-only">: {program.name}</span>
                </ButtonLink>
              </div>
              <div>
                <h3 className="text-xl font-bold">Curriculum</h3>
                <ol className="mt-5 border-b border-navy/20">
                  {program.curriculum.map(({ title, topics }, index) => (
                    <li key={title} className="grid grid-cols-[2.5rem_1fr] border-t border-navy/20 py-5">
                      <span aria-hidden="true" className="font-heading font-bold">{index + 1}</span>
                      <div>
                        <p className="font-heading text-lg leading-snug font-semibold">{title}</p>
                        {topics && (
                          <ul className="mt-2.5 grid gap-x-6 gap-y-1 text-navy/80 sm:grid-cols-2">
                            {topics.map((topic) => <li key={topic}>{topic}</li>)}
                          </ul>
                        )}
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </article>
          ))}
        </div>
      </section>

      <ClosingCta
        title="Prepare your LPDP application."
        text="Tell us which selection stage you are preparing for, and whether you prefer a Group or Private program."
      >
        <ButtonLink href="/contact?program=lpdp" variant="navy">Send an Inquiry</ButtonLink>
        <ButtonLink href="/ankaa-ielts" variant="outline">Explore Ankaa IELTS</ButtonLink>
      </ClosingCta>
    </>
  );
}
