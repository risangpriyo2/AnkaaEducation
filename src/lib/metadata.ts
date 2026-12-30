import type { Metadata } from "next";
import { site } from "@/data/site";

type PageMeta = { title: string; description: string; path: string; keywords: string[] };

export function pageMetadata({ title, description, path, keywords }: PageMeta): Metadata {
  const image = { url: "/og.jpg", width: 1200, height: 630, alt: `${site.name}. ${site.tagline}` };
  return {
    title: { absolute: title },
    description,
    keywords,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: site.name,
      locale: "en_US",
      type: "website",
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}
