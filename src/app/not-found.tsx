import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui";
import { programsAnchor } from "@/data/site";

export const metadata: Metadata = { title: "Page Not Found" };

export default function NotFound() {
  return (
    <section className="shell py-24 lg:py-36">
      <h1 className="text-display font-bold">Page not found</h1>
      <p className="mt-5 max-w-[48ch] text-lg text-navy/80">
        This page does not exist or has moved. You can return home or go to our programs.
      </p>
      <div className="mt-9 flex flex-wrap gap-3">
        <ButtonLink href="/" variant="navy">Go to Home</ButtonLink>
        <ButtonLink href={programsAnchor} variant="outline">Explore Our Programs</ButtonLink>
      </div>
    </section>
  );
}
