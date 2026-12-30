import { Suspense } from "react";
import { ContactDetails } from "@/components/contact-details";
import { ContactForm, PrefilledContactForm } from "@/components/contact-form";
import { contact } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Contact Us | Ankaa Education",
  description:
    "Ask Ankaa Education about IELTS Academic preparation, LPDP preparation, prices, and registration.",
  path: "/contact",
  keywords: ["Ankaa Education", "Contact Ankaa Education", "Ankaa IELTS registration", "Ankaa LPDP registration"],
});

export default function ContactPage() {
  const channels = {
    hasService: Boolean(process.env.CONTACT_WEBHOOK_URL?.trim()),
    whatsapp: contact.whatsapp,
  };
  return (
    <section className="shell grid gap-14 py-14 lg:grid-cols-[1fr_1.25fr] lg:gap-20 lg:py-24">
      <div>
        <h1 className="text-display font-bold">Contact Us</h1>
        <p className="mt-5 mb-10 max-w-[44ch] text-lg text-navy/80">
          Ask about a program, request pricing, or register. Tell us what you are preparing for so we can point
          you in the right direction.
        </p>
        <ContactDetails />
      </div>
      <div className="rounded-card bg-white p-6 shadow-card sm:p-10 lg:p-12">
        <h2 className="text-subtitle font-bold">Send an inquiry</h2>
        <Suspense fallback={<ContactForm {...channels} />}>
          <PrefilledContactForm {...channels} />
        </Suspense>
      </div>
    </section>
  );
}
