import type { Metadata } from "next";
import { site } from "@/data/site";
import { localePath, type Lang, type Text } from "./i18n";

export function pageMetadata(lang: Lang, path: string, title: Text, description: Text): Metadata {
  const image = { url: "/og.jpg", width: 1200, height: 630, alt: `${site.name}. ${site.tagline}` };
  return {
    title: { absolute: title[lang] },
    description: description[lang],
    alternates: {
      canonical: localePath(lang, path),
      languages: { id: path, en: localePath("en", path), "x-default": path },
    },
    openGraph: {
      title: title[lang],
      description: description[lang],
      url: localePath(lang, path),
      siteName: site.name,
      locale: lang === "id" ? "id_ID" : "en_US",
      type: "website",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: title[lang],
      description: description[lang],
      images: [image.url],
    },
  };
}
