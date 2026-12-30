import type { Metadata } from "next";
import { photos } from "@/data/photos";

export const metadata: Metadata = {
  title: "Photo Credits",
  description: "Credits and licenses for the photographs used on the Ankaa Education website.",
  alternates: { canonical: "/photo-credits" },
  robots: { index: false },
};

const linkClass = "underline decoration-gold decoration-2 underline-offset-4";

export default function PhotoCreditsPage() {
  return (
    <section className="shell py-14 lg:py-24">
      <h1 className="text-title font-bold">Photo Credits</h1>
      <p className="mt-5 max-w-[60ch] text-lg text-navy/80">
        The photographs on this site are illustrative and do not show Ankaa Education premises. They are used
        under the{" "}
        <a href="https://creativecommons.org/licenses/by/2.0/" className={linkClass}>
          Creative Commons Attribution 2.0 license
        </a>{" "}
        and have been cropped and resized.
      </p>
      <ul className="mt-10 border-b border-navy/20">
        {Object.values(photos).map((photo) => (
          <li key={photo.source} className="border-t border-navy/20 py-5">
            <p>{photo.alt}</p>
            <p className="text-navy/80">
              <a href={photo.source} className={linkClass}>“{photo.title}”</a> by {photo.author}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
