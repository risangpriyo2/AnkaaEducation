import { ClosingCta } from "@/components/closing-cta";
import { Reveal } from "@/components/motion";
import { PageHero } from "@/components/page-hero";
import { ButtonLink } from "@/components/ui";
import { photos } from "@/data/photos";
import { formatRupiah, ielts, inquiryHref } from "@/data/programs";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Ankaa IELTS | IELTS Academic Preparation and Private Tutoring",
  description:
    "IELTS Academic preparation with Ankaa IELTS: IELTS diagnostic tests, online private 1-on-1 tutoring, and coaching for selected skills.",
  path: ielts.href,
  keywords: ["Ankaa IELTS", "IELTS Academic Preparation", "IELTS Private Tutoring", "IELTS Diagnostic Test"],
});

export default function IeltsPage() {
  return (
    <>
      <PageHero title={ielts.name} lead={ielts.tagline} photo={photos.collegeTower} photoPosition="38% 30%" tone="ivory">
        <p className="mt-3 text-lg text-navy/80">{ielts.category}</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <ButtonLink href="#services" variant="navy">See Services</ButtonLink>
          <ButtonLink href="/contact?program=ielts" variant="outline">Ask About IELTS</ButtonLink>
        </div>
      </PageHero>

      <section className="on-navy section">
        <Reveal className="shell grid gap-8 lg:grid-cols-2 lg:gap-20">
          <p className="font-heading text-subtitle font-semibold">{ielts.description[0]}</p>
          <p className="max-w-[60ch] text-lg text-white/85">{ielts.description[1]}</p>
        </Reveal>
      </section>

      <section id="services" className="section bg-white" aria-labelledby="services-title">
        <div className="shell">
          <h2 id="services-title" className="text-title font-bold">Products and Services</h2>
          <ul className="mt-12 border-b border-navy/20">
            {ielts.services.map((service) => (
              <li
                key={service.slug}
                className="grid gap-x-10 gap-y-6 border-t border-navy/20 py-9 md:grid-cols-2 lg:grid-cols-[1.25fr_1.15fr_auto] lg:py-11"
              >
                <div>
                  <h3 className="text-subtitle font-bold">{service.name}</h3>
                  <p className="mt-2 text-navy/80">{service.summary}</p>
                </div>
                <dl className="space-y-3">
                  {service.details.map(({ label, value }) => (
                    <div key={label} className="grid grid-cols-[5.5rem_1fr]">
                      <dt className="font-semibold">{label}</dt>
                      <dd className="text-navy/80">{value}</dd>
                    </div>
                  ))}
                </dl>
                <div className="flex flex-wrap items-center justify-between gap-4 md:col-span-2 lg:col-span-1 lg:w-52 lg:flex-col lg:items-start lg:justify-start">
                  <p
                    className={`font-heading font-bold tabular-nums ${service.price === null ? "text-lg" : "text-[1.75rem] leading-none"}`}
                  >
                    {service.price === null ? "Contact for pricing" : formatRupiah(service.price)}
                  </p>
                  <ButtonLink href={inquiryHref(service.slug)} variant={service.price === null ? "outline" : "goldOnLight"}>
                    {service.price === null ? "Request Pricing" : "Register"}
                    <span className="sr-only">: {service.name}</span>
                  </ButtonLink>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ClosingCta
        title="Start your IELTS preparation."
        text="Tell us about your current English level and your target score. We will reply with the details of the service you choose."
      >
        <ButtonLink href="/contact?program=ielts" variant="navy">Send an Inquiry</ButtonLink>
        <ButtonLink href="/ankaa-lpdp" variant="outline">Explore Ankaa LPDP</ButtonLink>
      </ClosingCta>
    </>
  );
}
