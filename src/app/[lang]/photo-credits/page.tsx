import type { Metadata } from "next";
import { photos } from "@/data/photos";
import { localePath, pageLang, type PageProps } from "@/lib/i18n";

const copy = {
  id: {
    title: "Kredit Foto",
    before: "Foto gedung dan perpustakaan di situs ini bersifat ilustrasi dan bukan lokasi Ankaa Education. Foto digunakan dengan",
    license: "lisensi Creative Commons Attribution 2.0",
    after: "serta telah dipotong dan diubah ukurannya.",
    by: "oleh",
  },
  en: {
    title: "Photo Credits",
    before: "The building and library photographs on this site are illustrative and do not show Ankaa Education premises. They are used under the",
    license: "Creative Commons Attribution 2.0 license",
    after: "and have been cropped and resized.",
    by: "by",
  },
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const lang = await pageLang(params);
  return {
    title: copy[lang].title,
    alternates: { canonical: localePath(lang, "/photo-credits") },
    robots: { index: false },
  };
}

const linkClass = "underline decoration-gold decoration-2 underline-offset-4";

export default async function PhotoCreditsPage({ params }: PageProps) {
  const lang = await pageLang(params);
  const t = copy[lang];
  return (
    <section className="shell py-9 lg:py-14">
      <h1 className="text-title">{t.title}</h1>
      <p className="mt-3 max-w-[65ch] text-muted">
        {t.before}{" "}
        <a href="https://creativecommons.org/licenses/by/2.0/" className={linkClass}>{t.license}</a> {t.after}
      </p>
      <ul className="mt-6 divide-y divide-navy/15 border-y border-navy/15">
        {Object.values(photos).map((photo) => (
          <li key={photo.source} className="py-3.5">
            <p>{photo.alt[lang]}</p>
            <p className="text-muted">
              <a href={photo.source} className={linkClass}>“{photo.title}”</a> {t.by} {photo.author}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
